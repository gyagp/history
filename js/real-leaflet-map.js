// 《史海浮沉录》真实地理交互历史地图引擎（基于 Leaflet 1.9.4 + 真实卫星/地形/国家地理/中文瓦片）
// 兼容 HistoricalAtlas3D 全套接口：setYear / setChapter / focusLonLat / focusLocation / resetView / resize / setBasemap

(function () {
  function hexNumToCss(c) {
    if (typeof c === "string") return c;
    return "#" + Number(c).toString(16).padStart(6, "0");
  }

  // Chaikin 多边形平滑（让历史疆域边界更柔和自然，贴合专业历史地图审美）
  function smoothClosedPolygonLatLng(lonLats, iterations) {
    let pts = lonLats.map(([lon, lat]) => [lat, lon]);
    const iters = iterations || 1;
    for (let k = 0; k < iters; k++) {
      const next = [];
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const p0 = pts[i];
        const p1 = pts[(i + 1) % n];
        next.push([p0[0] * 0.75 + p1[0] * 0.25, p0[1] * 0.75 + p1[1] * 0.25]);
        next.push([p0[0] * 0.25 + p1[0] * 0.75, p0[1] * 0.25 + p1[1] * 0.75]);
      }
      pts = next;
    }
    return pts;
  }

  // Catmull-Rom 折线平滑（让行军/丝路/航线圆润自然，且用于光点匀速巡航）
  function interpolatePolylineLatLng(lonLats, samplesPerSeg) {
    const pts = lonLats.map(([lon, lat]) => [lat, lon]);
    if (pts.length <= 2) {
      if (pts.length < 2) return pts;
      const out = [];
      const steps = samplesPerSeg || 16;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        out.push([
          pts[0][0] + (pts[1][0] - pts[0][0]) * t,
          pts[0][1] + (pts[1][1] - pts[0][1]) * t
        ]);
      }
      return out;
    }
    const out = [];
    const steps = samplesPerSeg || 12;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const t2 = t * t;
        const t3 = t2 * t;
        const lat =
          0.5 *
          (2 * p1[0] +
            (-p0[0] + p2[0]) * t +
            (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
            (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
        const lon =
          0.5 *
          (2 * p1[1] +
            (-p0[1] + p2[1]) * t +
            (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
            (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
        out.push([lat, lon]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  function zoomDistToLeafletZoom(zoomDist, scope) {
    const d = zoomDist || 9.6;
    if (scope === "world") {
      if (d <= 7.8) return 5.25;
      if (d <= 8.8) return 4.5;
      if (d <= 9.8) return 3.75;
      if (d <= 10.6) return 3.0;
      return 2.4;
    }
    if (d <= 8.7) return 5.25;
    if (d <= 9.3) return 4.75;
    if (d <= 10.1) return 4.25;
    if (d <= 10.8) return 4.0;
    return 3.75;
  }

  function formatYearRange(start, end) {
    const fmt = (y) => (y < 0 ? `前${Math.abs(y)}年` : `${y}年`);
    return `${fmt(start)} — ${fmt(end)}`;
  }

  class HistoricalAtlasRealMap {
    constructor(container, labelOverlay) {
      this.container = container;
      this.labelOverlay = labelOverlay;
      if (this.labelOverlay) {
        this.labelOverlay.innerHTML = "";
        this.labelOverlay.style.display = "none";
      }

      this.scope = "china";
      this.stData = window.SPACETIME_DATA;
      this.currentYear = -209;
      this.lastRenderedYear = null;
      this.defaultCenter = [36.5, 105.0];
      this.defaultZoom = 4.25;
      this.activeBasemapKey = "terrain";
      this.showRefLabels = true;
      this.showTerritories = true;

      // 创建真实地图实例（支持中国史与世界史独立视野与疆域）
      this.map = L.map(this.container, {
        center: this.defaultCenter,
        zoom: this.defaultZoom,
        minZoom: 2,
        maxZoom: 12,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        zoomControl: false,
        attributionControl: true,
        maxBounds: [
          [-5, 28],
          [70, 166]
        ],
        maxBoundsViscosity: 0.65
      });

      // 自定义分层 Pane，确保疆域 < 路线 < 地标与浮标
      this.map.createPane("territoryPane").style.zIndex = 360;
      this.map.createPane("routePane").style.zIndex = 440;
      this.map.createPane("markerPaneCustom").style.zIndex = 520;

      L.control.zoom({ position: "bottomright" }).addTo(this.map);
      L.control.scale({ position: "bottomright", imperial: false, maxWidth: 96 }).addTo(this.map);

      // 4 套真实地理底图瓦片（全部配合中文地名标注）
      this.basemaps = {
        terrain: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 8,
            maxNativeZoom: 8,
            attribution: "真实地形 + 高德中文注记",
            crossOrigin: true
          }
        ),
        satellite: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 12,
            attribution: "真实卫星影像 + 高德中文注记",
            crossOrigin: true
          }
        ),
        zh_map: L.tileLayer(
          "https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
          {
            subdomains: ["1", "2", "3", "4"],
            maxZoom: 12,
            attribution: "高德中文标准地图",
            crossOrigin: true
          }
        ),
        natgeo: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 12,
            attribution: "真实地貌晕渲 + 高德中文注记",
            crossOrigin: true
          }
        )
      };

      // 纯中文透明政区与地名注记叠加层
      this.refOverlayLayer = L.tileLayer(
        "https://wprd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=8&ltype=4",
        {
          subdomains: ["1", "2", "3", "4"],
          maxZoom: 12,
          opacity: 0.92,
          pane: "overlayPane",
          crossOrigin: true
        }
      );

      this.basemaps.terrain.addTo(this.map);
      this.refOverlayLayer.addTo(this.map);

      // 图层分组
      this.territoryLayer = L.layerGroup().addTo(this.map);
      this.territoryLabelLayer = L.layerGroup().addTo(this.map);
      this.routeLayer = L.layerGroup().addTo(this.map);
      this.markerLayer = L.layerGroup().addTo(this.map);

      // 预平滑并缓存当前模式所有历史疆域多边形（不再绘制阴山/贺兰山/400mm常驻线，亦无闪烁光点）
      this._prepareTerritoryCache();
      this.setYear(-209);
    }

    setScope(scope, stData) {
      this.scope = scope === "world" ? "world" : "china";
      this.stData = stData || (this.scope === "world" ? window.WORLD_SPACETIME_DATA : window.SPACETIME_DATA);
      this.lastRenderedYear = null;
      this.routeLayer.clearLayers();
      this.markerLayer.clearLayers();
      this._prepareTerritoryCache();

      if (this.scope === "world") {
        this.map.setMinZoom(2);
        this.map.setMaxBounds([
          [-70, -178],
          [82, 178]
        ]);
        this.defaultCenter = (this.stData && this.stData.defaultCenter) || [28, 22];
        this.defaultZoom = (this.stData && this.stData.defaultZoom) || 2.25;
      } else {
        this.map.setMinZoom(3);
        this.map.setMaxBounds([
          [-5, 28],
          [70, 166]
        ]);
        this.defaultCenter = [36.5, 105.0];
        this.defaultZoom = 4.25;
      }
      this._safeMoveTo(this.defaultCenter, this.defaultZoom, 0.7);
    }

    _prepareTerritoryCache() {
      const st = this.stData;
      this.cachedTerritories = [];
      if (!st || !st.territorySnapshots) return;
      this.cachedTerritories = st.territorySnapshots.map((t) => ({
        raw: t,
        smoothLatLngs: smoothClosedPolygonLatLng(t.polygon, 1)
      }));
    }

    setBasemap(key) {
      if (!this.basemaps[key] || key === this.activeBasemapKey) return;
      const oldLayer = this.basemaps[this.activeBasemapKey];
      if (oldLayer && this.map.hasLayer(oldLayer)) {
        this.map.removeLayer(oldLayer);
      }
      this.activeBasemapKey = key;
      this.basemaps[key].addTo(this.map);
      this.basemaps[key].bringToBack();

      // 高德中文标准图自带完整中文标注；其余地形/卫星/地貌晕渲模式全部叠加高德纯中文注记层
      if (key === "zh_map") {
        if (this.map.hasLayer(this.refOverlayLayer)) {
          this.map.removeLayer(this.refOverlayLayer);
        }
      } else {
        if (this.showRefLabels && !this.map.hasLayer(this.refOverlayLayer)) {
          this.refOverlayLayer.addTo(this.map);
        }
      }
    }

    toggleTerritories() {
      this.showTerritories = !this.showTerritories;
      if (this.showTerritories) {
        this.territoryLayer.addTo(this.map);
        this.territoryLabelLayer.addTo(this.map);
      } else {
        this.map.removeLayer(this.territoryLayer);
        this.map.removeLayer(this.territoryLabelLayer);
      }
      return this.showTerritories;
    }

    setYear(year) {
      this.currentYear = year;
      if (!this.stData) return;

      const rounded = Math.round(year);
      if (this.lastRenderedYear === null || Math.abs(rounded - this.lastRenderedYear) >= 1) {
        this.lastRenderedYear = rounded;
        this._redrawTerritoriesForYear(rounded);
      }
    }

    _redrawTerritoriesForYear(year) {
      this.territoryLayer.clearLayers();
      this.territoryLabelLayer.clearLayers();

      const fade = 18;
      this.cachedTerritories.forEach(({ raw: t, smoothLatLngs }) => {
        let alpha = 0;
        if (year >= t.startYear && year <= t.endYear) {
          alpha = 1;
        } else if (year >= t.startYear - fade && year < t.startYear) {
          alpha = (year - (t.startYear - fade)) / fade;
        } else if (year > t.endYear && year <= t.endYear + fade) {
          alpha = 1 - (year - t.endYear) / fade;
        }
        if (alpha <= 0.05) return;

        const poly = L.polygon(smoothLatLngs, {
          pane: "territoryPane",
          color: t.color,
          weight: 2.4,
          opacity: 0.9 * alpha,
          fillColor: t.color,
          fillOpacity: 0.28 * alpha,
          dashArray: "6 4",
          lineJoin: "round"
        });

        poly.bindTooltip(
          `<strong>${t.name}</strong><br/><span style="opacity:0.85;">${formatYearRange(t.startYear, t.endYear)}</span>`,
          { sticky: true, direction: "top", className: "real-map-tooltip" }
        );

        poly.on("mouseover", () => {
          poly.setStyle({ fillOpacity: Math.min(0.48, 0.42 * alpha), weight: 3.4 });
        });
        poly.on("mouseout", () => {
          poly.setStyle({ fillOpacity: 0.28 * alpha, weight: 2.4 });
        });

        poly.addTo(this.territoryLayer);

        // 政权疆域浮标名称
        if (t.labelPos && alpha > 0.22) {
          const [lon, lat] = t.labelPos;
          const icon = L.divIcon({
            className: "real-faction-badge-wrap",
            html: `<div class="real-faction-badge" style="border-color:${t.color};opacity:${Math.min(0.96, alpha).toFixed(2)};"><span class="faction-dot" style="background:${t.color};"></span>${t.name}</div>`,
            iconSize: [0, 0]
          });
          L.marker([lat, lon], {
            icon,
            pane: "markerPaneCustom",
            interactive: false
          }).addTo(this.territoryLabelLayer);
        }
      });
    }

    _safeMoveTo(center, zoom, duration) {
      if (!this.map) return;
      const isVisible = this.container && this.container.clientWidth > 20 && this.container.clientHeight > 20;
      if (isVisible) {
        this.map.flyTo(center, zoom, {
          duration: duration || 0.85,
          easeLinearity: 0.25
        });
      } else {
        this._pendingView = { center, zoom };
        this.map.setView(center, zoom, { animate: false });
      }
    }

    setChapter(chapter) {
      const cfg = (chapter && chapter.mapConfig) || {};
      if (cfg.centerLonLat) {
        this.defaultCenter = [cfg.centerLonLat[1], cfg.centerLonLat[0]];
        this.defaultZoom = zoomDistToLeafletZoom(cfg.zoomDist, this.scope);
      } else if (this.scope === "world") {
        this.defaultCenter = [28.0, 22.0];
        this.defaultZoom = 2.25;
      } else {
        this.defaultCenter = [36.5, 105.0];
        this.defaultZoom = 4.25;
      }

      this._safeMoveTo(this.defaultCenter, this.defaultZoom, 0.9);

      this.routeLayer.clearLayers();
      this.markerLayer.clearLayers();

      // 绘制真实经纬度行军/迁徙/商贸/航海路线（静态沉稳，无闪烁移动光点）
      (cfg.routes || []).forEach((route) => {
        const rawPts = route.lonLats || [];
        if (rawPts.length < 2) return;
        const color = hexNumToCss(route.color);
        const curveLatLngs = interpolatePolylineLatLng(rawPts, 14);

        L.polyline(curveLatLngs, {
          pane: "routePane",
          color: "#11161d",
          weight: 5.5,
          opacity: 0.48
        }).addTo(this.routeLayer);

        L.polyline(curveLatLngs, {
          pane: "routePane",
          color: color,
          weight: 3.0,
          opacity: 0.92
        })
          .bindTooltip(`🚩 ${route.name}`, { sticky: true, className: "real-map-tooltip" })
          .addTo(this.routeLayer);
      });

      // 绘制沉稳清晰的历史地标（无闪烁圆环）
      (cfg.markers || []).forEach((mk) => {
        if (!mk.lonLat) return;
        const [lon, lat] = mk.lonLat;
        const color = hexNumToCss(mk.color);

        const pinIcon = L.divIcon({
          className: "real-pin-wrap",
          html: `
            <div class="real-pin-anchor">
              <span class="real-pin-dot" style="background:${color};"></span>
              <span class="real-pin-label">${mk.name}</span>
            </div>`,
          iconSize: [0, 0]
        });

        const marker = L.marker([lat, lon], {
          icon: pinIcon,
          pane: "markerPaneCustom"
        }).addTo(this.markerLayer);

        marker.on("click", () => {
          this.focusLonLat(lon, lat, 8.2);
        });
      });
    }

    focusLonLat(lon, lat, zoomDist) {
      const curZoom = Number.isFinite(this.map.getZoom()) ? this.map.getZoom() : this.defaultZoom;
      const targetZoom = Math.max(curZoom, zoomDistToLeafletZoom(zoomDist || 8.6, this.scope));
      this._safeMoveTo([lat, lon], Math.min(7.5, targetZoom), 0.85);
    }

    focusLocation(lonOrX, latOrZ) {
      if (Math.abs(lonOrX) > 25) {
        this.focusLonLat(lonOrX, latOrZ);
      } else {
        this.focusLonLat(105.0, 36.5);
      }
    }

    resetView() {
      this._safeMoveTo(this.defaultCenter, this.defaultZoom, 0.7);
    }

    toggleAutoOrbit() {
      return this.toggleTerritories();
    }

    resize() {
      if (!this.map) return;
      this.map.invalidateSize({ animate: false });
      if (this._pendingView && this.container && this.container.clientWidth > 20) {
        const { center, zoom } = this._pendingView;
        this._pendingView = null;
        this.map.setView(center, zoom, { animate: false });
      }
    }
  }

  window.HistoricalAtlasRealMap = HistoricalAtlasRealMap;
})();
