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

    _renderFlowSvg() {
      if (!this.flowHost) return;
      const { flowNodes, flowEdges } = this.data;
      const nodeMap = new Map(flowNodes.map((n) => [n.id, n]));
      const W = 1140;
      const H = 390;

      // 背景大时代阶段色带（根据中国史或世界史自动切换）
      const isWorld = this.data === window.WORLD_ATLAS_DATA;
      const phaseBands = isWorld
        ? [
            { x: 24, w: 136, label: "大河文明", bg: "rgba(200,146,56,0.09)" },
            { x: 166, w: 136, label: "古典波斯希腊", bg: "rgba(44,125,160,0.09)" },
            { x: 310, w: 146, label: "罗马帝国", bg: "rgba(194,59,43,0.08)" },
            { x: 464, w: 274, label: "中世纪 · 文艺复兴与大航海", bg: "rgba(46,139,106,0.08)" },
            { x: 746, w: 178, label: "工业与列强", bg: "rgba(47,107,158,0.09)" },
            { x: 932, w: 184, label: "现代多极世界", bg: "rgba(184,45,36,0.08)" }
          ]
        : [
            { x: 18, w: 314, label: "先秦三代 · 礼乐青铜", bg: "rgba(179,131,67,0.08)" },
            { x: 340, w: 206, label: "秦汉 · 帝国定型", bg: "rgba(44,107,148,0.08)" },
            { x: 554, w: 108, label: "大分裂与融合", bg: "rgba(92,111,130,0.09)" },
            { x: 670, w: 182, label: "隋唐 · 开放巅峰", bg: "rgba(194,59,43,0.08)" },
            { x: 858, w: 102, label: "多元并立", bg: "rgba(61,133,117,0.08)" },
            { x: 966, w: 158, label: "元明清大一统", bg: "rgba(45,106,79,0.08)" }
          ];

      const bandsSvg = phaseBands
        .map(
          (b) => `
        <g>
          <rect x="${b.x}" y="12" width="${b.w}" height="${H - 26}" rx="10" fill="${b.bg}" stroke="rgba(160,136,105,0.22)" stroke-width="1"/>
          <text x="${b.x + b.w / 2}" y="32" text-anchor="middle" fill="#6f5d48" font-size="11" font-weight="700">${b.label}</text>
        </g>`
        )
        .join("");

      const edgesSvg = flowEdges
        .map(([fromId, toId]) => {
          const a = nodeMap.get(fromId);
          const b = nodeMap.get(toId);
          if (!a || !b) return "";
          const x1 = a.x + a.w / 2;
          const y1 = a.y;
          const x2 = b.x - b.w / 2;
          const y2 = b.y;
          // 垂直衔接（同列上下节点）或水平贝塞尔衔接
          let d;
          if (Math.abs(a.x - b.x) < 20) {
            d = `M ${a.x},${a.y + 22} L ${b.x},${b.y - 22}`;
          } else {
            const mx = (x1 + x2) / 2;
            d = `M ${x1},${y1} C ${mx},${y1} ${mx},${y2} ${x2},${y2}`;
          }
          return `<path d="${d}" fill="none" stroke="#9d8b74" stroke-width="1.8" marker-end="url(#dyn-arrow)" opacity="0.72"/>`;
        })
        .join("");

      const nodesSvg = flowNodes
        .map(
          (n) => `
        <g class="dyn-flow-node ${n.featured ? "is-featured" : ""}" data-dyn-id="${n.id}" transform="translate(${n.x}, ${n.y})" style="cursor:pointer;">
          <rect
            class="dyn-flow-rect"
            x="${-n.w / 2}"
            y="-22"
            width="${n.w}"
            height="44"
            rx="8"
            fill="${n.featured ? "#fff2db" : "#fffcf5"}"
            stroke="${n.color}"
            stroke-width="${n.featured ? 2.5 : 1.7}"
          />
          <text y="-2" text-anchor="middle" fill="${n.featured ? n.color : "#241e18"}" font-size="12.5" font-weight="700" font-family="serif">${n.label}</text>
          <text y="13" text-anchor="middle" fill="#776859" font-size="8.8">${n.years}</text>
        </g>`
        )
        .join("");

      const overlapArcs = isWorld
        ? []
        : [
            { x1: 650, y1: 108, x2: 642, y2: 170, label: "重叠14年", cx: 668, cy: 139 },
            { x1: 652, y1: 254, x2: 652, y2: 332, label: "南北并立", cx: 676, cy: 293 },
            { x1: 938, y1: 215, x2: 942, y2: 318, label: "长期并立", cx: 966, cy: 266 },
            { x1: 1114, y1: 155, x2: 1114, y2: 278, label: "重叠28年", cx: 1134, cy: 216 }
          ];

      const overlapSvg = overlapArcs
        .map(
          (o) => `
        <g class="dyn-overlap-mark">
          <path d="M ${o.x1},${o.y1} Q ${o.cx},${o.cy} ${o.x2},${o.y2}" fill="none" stroke="#c97a29" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="${o.cx}" y="${o.cy + 3}" text-anchor="middle" fill="#a84a18" font-size="8.6" font-weight="700" paint-order="stroke" stroke="#fffbf2" stroke-width="3">${o.label}</text>
        </g>`
        )
        .join("");

      const overlapsBarHtml = (this.data.overlaps || []).length
        ? `
        <div class="dyn-overlaps-strip">
          <div class="dyn-overlaps-title">⏳ 时间轴重叠 / 同期并立标注（以下朝代并非首尾相接，而是存在真实年份交错，点击可跳转查看）：</div>
          <div class="dyn-overlaps-list">
            ${this.data.overlaps
              .map(
                (ov) => `
              <button type="button" class="dyn-overlap-chip" data-overlap-dyn="${ov.ids[0]}" title="${ov.note}">
                <strong>${ov.pair}</strong>
                <span>${ov.period}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>`
        : "";

      this.flowHost.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="dynasty-flow-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中国历代王朝演进全景图">
          <defs>
            <marker id="dyn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#8c7a64"/>
            </marker>
          </defs>
          ${bandsSvg}
          <g>${edgesSvg}</g>
          <g>${overlapSvg}</g>
          <g>${nodesSvg}</g>
        </svg>
        ${overlapsBarHtml}
      `;

      this.flowHost.querySelectorAll(".dyn-flow-node").forEach((el) => {
        el.addEventListener("click", () => {
          this.selectDynasty(el.dataset.dynId);
        });
      });

      this.flowHost.querySelectorAll("[data-overlap-dyn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.selectDynasty(btn.dataset.overlapDyn);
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
        <button type="button" class="dyn-mini-card ${d.id === this.selectedId ? "active" : ""}" data-dyn-id="${d.id}" style="--dyn-color:${d.color};">
          <div class="dyn-mini-top">
            <span class="dyn-mini-guohao">${d.guohao.split("（")[0]}</span>
            <span class="dyn-mini-dur">${d.duration.split("（")[0]}</span>
          </div>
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

      const overlapDetailHtml = dyn.overlapNote
        ? `
        <div class="dyn-overlap-detail">
          <strong>⏳ 时间轴重叠 / 并立说明：</strong><span>${dyn.overlapNote}</span>
        </div>`
        : "";

      const rawDetailHtml = `
        <div class="dyn-detail-header">
          <div>
            <span class="dyn-color-pill" style="background:${dyn.color};">国号：${dyn.guohao}</span>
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
  }

  window.DynastyAtlasView = DynastyAtlasView;
})();
