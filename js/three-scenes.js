// Three.js 真实地理三维历史沙盘引擎：
// 1) HistoricalAtlas3D —— 基于 Natural Earth 真实欧亚大陆 GeoJSON（海岸线、现代国界、真实水系湖泊）
//    - 将 2048×1024 高清 Canvas 实时绘制的真实地理纹理贴合至带真实高原起伏（青藏高原、帕米尔、天山、阿尔泰、蒙古高原、大兴安岭）的 3D 地形网格
//    - 随年份实时叠加各历史朝代、周边古国与少数民族政权的【真实经纬度疆域多边形】与醒目浮标名称
//    - 实时渲染真实经纬度的长城线、随历史气候冷暖南北微移的 400mm 等降水量线、动态行军/迁徙/航海光粒路线
// 2) ArtifactStage3D  —— 每章专属可拖拽 3D 文物/图腾陈列台

(function () {
  const GEO_BOUNDS = { lonMin: 48, lonMax: 148, latMin: 8, latMax: 58 };
  const MAP_W = 20;
  const MAP_H = 10;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // 真实经纬度 [lon, lat] -> 3D 世界平面坐标 (x, z)
  function lonLatToXZ(lon, lat) {
    const u = (lon - GEO_BOUNDS.lonMin) / (GEO_BOUNDS.lonMax - GEO_BOUNDS.lonMin);
    const v = (GEO_BOUNDS.latMax - lat) / (GEO_BOUNDS.latMax - GEO_BOUNDS.latMin);
    return [(u - 0.5) * MAP_W, (v - 0.5) * MAP_H];
  }

  // 3D 世界坐标 (x, z) -> 经纬度 [lon, lat]
  function xzToLonLat(x, z) {
    const u = x / MAP_W + 0.5;
    const v = z / MAP_H + 0.5;
    return [
      GEO_BOUNDS.lonMin + u * (GEO_BOUNDS.lonMax - GEO_BOUNDS.lonMin),
      GEO_BOUNDS.latMax - v * (GEO_BOUNDS.latMax - GEO_BOUNDS.latMin)
    ];
  }

  // 基于真实地理经纬度的高程模型（青藏高原、天山/阿尔泰、蒙古高原、云贵/黄土高原、大兴安岭）
  function getElevationLonLat(lon, lat) {
    let h = 0.04;
    // 青藏高原（78E-102E, 27N-38N）
    const dTibet = Math.hypot((lon - 89.5) / 12.5, (lat - 32.8) / 5.4);
    if (dTibet < 1.28) {
      h += Math.pow(Math.max(0, 1.28 - dTibet), 1.65) * 1.15;
    }
    // 帕米尔与天山（72E-92E, 38N-44N）
    const dTianshan = Math.hypot((lon - 80.0) / 10.5, (lat - 41.8) / 3.2);
    if (dTianshan < 1.15) {
      h += Math.pow(Math.max(0, 1.15 - dTianshan), 1.6) * 0.56;
    }
    // 阿尔泰山与萨彦岭（84E-96E, 46N-52N）
    const dAltai = Math.hypot((lon - 90.0) / 7.5, (lat - 49.0) / 3.4);
    if (dAltai < 1.15) {
      h += Math.pow(Math.max(0, 1.15 - dAltai), 1.5) * 0.48;
    }
    // 蒙古高原（95E-116E, 43N-51N）
    const dMongolia = Math.hypot((lon - 104.0) / 13.0, (lat - 47.0) / 4.8);
    if (dMongolia < 1.15) {
      h += Math.pow(Math.max(0, 1.15 - dMongolia), 1.4) * 0.28;
    }
    // 黄土高原与秦岭（103E-112E, 34N-40N）
    const dLoess = Math.hypot((lon - 107.8) / 6.0, (lat - 36.8) / 3.4);
    if (dLoess < 1.05) {
      h += (1.05 - dLoess) * 0.22;
    }
    // 云贵高原（99E-107E, 23N-29N）
    const dYungui = Math.hypot((lon - 102.5) / 5.5, (lat - 26.2) / 3.6);
    if (dYungui < 1.05) {
      h += (1.05 - dYungui) * 0.24;
    }
    // 大兴安岭与长白山（119E-130E, 41N-52N）
    const dNE = Math.hypot((lon - 123.5) / 6.5, (lat - 46.8) / 5.5);
    if (dNE < 1.1) {
      h += (1.1 - dNE) * 0.22;
    }
    return h;
  }

  function getTerrainHeightXZ(x, z) {
    const [lon, lat] = xzToLonLat(x, z);
    return getElevationLonLat(lon, lat);
  }

  class HistoricalAtlas3D {
    constructor(container, labelOverlay) {
      this.container = container;
      this.labelOverlay = labelOverlay;
      this.width = container.clientWidth || 640;
      this.height = container.clientHeight || 480;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x0f1722);
      this.scene.fog = new THREE.FogExp2(0x0f1722, 0.018);

      this.camera = new THREE.PerspectiveCamera(40, this.width / this.height, 0.1, 120);
      this.camera.position.set(1.2, 11.8, 10.6);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.container.appendChild(this.renderer.domElement);

      this.targetLookAt = new THREE.Vector3(1.2, 0, -0.4);
      this.currentLookAt = new THREE.Vector3(1.2, 0, -0.4);
      this.targetCamPos = new THREE.Vector3(1.2, 11.8, 10.6);
      this.userYaw = 0;
      this.userPitch = 0;
      this.userZoom = 1;
      this.isDragging = false;
      this.prevMouse = { x: 0, y: 0 };
      this.autoOrbit = false; // 真实地图默认稳定视角，便于精确对照地理范围；用户可随时拖拽或开启环游
      this.clock = new THREE.Clock();

      this.routeGroup = new THREE.Group();
      this.markerGroup = new THREE.Group();
      this.pulseGroup = new THREE.Group();
      this.scene.add(this.routeGroup);
      this.scene.add(this.markerGroup);
      this.scene.add(this.pulseGroup);

      this.animatedRoutes = [];
      this.activeMarkers = [];
      this.territoryLabels = [];
      this.focusPulses = [];
      this.currentYear = -209;
      this.lastRenderedYear = null;
      this.targetClimateShiftLat = 0;
      this.currentClimateShiftLat = 0;
      this.showModernBorders = true;

      // 高清 2048x1024 真实地图动态 Canvas 纹理
      this.texW = 2048;
      this.texH = 1024;
      this.baseCanvas = document.createElement("canvas");
      this.baseCanvas.width = this.texW;
      this.baseCanvas.height = this.texH;
      this.mapCanvas = document.createElement("canvas");
      this.mapCanvas.width = this.texW;
      this.mapCanvas.height = this.texH;
      this.mapCtx = this.mapCanvas.getContext("2d");

      this._setupLights();
      this._renderRealBasemapToCache();
      this._buildTerrainMesh();
      this._buildGreatWallAndClimateLine();
      this._buildStarField();
      this._bindEvents();
      this.setYear(-209);
      this._animate();
    }

    _lonLatToCanvas(lon, lat) {
      const u = (lon - GEO_BOUNDS.lonMin) / (GEO_BOUNDS.lonMax - GEO_BOUNDS.lonMin);
      const v = (GEO_BOUNDS.latMax - lat) / (GEO_BOUNDS.latMax - GEO_BOUNDS.latMin);
      return [u * this.texW, v * this.texH];
    }

    _setupLights() {
      this.scene.add(new THREE.AmbientLight(0xf2ece1, 0.92));
      const sun = new THREE.DirectionalLight(0xfff0d4, 0.65);
      sun.position.set(8, 18, 9);
      this.scene.add(sun);
      const cool = new THREE.DirectionalLight(0x7aa5cc, 0.32);
      cool.position.set(-10, 10, -8);
      this.scene.add(cool);
    }

    // 预渲染真实 Natural Earth 欧亚海岸线、陆地、地形晕渲、河流水系、湖泊与现代国界参考线
    _renderRealBasemapToCache() {
      const ctx = this.baseCanvas.getContext("2d");
      const W = this.texW;
      const H = this.texH;
      const geo = window.REAL_GEO_BASEMAP;

      // 1. 深邃典雅的海洋底色（古地图靛蓝渐变）
      const seaGrad = ctx.createLinearGradient(0, 0, 0, H);
      seaGrad.addColorStop(0, "#122436");
      seaGrad.addColorStop(0.55, "#152b40");
      seaGrad.addColorStop(1, "#102234");
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. 经纬网格线（每 10 度一条）
      ctx.strokeStyle = "rgba(186, 212, 232, 0.12)";
      ctx.lineWidth = 1;
      for (let lon = 50; lon <= 140; lon += 10) {
        const [x] = this._lonLatToCanvas(lon, 30);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let lat = 10; lat <= 50; lat += 10) {
        const [, y] = this._lonLatToCanvas(100, lat);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      if (!geo || !geo.countries) return;

      // 3. 绘制真实陆地多边形（自然暖羊皮纸与植被微质感）
      ctx.save();
      geo.countries.forEach((c) => {
        const isChina = c.e === "China" || c.e === "Taiwan";
        ctx.fillStyle = isChina ? "#4a5343" : "#3a423b";
        ctx.strokeStyle = isChina ? "rgba(232, 206, 152, 0.34)" : "rgba(195, 204, 196, 0.22)";
        ctx.lineWidth = isChina ? 1.5 : 1.0;

        c.p.forEach((ring) => {
          if (ring.length < 3) return;
          ctx.beginPath();
          ring.forEach(([lon, lat], idx) => {
            const [px, py] = this._lonLatToCanvas(lon, lat);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      });
      ctx.restore();

      // 4. 在陆地范围内叠加真实自然地貌色彩晕染（沙漠戈壁、青藏雪域、蒙古草原、华北江南绿野）
      ctx.save();
      ctx.globalCompositeOperation = "source-atop";
      const paintBiome = (lon, lat, rx, ry, innerCol, outerCol) => {
        const [cx, cy] = this._lonLatToCanvas(lon, lat);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
        g.addColorStop(0, innerCol);
        g.addColorStop(1, outerCol);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      // 青藏高原雪域高地
      paintBiome(88.5, 33.2, 290, 150, "rgba(194, 184, 162, 0.56)", "rgba(194, 184, 162, 0)");
      // 塔克拉玛干与河西戈壁沙漠
      paintBiome(85.0, 40.5, 270, 115, "rgba(176, 142, 92, 0.52)", "rgba(176, 142, 92, 0)");
      // 蒙古草原
      paintBiome(104.5, 46.8, 340, 140, "rgba(148, 138, 86, 0.42)", "rgba(148, 138, 86, 0)");
      // 华北与江南绿洲农耕带
      paintBiome(114.5, 31.5, 290, 210, "rgba(86, 128, 92, 0.42)", "rgba(86, 128, 92, 0)");
      // 东北白山黑水林海
      paintBiome(127.0, 46.0, 220, 160, "rgba(68, 110, 84, 0.44)", "rgba(68, 110, 84, 0)");
      ctx.restore();

      // 5. 真实主要河流水系（黄河、长江、黑龙江、塔里木河、阿姆河、锡尔河、印度河等）
      if (geo.rivers) {
        ctx.strokeStyle = "rgba(92, 168, 214, 0.62)";
        ctx.lineWidth = 2.0;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        geo.rivers.forEach((line) => {
          if (line.length < 2) return;
          ctx.beginPath();
          line.forEach(([lon, lat], idx) => {
            const [px, py] = this._lonLatToCanvas(lon, lat);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        });
      }

      // 6. 真实主要湖泊（里海、咸海、贝加尔湖、青海湖、巴尔喀什湖等）
      if (geo.lakes) {
        ctx.fillStyle = "#193954";
        ctx.strokeStyle = "rgba(128, 190, 226, 0.55)";
        ctx.lineWidth = 1.2;
        geo.lakes.forEach((ring) => {
          if (ring.length < 3) return;
          ctx.beginPath();
          ring.forEach(([lon, lat], idx) => {
            const [px, py] = this._lonLatToCanvas(lon, lat);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      }

      // 7. 清晰描边海岸线与微妙的现代地理参照字样（帮助读者立刻认出真实地理位置）
      ctx.strokeStyle = "rgba(220, 212, 194, 0.36)";
      ctx.lineWidth = 1.3;
      geo.countries.forEach((c) => {
        c.p.forEach((ring) => {
          if (ring.length < 3) return;
          ctx.beginPath();
          ring.forEach(([lon, lat], idx) => {
            const [px, py] = this._lonLatToCanvas(lon, lat);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.stroke();
        });
      });

      // 地理山海淡色标注（真实地理坐标）
      const geoHints = [
        ["蒙古高原", 103.5, 48.2],
        ["青藏高原", 87.5, 33.0],
        ["塔里木盆地", 83.0, 39.5],
        ["阿尔泰山", 89.0, 48.6],
        ["东北平原", 125.0, 45.2],
        ["渤海", 119.5, 38.6],
        ["东海", 125.0, 29.0],
        ["南海", 115.0, 15.5],
        ["日本海", 135.0, 40.5],
        ["印度洋/孟加拉湾", 89.0, 15.5],
        ["贝加尔湖", 108.0, 53.6],
        ["里海", 51.5, 41.5]
      ];
      ctx.font = '600 18px "Microsoft YaHei", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(218, 228, 236, 0.32)";
      geoHints.forEach(([txt, lon, lat]) => {
        const [px, py] = this._lonLatToCanvas(lon, lat);
        ctx.fillText(txt, px, py);
      });
    }

    // 根据当前历史年份，把活跃的历史朝代/少数民族疆域多边形实时叠加绘制到高清地图纹理上
    _redrawTerritoriesForYear(year) {
      const ctx = this.mapCtx;
      ctx.clearRect(0, 0, this.texW, this.texH);
      ctx.drawImage(this.baseCanvas, 0, 0);

      const st = window.SPACETIME_DATA;
      const activeTerritories = [];

      if (st && st.territorySnapshots) {
        st.territorySnapshots.forEach((t) => {
          // 边界 18 年柔和平滑过渡
          const fade = 18;
          let alpha = 0;
          if (year >= t.startYear && year <= t.endYear) {
            alpha = 1;
          } else if (year >= t.startYear - fade && year < t.startYear) {
            alpha = (year - (t.startYear - fade)) / fade;
          } else if (year > t.endYear && year <= t.endYear + fade) {
            alpha = 1 - (year - t.endYear) / fade;
          }
          if (alpha <= 0.04) return;

          activeTerritories.push({ territory: t, alpha });

          // 绘制带平滑边界的真实疆域范围
          ctx.save();
          ctx.beginPath();
          t.polygon.forEach(([lon, lat], idx) => {
            const [px, py] = this._lonLatToCanvas(lon, lat);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();

          // 半透明疆域填色
          ctx.globalAlpha = 0.34 * alpha;
          ctx.fillStyle = t.color;
          ctx.fill();

          // 疆域柔和外发光与清晰虚实边界线
          ctx.globalAlpha = 0.88 * alpha;
          ctx.strokeStyle = t.color;
          ctx.lineWidth = 4.2;
          ctx.lineJoin = "round";
          ctx.stroke();

          ctx.globalAlpha = 0.72 * alpha;
          ctx.strokeStyle = "#fff5dc";
          ctx.lineWidth = 1.4;
          ctx.setLineDash([8, 6]);
          ctx.stroke();
          ctx.restore();
        });
      }

      if (this.mapTexture) {
        this.mapTexture.needsUpdate = true;
      }

      // 更新三维浮动的政权范围名称标签
      this._syncTerritoryDomLabels(activeTerritories);
    }

    _syncTerritoryDomLabels(activeList) {
      if (!this.labelOverlay) return;
      this.territoryLabels.forEach((item) => {
        if (item.el && item.el.parentNode) item.el.parentNode.removeChild(item.el);
      });
      this.territoryLabels = [];

      activeList.forEach(({ territory, alpha }) => {
        const el = document.createElement("div");
        el.className = "atlas-faction-label";
        el.style.borderColor = territory.color;
        el.innerHTML = `<span class="faction-dot" style="background:${territory.color}"></span>${territory.name}`;
        this.labelOverlay.appendChild(el);

        const [lon, lat] = territory.labelPos;
        const [x, z] = lonLatToXZ(lon, lat);
        const y = getElevationLonLat(lon, lat) + 0.38;
        this.territoryLabels.push({
          el,
          alpha,
          worldPos: new THREE.Vector3(x, y, z)
        });
      });
    }

    _buildTerrainMesh() {
      this.mapTexture = new THREE.CanvasTexture(this.mapCanvas);
      this.mapTexture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      this.mapTexture.minFilter = THREE.LinearFilter;
      this.mapTexture.magFilter = THREE.LinearFilter;

      const segX = 128;
      const segZ = 72;
      const geo = new THREE.PlaneGeometry(MAP_W, MAP_H, segX, segZ);
      geo.rotateX(-Math.PI / 2);

      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        pos.setY(i, getTerrainHeightXZ(x, z));
      }
      geo.computeVertexNormals();

      const mat = new THREE.MeshStandardMaterial({
        map: this.mapTexture,
        roughness: 0.86,
        metalness: 0.06
      });
      this.terrainMesh = new THREE.Mesh(geo, mat);
      this.scene.add(this.terrainMesh);

      // 沙盘古木边框底座
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(MAP_W + 0.45, 0.55, MAP_H + 0.45),
        new THREE.MeshStandardMaterial({ color: 0x221a14, roughness: 0.85 })
      );
      base.position.y = -0.32;
      this.scene.add(base);
    }

    _buildGreatWallAndClimateLine() {
      // 真实经纬度长城线（嘉峪关 → 宁夏 → 阴山/鄂尔多斯 → 大同 → 居庸关 → 山海关 → 辽东）
      const wallLonLats = [
        [98.2, 39.8],
        [102.5, 38.6],
        [106.5, 39.2],
        [109.8, 40.6],
        [113.3, 40.2],
        [116.2, 40.4],
        [119.7, 40.0],
        [123.8, 41.3]
      ];
      const wallPts = wallLonLats.map(([lon, lat]) => {
        const [x, z] = lonLatToXZ(lon, lat);
        return new THREE.Vector3(x, getElevationLonLat(lon, lat) + 0.06, z);
      });
      const wallCurve = new THREE.CatmullRomCurve3(wallPts);
      const wallTube = new THREE.TubeGeometry(wallCurve, 64, 0.036, 6, false);
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0xf0c96e,
        emissive: 0x6b4714,
        roughness: 0.45
      });
      this.scene.add(new THREE.Mesh(wallTube, wallMat));

      wallPts.forEach((pt) => {
        const tower = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.14, 0.1),
          new THREE.MeshStandardMaterial({ color: 0xf4dca0, roughness: 0.55 })
        );
        tower.position.set(pt.x, pt.y + 0.05, pt.z);
        this.scene.add(tower);
      });

      // 真实 400mm 等降水量气候线（大兴安岭西麓 → 张家口 → 兰州 → 拉萨附近，随冷暖周期南北偏移）
      this.climateBaseLonLats = [
        [122.5, 48.0],
        [119.5, 43.5],
        [114.8, 40.8],
        [109.5, 39.2],
        [103.8, 36.1],
        [97.5, 32.5],
        [91.1, 29.6]
      ];
      const climatePts = this.climateBaseLonLats.map(([lon, lat]) => {
        const [x, z] = lonLatToXZ(lon, lat);
        return new THREE.Vector3(x, getElevationLonLat(lon, lat) + 0.11, z);
      });
      const climateGeo = new THREE.BufferGeometry().setFromPoints(climatePts);
      const climateMat = new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.85
      });
      this.climateLine = new THREE.Line(climateGeo, climateMat);
      this.scene.add(this.climateLine);
    }

    _buildStarField() {
      const count = 220;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 48;
        positions[i * 3 + 1] = Math.random() * 14 + 3;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      this.stars = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0xf4dca4, size: 0.08, transparent: true, opacity: 0.55 })
      );
      this.scene.add(this.stars);
    }

    // 核心时空接口：推进年份并重绘真实疆域版图与气候线
    setYear(year) {
      this.currentYear = year;
      const st = window.SPACETIME_DATA;
      if (!st) return;

      const epoch =
        st.climateEpochs.find((e) => year >= e.start && year <= e.end) || st.climateEpochs[0];
      if (epoch) {
        this.targetClimateShiftLat = epoch.shiftLat || 0;
      }

      const rounded = Math.round(year);
      if (this.lastRenderedYear === null || Math.abs(rounded - this.lastRenderedYear) >= 1) {
        this.lastRenderedYear = rounded;
        this._redrawTerritoriesForYear(rounded);
      }
    }

    // 真实经纬度聚焦飞跃 + 脉冲光波
    focusLonLat(lon, lat, zoomDist) {
      const [x, z] = lonLatToXZ(lon, lat);
      const y = getElevationLonLat(lon, lat);
      this.targetLookAt.set(x, y * 0.35, z);
      const dist = zoomDist || 8.6;
      this.targetCamPos.set(x, dist * 1.12, z + dist * 0.88);
      this.userYaw = 0;
      this.userPitch = 0;
      this.userZoom = 1;

      const ringGeo = new THREE.RingGeometry(0.14, 0.28, 36);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffdf7d,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95
      });
      const mesh = new THREE.Mesh(ringGeo, ringMat);
      mesh.position.set(x, y + 0.16, z);
      this.pulseGroup.add(mesh);
      this.focusPulses.push({ mesh, age: 0, maxAge: 1.8 });
    }

    // 兼容旧接口签名
    focusLocation(lonOrX, latOrZ) {
      if (Math.abs(lonOrX) > 25) {
        this.focusLonLat(lonOrX, latOrZ);
      } else {
        const [lon, lat] = xzToLonLat(lonOrX, latOrZ);
        this.focusLonLat(lon, lat);
      }
    }

    setChapter(chapter) {
      const cfg = chapter.mapConfig || {};
      if (cfg.centerLonLat) {
        const [cx, cz] = lonLatToXZ(cfg.centerLonLat[0], cfg.centerLonLat[1]);
        const d = cfg.zoomDist || 9.5;
        this.targetLookAt.set(cx, 0.1, cz);
        this.targetCamPos.set(cx, d * 1.15, cz + d * 0.88);
      } else {
        const [cx, cz] = lonLatToXZ(104, 36);
        this.targetLookAt.set(cx, 0.1, cz);
        this.targetCamPos.set(cx, 11.4, cz + 9.2);
      }
      this.userYaw = 0;
      this.userPitch = 0;
      this.userZoom = 1;

      while (this.routeGroup.children.length > 0) {
        this.routeGroup.remove(this.routeGroup.children[0]);
      }
      while (this.markerGroup.children.length > 0) {
        this.markerGroup.remove(this.markerGroup.children[0]);
      }
      this.animatedRoutes = [];
      this.activeMarkers.forEach((mk) => {
        if (mk.el && mk.el.parentNode) mk.el.parentNode.removeChild(mk.el);
      });
      this.activeMarkers = [];

      // 构建真实经纬度行军/迁徙/商贸/航海路线
      (cfg.routes || []).forEach((route) => {
        const rawPts = route.lonLats || [];
        if (rawPts.length < 2) return;
        const vecPts = rawPts.map(([lon, lat]) => {
          const [x, z] = lonLatToXZ(lon, lat);
          return new THREE.Vector3(x, getElevationLonLat(lon, lat) + 0.14, z);
        });
        const curve = new THREE.CatmullRomCurve3(vecPts);
        const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.042, 8, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: route.color,
          transparent: true,
          opacity: 0.9
        });
        this.routeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

        const runners = [];
        for (let i = 0; i < 4; i++) {
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.085, 10, 10),
            new THREE.MeshBasicMaterial({ color: 0xfff7dc })
          );
          this.routeGroup.add(orb);
          runners.push({ mesh: orb, offset: i / 4 });
        }
        this.animatedRoutes.push({ curve, runners, speed: 0.15 });
      });

      // 构建真实经纬度三维地标光柱
      (cfg.markers || []).forEach((mk) => {
        if (!mk.lonLat) return;
        const [lon, lat] = mk.lonLat;
        const [x, z] = lonLatToXZ(lon, lat);
        const yBase = getElevationLonLat(lon, lat);

        const pinGroup = new THREE.Group();
        pinGroup.position.set(x, yBase, z);

        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, 0.56, 8),
          new THREE.MeshBasicMaterial({ color: mk.color, transparent: true, opacity: 0.9 })
        );
        pillar.position.y = 0.28;
        pinGroup.add(pillar);

        const crown = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.11, 0),
          new THREE.MeshStandardMaterial({
            color: mk.color,
            emissive: mk.color,
            emissiveIntensity: 0.5,
            roughness: 0.3
          })
        );
        crown.position.y = 0.62;
        pinGroup.add(crown);

        const pulseRing = new THREE.Mesh(
          new THREE.RingGeometry(0.09, 0.17, 24),
          new THREE.MeshBasicMaterial({
            color: mk.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.72
          })
        );
        pulseRing.rotation.x = -Math.PI / 2;
        pulseRing.position.y = 0.04;
        pinGroup.add(pulseRing);

        this.markerGroup.add(pinGroup);

        let el = null;
        if (this.labelOverlay) {
          el = document.createElement("div");
          el.className = "atlas-pin-label";
          el.textContent = mk.name;
          this.labelOverlay.appendChild(el);
        }

        this.activeMarkers.push({
          worldPos: new THREE.Vector3(x, yBase + 0.78, z),
          crown,
          pulseRing,
          el
        });
      });
    }

    resetView() {
      this.userYaw = 0;
      this.userPitch = 0;
      this.userZoom = 1;
    }

    toggleAutoOrbit() {
      this.autoOrbit = !this.autoOrbit;
      return this.autoOrbit;
    }

    _bindEvents() {
      const dom = this.renderer.domElement;
      dom.addEventListener("pointerdown", (e) => {
        this.isDragging = true;
        this.prevMouse = { x: e.clientX, y: e.clientY };
        dom.style.cursor = "grabbing";
      });
      window.addEventListener("pointerup", () => {
        this.isDragging = false;
        dom.style.cursor = "grab";
      });
      window.addEventListener("pointermove", (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.prevMouse.x;
        const dy = e.clientY - this.prevMouse.y;
        this.prevMouse = { x: e.clientX, y: e.clientY };
        this.userYaw -= dx * 0.006;
        this.userPitch = Math.max(-0.35, Math.min(0.45, this.userPitch + dy * 0.005));
      });
      dom.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          this.userZoom = Math.max(0.55, Math.min(1.55, this.userZoom + e.deltaY * 0.0008));
        },
        { passive: false }
      );
      window.addEventListener("resize", () => this.resize());
    }

    resize() {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w <= 0 || h <= 0) return;
      this.width = w;
      this.height = h;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    }

    _animate() {
      requestAnimationFrame(() => this._animate());
      const dt = Math.min(0.05, this.clock.getDelta());
      const t = this.clock.elapsedTime;

      if (this.autoOrbit && !this.isDragging) {
        this.userYaw += 0.0011;
      }

      const offset = this.targetCamPos.clone().sub(this.targetLookAt);
      const radiusXZ = Math.hypot(offset.x, offset.z) * this.userZoom;
      const baseAngle = Math.atan2(offset.x, offset.z);
      const finalAngle = baseAngle + this.userYaw;
      const desiredPos = new THREE.Vector3(
        this.targetLookAt.x + Math.sin(finalAngle) * radiusXZ,
        Math.max(4.2, (this.targetLookAt.y + offset.y * this.userZoom) * (1 + this.userPitch)),
        this.targetLookAt.z + Math.cos(finalAngle) * radiusXZ
      );

      this.camera.position.lerp(desiredPos, 0.07);
      this.currentLookAt.lerp(this.targetLookAt, 0.075);
      this.camera.lookAt(this.currentLookAt);

      // 400mm 气候线随冷暖期南北微移
      if (this.climateLine && this.climateBaseLonLats) {
        this.currentClimateShiftLat = lerp(this.currentClimateShiftLat, this.targetClimateShiftLat, 0.08);
        const posAttr = this.climateLine.geometry.attributes.position;
        this.climateBaseLonLats.forEach(([lon, baseLat], idx) => {
          const lat = baseLat + this.currentClimateShiftLat;
          const [x, z] = lonLatToXZ(lon, lat);
          const y = getElevationLonLat(lon, lat) + 0.11;
          posAttr.setXYZ(idx, x, y, z);
        });
        posAttr.needsUpdate = true;
      }

      // 动态路线光粒
      this.animatedRoutes.forEach((item) => {
        item.runners.forEach((r) => {
          const u = (t * item.speed + r.offset) % 1;
          r.mesh.position.copy(item.curve.getPointAt(u));
        });
      });

      // 时空聚焦脉冲光波
      for (let i = this.focusPulses.length - 1; i >= 0; i--) {
        const p = this.focusPulses[i];
        p.age += dt;
        const ratio = p.age / p.maxAge;
        if (ratio >= 1) {
          this.pulseGroup.remove(p.mesh);
          this.focusPulses.splice(i, 1);
        } else {
          const sc = 1 + ratio * 6.0;
          p.mesh.scale.set(sc, sc, 1);
          p.mesh.material.opacity = (1 - ratio) * 0.9;
        }
      }

      const projected = new THREE.Vector3();

      // 投射地标标签
      this.activeMarkers.forEach((mk, idx) => {
        mk.crown.rotation.y = t * 1.6 + idx;
        const pulse = 1 + Math.sin(t * 3 + idx) * 0.25;
        mk.pulseRing.scale.set(pulse, pulse, 1);

        if (mk.el) {
          projected.copy(mk.worldPos).project(this.camera);
          const visible =
            projected.z < 1 && projected.x > -0.94 && projected.x < 0.94 && projected.y > -0.94 && projected.y < 0.94;
          if (visible) {
            const sx = (projected.x * 0.5 + 0.5) * this.width;
            const sy = (-projected.y * 0.5 + 0.5) * this.height;
            mk.el.style.opacity = "1";
            mk.el.style.transform = `translate(-50%, -100%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
          } else {
            mk.el.style.opacity = "0";
          }
        }
      });

      // 投射当前年份各政权疆域浮标名称
      this.territoryLabels.forEach((item) => {
        if (!item.el) return;
        projected.copy(item.worldPos).project(this.camera);
        const visible =
          projected.z < 1 && projected.x > -0.92 && projected.x < 0.92 && projected.y > -0.88 && projected.y < 0.88;
        if (visible) {
          const sx = (projected.x * 0.5 + 0.5) * this.width;
          const sy = (-projected.y * 0.5 + 0.5) * this.height;
          item.el.style.opacity = String(Math.min(0.95, item.alpha * 1.1));
          item.el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
        } else {
          item.el.style.opacity = "0";
        }
      });

      if (this.stars) {
        this.stars.rotation.y = t * 0.01;
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  // 每章专属 3D 文物/图腾互动展示台
  class ArtifactStage3D {
    constructor(container) {
      this.container = container || null;
      this.width = (container && container.clientWidth) || 220;
      this.height = (container && container.clientHeight) || 156;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(38, this.width / this.height, 0.1, 50);
      this.camera.position.set(0, 1.25, 4.4);
      this.camera.lookAt(0, 0.1, 0);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (this.container) {
        this.container.appendChild(this.renderer.domElement);
      }

      this.scene.add(new THREE.AmbientLight(0xf6e8cf, 0.78));
      const key = new THREE.DirectionalLight(0xffdf9e, 1.35);
      key.position.set(3, 5, 4);
      this.scene.add(key);
      const back = new THREE.DirectionalLight(0x6398c2, 0.65);
      back.position.set(-4, 2, -3);
      this.scene.add(back);

      this.root = new THREE.Group();
      this.scene.add(this.root);

      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(1.18, 1.32, 0.16, 36),
        new THREE.MeshStandardMaterial({ color: 0x2a221c, metalness: 0.35, roughness: 0.6 })
      );
      ped.position.y = -1.08;
      this.scene.add(ped);

      const pedRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.22, 0.025, 10, 48),
        new THREE.MeshStandardMaterial({ color: 0xd4a44a, metalness: 0.85, roughness: 0.25 })
      );
      pedRing.rotation.x = Math.PI / 2;
      pedRing.position.y = -0.99;
      this.scene.add(pedRing);

      this.isDragging = false;
      this.prevX = 0;
      this.prevY = 0;
      this.clock = new THREE.Clock();

      this._bindEvents();
      this._animate();
    }

    setArtifact(type) {
      while (this.root.children.length > 0) {
        this.root.remove(this.root.children[0]);
      }

      const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6bc5c, metalness: 0.84, roughness: 0.22 });
      const darkGoldMat = new THREE.MeshStandardMaterial({ color: 0xb8862d, metalness: 0.78, roughness: 0.34 });
      const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x4b7060, metalness: 0.62, roughness: 0.38 });
      const patinaMat = new THREE.MeshStandardMaterial({ color: 0x35695b, metalness: 0.45, roughness: 0.48 });
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9b968a, roughness: 0.78, metalness: 0.1 });
      const jadeMat = new THREE.MeshStandardMaterial({ color: 0x9fd8c2, roughness: 0.2, metalness: 0.08 });
      const cinnabarMat = new THREE.MeshStandardMaterial({ color: 0xb02e22, roughness: 0.36, metalness: 0.2 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xd6dee6, metalness: 0.9, roughness: 0.18 });
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c301c, roughness: 0.48, metalness: 0.1 });

      const addLathe = (pts, segs, mat, yOffset = 0) => {
        const v2 = pts.map(([r, y]) => new THREE.Vector2(r, y));
        const mesh = new THREE.Mesh(new THREE.LatheGeometry(v2, segs || 36), mat);
        mesh.position.y = yOffset;
        this.root.add(mesh);
        return mesh;
      };

      if (type === "world_pyramid") {
        // 古埃及黄金顶大金字塔 + 迷你方尖碑
        const sandMat = new THREE.MeshStandardMaterial({ color: 0xd9b573, roughness: 0.62, metalness: 0.14 });
        const pyr = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.18, 4), sandMat);
        pyr.rotation.y = Math.PI / 4;
        pyr.position.set(-0.14, -0.22, 0);
        this.root.add(pyr);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.27, 4), goldMat);
        cap.rotation.y = Math.PI / 4;
        cap.position.set(-0.14, 0.24, 0);
        this.root.add(cap);
        const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.32, 4), stoneMat);
        obelisk.rotation.y = Math.PI / 4;
        obelisk.position.set(0.76, -0.14, 0.24);
        this.root.add(obelisk);
        const obCap = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 4), goldMat);
        obCap.rotation.y = Math.PI / 4;
        obCap.position.set(0.76, 0.59, 0.24);
        this.root.add(obCap);
      } else if (type === "world_column") {
        // 古希腊/罗马大理石爱奥尼柱式与山花门楣
        const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf0ece1, roughness: 0.34, metalness: 0.06 });
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.16, 0.56), marbleMat);
        base.position.y = -0.82;
        this.root.add(base);
        [-0.44, 0, 0.44].forEach((cx) => {
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.115, 1.24, 16), marbleMat);
          shaft.position.set(cx, -0.12, 0);
          this.root.add(shaft);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.28), goldMat);
          cap.position.set(cx, 0.54, 0);
          this.root.add(cap);
        });
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.14, 0.42), marbleMat);
        lintel.position.y = 0.66;
        this.root.add(lintel);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.34, 4), goldMat);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(1.25, 1, 0.45);
        roof.position.y = 0.88;
        this.root.add(roof);
      } else if (type === "world_astrolabe") {
        // 黄金黄铜浑天星盘（三轴环 + 指针 + 中央地球仪）
        const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.042, 14, 48), goldMat);
        this.root.add(r1);
        const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.032, 12, 44), darkGoldMat);
        r2.rotation.y = Math.PI / 3;
        r2.rotation.x = 0.4;
        this.root.add(r2);
        const r3 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 12, 36), bronzeMat);
        r3.rotation.x = Math.PI / 2;
        this.root.add(r3);
        const globe = new THREE.Mesh(
          new THREE.SphereGeometry(0.26, 22, 18),
          new THREE.MeshStandardMaterial({ color: 0x2c6f94, roughness: 0.32, metalness: 0.28 })
        );
        this.root.add(globe);
        const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.85, 8), goldMat);
        axis.rotation.z = 0.38;
        this.root.add(axis);
      } else if (type === "world_gear") {
        // 工业革命蒸汽飞轮与联动精密齿轮
        const buildGear = (r, teeth, mat, x, y, z) => {
          const g = new THREE.Group();
          g.position.set(x, y, z);
          const wheel = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 12, 36), mat);
          g.add(wheel);
          const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.28, r * 0.28, 0.16, 16), goldMat);
          hub.rotation.x = Math.PI / 2;
          g.add(hub);
          for (let i = 0; i < 6; i++) {
            const sp = new THREE.Mesh(new THREE.BoxGeometry(r * 1.9, 0.055, 0.07), mat);
            sp.rotation.z = (i / 6) * Math.PI;
            g.add(sp);
          }
          for (let i = 0; i < teeth; i++) {
            const a = (i / teeth) * Math.PI * 2;
            const t = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.14), mat);
            t.position.set(Math.cos(a) * (r + 0.09), Math.sin(a) * (r + 0.09), 0);
            t.rotation.z = a;
            g.add(t);
          }
          this.root.add(g);
        };
        buildGear(0.64, 14, darkGoldMat, -0.24, -0.06, 0);
        buildGear(0.38, 10, steelMat, 0.58, 0.42, 0.08);
      } else if (type === "tiger_tally") {
        // 精雕秦汉错金青铜卧虎兵符（剖作左右两半，微留中缝呈现“左半归将、右半归君”的榫卯合符结构）
        const tigerGroup = new THREE.Group();
        [-1, 1].forEach((side) => {
          const half = new THREE.Group();
          half.position.z = side * 0.032; // 中央微留剖缝，凸显一分为二“符合”特征

          // 伏卧虎躯（半侧浮雕）
          const torso = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 16), patinaMat);
          torso.scale.set(1.55, 0.72, 0.34);
          torso.position.set(-0.04, -0.08, side * 0.12);
          half.add(torso);

          // 拱起肩背与腰线
          const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), bronzeMat);
          shoulder.scale.set(1.0, 1.05, 0.56);
          shoulder.position.set(0.36, 0.06, side * 0.11);
          half.add(shoulder);

          // 昂首虎头、吻部与立耳
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 14), bronzeMat);
          head.scale.set(1.18, 0.96, 0.62);
          head.position.set(0.68, 0.24, side * 0.1);
          half.add(head);

          const snout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.16), darkGoldMat);
          snout.position.set(0.88, 0.17, side * 0.08);
          half.add(snout);

          const ear = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.14, 6), goldMat);
          ear.position.set(0.62, 0.44, side * 0.15);
          ear.rotation.z = 0.2;
          half.add(ear);

          // 伏地前后虎爪
          const frontLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.44, 12), bronzeMat);
          frontLeg.rotation.z = Math.PI / 2 - 0.18;
          frontLeg.position.set(0.54, -0.34, side * 0.14);
          half.add(frontLeg);

          const backLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.46, 12), bronzeMat);
          backLeg.rotation.z = Math.PI / 2 + 0.24;
          backLeg.position.set(-0.48, -0.32, side * 0.14);
          half.add(backLeg);

          // 向上卷曲虎尾
          const tail = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 10, 22, Math.PI * 1.1), goldMat);
          tail.position.set(-0.72, 0.12, side * 0.09);
          tail.rotation.z = 0.55;
          half.add(tail);

          // 虎身错金铭文与虎斑金线
          [-0.32, -0.1, 0.12, 0.34].forEach((tx) => {
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.28, 0.04), goldMat);
            stripe.position.set(tx, -0.02, side * 0.26);
            stripe.rotation.z = -0.18;
            half.add(stripe);
          });

          tigerGroup.add(half);
        });

        // 内部金色榫卯合符凸槽（在缝隙间若隐若现，体现“兵甲之符，右在君、左在杜”）
        [-0.22, 0.22].forEach((px) => {
          const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), goldMat);
          pin.rotation.x = Math.PI / 2;
          pin.position.set(px, -0.06, 0);
          tigerGroup.add(pin);
        });

        // 卧虎青铜铭文底座
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.11, 0.52), darkGoldMat);
        plinth.position.y = -0.46;
        tigerGroup.add(plinth);

        this.root.add(tigerGroup);
      } else if (type === "sanxingdui_mask") {
        // 三星堆青铜纵目面具（宽耳、浓眉、柱状纵目、阔口、额饰）
        const faceShape = new THREE.Shape();
        faceShape.moveTo(-0.72, 0.42);
        faceShape.quadraticCurveTo(0, 0.56, 0.72, 0.42);
        faceShape.lineTo(0.62, -0.42);
        faceShape.quadraticCurveTo(0, -0.58, -0.62, -0.42);
        faceShape.closePath();
        const faceGeo = new THREE.ExtrudeGeometry(faceShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
        faceGeo.center();
        const face = new THREE.Mesh(faceGeo, patinaMat);
        face.position.y = 0.04;
        this.root.add(face);

        // 标志性展开大耳（左右各一）
        [-1, 1].forEach((side) => {
          const earShape = new THREE.Shape();
          earShape.moveTo(0, -0.18);
          earShape.quadraticCurveTo(side * 0.46, -0.12, side * 0.52, 0.34);
          earShape.quadraticCurveTo(side * 0.26, 0.42, 0, 0.22);
          earShape.closePath();
          const earGeo = new THREE.ExtrudeGeometry(earShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
          const ear = new THREE.Mesh(earGeo, bronzeMat);
          ear.position.set(side * 0.62, 0.05, -0.06);
          ear.rotation.y = side * -0.25;
          this.root.add(ear);

          // 标志性柱状前凸纵目
          const eyeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.54, 18), goldMat);
          eyeCyl.rotation.x = Math.PI / 2;
          eyeCyl.position.set(side * 0.3, 0.14, 0.32);
          this.root.add(eyeCyl);

          const pupil = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 10, 20), patinaMat);
          pupil.position.set(side * 0.3, 0.14, 0.59);
          this.root.add(pupil);

          // 浓重剑眉
          const brow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.08), goldMat);
          brow.position.set(side * 0.32, 0.34, 0.14);
          brow.rotation.z = side * 0.18;
          this.root.add(brow);
        });

        // 鹰钩鼻与阔口微笑
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 4), bronzeMat);
        nose.position.set(0, -0.04, 0.18);
        nose.rotation.x = 0.25;
        this.root.add(nose);
        const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.06), darkGoldMat);
        mouth.position.set(0, -0.28, 0.13);
        this.root.add(mouth);

        // 额顶卷云夔龙额饰
        const crest = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 24, Math.PI * 1.25), goldMat);
        crest.position.set(0, 0.68, 0.08);
        crest.rotation.z = -0.35;
        this.root.add(crest);
      } else if (type === "bronze_ding") {
        // 商周青铜重器方鼎（四柱足 + 腹部饕餮纹框 + 双立耳）
        const belly = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.68, 0.78), patinaMat);
        belly.position.y = 0.04;
        this.root.add(belly);

        // 口沿折边
        const rim = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.09, 0.9), bronzeMat);
        rim.position.y = 0.4;
        this.root.add(rim);

        // 腹部金铜饕餮饰框与扉棱
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.44, 0.82), darkGoldMat);
        panel.position.y = 0.04;
        this.root.add(panel);
        const innerPanel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.34, 0.84), patinaMat);
        innerPanel.position.y = 0.04;
        this.root.add(innerPanel);

        // 四根粗壮柱足
        [
          [-0.4, -0.52, -0.27],
          [0.4, -0.52, -0.27],
          [-0.4, -0.52, 0.27],
          [0.4, -0.52, 0.27]
        ].forEach(([lx, ly, lz]) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.66, 16), bronzeMat);
          leg.position.set(lx, ly, lz);
          this.root.add(leg);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 16), goldMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.set(lx, ly + 0.16, lz);
          this.root.add(ring);
        });

        // 顶部对称双立耳
        [-0.36, 0.36].forEach((ex) => {
          const ear = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 10, 24, Math.PI), goldMat);
          ear.position.set(ex, 0.45, 0);
          this.root.add(ear);
        });
      } else if (type === "sanguo_blade") {
        // 精雕名将偃月战刀 + 兵法玉简（斜悬展示）
        const grp = new THREE.Group();
        grp.rotation.z = -0.35;

        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 1.82, 14), woodMat);
        shaft.position.y = -0.26;
        grp.add(shaft);

        // 金龙吞口刀盘
        const guard = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.038, 10, 20), goldMat);
        guard.rotation.x = Math.PI / 2;
        guard.position.y = 0.56;
        grp.add(guard);

        // 流线弧形偃月刀刃
        const bladeShape = new THREE.Shape();
        bladeShape.moveTo(-0.04, 0);
        bladeShape.lineTo(0.05, 0);
        bladeShape.quadraticCurveTo(0.24, 0.36, 0.12, 0.86);
        bladeShape.lineTo(-0.02, 0.98);
        bladeShape.quadraticCurveTo(-0.08, 0.55, -0.04, 0);
        const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.028, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012 });
        bladeGeo.translate(0, 0, -0.014);
        const blade = new THREE.Mesh(bladeGeo, steelMat);
        blade.position.y = 0.56;
        grp.add(blade);

        // 红缨与刀纂
        const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 12), cinnabarMat);
        tassel.position.set(0.08, 0.42, 0);
        tassel.rotation.z = 0.4;
        grp.add(tassel);
        const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), goldMat);
        pommel.position.y = -1.16;
        grp.add(pommel);

        this.root.add(grp);

        // 底座旁配兵法竹简卷轴
        const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.66, 18), darkGoldMat);
        scroll.rotation.z = Math.PI / 2;
        scroll.position.set(0.32, -0.74, 0.24);
        this.root.add(scroll);
      } else if (type === "reform_fangsheng") {
        // 商鞅青铜方升（带长柄与度量刻线的标准秦量器）
        const boxOuter = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.44, 0.72), patinaMat);
        boxOuter.position.set(-0.22, -0.14, 0);
        this.root.add(boxOuter);
        const boxRim = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.06, 0.78), goldMat);
        boxRim.position.set(-0.22, 0.1, 0);
        this.root.add(boxRim);
        const cavity = new THREE.Mesh(
          new THREE.BoxGeometry(0.88, 0.16, 0.58),
          new THREE.MeshStandardMaterial({ color: 0x1b2622, roughness: 0.85 })
        );
        cavity.position.set(-0.22, 0.06, 0);
        this.root.add(cavity);
        // 长方柄
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.18), bronzeMat);
        handle.position.set(0.62, -0.1, 0);
        this.root.add(handle);
        const handleRing = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 10, 20), goldMat);
        handleRing.position.set(1.02, -0.1, 0);
        this.root.add(handleRing);
        // 诏书刻铭金条
        for (let i = -2; i <= 2; i++) {
          const line = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.74), goldMat);
          line.position.set(-0.22 + i * 0.14, -0.16, 0);
          this.root.add(line);
        }
      } else if (type === "keju_brush") {
        // 科举文房重器：紫毫毛笔 + 端砚 + 金榜卷轴
        const inkstone = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.76), stoneMat);
        inkstone.position.set(0, -0.72, 0);
        this.root.add(inkstone);
        const inkPool = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.26, 0.04, 24),
          new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.15, metalness: 0.3 })
        );
        inkPool.position.set(-0.24, -0.64, 0);
        this.root.add(inkPool);

        // 玉管紫毫毛笔斜架
        const brush = new THREE.Group();
        brush.position.set(0.05, 0.02, 0.06);
        brush.rotation.z = -0.58;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 1.38, 16), jadeMat);
        brush.add(shaft);
        const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.16, 16), goldMat);
        ferrule.position.y = -0.74;
        brush.add(ferrule);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.064, 0.34, 16), new THREE.MeshStandardMaterial({ color: 0x1e1915, roughness: 0.7 }));
        tip.rotation.x = Math.PI;
        tip.position.y = -0.96;
        brush.add(tip);
        this.root.add(brush);

        // 金榜卷轴
        const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.96, 20), goldMat);
        scroll.rotation.z = Math.PI / 2;
        scroll.position.set(0.05, -0.44, -0.28);
        this.root.add(scroll);
        [-0.52, 0.52].forEach((sx) => {
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), cinnabarMat);
          cap.rotation.z = Math.PI / 2;
          cap.position.set(0.05 + sx, -0.44, -0.28);
          this.root.add(cap);
        });
      } else if (type === "official_jade") {
        // 朝堂象牙玉笏 + 鎏金官印
        const huShape = new THREE.Shape();
        huShape.moveTo(-0.22, -0.76);
        huShape.lineTo(0.22, -0.76);
        huShape.lineTo(0.16, 0.78);
        huShape.quadraticCurveTo(0, 0.88, -0.16, 0.78);
        huShape.closePath();
        const huGeo = new THREE.ExtrudeGeometry(huShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 });
        huGeo.center();
        const hu = new THREE.Mesh(huGeo, jadeMat);
        hu.position.set(-0.28, 0.08, 0);
        hu.rotation.z = 0.14;
        this.root.add(hu);

        // 右侧金印与龟钮
        const sealBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.62), goldMat);
        sealBase.position.set(0.42, -0.52, 0.08);
        this.root.add(sealBase);
        const knob = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 12, 24, Math.PI), cinnabarMat);
        knob.position.set(0.42, -0.36, 0.08);
        this.root.add(knob);
        const tassel = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 14), goldMat);
        tassel.position.set(0.42, -0.14, 0.08);
        this.root.add(tassel);
      } else if (type === "modern_monument") {
        // 近现代历史纪念丰碑（层台须弥座 + 棱面高碑 + 金色桂冠环）
        const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.14, 0.94), stoneMat);
        step1.position.y = -0.84;
        this.root.add(step1);
        const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.16, 0.72), stoneMat);
        step2.position.y = -0.69;
        this.root.add(step2);
        const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 1.46, 4), stoneMat);
        obelisk.rotation.y = Math.PI / 4;
        obelisk.position.y = 0.1;
        this.root.add(obelisk);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.24, 4), goldMat);
        cap.rotation.y = Math.PI / 4;
        cap.position.y = 0.95;
        this.root.add(cap);
        const emblem = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 10, 32), goldMat);
        emblem.position.set(0, 0.18, 0.28);
        this.root.add(emblem);
      } else if (type === "eagle_crown") {
        // 重绘精雕匈奴王鹰形金冠（镂空金冠圈 + 半球冠顶 + 展翅弧形金鹰）
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.075, 16, 48), goldMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = -0.46;
        this.root.add(band);

        addLathe(
          [
            [0.78, -0.46],
            [0.78, -0.24],
            [0.64, 0.04],
            [0.36, 0.24],
            [0.0, 0.3]
          ],
          36,
          darkGoldMat,
          0
        );

        // 立体雄鹰身躯与弯曲展翼
        const torso = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), goldMat);
        torso.scale.set(0.85, 1.35, 1.1);
        torso.position.set(0, 0.52, 0);
        this.root.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), goldMat);
        head.position.set(0, 0.78, 0.1);
        this.root.add(head);
        const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 8), darkGoldMat);
        beak.rotation.x = Math.PI / 2 + 0.35;
        beak.position.set(0, 0.75, 0.23);
        this.root.add(beak);

        [-1, 1].forEach((side) => {
          const wingShape = new THREE.Shape();
          wingShape.moveTo(0, 0);
          wingShape.quadraticCurveTo(side * 0.42, 0.36, side * 0.88, 0.16);
          wingShape.quadraticCurveTo(side * 0.62, -0.1, side * 0.28, -0.14);
          wingShape.closePath();
          const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 });
          const wing = new THREE.Mesh(wingGeo, goldMat);
          wing.position.set(side * 0.1, 0.56, -0.02);
          wing.rotation.y = side * -0.22;
          this.root.add(wing);
        });
      } else if (type === "tang_horse") {
        // 重绘雕塑级唐三彩骏马（流畅椭圆身躯、昂首长颈、马鞍彩釉、四肢关节）
        const amberMat = new THREE.MeshStandardMaterial({ color: 0xc97424, metalness: 0.22, roughness: 0.22 });
        const creamMat = new THREE.MeshStandardMaterial({ color: 0xf4ebd6, metalness: 0.12, roughness: 0.24 });
        const greenGlaze = new THREE.MeshStandardMaterial({ color: 0x2f7d57, metalness: 0.2, roughness: 0.2 });

        // 流畅椭圆马身
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 18), creamMat);
        body.scale.set(1.42, 0.72, 0.66);
        body.position.set(-0.04, 0.02, 0);
        this.root.add(body);

        // 三彩绿釉马鞍与障泥
        const saddle = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), greenGlaze);
        saddle.scale.set(1.02, 0.58, 1.04);
        saddle.position.set(-0.04, 0.16, 0);
        this.root.add(saddle);

        // 昂扬曲线马颈与鬃毛
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 0.68, 18), amberMat);
        neck.position.set(0.48, 0.36, 0);
        neck.rotation.z = -0.34;
        this.root.add(neck);
        const mane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.06), greenGlaze);
        mane.position.set(0.38, 0.4, 0);
        mane.rotation.z = -0.34;
        this.root.add(mane);

        // 雕刻马首、吻部与双耳
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.135, 0.42, 16), amberMat);
        head.position.set(0.7, 0.62, 0);
        head.rotation.z = 1.15;
        this.root.add(head);
        [-0.06, 0.06].forEach((ez) => {
          const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 8), amberMat);
          ear.position.set(0.58, 0.8, ez);
          this.root.add(ear);
        });

        // 飘逸马尾
        const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.48, 12), amberMat);
        tail.position.set(-0.7, -0.06, 0);
        tail.rotation.z = -0.45;
        this.root.add(tail);

        // 四肢（含优雅前蹄抬起姿态）
        [
          [-0.44, -0.48, -0.15, 0.06],
          [-0.44, -0.48, 0.15, -0.06],
          [0.36, -0.48, -0.15, 0.0],
          [0.42, -0.38, 0.15, 0.42]
        ].forEach(([lx, ly, lz, rot]) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.04, 0.68, 12), creamMat);
          leg.position.set(lx, ly, lz);
          leg.rotation.z = rot;
          this.root.add(leg);
          const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.07, 12), amberMat);
          hoof.position.set(lx + Math.sin(rot) * 0.32, ly - Math.cos(rot) * 0.34, lz);
          this.root.add(hoof);
        });
      } else if (type === "ming_ship") {
        // 重绘精雕郑和福船宝船（流线船体 + 船楼 + 三根弯曲硬篷竹肋帆）
        const hullShape = new THREE.Shape();
        hullShape.moveTo(-0.82, 0.12);
        hullShape.quadraticCurveTo(-0.62, -0.32, 0.0, -0.34);
        hullShape.quadraticCurveTo(0.66, -0.32, 0.96, 0.18);
        hullShape.lineTo(0.68, 0.24);
        hullShape.lineTo(-0.74, 0.28);
        hullShape.closePath();
        const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.46, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
        hullGeo.center();
        const hull = new THREE.Mesh(hullGeo, woodMat);
        hull.position.y = -0.5;
        this.root.add(hull);

        // 尾部高耸船楼
        const stern = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.26, 0.44), cinnabarMat);
        stern.position.set(-0.56, -0.22, 0);
        this.root.add(stern);

        // 三桅中国硬篷肋帆
        const sailMat = new THREE.MeshStandardMaterial({ color: 0xeedbb5, roughness: 0.68, side: THREE.DoubleSide });
        [
          [-0.46, 0.95, 0.34],
          [0.04, 1.32, 0.46],
          [0.52, 0.9, 0.32]
        ].forEach(([mx, h, w]) => {
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, h, 10), goldMat);
          mast.position.set(mx, -0.32 + h / 2, 0);
          this.root.add(mast);

          const sailGeo = new THREE.CylinderGeometry(w * 1.15, w * 1.15, h * 0.66, 12, 1, true, -0.45, 0.9);
          const sail = new THREE.Mesh(sailGeo, sailMat);
          sail.position.set(mx - w * 0.85, -0.18 + h * 0.48, 0);
          sail.rotation.y = Math.PI / 2 + 0.22;
          this.root.add(sail);
        });
      } else if (type === "ming_vase") {
        // 重绘精雕车削（LatheGeometry）经典元明青花梅瓶
        const porcelain = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.14, metalness: 0.06 });
        const cobalt = new THREE.MeshStandardMaterial({ color: 0x1e4e8c, roughness: 0.2, metalness: 0.14 });
        addLathe(
          [
            [0.0, -0.82],
            [0.34, -0.82],
            [0.36, -0.62],
            [0.44, -0.32],
            [0.62, 0.12],
            [0.58, 0.42],
            [0.34, 0.6],
            [0.17, 0.72],
            [0.24, 0.86],
            [0.2, 0.88]
          ],
          44,
          porcelain,
          0
        );
        // 青花纹饰带
        [
          [0.61, 0.18, 0.042],
          [0.55, 0.42, 0.03],
          [0.38, -0.52, 0.032],
          [0.22, 0.83, 0.025]
        ].forEach(([r, y, tube]) => {
          const band = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 44), cobalt);
          band.rotation.x = Math.PI / 2;
          band.position.y = y;
          this.root.add(band);
        });
      } else if (type === "buddha_halo") {
        const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 14, 48), goldMat);
        outerHalo.position.y = 0.1;
        this.root.add(outerHalo);
        const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.04, 14, 36), cinnabarMat);
        innerHalo.position.y = 0.1;
        this.root.add(innerHalo);
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2;
          const petal = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 6), goldMat);
          petal.position.set(Math.cos(angle) * 0.74, 0.1 + Math.sin(angle) * 0.74, 0);
          petal.rotation.z = angle - Math.PI / 2;
          this.root.add(petal);
        }
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), bronzeMat);
        core.position.y = 0.1;
        this.root.add(core);
      } else if (type === "orkhon_stele") {
        const turtle = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 14), stoneMat);
        turtle.scale.set(1.1, 0.45, 1.4);
        turtle.position.y = -0.68;
        this.root.add(turtle);
        const slab = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.48, 0.2), stoneMat);
        slab.position.y = 0.16;
        this.root.add(slab);
        const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 20), stoneMat);
        topCap.rotation.x = Math.PI / 2;
        topCap.position.y = 0.9;
        this.root.add(topCap);
        for (let i = -2; i <= 2; i++) {
          const line = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.08, 0.22), goldMat);
          line.position.set(i * 0.11, 0.16, 0);
          this.root.add(line);
        }
      } else if (type === "iron_pagoda") {
        for (let i = 0; i < 5; i++) {
          const radius = 0.62 - i * 0.085;
          const y = -0.66 + i * 0.33;
          const body = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.76, 0.22, 8), cinnabarMat);
          body.position.y = y;
          this.root.add(body);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.08, 0.15, 8), goldMat);
          roof.position.y = y + 0.17;
          this.root.add(roof);
        }
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.38, 8), goldMat);
        spire.position.y = 1.05;
        this.root.add(spire);
      } else if (type === "paiza_tablet") {
        const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.52, 0.09), steelMat);
        tablet.position.y = 0.02;
        this.root.add(tablet);
        const topHoleRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 10, 24), goldMat);
        topHoleRing.position.y = 0.88;
        this.root.add(topHoleRing);
        const border = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.24, 0.11), goldMat);
        border.position.y = 0.02;
        this.root.add(border);
        const inner = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.14, 0.12), steelMat);
        inner.position.y = 0.02;
        this.root.add(inner);
        for (let i = -3; i <= 3; i++) {
          const glyph = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.14), goldMat);
          glyph.position.set(0, i * 0.15, 0);
          this.root.add(glyph);
        }
      } else if (type === "xixia_seal") {
        const sealBase = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.36, 0.86), bronzeMat);
        sealBase.position.y = -0.48;
        this.root.add(sealBase);
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 12, 36), goldMat);
        wheel.position.y = 0.38;
        this.root.add(wheel);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 6), goldMat);
          spoke.position.y = 0.38;
          spoke.rotation.z = a;
          this.root.add(spoke);
        }
        const hub = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), cinnabarMat);
        hub.position.y = 0.38;
        this.root.add(hub);
      } else if (type === "eight_banners") {
        const colors = [0xe8bc38, 0xf2f0e6, 0xb82f26, 0x2b5a82, 0xe8bc38, 0xf2f0e6, 0xb82f26, 0x2b5a82];
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const r = 0.68;
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.28, 6), goldMat);
          pole.position.set(Math.cos(angle) * r, -0.1, Math.sin(angle) * r);
          this.root.add(pole);
          const flag = new THREE.Mesh(
            new THREE.ConeGeometry(0.24, 0.45, 3),
            new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.48 })
          );
          flag.position.set(Math.cos(angle) * (r + 0.14), 0.34, Math.sin(angle) * (r + 0.14));
          flag.rotation.z = -Math.PI / 2;
          flag.rotation.y = -angle;
          this.root.add(flag);
        }
        const seal = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.46, 0.54), goldMat);
        seal.position.y = -0.45;
        this.root.add(seal);
      } else if (type === "wuzhou_mirror") {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.08, 36), bronzeMat);
        disc.rotation.x = Math.PI / 2;
        disc.position.y = 0.05;
        this.root.add(disc);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.06, 12, 40), goldMat);
        rim.position.y = 0.05;
        this.root.add(rim);
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), goldMat);
        knob.position.set(0, 0.05, 0.08);
        this.root.add(knob);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const boss = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), goldMat);
          boss.position.set(Math.cos(a) * 0.52, 0.05 + Math.sin(a) * 0.52, 0.07);
          this.root.add(boss);
        }
      } else if (type === "tang_lute") {
        const pear = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), woodMat);
        pear.scale.set(0.82, 1.12, 0.34);
        pear.position.y = -0.22;
        this.root.add(pear);
        const neck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.82, 0.09), woodMat);
        neck.position.y = 0.62;
        this.root.add(neck);
        const pegBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.1), goldMat);
        pegBox.position.set(0, 1.02, -0.05);
        pegBox.rotation.x = -0.35;
        this.root.add(pegBox);
        for (let i = -2; i <= 2; i++) {
          const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.38, 4), goldMat);
          str.position.set(i * 0.032, 0.18, 0.2);
          this.root.add(str);
        }
      } else if (type === "tang_seal" || type === "ming_seal") {
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(0.92, 0.44, 0.92),
          type === "ming_seal" ? goldMat : bronzeMat
        );
        base.position.y = -0.34;
        this.root.add(base);
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 12, 24, Math.PI), cinnabarMat);
        arch.position.y = -0.12;
        this.root.add(arch);
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), goldMat);
        gem.position.y = 0.34;
        this.root.add(gem);
      } else if (type === "ming_silver") {
        const ingot = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.46, 0.42, 24), steelMat);
        ingot.scale.set(1.2, 0.72, 0.78);
        ingot.position.y = -0.45;
        this.root.add(ingot);
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), steelMat);
        core.position.y = -0.28;
        this.root.add(core);
        const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 1.35, 16), bronzeMat);
        cannon.rotation.z = Math.PI / 2 - 0.25;
        cannon.position.set(0, 0.32, 0);
        this.root.add(cannon);
      } else {
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.04, 14, 48), goldMat);
        this.root.add(ring1);
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.035, 14, 42), bronzeMat);
        ring2.rotation.x = Math.PI / 3;
        this.root.add(ring2);
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), goldMat);
        this.root.add(core);
      }
    }

    _bindEvents() {
      const dom = this.renderer.domElement;
      dom.addEventListener("pointerdown", (e) => {
        this.isDragging = true;
        this.prevX = e.clientX;
        this.prevY = e.clientY;
      });
      window.addEventListener("pointerup", () => {
        this.isDragging = false;
      });
      window.addEventListener("pointermove", (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.prevX;
        const dy = e.clientY - this.prevY;
        this.prevX = e.clientX;
        this.prevY = e.clientY;
        this.root.rotation.y += dx * 0.012;
        this.root.rotation.x = Math.max(-0.6, Math.min(0.6, this.root.rotation.x + dy * 0.01));
      });
      window.addEventListener("resize", () => this.resize());
    }

    mountTo(newContainer) {
      if (!newContainer) return;
      this.container = newContainer;
      if (this.renderer.domElement.parentNode !== newContainer) {
        newContainer.innerHTML = "";
        newContainer.appendChild(this.renderer.domElement);
      }
      this.resize();
    }

    resize() {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w <= 0 || h <= 0) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    }

    _animate() {
      requestAnimationFrame(() => this._animate());
      const t = this.clock.getElapsedTime();
      if (!this.isDragging) {
        this.root.rotation.y += 0.0085;
      }
      this.root.position.y = Math.sin(t * 2.1) * 0.06;
      this.renderer.render(this.scene, this.camera);
    }
  }

  window.HistoricalAtlas3D = HistoricalAtlas3D;
  window.ArtifactStage3D = ArtifactStage3D;
})();
