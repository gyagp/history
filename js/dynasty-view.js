// 《史海浮沉录》中国历代王朝全景图谱交互渲染组件
// 支持：
// - 四千年中国朝代演进 SVG 宏观流向图（大一统与分裂并立一目了然，点击任意朝代直接选中）
// - 时代筛选 + 全局实时搜索（按国号、皇帝姓名、年号、都城毫秒检索）
// - 朝代详情卡片 + 完整帝王谱系表（唐朝完整 21 帝、明朝完整 16 帝、历代核心帝王全收录）
// - 一键联动右侧 Three.js 三维时空沙盘，或直接进入该朝代专题卷（如卷二唐朝、卷三明朝）

(function () {
  class DynastyAtlasView {
    constructor(opts) {
      this.flowHost = opts.flowHost;
      this.gridHost = opts.gridHost;
      this.detailHost = opts.detailHost;
      this.filterHost = opts.filterHost;
      this.searchInput = opts.searchInput;
      this.onSyncAtlas = opts.onSyncAtlas;
      this.onOpenVolume = opts.onOpenVolume;

      this.data = opts.data || window.DYNASTY_ATLAS_DATA;
      this.selectedId = (this.data && this.data.dynasties[0] && this.data.dynasties[0].id) || "tang";
      this.activeEra = "all";
      this.searchQuery = "";

      if (this.searchInput) {
        this.searchInput.addEventListener("input", () => {
          this.searchQuery = (this.searchInput.value || "").trim().toLowerCase();
          this._renderCards();
        });
      }

      if (this.data) {
        this.setData(this.data, "tang");
      }
    }

    setData(newData, defaultId) {
      if (!newData) return;
      this.data = newData;
      this.activeEra = "all";
      this.searchQuery = "";
      if (this.searchInput) this.searchInput.value = "";
      const fallback = (newData.dynasties && newData.dynasties[0] && newData.dynasties[0].id) || "";
      this.selectedId = (defaultId && newData.dynasties.some((d) => d.id === defaultId)) ? defaultId : fallback;
      this._initFilters();
      this._renderFlowSvg();
      this._renderCards();
      this.selectDynasty(this.selectedId, { silentMap: true });
    }

    _initFilters() {
      if (this.filterHost) {
        this.filterHost.innerHTML = this.data.eraGroups
          .map(
            (g) => `
          <button type="button" class="lineage-filter-btn ${g.id === "all" ? "active" : ""}" data-era="${g.id}">
            ${g.label}
          </button>`
          )
          .join("");

        this.filterHost.querySelectorAll(".lineage-filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            this.filterHost.querySelectorAll(".lineage-filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            this.activeEra = btn.dataset.era;
            this._renderCards();
          });
        });
      }
    }

    _parseYearsRange(dyn, flowNode) {
      if (typeof dyn.startYear === "number" && typeof dyn.endYear === "number") {
        return { start: dyn.startYear, end: dyn.endYear };
      }
      const raw = (flowNode && flowNode.years) || dyn.period || "";
      const m = raw.match(/(前)?(\d+)[^0-9前至]+(?:(前)?(\d+)|(至今))/);
      if (m) {
        const s = (m[1] ? -1 : 1) * Number(m[2]);
        const e = m[5] ? 2026 : (m[3] ? -1 : 1) * Number(m[4]);
        return { start: s, end: e };
      }
      return { start: -500, end: 500 };
    }

    _formatYearAxis(y) {
      const r = Math.round(y);
      if (r === 0) return "公元元年";
      return r < 0 ? `前${Math.abs(r)}` : `${r}`;
    }

    _formatYearFull(y) {
      const r = Math.round(y);
      if (r === 0) return "公元元年";
      return r < 0 ? `公元前 ${Math.abs(r)} 年` : `公元 ${r} 年`;
    }

    _renderFlowSvg() {
      if (!this.flowHost) return;
      const isWorld = this.data === window.WORLD_ATLAS_DATA;
      const flowNodeMap = new Map((this.data.flowNodes || []).map((n) => [n.id, n]));

      const items = (this.data.dynasties || []).map((d) => {
        const fn = flowNodeMap.get(d.id);
        const { start, end } = this._parseYearsRange(d, fn);
        return {
          id: d.id,
          label: (fn && fn.label) || d.guohao.split("（")[0] || d.title,
          shortLabel: d.guohao.split("（")[0].split("·")[0].trim(),
          years: (fn && fn.years) || d.period,
          start,
          end,
          color: d.color || (fn && fn.color) || "#8c6d46",
          featured: !!(fn && fn.featured),
          isNonHan: !!d.isNonHan,
          isMixedEthnic: !!d.isMixedEthnic,
          ethnicityTag: d.ethnicityTag || "",
          ethnicityShort: d.ethnicityShort || "",
          dyn: d
        };
      });

      const minYear = isWorld ? -3100 : -2070;
      const maxYear = isWorld ? 2026 : 1912;
      const span = maxYear - minYear;

      // 按开始时间排序并贪心分配泳道：凡时间轴重叠的朝代自动上下并排，重叠一目了然
      const sorted = [...items].sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const laneEnds = [];
      const placed = sorted.map((it) => {
        let lane = -1;
        for (let i = 0; i < laneEnds.length; i++) {
          if (it.start >= laneEnds[i]) {
            lane = i;
            break;
          }
        }
        if (lane === -1) {
          lane = laneEnds.length;
          laneEnds.push(-Infinity);
        }
        laneEnds[lane] = it.end;
        return { ...it, lane };
      });

      // 自动计算所有真实的同期重叠时间区间（用于半透明琥珀色垂直重叠高亮带）
      const rawOverlaps = [];
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i];
          const b = placed[j];
          const os = Math.max(a.start, b.start);
          const oe = Math.min(a.end, b.end);
          if (oe - os >= 5) {
            rawOverlaps.push({ start: os, end: oe, names: [a.label, b.label] });
          }
        }
      }
      // 合并相连或包含的垂直高亮带，避免多层叠加过暗
      rawOverlaps.sort((a, b) => a.start - b.start);
      const mergedBands = [];
      rawOverlaps.forEach((ov) => {
        const last = mergedBands[mergedBands.length - 1];
        if (last && ov.start <= last.end) {
          last.end = Math.max(last.end, ov.end);
          ov.names.forEach((nm) => {
            if (!last.names.includes(nm)) last.names.push(nm);
          });
        } else {
          mergedBands.push({ start: ov.start, end: ov.end, names: [...ov.names] });
        }
      });

      this._timelineZoom = this._timelineZoom || 1;
      const numLanes = Math.max(2, laneEnds.length);
      const laneH = 44;
      const padTop = 38;
      const padBottom = 30;
      const padX = 28;
      const H = padTop + numLanes * laneH + padBottom;

      const overlapsBarHtml = (this.data.overlaps || []).length
        ? `
        <div class="dyn-overlaps-strip">
          <div class="dyn-overlaps-title">⏳ 时间轴重叠 / 同期并立速览（点击自动放大并定位到该交错期）：</div>
          <div class="dyn-overlaps-list">
            ${this.data.overlaps
              .map(
                (ov, idx) => `
              <button type="button" class="dyn-overlap-chip" data-overlap-idx="${idx}" data-overlap-dyn="${ov.ids[0]}" title="${ov.note}">
                <strong>${ov.pair}</strong>
                <span>${ov.period}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>`
        : "";

      const ethnicLegendHtml = !isWorld
        ? `
        <div class="dyn-tl-legend">
          <span class="dyn-legend-item"><i class="dyn-legend-swatch is-han"></i>华夏 / 汉族主导王朝</span>
          <span class="dyn-legend-item"><i class="dyn-legend-swatch is-nonhan"></i>非汉族主导朝代（北朝鲜卑 · 辽契丹/西夏党项/金女真 · 元蒙古 · 清满洲）</span>
          <span class="dyn-legend-item"><i class="dyn-legend-swatch is-mixed"></i>含非汉族政权（五代后唐/后晋/后汉为沙陀突厥）</span>
        </div>`
        : "";

      this.flowHost.innerHTML = `
        <div class="dyn-tl-toolbar">
          <div class="dyn-tl-live" id="dyn-tl-live">
            📏 真实年份比例时间轴（${this._formatYearAxis(minYear)} — ${this._formatYearAxis(maxYear)}）· 悬停任意位置查看当年同期并立政权
          </div>
          <div class="dyn-tl-zoom-group" aria-label="朝代时间轴缩放">
            <button type="button" class="st-zoom-btn dyn-tl-zoom-out" title="缩小时间轴">－</button>
            <span class="dyn-tl-zoom-val" id="dyn-tl-zoom-val">1×</span>
            <button type="button" class="st-zoom-btn dyn-tl-zoom-in" title="放大查看秦/三国/隋/五代及重叠细节">＋</button>
            <button type="button" class="st-zoom-btn dyn-tl-zoom-reset" title="恢复全史总览">全览</button>
          </div>
        </div>
        ${ethnicLegendHtml}
        <div class="dyn-tl-viewport" id="dyn-tl-viewport">
          <div class="dyn-tl-canvas" id="dyn-tl-canvas"></div>
        </div>
        ${overlapsBarHtml}
      `;

      const viewport = this.flowHost.querySelector("#dyn-tl-viewport");
      const canvasEl = this.flowHost.querySelector("#dyn-tl-canvas");
      const liveEl = this.flowHost.querySelector("#dyn-tl-live");
      const zoomValEl = this.flowHost.querySelector("#dyn-tl-zoom-val");

      const drawTimelineSvg = (zoom, centerYear) => {
        this._timelineZoom = Math.max(1, Math.min(8, Math.round(zoom * 10) / 10));
        const baseW = Math.max(980, (viewport && viewport.clientWidth) || 1080);
        const W = Math.round(baseW * this._timelineZoom);
        const usableW = W - padX * 2;
        const yearToX = (y) => padX + ((y - minYear) / span) * usableW;
        const xToYear = (x) => minYear + ((x - padX) / usableW) * span;

        if (zoomValEl) {
          zoomValEl.textContent = `${Number.isInteger(this._timelineZoom) ? this._timelineZoom : this._timelineZoom.toFixed(1)}×`;
        }

        // 动态刻度步长
        let step = 500;
        if (this._timelineZoom >= 6) step = 50;
        else if (this._timelineZoom >= 3.5) step = 100;
        else if (this._timelineZoom >= 1.8) step = 200;

        const gridLines = [];
        const firstTick = Math.ceil(minYear / step) * step;
        for (let yr = firstTick; yr <= maxYear; yr += step) {
          const x = yearToX(yr);
          const isZero = yr === 0;
          gridLines.push(`
            <line x1="${x.toFixed(1)}" y1="${padTop - 10}" x2="${x.toFixed(1)}" y2="${H - padBottom + 4}"
              stroke="${isZero ? "#b8362a" : "rgba(132,116,99,0.22)"}"
              stroke-width="${isZero ? 1.5 : 1}"
              stroke-dasharray="${isZero ? "4 3" : "2 3"}" />
            <text x="${x.toFixed(1)}" y="${padTop - 16}" text-anchor="middle"
              fill="${isZero ? "#a82820" : "#6f5d48"}" font-size="10.5" font-weight="${isZero ? 700 : 600}">
              ${this._formatYearAxis(yr)}
            </text>
          `);
        }

        // 泳道底纹分隔线
        const laneBgSvg = Array.from({ length: numLanes }, (_, i) => {
          const y = padTop + i * laneH;
          return `
            <rect x="${padX}" y="${y}" width="${usableW}" height="${laneH}"
              fill="${i % 2 === 0 ? "rgba(184,134,45,0.035)" : "rgba(44,95,124,0.03)"}" />
            <line x1="${padX}" y1="${y + laneH}" x2="${W - padX}" y2="${y + laneH}"
              stroke="rgba(160,136,105,0.16)" stroke-width="1" />
          `;
        }).join("");

        // 同期重叠垂直琥珀色高亮区（直观标示所有年份重叠）
        const overlapBandsSvg = mergedBands
          .map((b) => {
            const x1 = yearToX(b.start);
            const x2 = yearToX(b.end);
            const bw = Math.max(4, x2 - x1);
            const showLabel = bw >= 42;
            return `
              <g class="dyn-tl-overlap-band">
                <rect x="${x1.toFixed(1)}" y="${padTop}" width="${bw.toFixed(1)}" height="${numLanes * laneH}"
                  fill="rgba(217, 132, 36, 0.14)" stroke="rgba(196, 106, 24, 0.42)" stroke-width="1" stroke-dasharray="3 3" />
                ${
                  showLabel
                    ? `<text x="${(x1 + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#a84a18" font-size="9.5" font-weight="700">⏳ 并立 ${b.end - b.start}年</text>`
                    : ""
                }
              </g>
            `;
          })
          .join("");

        // 真实时间长度朝代条（非汉族朝代使用淡紫斜纹底 + 虚线边框 + 族群标识，一眼区分）
        const barsSvg = placed
          .map((n) => {
            const x1 = yearToX(n.start);
            const x2 = yearToX(n.end);
            const realW = x2 - x1;
            const drawW = Math.max(12, realW);
            const y = padTop + n.lane * laneH + 6;
            const barH = laneH - 12;
            const isSel = n.id === this.selectedId;
            const labelInside = drawW >= 46;
            const showYears = drawW >= 106;
            const baseText = drawW >= 82 ? n.label : n.shortLabel;
            const textLabel = n.isNonHan && drawW >= 62 ? `⚑ ${baseText}` : baseText;
            const subLine = n.isNonHan && n.ethnicityShort
              ? `${n.ethnicityShort} · ${n.years}`
              : n.isMixedEthnic && n.ethnicityShort
                ? `${n.ethnicityShort} · ${n.years}`
                : n.years;
            const rectFill = isSel
              ? "#ffe8bd"
              : n.isNonHan
                ? "url(#dyn-nonhan-hatch)"
                : n.isMixedEthnic
                  ? "url(#dyn-mixed-hatch)"
                  : "#fffcf5";
            const rectDash = n.isNonHan ? "5 2.5" : n.isMixedEthnic ? "3 2" : "none";

            return `
              <g class="dyn-flow-node ${isSel ? "is-selected" : ""} ${n.isNonHan ? "is-nonhan" : ""}" data-dyn-id="${n.id}" style="cursor:pointer;">
                <title>${n.label}（${n.years}，历时约 ${n.end - n.start} 年）${n.ethnicityTag ? " · " + n.ethnicityTag : ""}</title>
                <rect
                  class="dyn-flow-rect"
                  x="${x1.toFixed(1)}"
                  y="${y}"
                  width="${drawW.toFixed(1)}"
                  height="${barH}"
                  rx="6"
                  fill="${rectFill}"
                  stroke="${n.isNonHan ? "#6b3f96" : n.color}"
                  stroke-width="${isSel ? 2.8 : n.isNonHan ? 2.1 : 1.8}"
                  stroke-dasharray="${rectDash}"
                />
                <rect
                  x="${x1.toFixed(1)}"
                  y="${y}"
                  width="${Math.min(5, drawW).toFixed(1)}"
                  height="${barH}"
                  rx="2"
                  fill="${n.isNonHan ? "#6b3f96" : n.color}"
                />
                ${
                  labelInside
                    ? `<text x="${(x1 + drawW / 2 + 2).toFixed(1)}" y="${showYears ? y + 13 : y + 20}" text-anchor="middle"
                         fill="${isSel ? n.color : n.isNonHan ? "#4b2470" : "#241e18"}" font-size="${drawW >= 72 ? 11.5 : 10.5}" font-weight="700" font-family="serif">${textLabel}</text>
                       ${
                         showYears
                           ? `<text x="${(x1 + drawW / 2 + 2).toFixed(1)}" y="${y + 26}" text-anchor="middle" fill="${n.isNonHan ? "#633b8a" : "#6f5f4e"}" font-size="8.4">${subLine}</text>`
                           : ""
                       }`
                    : `<text x="${(x1 + drawW + 4).toFixed(1)}" y="${y + 20}" text-anchor="start"
                         fill="${n.isNonHan ? "#5b2f86" : n.color}" font-size="10.5" font-weight="700" font-family="serif"
                         paint-order="stroke" stroke="#fffbf2" stroke-width="3">${n.isNonHan ? "⚑" + n.shortLabel : n.shortLabel}</text>`
                }
              </g>
            `;
          })
          .join("");

        canvasEl.style.width = `${W}px`;
        canvasEl.innerHTML = `
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="dynasty-flow-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真实年份时间轴朝代演进图">
            <defs>
              <pattern id="dyn-nonhan-hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="#f3ebf9" />
                <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(107, 63, 150, 0.2)" stroke-width="2.5" />
              </pattern>
              <pattern id="dyn-mixed-hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="#fbf4e9" />
                <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(140, 92, 168, 0.16)" stroke-width="2" />
              </pattern>
            </defs>
            <line x1="${padX}" y1="${padTop - 8}" x2="${W - padX}" y2="${padTop - 8}" stroke="#b89f7d" stroke-width="1.4" />
            ${laneBgSvg}
            ${overlapBandsSvg}
            <g>${gridLines.join("")}</g>
            <g>${barsSvg}</g>
            <line id="dyn-tl-crosshair" x1="-10" y1="${padTop - 10}" x2="-10" y2="${H - padBottom + 4}"
              stroke="#b82d24" stroke-width="1.4" stroke-dasharray="3 2" opacity="0" pointer-events="none" />
          </svg>
        `;

        // 点击朝代条选中
        canvasEl.querySelectorAll(".dyn-flow-node").forEach((el) => {
          el.addEventListener("click", () => {
            this.selectDynasty(el.dataset.dynId);
          });
        });

        // 悬停时间轴十字准线：实时高亮该年份所有同期并立政权
        const svgEl = canvasEl.querySelector("svg");
        const crosshair = canvasEl.querySelector("#dyn-tl-crosshair");
        if (svgEl && crosshair) {
          svgEl.addEventListener("mousemove", (e) => {
            const rect = svgEl.getBoundingClientRect();
            const mx = ((e.clientX - rect.left) / rect.width) * W;
            if (mx < padX || mx > W - padX) {
              crosshair.setAttribute("opacity", "0");
              return;
            }
            crosshair.setAttribute("x1", mx.toFixed(1));
            crosshair.setAttribute("x2", mx.toFixed(1));
            crosshair.setAttribute("opacity", "0.9");
            const yr = Math.round(xToYear(mx));
            const co = placed.filter((it) => yr >= it.start && yr <= it.end);
            if (liveEl) {
              if (co.length > 1) {
                liveEl.innerHTML = `⏳ <strong>${this._formatYearFull(yr)}</strong> · <span class="dyn-tl-co-badge">同期并立 ${co.length} 个</span>：<strong>${co.map((c) => c.label).join("  ⇄  ")}</strong>`;
              } else if (co.length === 1) {
                liveEl.innerHTML = `📍 <strong>${this._formatYearFull(yr)}</strong> · 当期政权：<strong>${co[0].label}</strong>（${co[0].years}）`;
              } else {
                liveEl.innerHTML = `📍 <strong>${this._formatYearFull(yr)}</strong>`;
              }
            }
          });
          svgEl.addEventListener("mouseleave", () => {
            crosshair.setAttribute("opacity", "0");
          });
        }

        // 若指定聚焦年份，平滑居中滚动
        if (viewport && typeof centerYear === "number") {
          const targetX = yearToX(centerYear);
          viewport.scrollLeft = Math.max(0, Math.min(W - viewport.clientWidth, targetX - viewport.clientWidth * 0.5));
        }
      };

      drawTimelineSvg(1);
      this._redrawTimeline = () => {
        if (viewport && viewport.clientWidth > 0) {
          drawTimelineSvg(this._timelineZoom || 1);
        }
      };

      const getCurrentCenterYear = () => {
        if (!viewport) return 200;
        const W = Math.max(980, viewport.clientWidth) * this._timelineZoom;
        const usableW = W - padX * 2;
        const centerX = viewport.scrollLeft + viewport.clientWidth * 0.5;
        return Math.max(minYear, Math.min(maxYear, minYear + ((centerX - padX) / usableW) * span));
      };

      const btnIn = this.flowHost.querySelector(".dyn-tl-zoom-in");
      const btnOut = this.flowHost.querySelector(".dyn-tl-zoom-out");
      const btnReset = this.flowHost.querySelector(".dyn-tl-zoom-reset");
      if (btnIn) btnIn.addEventListener("click", () => drawTimelineSvg(this._timelineZoom * 1.6, getCurrentCenterYear()));
      if (btnOut) btnOut.addEventListener("click", () => drawTimelineSvg(this._timelineZoom / 1.6, getCurrentCenterYear()));
      if (btnReset) btnReset.addEventListener("click", () => drawTimelineSvg(1, (minYear + maxYear) / 2));

      if (viewport) {
        viewport.addEventListener(
          "wheel",
          (e) => {
            if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.25 : 0.8;
            const rect = viewport.getBoundingClientRect();
            const W = Math.max(980, viewport.clientWidth) * this._timelineZoom;
            const usableW = W - padX * 2;
            const cursorX = viewport.scrollLeft + (e.clientX - rect.left);
            const focusYr = Math.max(minYear, Math.min(maxYear, minYear + ((cursorX - padX) / usableW) * span));
            drawTimelineSvg(this._timelineZoom * factor, focusYr);
          },
          { passive: false }
        );
      }

      // 点击下方重叠速览标签：自动放大到 3× 并定位到该交错区间中心
      this.flowHost.querySelectorAll("[data-overlap-dyn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.overlapIdx);
          const ov = (this.data.overlaps || [])[idx];
          this.selectDynasty(btn.dataset.overlapDyn);
          if (ov && ov.period) {
            const m = ov.period.match(/(\d+)\s*[—–-]\s*(\d+)/);
            if (m) {
              const mid = (Number(m[1]) + Number(m[2])) / 2;
              drawTimelineSvg(Math.max(this._timelineZoom, 3.2), mid);
            }
          }
        });
      });
    }

    _matchesSearch(dyn) {
      if (!this.searchQuery) return true;
      const q = this.searchQuery;
      if (
        dyn.title.toLowerCase().includes(q) ||
        dyn.guohao.toLowerCase().includes(q) ||
        dyn.capital.toLowerCase().includes(q) ||
        dyn.surname.toLowerCase().includes(q) ||
        dyn.founder.toLowerCase().includes(q) ||
        (dyn.riseType || "").toLowerCase().includes(q) ||
        (dyn.howGainedPower || "").toLowerCase().includes(q)
      ) {
        return true;
      }
      return (dyn.emperors || []).some(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.name.toLowerCase().includes(q) ||
          e.eraName.toLowerCase().includes(q) ||
          e.note.toLowerCase().includes(q)
      );
    }

    _renderCards() {
      if (!this.gridHost) return;
      const list = this.data.dynasties.filter((d) => {
        const eraOk = this.activeEra === "all" || d.eraGroup === this.activeEra;
        return eraOk && this._matchesSearch(d);
      });

      if (list.length === 0) {
        this.gridHost.innerHTML =
          '<div style="grid-column:1/-1;padding:18px;text-align:center;color:#847463;">未找到匹配的朝代、皇帝或年号，请尝试搜索“李世民”“永乐”“开元”“长安”等关键词。</div>';
        return;
      }

      this.gridHost.innerHTML = list
        .map(
          (d) => `
        <button type="button" class="dyn-mini-card ${d.id === this.selectedId ? "active" : ""} ${d.isNonHan ? "is-nonhan-card" : ""}" data-dyn-id="${d.id}" style="--dyn-color:${d.color};">
          <div class="dyn-mini-top">
            <span class="dyn-mini-guohao">${d.guohao.split("（")[0]}</span>
            <span class="dyn-mini-dur">${d.duration.split("（")[0]}</span>
          </div>
          ${
            d.isNonHan
              ? `<div class="dyn-mini-ethnic is-nonhan" title="${d.ethnicityTag || ""}">⚑ ${d.ethnicityShort || "非汉族政权"}</div>`
              : d.isMixedEthnic
                ? `<div class="dyn-mini-ethnic is-mixed" title="${d.ethnicityTag || ""}">⚑ ${d.ethnicityShort || "含非汉族政权"}</div>`
                : ""
          }
          <div class="dyn-mini-period">${d.period}</div>
          <div class="dyn-mini-meta">都城：${d.capital.split("（")[0]} · 姓氏：${d.surname.split("（")[0]}</div>
          ${d.riseType ? `<div class="dyn-mini-rise">⚔ ${d.riseType}</div>` : ""}
          ${d.overlapNote ? `<div class="dyn-mini-overlap" title="${d.overlapNote}">⏳ 存在时间轴重叠/并立</div>` : ""}
        </button>`
        )
        .join("");

      this.gridHost.querySelectorAll(".dyn-mini-card").forEach((card) => {
        card.addEventListener("click", () => {
          this.selectDynasty(card.dataset.dynId);
        });
      });
    }

    selectDynasty(id, opts = {}) {
      const dyn = this.data.dynasties.find((d) => d.id === id);
      if (!dyn) return;
      this.selectedId = id;

      // 更新流程图与小卡片高亮
      if (this.flowHost) {
        this.flowHost.querySelectorAll(".dyn-flow-node").forEach((el) => {
          el.classList.toggle("is-selected", el.dataset.dynId === id);
        });
      }
      if (this.gridHost) {
        this.gridHost.querySelectorAll(".dyn-mini-card").forEach((el) => {
          el.classList.toggle("active", el.dataset.dynId === id);
        });
      }

      // 渲染朝代全景详情 + 帝王世系表
      const q = this.searchQuery;
      const empRows = (dyn.emperors || [])
        .map((e, i) => {
          const hit =
            q &&
            (e.title.toLowerCase().includes(q) ||
              e.name.toLowerCase().includes(q) ||
              e.eraName.toLowerCase().includes(q) ||
              e.note.toLowerCase().includes(q));
          return `
          <tr class="${hit ? "emp-row-hit" : ""}">
            <td class="emp-idx">${i + 1}</td>
            <td class="emp-title-cell"><strong>${e.title}</strong></td>
            <td>${e.name}</td>
            <td class="emp-era-cell">${e.eraName}</td>
            <td class="emp-reign-cell">${e.reign}</td>
            <td class="emp-note-cell">${e.note}</td>
          </tr>`;
        })
        .join("");

      const volumeBtnHtml = dyn.volumeId
        ? `<button type="button" class="pill-btn active" id="dyn-open-vol-btn">📖 阅读《${dyn.title}》 →</button>`
        : "";

      const riseHtml = dyn.howGainedPower
        ? `
        <div class="dyn-rise-box">
          <div class="dyn-rise-head">
            <strong>⚔ 如何获得政权</strong>
            ${dyn.riseType ? `<span class="dyn-rise-tag">${dyn.riseType}</span>` : ""}
          </div>
          <p>${dyn.howGainedPower}</p>
        </div>`
        : "";

      const fallHtml = dyn.fallCauses
        ? `
        <div class="dyn-fall-box">
          <div class="dyn-fall-head">
            <strong>📉 灭亡原因深度剖析（政治 · 经济 · 军事/外部）</strong>
            ${dyn.fallCauses.tag ? `<span class="dyn-fall-tag">${dyn.fallCauses.tag}</span>` : ""}
          </div>
          <div class="dyn-fall-grid">
            <div class="dyn-fall-item">
              <span class="dyn-fall-dim">🏛 政治制度</span>
              <p>${dyn.fallCauses.political}</p>
            </div>
            <div class="dyn-fall-item">
              <span class="dyn-fall-dim">💰 经济民生</span>
              <p>${dyn.fallCauses.economic}</p>
            </div>
            <div class="dyn-fall-item">
              <span class="dyn-fall-dim">⚔ 军事与外部</span>
              <p>${dyn.fallCauses.military}</p>
            </div>
          </div>
        </div>`
        : "";

      const overlapDetailHtml = dyn.overlapNote
        ? `
        <div class="dyn-overlap-detail">
          <strong>⏳ 时间轴重叠 / 并立说明：</strong><span>${dyn.overlapNote}</span>
        </div>`
        : "";

      const ethnicBadgeHtml = dyn.ethnicityTag
        ? `<span class="dyn-ethnic-pill ${dyn.isNonHan ? "is-nonhan" : "is-mixed"}">⚑ ${dyn.ethnicityTag}</span>`
        : "";

      const rawDetailHtml = `
        <div class="dyn-detail-header">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px;">
              <span class="dyn-color-pill" style="background:${dyn.color};">国号：${dyn.guohao}</span>
              ${ethnicBadgeHtml}
            </div>
            <h3 class="dyn-detail-title">${dyn.title}</h3>
            <div class="dyn-detail-period">⏳ ${dyn.period}（享国 ${dyn.duration}）</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="pill-btn" id="dyn-sync-map-btn">🗺 在中文时空地图定位此时期</button>
            ${volumeBtnHtml}
          </div>
        </div>

        <div class="dyn-facts-bar">
          <div><span>开国君主</span><strong>${dyn.founder}</strong></div>
          <div><span>皇室姓氏</span><strong>${dyn.surname}</strong></div>
          <div><span>都城沿革</span><strong>${dyn.capital}</strong></div>
        </div>

        ${overlapDetailHtml}
        ${riseHtml}
        ${fallHtml}

        <p class="dyn-summary-text">${dyn.summary}</p>

        <div class="dyn-emperor-section">
          <div class="dyn-emperor-head">
            <h4>👑 历代帝王简表</h4>
            <span>${dyn.emperorNote}</span>
          </div>
          <div class="dyn-table-wrap">
            <table class="dyn-emperor-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>庙号 / 尊号</th>
                  <th>姓名</th>
                  <th>年号</th>
                  <th>在位年代</th>
                  <th>历史功过与时代印记</th>
                </tr>
              </thead>
              <tbody>${empRows}</tbody>
            </table>
          </div>
        </div>
      `;
      this.detailHost.innerHTML =
        typeof window.enhanceHistoricalHtml === "function"
          ? window.enhanceHistoricalHtml(rawDetailHtml, { isWorld: this.data === window.WORLD_ATLAS_DATA })
          : rawDetailHtml;

      const syncBtn = document.getElementById("dyn-sync-map-btn");
      if (syncBtn && this.onSyncAtlas) {
        syncBtn.addEventListener("click", () => this.onSyncAtlas(dyn, { openDrawer: true }));
      }

      const openVolBtn = document.getElementById("dyn-open-vol-btn");
      if (openVolBtn && this.onOpenVolume && dyn.volumeId) {
        openVolBtn.addEventListener("click", () => this.onOpenVolume(dyn.volumeId));
      }

      if (!opts.silentMap && this.onSyncAtlas) {
        this.onSyncAtlas(dyn, { openDrawer: false });
      }
    }

    resize() {
      if (typeof this._redrawTimeline === "function") {
        this._redrawTimeline();
      }
    }
  }

  window.DynastyAtlasView = DynastyAtlasView;
})();
