// 《史海浮沉录》互动血缘与族源图谱渲染引擎
// 支持：
// - 四大族源主干 + 纵轴历史时期清晰分区
// - 实线（直系演进）/ 虚线（融合混血）/ 点线（远迁假说）三色区分
// - 悬停或点击任意民族节点：自动高亮其全部上游祖先路径与下游后裔去向，展示古DNA与族源考据卡片
// - 联动整本书的章节与右侧 Three.js 三维时空沙盘

(function () {
  class LineageGraphView {
    constructor(hostEl, detailEl, onJumpCallback) {
      this.hostEl = hostEl;
      this.detailEl = detailEl;
      this.onJump = onJumpCallback;
      this.data = window.LINEAGE_DATA;
      this.selectedNodeId = "xianbei";
      this.activeBranchFilter = "all";
      this.nodeMap = new Map();
      this.edgeEls = [];
      this.nodeEls = new Map();

      if (this.data) {
        this.data.nodes.forEach((n) => this.nodeMap.set(n.id, n));
        this.render();
      }
    }

    getBranchColor(branchId) {
      if (branchId === "huaxia") return "#b8862d";
      const b = this.data.branches.find((item) => item.id === branchId);
      return b ? b.color : "#b8862d";
    }

    // 递归查找某节点的全部直系/融合上游祖先与下游演进路径，实现点击高亮相连家族网
    getConnectedGraph(nodeId) {
      const ancestors = new Set([nodeId]);
      const descendants = new Set([nodeId]);
      const relatedEdges = new Set();

      const walkUp = (id, depth = 0) => {
        if (depth > 6) return;
        this.data.edges.forEach((e, idx) => {
          if (e.to === id) {
            relatedEdges.add(idx);
            if (!ancestors.has(e.from)) {
              ancestors.add(e.from);
              walkUp(e.from, depth + 1);
            }
          }
        });
      };

      const walkDown = (id, depth = 0) => {
        if (depth > 6) return;
        this.data.edges.forEach((e, idx) => {
          if (e.from === id) {
            relatedEdges.add(idx);
            if (!descendants.has(e.to)) {
              descendants.add(e.to);
              walkDown(e.to, depth + 1);
            }
          }
        });
      };

      walkUp(nodeId);
      walkDown(nodeId);

      const allNodes = new Set([...ancestors, ...descendants]);
      return { allNodes, ancestors, descendants, relatedEdges };
    }

    setBranchFilter(branchId) {
      this.activeBranchFilter = branchId;
      this._applyVisualState();
    }

    selectNode(nodeId) {
      if (!this.nodeMap.has(nodeId)) return;
      this.selectedNodeId = nodeId;
      this._applyVisualState();
      this._renderDetailCard(nodeId);
    }

    render() {
      const { branches, eraBands, nodes, edges } = this.data;
      const W = 1160;
      const H = 682;

      // 构造贝塞尔连接曲线
      const edgeSvgParts = edges.map((e, idx) => {
        const a = this.nodeMap.get(e.from);
        const b = this.nodeMap.get(e.to);
        if (!a || !b) return "";

        const dy = b.y - a.y;
        const dx = b.x - a.x;
        const c1x = a.x + dx * 0.12;
        const c1y = a.y + dy * 0.52;
        const c2x = b.x - dx * 0.12;
        const c2y = b.y - dy * 0.48;
        const d = `M ${a.x},${a.y + 20} C ${c1x},${c1y} ${c2x},${c2y} ${b.x},${b.y - 22}`;

        const color =
          e.type === "direct"
            ? this.getBranchColor(a.branch)
            : e.type === "migrate"
              ? "#b55d1c"
              : "#6e5c48";
        const dash =
          e.type === "direct" ? "" : e.type === "migrate" ? "3 4" : "7 4";
        const strokeW = e.type === "direct" ? 2.7 : 2.0;
        const marker =
          e.type === "direct"
            ? "url(#arrow-direct)"
            : e.type === "migrate"
              ? "url(#arrow-migrate)"
              : "url(#arrow-blend)";

        // 连线中点用于放置简短关系标签
        const mx = (a.x + b.x) / 2 + (dx === 0 ? 0 : dx > 0 ? 6 : -6);
        const my = (a.y + b.y) / 2;

        return `
          <g class="lineage-edge-group" data-edge-idx="${idx}" data-from="${e.from}" data-to="${e.to}">
            <path
              class="lineage-edge-path"
              d="${d}"
              fill="none"
              stroke="${color}"
              stroke-width="${strokeW}"
              ${dash ? `stroke-dasharray="${dash}"` : ""}
              marker-end="${marker}"
            />
            <text class="lineage-edge-label" x="${mx}" y="${my}" text-anchor="middle">${e.label}</text>
          </g>
        `;
      });

      // 构造四大族源泳道背景（左侧留出 76px 时代标尺专列）
      const swimlanes = [
        { x: 80, w: 268, branch: branches[0] },
        { x: 356, w: 256, branch: branches[1] },
        { x: 622, w: 262, branch: branches[2] },
        { x: 894, w: 256, branch: branches[3] }
      ];

      const lanesSvg = swimlanes
        .map(
          (lane) => `
        <g class="lineage-lane" data-branch="${lane.branch.id}">
          <rect x="${lane.x}" y="8" width="${lane.w}" height="${H - 18}" rx="12" fill="${lane.branch.bg}" stroke="${lane.branch.color}" stroke-opacity="0.48" stroke-width="1.5"/>
          <rect x="${lane.x}" y="8" width="${lane.w}" height="38" rx="12" fill="${lane.branch.color}" fill-opacity="0.24"/>
          <text x="${lane.x + lane.w / 2}" y="25" text-anchor="middle" fill="${lane.branch.color}" font-size="14" font-weight="700" font-family="serif">${lane.branch.name}</text>
          <text x="${lane.x + lane.w / 2}" y="40" text-anchor="middle" fill="#463a2e" font-size="10.4" font-weight="600">${lane.branch.subtitle}</text>
        </g>`
        )
        .join("");

      // 纵轴时代分隔虚线
      const erasSvg = eraBands
        .map(
          (era) => `
        <g class="lineage-era-line">
          <line x1="74" y1="${era.y}" x2="${W - 12}" y2="${era.y}" stroke="#c9b89c" stroke-width="1" stroke-dasharray="3 6" opacity="0.45"/>
          <rect x="4" y="${era.y - 11}" width="68" height="22" rx="5" fill="#efe6d5" stroke="#d4c2a4" stroke-width="1"/>
          <text x="38" y="${era.y + 3.5}" text-anchor="middle" fill="#5d4a37" font-size="10.2" font-weight="700">${era.label}</text>
        </g>`
        )
        .join("");

      // 构造民族节点卡片
      const nodesSvg = nodes
        .map((n) => {
          const col = this.getBranchColor(n.branch);
          const isHuaxia = n.id === "huaxia";
          const isWide = n.label.length >= 10;
          const boxW = isHuaxia ? 174 : isWide ? 168 : 118;
          const boxH = isHuaxia ? 44 : 42;
          return `
          <g class="lineage-node ${isHuaxia ? "is-huaxia" : ""}" data-node-id="${n.id}" data-branch="${n.branch}" transform="translate(${n.x}, ${n.y})" style="cursor:pointer;">
            <rect
              class="lineage-node-rect"
              x="${-boxW / 2}"
              y="${-boxH / 2}"
              width="${boxW}"
              height="${boxH}"
              rx="${isHuaxia ? 22 : 9}"
              fill="${isHuaxia ? "#fdf2d8" : "#fffbf2"}"
              stroke="${col}"
              stroke-width="${isHuaxia ? 2.4 : 1.8}"
            />
            <text y="-3" text-anchor="middle" fill="#18130e" font-size="${isWide ? 11.8 : 13.4}" font-weight="700" font-family="serif">${n.label}</text>
            <text y="13" text-anchor="middle" fill="#4f4235" font-size="9.8" font-weight="600">${n.sub}</text>
          </g>`;
        })
        .join("");

      this.hostEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="lineage-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中国周边少数民族血缘与族源关系图谱">
          <defs>
            <marker id="arrow-direct" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#6b553e"/>
            </marker>
            <marker id="arrow-blend" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#9c8b76"/>
            </marker>
            <marker id="arrow-migrate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#c97d3d"/>
            </marker>
          </defs>
          ${lanesSvg}
          ${erasSvg}
          <g class="lineage-edges-layer">${edgeSvgParts.join("")}</g>
          <g class="lineage-nodes-layer">${nodesSvg}</g>
        </svg>
      `;

      // 缓存 DOM 引用并绑定交互事件
      this.edgeEls = Array.from(this.hostEl.querySelectorAll(".lineage-edge-group"));
      this.nodeEls.clear();
      this.hostEl.querySelectorAll(".lineage-node").forEach((el) => {
        const id = el.dataset.nodeId;
        this.nodeEls.set(id, el);
        el.addEventListener("click", () => this.selectNode(id));
      });

      this.selectNode(this.selectedNodeId);
    }

    _applyVisualState() {
      const conn = this.getConnectedGraph(this.selectedNodeId);

      this.nodeEls.forEach((el, id) => {
        const node = this.nodeMap.get(id);
        const matchesBranch =
          this.activeBranchFilter === "all" ||
          node.branch === this.activeBranchFilter ||
          node.branch === "huaxia";

        const isSelected = id === this.selectedNodeId;
        const isConnected = conn.allNodes.has(id);

        el.classList.toggle("is-selected", isSelected);
        el.classList.toggle("is-connected", isConnected && !isSelected);
        el.classList.toggle("is-dimmed", matchesBranch && !isConnected);
        el.classList.toggle("is-branch-hidden", !matchesBranch);
      });

      this.edgeEls.forEach((el) => {
        const idx = Number(el.dataset.edgeIdx);
        const fromNode = this.nodeMap.get(el.dataset.from);
        const toNode = this.nodeMap.get(el.dataset.to);
        const branchOk =
          this.activeBranchFilter === "all" ||
          (fromNode && fromNode.branch === this.activeBranchFilter) ||
          (toNode && toNode.branch === this.activeBranchFilter);
        const isRelated = conn.relatedEdges.has(idx);

        el.classList.toggle("is-highlighted", isRelated && branchOk);
        el.classList.toggle("is-dimmed", branchOk && !isRelated);
        el.classList.toggle("is-branch-hidden", !branchOk);
      });
    }

    _renderDetailCard(nodeId) {
      if (!this.detailEl) return;
      const node = this.nodeMap.get(nodeId);
      if (!node) return;

      const color = this.getBranchColor(node.branch);
      const parents = this.data.edges
        .filter((e) => e.to === nodeId)
        .map((e) => {
          const src = this.nodeMap.get(e.from);
          return src ? `<span class="rel-chip" data-jump-node="${src.id}">↑ ${src.label}（${e.label}）</span>` : "";
        })
        .join("");

      const children = this.data.edges
        .filter((e) => e.from === nodeId)
        .map((e) => {
          const dst = this.nodeMap.get(e.to);
          return dst ? `<span class="rel-chip" data-jump-node="${dst.id}">↓ ${dst.label}（${e.label}）</span>` : "";
        })
        .join("");

      const rawLineageHtml = `
        <div class="lineage-detail-head">
          <div>
            <span class="lineage-detail-dot" style="background:${color};"></span>
            <strong>${node.label}</strong>
            <span class="lineage-detail-sub">${node.sub}</span>
          </div>
          <button type="button" class="pill-btn active" id="lineage-jump-chapter-btn">
            🗺 在右侧中文时空地图与正文中查看 →
          </button>
        </div>

        <div class="lineage-detail-meta">
          <span><strong>语系归属：</strong>${node.language}</span>
        </div>

        <div class="lineage-detail-grid">
          <div class="lineage-detail-box">
            <h5>🧬 血缘与族源考据（史籍 × 古DNA）</h5>
            <p>${node.lineageNote}</p>
          </div>
          <div class="lineage-detail-box">
            <h5>🌊 历史流向与融合结局</h5>
            <p>${node.fate}</p>
          </div>
        </div>

        <div class="lineage-rel-row">
          <div><strong>血缘渊源（上游）：</strong>${parents || '<span class="rel-none">本图谱起始源头族群</span>'}</div>
          <div><strong>演进与融合（下游）：</strong>${children || '<span class="rel-none">延续至当代多元一体格局</span>'}</div>
        </div>
      `;

      this.detailEl.innerHTML =
        typeof window.enhanceHistoricalHtml === "function"
          ? window.enhanceHistoricalHtml(rawLineageHtml, { isWorld: false })
          : rawLineageHtml;

      // 点击上下游关系标签快速切换聚焦节点
      this.detailEl.querySelectorAll("[data-jump-node]").forEach((chip) => {
        chip.addEventListener("click", () => {
          this.selectNode(chip.dataset.jumpNode);
        });
      });

      const jumpBtn = document.getElementById("lineage-jump-chapter-btn");
      if (jumpBtn && this.onJump) {
        jumpBtn.addEventListener("click", () => {
          this.onJump(node);
        });
      }
    }
  }

  window.LineageGraphView = LineageGraphView;
})();
