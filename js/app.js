// 《史海浮沉录》多卷主控引擎：
// - 三大专题卷书架（卷一长城之外 · 卷二大唐盛世 · 卷三大明风华）
// - 双全景交互图谱（中国历代朝代与帝王图谱 · 周边少数民族血缘图谱）
// - 空间 × 时间连续联动 Three.js 3D 沙盘、政权兴衰并行甘特图、3D 文物展台、野史开关

(function () {
  const chinaVolumes = window.BOOK_VOLUMES || [];
  const worldVolumes = window.WORLD_VOLUMES || [];
  const chinaStData = window.SPACETIME_DATA;
  const worldStData = window.WORLD_SPACETIME_DATA || window.SPACETIME_DATA;
  const artworks = window.CHAPTER_ARTWORKS;

  let currentScope = "china"; // "china" | "world"
  let volumes = chinaVolumes;
  let stData = chinaStData;

  let currentVolumeIdx = 0;
  let currentChapterIdx = 0;
  let currentYear = -209;
  const savedScopeYears = { china: -209, world: -331 };
  let isPlaying = false;
  let playSpeed = 1;
  let lastFrameTs = null;
  let activeView = "welcome"; // "welcome" | "reader" | "dynasty" | "lineage"

  let atlas3D = null;
  let artifact3D = null;
  let lineageView = null;
  let dynastyView = null;
  let worldCivChart = null;
  let factionBarEls = [];

  const els = {
    scopeSwitcher: document.getElementById("scope-switcher"),
    welcomeContainer: document.getElementById("welcome-container"),
    welcomeScrollImg: document.getElementById("welcome-scroll-img"),
    welcomeSealMark: document.getElementById("welcome-seal-mark"),
    welcomeTag: document.getElementById("welcome-tag"),
    welcomeTitle: document.getElementById("welcome-title"),
    welcomeSubtitle: document.getElementById("welcome-subtitle"),
    welcomeEpigraph: document.getElementById("welcome-epigraph"),
    welcomeScopeHint: document.getElementById("welcome-scope-hint"),
    brandHomeTrigger: document.getElementById("brand-home-trigger"),
    coverStatsSummary: document.getElementById("cover-stats-summary"),
    headerVolumeSubtitle: document.getElementById("header-volume-subtitle"),

    dynastyPillLabel: document.getElementById("dynasty-pill-label"),
    dynastyMainTitle: document.getElementById("dynasty-main-title"),
    dynastyMainSub: document.getElementById("dynasty-main-sub"),

    sidebarSearchInput: document.getElementById("sidebar-search-input"),
    sidebarCatPills: document.getElementById("sidebar-cat-pills"),

    stageDrawerTitle: document.getElementById("stage-drawer-title"),
    mapSearchInput: document.getElementById("map-search-input"),
    mapSearchResults: document.getElementById("map-search-results"),
    stGanttTitle: document.getElementById("st-gantt-title"),

    toggleMapDrawerBtn: document.getElementById("toggle-map-drawer-btn"),
    expandMapDrawerBtn: document.getElementById("expand-map-drawer-btn"),
    stageResizer: document.getElementById("stage-resizer"),
    workspaceEl: document.querySelector(".book-workspace"),
    tocSidebarEl: document.querySelector(".toc-sidebar"),
    mapDrawerBackdrop: document.getElementById("map-drawer-backdrop"),

    closeDynastyBtn: document.getElementById("close-dynasty-btn"),
    closeLineageBtn: document.getElementById("close-lineage-btn"),
    closeWorldChartBtn: document.getElementById("close-world-chart-btn"),
    worldCivChartContainer: document.getElementById("world-civ-chart-container"),
    worldCivChartHost: document.getElementById("world-civ-chart-host"),

    tocList: document.getElementById("toc-list"),
    readerScroll: document.getElementById("book-reader"),
    chapterContainer: document.getElementById("chapter-container"),

    dynastyContainer: document.getElementById("dynasty-container"),
    dynastyFlowHost: document.getElementById("dynasty-flow-host"),
    dynastyFilterHost: document.getElementById("dynasty-filter-host"),
    dynastySearchInput: document.getElementById("dynasty-search-input"),
    dynastyGridHost: document.getElementById("dynasty-grid-host"),
    dynastyDetailHost: document.getElementById("dynasty-detail-host"),

    lineageContainer: document.getElementById("lineage-container"),
    lineageSvgHost: document.getElementById("lineage-svg-host"),
    lineageDetailCard: document.getElementById("lineage-detail-card"),
    lineageFilterGroup: document.getElementById("lineage-filter-group"),
    lineageMythsGrid: document.getElementById("lineage-myths-grid"),

    atlasHost: document.getElementById("atlas-canvas-host"),
    atlasOverlay: document.getElementById("atlas-label-overlay"),
    atlasLegend: document.getElementById("atlas-legend"),
    atlasSubtitle: document.getElementById("atlas-chapter-subtitle"),
    resetViewBtn: document.getElementById("atlas-reset-btn"),
    orbitToggleBtn: document.getElementById("atlas-orbit-btn"),
    artLightbox: document.getElementById("art-lightbox"),
    artLightboxImg: document.getElementById("art-lightbox-img"),
    artLightboxCaption: document.getElementById("art-lightbox-caption"),
    artLightboxClose: document.getElementById("art-lightbox-close"),
    artifactHost: document.getElementById("artifact-canvas-host"),
    artifactTitle: document.getElementById("artifact-title"),
    artifactDesc: document.getElementById("artifact-desc"),
    progressText: document.getElementById("reading-progress-text"),

    stYearReadout: document.getElementById("st-year-readout"),
    stDynastyPill: document.getElementById("st-dynasty-pill"),
    stClimatePill: document.getElementById("st-climate-pill"),
    stMomentNote: document.getElementById("st-moment-note"),
    stPlayBtn: document.getElementById("st-play-btn"),
    stSpeedBtn: document.getElementById("st-speed-btn"),
    stSlider: document.getElementById("st-year-slider"),
    stSliderYear: document.getElementById("st-slider-year"),
    stGanttViewport: document.getElementById("st-gantt-viewport"),
    stGanttCanvas: document.getElementById("st-gantt-canvas"),
    stPlayhead: document.getElementById("st-playhead"),
    stZoomInBtn: document.getElementById("st-zoom-in-btn"),
    stZoomOutBtn: document.getElementById("st-zoom-out-btn"),
    stZoomResetBtn: document.getElementById("st-zoom-reset-btn"),
    stZoomReadout: document.getElementById("st-zoom-readout"),
    stActiveFactions: document.getElementById("st-active-factions")
  };

  function getCurrentVolume() {
    return volumes[currentVolumeIdx] || volumes[0];
  }

  function formatYearFull(y) {
    const rounded = Math.round(y);
    return rounded < 0 ? `公元前 ${Math.abs(rounded)} 年` : `公元 ${rounded} 年`;
  }

  function formatYearShort(y) {
    const rounded = Math.round(y);
    return rounded < 0 ? `前${Math.abs(rounded)}年` : `${rounded}年`;
  }

  function hexToCss(hexNum) {
    return "#" + hexNum.toString(16).padStart(6, "0");
  }

  function yearToPercent(y) {
    const minY = stData.minYear;
    const maxY = stData.maxYear;
    const splitY = stData.compressedSplitYear;
    const prefixPct = stData.compressedPrefixPct;
    if (typeof splitY === "number" && typeof prefixPct === "number" && splitY > minY && splitY < maxY) {
      const clamped = Math.max(minY, Math.min(maxY, y));
      if (clamped <= splitY) {
        return ((clamped - minY) / (splitY - minY)) * prefixPct;
      }
      return prefixPct + ((clamped - splitY) / (maxY - splitY)) * (100 - prefixPct);
    }
    const span = maxY - minY;
    return Math.max(0, Math.min(100, ((y - minY) / span) * 100));
  }

  function percentToYear(pct) {
    const p = Math.max(0, Math.min(1, pct));
    const minY = stData.minYear;
    const maxY = stData.maxYear;
    const splitY = stData.compressedSplitYear;
    const prefixPct = stData.compressedPrefixPct;
    if (typeof splitY === "number" && typeof prefixPct === "number" && splitY > minY && splitY < maxY) {
      const splitRatio = prefixPct / 100;
      if (p <= splitRatio) {
        return Math.round(minY + (p / splitRatio) * (splitY - minY));
      }
      return Math.round(splitY + ((p - splitRatio) / (1 - splitRatio)) * (maxY - splitY));
    }
    const span = maxY - minY;
    return Math.round(minY + p * span);
  }

  function hideCover() {
    // 封面已直接融入工作区卷首画卷，无需遮罩弹窗
  }

  function openLightbox(src, title, caption) {
    if (!els.artLightbox || !els.artLightboxImg) return;
    els.artLightboxImg.src = src;
    els.artLightboxImg.alt = title || "";
    if (els.artLightboxCaption) {
      els.artLightboxCaption.textContent = caption || title || "";
    }
    els.artLightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    if (!els.artLightbox) return;
    els.artLightbox.classList.add("hidden");
  }

  let isMapDrawerOpen = false;
  let sidebarActiveCategory = "all";
  let sidebarSearchQuery = "";
  const expandedVolumeIds = new Set();

  // 中国史 / 世界史独立图谱与分类配置
  function getAtlasVolumesForScope() {
    if (currentScope === "world") {
      return [
        {
          id: "world_welcome",
          viewMode: "welcome",
          category: "atlas",
          badge: "卷首",
          shortTitle: "世界史长卷",
          subtitle: "五千年全球文明总览画卷"
        },
        {
          id: "atlas_world_spacetime",
          viewMode: "worldchart",
          category: "atlas",
          badge: "脉络",
          shortTitle: "五千年国家脉络图",
          subtitle: "纵向5000年 × 横向18现代国家全景对照"
        },
        {
          id: "atlas_world_empire",
          viewMode: "dynasty",
          category: "atlas",
          badge: "总谱",
          shortTitle: "世界文明与帝国图谱",
          subtitle: "古埃及至现代 · 12大文明崛起与演进"
        }
      ];
    }
    return [
      {
        id: "china_welcome",
        viewMode: "welcome",
        category: "atlas",
        badge: "卷首",
        shortTitle: "中国史长卷",
        subtitle: "五千年中华文明总览画卷"
      },
      {
        id: "atlas_dynasty",
        viewMode: "dynasty",
        category: "atlas",
        badge: "总谱",
        shortTitle: "朝代帝王图谱",
        subtitle: "夏商周至清 · 17朝夺权与帝王世系"
      },
      {
        id: "atlas_lineage",
        viewMode: "lineage",
        category: "atlas",
        badge: "血缘",
        shortTitle: "民族血缘图谱",
        subtitle: "四大族源主干 · 乌桓鲜卑匈奴溯源"
      }
    ];
  }

  function getSidebarCategoriesForScope() {
    if (currentScope === "world") {
      return [
        { id: "all", label: "全部" },
        { id: "ancient", label: "上古" },
        { id: "early_mod", label: "近代" },
        { id: "culture", label: "文化" },
        { id: "country", label: "大国" }
      ];
    }
    return [
      { id: "all", label: "全部" },
      { id: "atlas", label: "图谱" },
      { id: "dynasty", label: "朝代" },
      { id: "theme", label: "专题" },
      { id: "modern", label: "近现代" }
    ];
  }

  function renderSidebarCatPills() {
    if (!els.sidebarCatPills) return;
    const cats = getSidebarCategoriesForScope();
    els.sidebarCatPills.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="sidebar-cat-pill ${c.id === sidebarActiveCategory ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
      )
      .join("");
    els.sidebarCatPills.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSidebarFilter(btn.dataset.cat);
      });
    });
  }

  function updateWelcomeMetadata() {
    const atlasList = getAtlasVolumesForScope().filter((a) => a.viewMode !== "welcome");
    const totalVols = volumes.length + atlasList.length;
    const totalChapters = volumes.reduce((acc, v) => acc + (v.chapters || []).length, 0);

    if (currentScope === "world") {
      if (els.welcomeScrollImg) els.welcomeScrollImg.src = "assets/images/world_cover.jpg";
      if (els.welcomeSealMark) els.welcomeSealMark.innerHTML = "世界<br />史卷";
      if (els.welcomeTag) els.welcomeTag.textContent = "世界历史图文交互长卷 · 五千年全球文明典藏";
      if (els.welcomeTitle) els.welcomeTitle.textContent = "世界史长卷";
      if (els.welcomeSubtitle) {
        els.welcomeSubtitle.textContent = "从大河文明古国、希腊罗马、文艺复兴与文化艺术，到英美法德日印波朝土大国兴衰";
      }
      if (els.welcomeEpigraph) {
        els.welcomeEpigraph.innerHTML =
          "“文明因交流而多彩，因互鉴而丰富。”<br />左侧索引直达全球各卷，右侧独立世界时空地图与时间轴同步推演。";
      }
      if (els.coverStatsSummary) {
        els.coverStatsSummary.textContent = `🌍 已收录世界史 ${totalVols} 卷（含世界帝国图谱、文化艺术与九大国通史）· ${totalChapters} 篇`;
      }
      if (els.stageDrawerTitle) els.stageDrawerTitle.textContent = "🌍 世界史 · 独立全球中文时空地图";
      if (els.stGanttTitle) {
        els.stGanttTitle.textContent =
          (stData && stData.ganttTitle) || "📊 世界文明时空对照（滚轮可缩放 · 上：世界时代 · 下：文明帝国）";
      }
      if (els.dynastyPillLabel) els.dynastyPillLabel.textContent = "世界总谱";
      if (els.dynastyMainTitle) els.dynastyMainTitle.textContent = "世界主要文明与帝国演进全景图谱";
      if (els.dynastyMainSub) {
        els.dynastyMainSub.textContent =
          "涵盖古埃及、两河、波斯、古希腊、罗马、拜占庭、阿拉伯、奥斯曼、大航海至现当代世界格局，点击任意文明查看崛起历程并直达专卷。";
      }
    } else {
      if (els.welcomeScrollImg) els.welcomeScrollImg.src = "assets/images/cover.jpg";
      if (els.welcomeSealMark) els.welcomeSealMark.innerHTML = "中国<br />史卷";
      if (els.welcomeTag) els.welcomeTag.textContent = "中国历史图文交互长卷 · 五千年中华文明典藏";
      if (els.welcomeTitle) els.welcomeTitle.textContent = "中国史长卷";
      if (els.welcomeSubtitle) {
        els.welcomeSubtitle.textContent = "以山河为卷，以岁月为轴——从五千年文明探源、夏商周至明清及近现代全史漫游";
      }
      if (els.welcomeEpigraph) {
        els.welcomeEpigraph.innerHTML =
          "“以史为镜，可以知兴替。”<br />从左侧索引择卷即入，正史为骨、野史考辨为翼，随时可呼出独立中文地理时空地图。";
      }
      if (els.coverStatsSummary) {
        els.coverStatsSummary.textContent = `🏯 已收录中国史 ${totalVols} 卷（含双全景图谱、全朝代与百家/诗词/战役专题）· ${totalChapters} 篇`;
      }
      if (els.stageDrawerTitle) els.stageDrawerTitle.textContent = "🗺 中国史 · 独立真实中文时空地图";
      if (els.stGanttTitle) {
        els.stGanttTitle.textContent = "📊 中国时空对照（滚轮可缩放 · 上：中原朝代 · 下：周边兴衰）";
      }
      if (els.dynastyPillLabel) els.dynastyPillLabel.textContent = "历代总谱";
      if (els.dynastyMainTitle) els.dynastyMainTitle.textContent = "中国历代王朝与帝王全景图谱";
      if (els.dynastyMainSub) {
        els.dynastyMainSub.textContent =
          "上溯良渚炎黄五千年中华文明渊源，详列夏商周、秦汉、三国两晋、南朝与北朝并立、隋唐五代、两宋辽夏金元至明清国号、都城、皇室姓氏、如何获得政权与帝王世系。";
      }
    }
  }

  function rebuildMapSearchIndex() {
    const entries = [];
    const seen = new Set();
    const pushItem = (name, lonLat, year, sub, volIdx, chIdx) => {
      if (!name || !lonLat || lonLat.length < 2) return;
      const key = `${name}|${lonLat[0].toFixed(1)}|${lonLat[1].toFixed(1)}`;
      if (seen.has(key)) return;
      seen.add(key);
      entries.push({ name, lonLat, year, sub, volIdx, chIdx });
    };

    // 1. 当前范围所有历史疆域
    (stData.territorySnapshots || []).forEach((t) => {
      if (t.labelPos) {
        pushItem(
          t.name,
          t.labelPos,
          Math.round((t.startYear + t.endYear) / 2),
          `历史疆域 · ${formatYearShort(t.startYear)}—${formatYearShort(t.endYear)}`,
          -1,
          -1
        );
      }
    });

    // 2. 当前范围所有时空锚点
    (stData.moments || []).forEach((m) => {
      if (m.lonLat) {
        pushItem(m.title, m.lonLat, m.year, `重大事件 · ${formatYearShort(m.year)}`, -1, -1);
      }
    });

    // 3. 当前范围所有章节地图地标
    volumes.forEach((v, vi) => {
      (v.chapters || []).forEach((ch, ci) => {
        ((ch.mapConfig && ch.mapConfig.markers) || []).forEach((mk) => {
          if (mk.lonLat) {
            pushItem(mk.name, mk.lonLat, ch.eraStart, `${v.shortTitle} · ${ch.title}`, vi, ci);
          }
        });
      });
    });

    return entries;
  }

  let mapSearchCatalog = [];

  function initMapSearch() {
    mapSearchCatalog = rebuildMapSearchIndex();
    if (!els.mapSearchInput || !els.mapSearchResults) return;

    const renderMatches = (query) => {
      const q = (query || "").trim().toLowerCase();
      if (!q) {
        els.mapSearchResults.classList.add("hidden");
        els.mapSearchResults.innerHTML = "";
        return;
      }
      const hits = mapSearchCatalog
        .filter((it) => it.name.toLowerCase().includes(q) || (it.sub || "").toLowerCase().includes(q))
        .slice(0, 8);

      if (hits.length === 0) {
        els.mapSearchResults.innerHTML = '<div class="map-search-empty">当前地图未找到匹配历史地名，可切换中国史/世界史再试</div>';
        els.mapSearchResults.classList.remove("hidden");
        return;
      }

      els.mapSearchResults.innerHTML = hits
        .map(
          (it, idx) => `
        <button type="button" class="map-search-item" data-hit-idx="${idx}">
          <strong>📍 ${it.name}</strong>
          <span>${it.sub || ""}</span>
        </button>`
        )
        .join("");
      els.mapSearchResults.classList.remove("hidden");

      const jumpToHit = (hit) => {
        pausePlayback();
        els.mapSearchResults.classList.add("hidden");
        els.mapSearchInput.value = hit.name.split("（")[0];
        if (typeof hit.year === "number" && Number.isFinite(hit.year)) {
          setSpaceTimeYear(hit.year);
        }
        if (atlas3D) {
          atlas3D.focusLonLat(hit.lonLat[0], hit.lonLat[1], 8.2);
        }
      };

      els.mapSearchResults.querySelectorAll(".map-search-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          jumpToHit(hits[Number(btn.dataset.hitIdx)]);
        });
      });
      els.mapSearchInput._topHit = hits[0];
      els.mapSearchInput._jumpHit = jumpToHit;
    };

    els.mapSearchInput.addEventListener("input", () => renderMatches(els.mapSearchInput.value));
    els.mapSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && els.mapSearchInput._topHit && els.mapSearchInput._jumpHit) {
        e.preventDefault();
        els.mapSearchInput._jumpHit(els.mapSearchInput._topHit);
      } else if (e.key === "Escape") {
        els.mapSearchResults.classList.add("hidden");
      }
    });
    document.addEventListener("click", (e) => {
      if (
        els.mapSearchResults &&
        !els.mapSearchResults.contains(e.target) &&
        e.target !== els.mapSearchInput
      ) {
        els.mapSearchResults.classList.add("hidden");
      }
    });
  }

  let isApplyingRoute = false;

  function buildCurrentRouteHash() {
    const scope = currentScope === "world" ? "world" : "china";
    if (activeView === "welcome") return `#/${scope}`;
    if (activeView === "dynasty") return `#/${scope}/dynasty`;
    if (activeView === "lineage") return `#/${scope}/lineage`;
    if (activeView === "worldchart") return "#/world/spacetime";
    if (activeView === "reader") {
      const vol = getCurrentVolume();
      if (!vol) return `#/${scope}`;
      const ch = vol.chapters && vol.chapters[currentChapterIdx];
      if (ch && vol.chapters.length > 1) {
        return `#/${scope}/${vol.id}/${ch.id}`;
      }
      return `#/${scope}/${vol.id}`;
    }
    return `#/${scope}`;
  }

  function syncUrlHash(opts = {}) {
    if (isApplyingRoute) return;
    const nextHash = buildCurrentRouteHash();
    if (window.location.hash === nextHash) return;
    try {
      if (opts.replace && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", nextHash);
      } else {
        window.location.hash = nextHash;
      }
    } catch (_) {
      window.location.hash = nextHash;
    }
  }

  function switchScope(scope, opts = {}) {
    const next = scope === "world" ? "world" : "china";
    if (next === currentScope) return;
    pausePlayback();
    savedScopeYears[currentScope] = currentYear;

    currentScope = next;
    volumes = currentScope === "world" ? worldVolumes : chinaVolumes;
    stData = currentScope === "world" ? worldStData : chinaStData;
    currentVolumeIdx = 0;
    currentChapterIdx = 0;
    sidebarActiveCategory = "all";
    sidebarSearchQuery = "";
    if (els.sidebarSearchInput) els.sidebarSearchInput.value = "";
    if (els.mapSearchInput) els.mapSearchInput.value = "";
    if (els.mapSearchResults) els.mapSearchResults.classList.add("hidden");

    if (els.scopeSwitcher) {
      els.scopeSwitcher.querySelectorAll(".scope-tab-btn").forEach((b) => {
        const active = b.dataset.scope === currentScope;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    // 同步时间轴滑块范围（使用 0..1000 映射以与前段压缩比例甘特图严丝合缝对齐）
    if (els.stSlider) {
      els.stSlider.min = "0";
      els.stSlider.max = "1000";
    }
    ganttZoom = 1;
    rebuildSpaceTimeGantt();
    if (atlas3D && typeof atlas3D.setScope === "function") {
      atlas3D.setScope(currentScope, stData);
    }
    if (dynastyView && typeof dynastyView.setData === "function") {
      dynastyView.setData(
        currentScope === "world" ? window.WORLD_ATLAS_DATA : window.DYNASTY_ATLAS_DATA,
        currentScope === "world" ? "w_rome" : "tang"
      );
    }

    mapSearchCatalog = rebuildMapSearchIndex();
    renderSidebarCatPills();
    updateWelcomeMetadata();
    setSpaceTimeYear(savedScopeYears[currentScope] ?? stData.defaultYear ?? stData.minYear);
    if (!opts.skipWelcome) {
      switchView("welcome");
    }
  }

  function initScopeSwitcher() {
    if (!els.scopeSwitcher) return;
    els.scopeSwitcher.querySelectorAll(".scope-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchScope(btn.dataset.scope);
      });
    });
  }

  function openMapDrawer() {
    isMapDrawerOpen = true;
    document.body.classList.remove("map-drawer-closed");
    document.body.classList.add("map-drawer-open");
    if (els.toggleMapDrawerBtn) {
      els.toggleMapDrawerBtn.classList.add("active");
      els.toggleMapDrawerBtn.innerHTML = '🗺 隐藏地图 <kbd class="kbd-hint">M</kbd>';
    }
    setTimeout(() => {
      if (atlas3D) atlas3D.resize();
      if (artifact3D) artifact3D.resize();
      if (dynastyView && typeof dynastyView.resize === "function") dynastyView.resize();
    }, 180);
  }

  let isStageFullRight = false;
  let lastCustomStageWidthPx = null;

  function syncStageVisualsAfterResize() {
    if (atlas3D) atlas3D.resize();
    if (artifact3D) artifact3D.resize();
    if (typeof applyGanttZoom === "function" && ganttZoom > 1) {
      applyGanttZoom(ganttZoom, currentYear);
    }
  }

  function setStageFullRight(full) {
    isStageFullRight = !!full;
    document.body.classList.toggle("map-stage-full", isStageFullRight);
    if (els.expandMapDrawerBtn) {
      els.expandMapDrawerBtn.classList.toggle("active", isStageFullRight);
      els.expandMapDrawerBtn.textContent = isStageFullRight ? "◫ 恢复分屏" : "⛶ 铺满右侧";
    }
    try {
      localStorage.setItem("history_stage_full", isStageFullRight ? "1" : "0");
    } catch (_) {}
    setTimeout(syncStageVisualsAfterResize, 60);
  }

  function applyStageWidthPx(px) {
    if (!els.workspaceEl) return;
    const sidebarW = els.tocSidebarEl ? els.tocSidebarEl.getBoundingClientRect().width : 245;
    const availW = Math.max(420, window.innerWidth - sidebarW - 8);
    const minW = 340;
    const clamped = Math.max(minW, Math.min(availW, Math.round(px)));
    if (clamped >= availW - 48) {
      setStageFullRight(true);
      return;
    }
    if (isStageFullRight) {
      isStageFullRight = false;
      document.body.classList.remove("map-stage-full");
      if (els.expandMapDrawerBtn) {
        els.expandMapDrawerBtn.classList.remove("active");
        els.expandMapDrawerBtn.textContent = "⛶ 铺满右侧";
      }
      try {
        localStorage.setItem("history_stage_full", "0");
      } catch (_) {}
    }
    lastCustomStageWidthPx = clamped;
    els.workspaceEl.style.setProperty("--stage-width", `${clamped}px`);
    try {
      localStorage.setItem("history_stage_width_px", String(clamped));
    } catch (_) {}
  }

  function initStageResizer() {
    if (!els.stageResizer || !els.workspaceEl) return;
    try {
      const savedPx = Number(localStorage.getItem("history_stage_width_px"));
      if (Number.isFinite(savedPx) && savedPx >= 340) {
        lastCustomStageWidthPx = savedPx;
        els.workspaceEl.style.setProperty("--stage-width", `${savedPx}px`);
      }
    } catch (_) {}

    let dragging = false;
    let rafId = null;

    const onPointerMove = (e) => {
      if (!dragging) return;
      const desiredW = window.innerWidth - e.clientX;
      applyStageWidthPx(desiredW);
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (atlas3D) atlas3D.resize();
        });
      }
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("is-resizing-stage");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      setTimeout(syncStageVisualsAfterResize, 40);
    };

    els.stageResizer.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      dragging = true;
      document.body.classList.add("is-resizing-stage");
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });

    els.stageResizer.addEventListener("dblclick", () => {
      setStageFullRight(false);
      lastCustomStageWidthPx = null;
      els.workspaceEl.style.removeProperty("--stage-width");
      try {
        localStorage.removeItem("history_stage_width_px");
      } catch (_) {}
      setTimeout(syncStageVisualsAfterResize, 60);
    });

    if (els.expandMapDrawerBtn) {
      els.expandMapDrawerBtn.addEventListener("click", () => {
        if (isStageFullRight) {
          setStageFullRight(false);
          if (lastCustomStageWidthPx && els.workspaceEl) {
            els.workspaceEl.style.setProperty("--stage-width", `${lastCustomStageWidthPx}px`);
          }
        } else {
          setStageFullRight(true);
        }
      });
    }
  }

  function closeMapDrawer() {
    isMapDrawerOpen = false;
    document.body.classList.remove("map-drawer-open");
    document.body.classList.remove("map-stage-full");
    isStageFullRight = false;
    if (els.expandMapDrawerBtn) {
      els.expandMapDrawerBtn.classList.remove("active");
      els.expandMapDrawerBtn.textContent = "⛶ 铺满右侧";
    }
    document.body.classList.add("map-drawer-closed");
    if (els.toggleMapDrawerBtn) {
      els.toggleMapDrawerBtn.classList.remove("active");
      els.toggleMapDrawerBtn.innerHTML = '🗺 显示地图 <kbd class="kbd-hint">M</kbd>';
    }
    setTimeout(() => {
      if (dynastyView && typeof dynastyView.resize === "function") dynastyView.resize();
    }, 80);
  }

  function toggleMapDrawer() {
    if (isMapDrawerOpen) closeMapDrawer();
    else openMapDrawer();
  }

  function initMapDrawerControls() {
    // 初入卷首画卷默认收起地图（左边索引 + 右边大气长卷主图），点选任意卷或按 M / 点按钮即可随时展开/隐藏最右侧时空地图
    closeMapDrawer();
    initStageResizer();
    if (els.toggleMapDrawerBtn) els.toggleMapDrawerBtn.addEventListener("click", toggleMapDrawer);
    if (els.mapDrawerBackdrop) els.mapDrawerBackdrop.addEventListener("click", closeMapDrawer);
  }

  function setSidebarFilter(cat, query, focusSearch) {
    if (cat) {
      sidebarActiveCategory = cat;
      if (els.sidebarCatPills) {
        els.sidebarCatPills.querySelectorAll("[data-cat]").forEach((b) => {
          b.classList.toggle("active", b.dataset.cat === sidebarActiveCategory);
        });
      }
    }
    if (typeof query === "string") {
      sidebarSearchQuery = query.trim();
      if (els.sidebarSearchInput) els.sidebarSearchInput.value = sidebarSearchQuery;
    }
    renderTOC();
    if (focusSearch && els.sidebarSearchInput) {
      setTimeout(() => els.sidebarSearchInput.focus(), 60);
    }
  }

  function initSidebarIndex() {
    renderSidebarCatPills();
    updateWelcomeMetadata();

    if (els.sidebarSearchInput) {
      els.sidebarSearchInput.addEventListener("input", () => {
        sidebarSearchQuery = els.sidebarSearchInput.value;
        renderTOC();
      });
    }
  }

  function initCover() {
    if (els.artLightboxClose) {
      els.artLightboxClose.addEventListener("click", closeLightbox);
    }
    if (els.artLightbox) {
      els.artLightbox.addEventListener("click", (e) => {
        if (e.target === els.artLightbox || e.target.classList.contains("art-lightbox-backdrop")) {
          closeLightbox();
        }
      });
    }
    if (els.brandHomeTrigger) {
      els.brandHomeTrigger.addEventListener("click", () => switchView("welcome"));
    }
  }

  function openVolumeById(volId, chapterIdx = 0) {
    const vIdx = volumes.findIndex((v) => v.id === volId);
    if (vIdx >= 0) {
      selectVolume(vIdx, chapterIdx);
    }
  }

  function selectVolume(vIdx, chapterIdx = 0, opts = {}) {
    currentVolumeIdx = Math.max(0, Math.min(volumes.length - 1, vIdx));
    const vol = getCurrentVolume();
    expandedVolumeIds.add(vol.id);

    if (els.headerVolumeSubtitle) {
      els.headerVolumeSubtitle.textContent = `${vol.volumeNumber} · ${vol.volumeTitle}`;
    }

    activeView = "reader";
    if (els.readerScroll) els.readerScroll.classList.remove("is-welcome-mode");
    if (els.welcomeContainer) els.welcomeContainer.classList.add("hidden");
    els.chapterContainer.classList.remove("hidden");
    els.dynastyContainer.classList.add("hidden");
    els.lineageContainer.classList.add("hidden");
    if (els.worldCivChartContainer) els.worldCivChartContainer.classList.add("hidden");

    renderChapter(chapterIdx, opts);
    renderTOC();
  }

  // 左侧唯一统一导航索引（中国史与世界史各自独立分组与卷目）
  function renderTOC() {
    if (!els.tocList) return;
    els.tocList.innerHTML = "";
    const q = (sidebarSearchQuery || "").trim().toLowerCase();

    const groups =
      currentScope === "world"
        ? [
            { id: "atlas", label: "卷首与世界图谱" },
            { id: "ancient", label: "文明古国与古典世界" },
            { id: "medieval", label: "中世纪欧亚交锋" },
            { id: "early_mod", label: "文艺复兴、大航海与近代" },
            { id: "modern", label: "现当代世界" },
            { id: "culture", label: "宗教、哲艺与货币专题" },
            { id: "theme", label: "军事专题" },
            { id: "country", label: "世界主要大国史" }
          ]
        : [
            { id: "atlas", label: "卷首与全景图谱" },
            { id: "dynasty", label: "历代王朝卷（按时间顺序）" },
            { id: "theme", label: "文明专题卷" },
            { id: "modern", label: "近现代史卷" }
          ];

    let totalMatches = 0;

    groups.forEach((grp) => {
      const catMatches =
        sidebarActiveCategory === "all" ||
        sidebarActiveCategory === grp.id ||
        (currentScope === "world" &&
          sidebarActiveCategory === "ancient" &&
          (grp.id === "ancient" || grp.id === "medieval")) ||
        (currentScope === "world" &&
          sidebarActiveCategory === "early_mod" &&
          (grp.id === "early_mod" || grp.id === "modern")) ||
        (currentScope === "world" &&
          sidebarActiveCategory === "culture" &&
          (grp.id === "culture" || grp.id === "theme"));
      if (!catMatches) return;

      const frag = document.createDocumentFragment();
      let grpCount = 0;

      if (grp.id === "atlas") {
        getAtlasVolumesForScope().forEach((av) => {
          const blob = `${av.badge} ${av.shortTitle} ${av.subtitle} 帝王 世系 政权 血缘 乌桓 鲜卑 匈奴 南朝 北朝 埃及 罗马`.toLowerCase();
          if (q && !blob.includes(q)) return;
          grpCount++;
          totalMatches++;

          const isActive = activeView === av.viewMode;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `toc-vol-header toc-atlas-vol ${isActive ? "active" : ""}`;
          btn.dataset.atlasMode = av.viewMode;
          btn.innerHTML = `
            <span class="toc-vol-badge is-atlas">${av.badge}</span>
            <span class="toc-vol-name-wrap">
              <span class="toc-vol-name">${av.shortTitle}</span>
              <span class="toc-vol-sub">${av.subtitle}</span>
            </span>
          `;
          btn.addEventListener("click", () => {
            switchView(av.viewMode);
          });
          frag.appendChild(btn);
        });
      } else {
        volumes.forEach((vol, vIdx) => {
          if (vol.category !== grp.id) return;
          const volBlob = `${vol.volumeNumber} ${vol.shortTitle} ${vol.volumeTitle} ${vol.eraSpan || ""}`.toLowerCase();
          const matchedChs = [];
          (vol.chapters || []).forEach((ch, cIdx) => {
            const secText = (ch.sections || []).map((s) => s.heading).join(" ");
            const factText = (ch.keyFacts || []).map((f) => `${f.label} ${f.value}`).join(" ");
            const chBlob = `${ch.number} ${ch.title} ${ch.subtitle || ""} ${ch.era || ""} ${ch.regionLabel || ""} ${secText} ${factText}`.toLowerCase();
            if (!q || chBlob.includes(q)) {
              matchedChs.push({ ch, cIdx });
            }
          });

          if (q && !volBlob.includes(q) && matchedChs.length === 0) return;

          grpCount++;
          totalMatches++;

          const isCurrentVol = activeView === "reader" && vIdx === currentVolumeIdx;
          const isExpanded = q ? true : expandedVolumeIds.has(vol.id);
          const chaptersToList = matchedChs.length > 0 ? matchedChs : (vol.chapters || []).map((ch, cIdx) => ({ ch, cIdx }));

          const wrap = document.createElement("div");
          wrap.className = `toc-vol-group ${isCurrentVol ? "is-current" : ""} ${isExpanded ? "is-expanded" : ""}`;
          wrap.dataset.volId = vol.id;

          const headerBtn = document.createElement("button");
          headerBtn.type = "button";
          headerBtn.className = `toc-vol-header ${isCurrentVol ? "active" : ""}`;
          headerBtn.dataset.volIndex = vIdx;
          headerBtn.innerHTML = `
            <span class="toc-vol-badge" style="background:${vol.accentColor || "#a82820"};">${vol.volumeNumber}</span>
            <span class="toc-vol-name-wrap">
              <span class="toc-vol-name">${vol.shortTitle}</span>
              <span class="toc-vol-sub">${(vol.chapters || []).length}篇 · ${vol.eraSpan ? vol.eraSpan.split("（")[0] : ""}</span>
            </span>
            <span class="toc-vol-caret">${isExpanded ? "▾" : "▸"}</span>
          `;
          headerBtn.addEventListener("click", () => {
            if (isCurrentVol) {
              if (expandedVolumeIds.has(vol.id)) expandedVolumeIds.delete(vol.id);
              else expandedVolumeIds.add(vol.id);
              renderTOC();
            } else {
              expandedVolumeIds.add(vol.id);
              selectVolume(vIdx, 0);
            }
          });
          wrap.appendChild(headerBtn);

          if (isExpanded) {
            const chList = document.createElement("div");
            chList.className = "toc-vol-chapters";
            chaptersToList.forEach(({ ch, cIdx }) => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = `toc-item ${isCurrentVol && cIdx === currentChapterIdx ? "active" : ""}`;
              btn.dataset.volIndex = vIdx;
              btn.dataset.index = cIdx;
              const folkloreCount = (ch.folklore || []).length;
              btn.innerHTML = `
                <div class="toc-item-num">
                  <span>${ch.number}</span>
                  <span>野史 ×${folkloreCount}</span>
                </div>
                <div class="toc-item-title">${ch.title}</div>
              `;
              btn.addEventListener("click", () => {
                if (activeView !== "reader" || vIdx !== currentVolumeIdx) {
                  selectVolume(vIdx, cIdx);
                } else {
                  renderChapter(cIdx);
                  renderTOC();
                }
              });
              chList.appendChild(btn);
            });
            wrap.appendChild(chList);
          }

          frag.appendChild(wrap);
        });
      }

      if (grpCount > 0) {
        const heading = document.createElement("div");
        heading.className = "toc-group-label";
        heading.innerHTML = `<span>${grp.label}</span><span>${grpCount} 卷</span>`;
        els.tocList.appendChild(heading);
        els.tocList.appendChild(frag);
      }
    });

    if (totalMatches === 0) {
      els.tocList.innerHTML =
        '<div class="toc-empty-hint">未匹配到书卷或章节，可试搜“燕云十六州”“曹操”“科举”“官制”“北朝”“文物”。</div>';
    }
  }

  // 视图切换：满屏卷首画卷 / 正文阅读 / 朝代或世界帝国图谱 / 民族血缘图谱
  function switchView(mode, focusArg) {
    activeView = mode;
    if (els.readerScroll) {
      els.readerScroll.classList.toggle("is-welcome-mode", mode === "welcome");
    }
    if (mode === "welcome") {
      if (els.headerVolumeSubtitle) {
        els.headerVolumeSubtitle.textContent =
          currentScope === "world"
            ? "世界历史图文交互长卷 · 五千年全球文明典藏"
            : "中国历史图文交互长卷 · 五千年中华文明典藏";
      }
      if (els.progressText) els.progressText.textContent = "择左栏任意一卷即可展读";
    } else if (mode === "reader") {
      setTimeout(() => {
        if (atlas3D) atlas3D.resize();
        if (artifact3D) artifact3D.resize();
      }, 80);
    } else if (mode === "dynasty") {
      if (els.headerVolumeSubtitle) {
        els.headerVolumeSubtitle.textContent =
          currentScope === "world"
            ? "世界总谱 · 世界主要文明与帝国演进全景图谱"
            : "历代总谱 · 中国历代王朝与帝王全景图谱";
      }
      if (els.progressText) {
        els.progressText.textContent =
          currentScope === "world" ? "当前阅读：世界帝国图谱卷" : "当前阅读：朝代帝王图谱卷";
      }
      setTimeout(() => {
        if (dynastyView && typeof dynastyView.resize === "function") dynastyView.resize();
      }, 80);
    } else if (mode === "lineage") {
      if (els.headerVolumeSubtitle) {
        els.headerVolumeSubtitle.textContent = "血缘 · 中国周边少数民族血缘与族源关系图谱";
      }
      if (els.progressText) els.progressText.textContent = "当前阅读：民族血缘图谱卷";
    } else if (mode === "worldchart") {
      if (els.headerVolumeSubtitle) {
        els.headerVolumeSubtitle.textContent = "时空脉络 · 5000年世界文明演进与现代国家全景对照图";
      }
      if (els.progressText) els.progressText.textContent = "当前阅读：5000年国家脉络图";
      if (!worldCivChart && window.WorldCivSpacetimeChart && els.worldCivChartHost) {
        worldCivChart = new window.WorldCivSpacetimeChart({
          host: els.worldCivChartHost,
          onOpenTarget: (targetId) => {
            if (!targetId) return;
            if (targetId.startsWith("china:")) {
              const cnVol = targetId.slice(6);
              switchScope("china", { skipWelcome: true });
              openVolumeById(cnVol, 0);
            } else {
              if (currentScope !== "world") switchScope("world", { skipWelcome: true });
              openVolumeById(targetId, 0);
            }
          }
        });
      }
    }

    if (els.welcomeContainer) els.welcomeContainer.classList.toggle("hidden", mode !== "welcome");
    els.chapterContainer.classList.toggle("hidden", mode !== "reader");
    els.dynastyContainer.classList.toggle("hidden", mode !== "dynasty");
    els.lineageContainer.classList.toggle("hidden", mode !== "lineage");
    if (els.worldCivChartContainer) els.worldCivChartContainer.classList.toggle("hidden", mode !== "worldchart");

    els.readerScroll.scrollTop = 0;

    if (mode === "lineage" && lineageView && focusArg) {
      lineageView.selectNode(focusArg);
    }
    if (mode === "dynasty" && dynastyView && focusArg) {
      dynastyView.selectDynasty(focusArg);
    }
    renderTOC();
    syncUrlHash();
  }

  function toggleWideMode() {
    const wide = document.body.classList.toggle("lineage-wide");
    const label = wide ? "◫ 恢复分屏" : "⛶ 宽屏展开";
    if (els.wideLineageBtn) els.wideLineageBtn.textContent = label;
    if (els.wideDynastyBtn) els.wideDynastyBtn.textContent = label;
    if (!wide) {
      setTimeout(() => {
        if (atlas3D) atlas3D.resize();
        if (artifact3D) artifact3D.resize();
      }, 80);
    }
  }

  function initDynastyModule() {
    if (!window.DynastyAtlasView || !window.DYNASTY_ATLAS_DATA) return;
    dynastyView = new window.DynastyAtlasView({
      flowHost: els.dynastyFlowHost,
      gridHost: els.dynastyGridHost,
      detailHost: els.dynastyDetailHost,
      filterHost: els.dynastyFilterHost,
      searchInput: els.dynastySearchInput,
      onSyncAtlas: (dyn, opts = {}) => {
        pausePlayback();
        if (opts.openDrawer) openMapDrawer();
        const clampedYear = Math.max(stData.minYear, Math.min(stData.maxYear, dyn.atlasYear || 742));
        setSpaceTimeYear(clampedYear);
        if (atlas3D) {
          if (dyn.atlasLonLat) {
            atlas3D.focusLonLat(dyn.atlasLonLat[0], dyn.atlasLonLat[1], 9.8);
          } else if (dyn.atlasPos) {
            atlas3D.focusLocation(dyn.atlasPos[0], dyn.atlasPos[1]);
          }
        }
      },
      onOpenVolume: (volId) => {
        if (volId && volId.startsWith("china:")) {
          switchScope("china", { skipWelcome: true });
          openVolumeById(volId.slice(6), 0);
          return;
        }
        openVolumeById(volId, 0);
      }
    });

    if (els.toggleDynastyBtn) {
      els.toggleDynastyBtn.addEventListener("click", () => {
        switchView(activeView === "dynasty" ? "reader" : "dynasty");
      });
    }
    if (els.wideDynastyBtn) els.wideDynastyBtn.addEventListener("click", toggleWideMode);
    if (els.closeDynastyBtn) els.closeDynastyBtn.addEventListener("click", () => switchView("reader"));
  }

  function initLineageModule() {
    if (!window.LineageGraphView || !window.LINEAGE_DATA || !els.lineageSvgHost) return;

    lineageView = new window.LineageGraphView(
      els.lineageSvgHost,
      els.lineageDetailCard,
      (node) => {
        // 节点属于卷一《长城之外》
        const vol1 = volumes[0];
        const chIdx = vol1.chapters.findIndex((c) => c.id === node.chapterId);
        selectVolume(0, chIdx >= 0 ? chIdx : 0, { skipYearReset: true });
        openMapDrawer();
        if (typeof node.year === "number") {
          setSpaceTimeYear(node.year, { autoFocusMoment: true });
        }
      }
    );

    if (els.lineageMythsGrid && window.LINEAGE_DATA.mythBusters) {
      els.lineageMythsGrid.innerHTML = window.LINEAGE_DATA.mythBusters
        .map(
          (m) => `
        <div class="myth-card">
          <h5>${m.title}</h5>
          <p>${m.text}</p>
        </div>`
        )
        .join("");
    }

    if (els.lineageFilterGroup) {
      els.lineageFilterGroup.querySelectorAll(".lineage-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          els.lineageFilterGroup.querySelectorAll(".lineage-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          if (lineageView) lineageView.setBranchFilter(btn.dataset.branch);
        });
      });
    }

    if (els.toggleLineageBtn) {
      els.toggleLineageBtn.addEventListener("click", () => {
        switchView(activeView === "lineage" ? "reader" : "lineage");
      });
    }
    if (els.wideLineageBtn) els.wideLineageBtn.addEventListener("click", toggleWideMode);
    if (els.closeLineageBtn) els.closeLineageBtn.addEventListener("click", () => switchView("reader"));
    if (els.closeWorldChartBtn) els.closeWorldChartBtn.addEventListener("click", () => switchView("reader"));
  }

  let ganttZoom = 1;
  let ganttTicksRow = null;
  let ganttDynBars = [];

  function renderGanttTicks() {
    if (!ganttTicksRow) return;
    ganttTicksRow.innerHTML = "";
    // 随缩放倍数自动加密年份刻度，放大到 8×/16× 时连秦朝(15年)、隋朝(38年)、五代(53年)都清晰可读
    let step = 800;
    if (ganttZoom >= 12) step = 50;
    else if (ganttZoom >= 6) step = 100;
    else if (ganttZoom >= 3) step = 200;
    else if (ganttZoom >= 1.8) step = 400;

    const hasCompressedPrefix =
      typeof stData.compressedSplitYear === "number" && typeof stData.compressedPrefixPct === "number";

    if (hasCompressedPrefix) {
      const originTick = document.createElement("span");
      originTick.className = "st-tick-label is-origin-tick";
      originTick.style.left = "0.4%";
      originTick.style.transform = "none";
      originTick.textContent = "前3300·探源(压缩)";
      ganttTicksRow.appendChild(originTick);

      const splitTick = document.createElement("span");
      splitTick.className = "st-tick-label is-split-tick";
      splitTick.style.left = `${yearToPercent(stData.compressedSplitYear)}%`;
      splitTick.textContent = "前2070·夏";
      ganttTicksRow.appendChild(splitTick);
    }

    const linearStart = hasCompressedPrefix ? stData.compressedSplitYear : stData.minYear;
    const firstTick = Math.ceil(linearStart / step) * step;
    for (let yr = firstTick; yr <= stData.maxYear; yr += step) {
      if (hasCompressedPrefix && Math.abs(yr - stData.compressedSplitYear) < step * 0.45) continue;
      const tick = document.createElement("span");
      tick.className = "st-tick-label";
      tick.style.left = `${yearToPercent(yr)}%`;
      tick.textContent = yr === 0 ? "公元元年" : yr < 0 ? `前${Math.abs(yr)}` : `${yr}`;
      ganttTicksRow.appendChild(tick);
    }
  }

  function applyGanttZoom(newZoom) {
    const vp = els.stGanttViewport;
    const canvas = els.stGanttCanvas;
    if (!vp || !canvas) return;

    const clamped = Math.max(1, Math.min(18, Math.round(newZoom * 10) / 10));
    const focusPct = yearToPercent(currentYear) / 100;

    ganttZoom = clamped;
    canvas.style.width = `${(ganttZoom * 100).toFixed(1)}%`;

    if (els.stZoomReadout) {
      els.stZoomReadout.textContent = `${Number.isInteger(ganttZoom) ? ganttZoom : ganttZoom.toFixed(1)}×`;
    }

    // 放大时短朝代最小宽度自动更真实，缩小到1×时保留最小可见宽度
    ganttDynBars.forEach(({ el, d }) => {
      const rawPct = yearToPercent(d.end) - yearToPercent(d.start);
      el.style.width = `${Math.max(ganttZoom >= 4 ? 0.35 : 0.9, rawPct)}%`;
    });

    renderGanttTicks();

    // 同步强制重排并精确以“当前选中时间”为中心滚动定位，绝不跳回最前面
    const vpW = vp.clientWidth;
    const totalW = Math.max(canvas.scrollWidth, vpW * ganttZoom);
    if (totalW > vpW) {
      const targetScroll = Math.max(0, Math.min(totalW - vpW, focusPct * totalW - vpW * 0.5));
      vp.scrollLeft = targetScroll;
      requestAnimationFrame(() => {
        const latestW = canvas.scrollWidth;
        const latestVp = vp.clientWidth;
        if (latestW > latestVp) {
          vp.scrollLeft = Math.max(0, Math.min(latestW - latestVp, focusPct * latestW - latestVp * 0.5));
        }
      });
    } else {
      vp.scrollLeft = 0;
    }
  }

  function keepPlayheadInView() {
    const vp = els.stGanttViewport;
    const canvas = els.stGanttCanvas;
    if (!vp || !canvas || ganttZoom <= 1.01) return;
    const x = (yearToPercent(currentYear) / 100) * canvas.scrollWidth;
    const pad = vp.clientWidth * 0.16;
    if (x < vp.scrollLeft + pad || x > vp.scrollLeft + vp.clientWidth - pad) {
      vp.scrollLeft = Math.max(0, Math.min(canvas.scrollWidth - vp.clientWidth, x - vp.clientWidth * 0.5));
    }
  }

  let ganttEventsBound = false;

  // 重建独立甘特时间轴内容（切换中国史/世界史时自动完全重构）
  function rebuildSpaceTimeGantt() {
    const canvas = els.stGanttCanvas;
    if (!canvas || !stData) return;

    // 保留 playhead，清空旧轨道与刻度
    const ph = els.stPlayhead;
    canvas.innerHTML = "";
    canvas.style.width = "100%";
    if (ph) canvas.appendChild(ph);
    if (els.stZoomReadout) els.stZoomReadout.textContent = "1×";

    const dynRow = document.createElement("div");
    dynRow.className = "st-gantt-row-dynasty";
    ganttDynBars = [];
    const trackEnds = [-Infinity, -Infinity];
    stData.centralDynasties.forEach((d) => {
      const left = yearToPercent(d.start);
      const right = yearToPercent(d.end);
      let lane = 0;
      let hasOverlap = false;
      if (d.start < trackEnds[0]) {
        lane = 1;
        hasOverlap = true;
      }
      trackEnds[lane] = Math.max(trackEnds[lane], d.end);

      const bar = document.createElement("div");
      bar.className = `st-dynasty-bar ${hasOverlap ? "is-overlap-lane" : ""} ${d.isOriginCompressed ? "is-origin-compressed" : ""}`;
      bar.style.left = `${left}%`;
      bar.style.width = `${Math.max(0.9, right - left)}%`;
      bar.style.top = lane === 0 ? "2px" : "15px";
      bar.style.height = "12px";
      bar.style.lineHeight = "12px";
      bar.style.background = d.color;
      bar.title = `${d.name}（${formatYearShort(d.start)} — ${formatYearShort(d.end)}）${hasOverlap ? " · 与同期时间轴重叠" : ""} · 点击定位`;
      bar.textContent = d.name;
      bar.addEventListener("click", (e) => {
        e.stopPropagation();
        pausePlayback();
        setSpaceTimeYear(Math.round((d.start + d.end) / 2));
      });
      dynRow.appendChild(bar);
      ganttDynBars.push({ el: bar, d });
    });
    canvas.appendChild(dynRow);

    factionBarEls = [];
    stData.factions
      .filter((f) => f.id !== "central")
      .forEach((fac) => {
        const left = yearToPercent(fac.startYear);
        const right = yearToPercent(fac.endYear);
        const bar = document.createElement("button");
        bar.type = "button";
        bar.className = "st-faction-bar";
        bar.style.left = `${left}%`;
        bar.style.width = `${Math.max(2.6, right - left)}%`;
        bar.style.top = `${32 + (fac.row - 1) * 18}px`;
        bar.style.background = fac.cssColor;
        bar.textContent = fac.shortName;
        bar.title = `${fac.name}（${formatYearShort(fac.startYear)} — ${formatYearShort(fac.endYear)}）· 点击跳转`;

        bar.addEventListener("click", (e) => {
          e.stopPropagation();
          pausePlayback();
          // 在当前范围（中国史或世界史）查找对应章节并跳转
          let targetV = -1;
          let targetC = 0;
          for (let v = 0; v < volumes.length; v++) {
            const cIdx = (volumes[v].chapters || []).findIndex((c) => c.id === fac.chapterId);
            if (cIdx >= 0) {
              targetV = v;
              targetC = cIdx;
              break;
            }
          }
          if (targetV >= 0) {
            selectVolume(targetV, targetC, { skipYearReset: true });
          }
          const midYear = Math.round((fac.startYear + fac.endYear) * 0.45);
          setSpaceTimeYear(midYear, { autoFocusMoment: true });
        });

        canvas.appendChild(bar);
        factionBarEls.push({ el: bar, faction: fac });
      });

    ganttTicksRow = document.createElement("div");
    ganttTicksRow.className = "st-gantt-ticks";
    canvas.appendChild(ganttTicksRow);
    renderGanttTicks();
  }

  // 构建可放缩并行政权兴衰甘特时空图
  function initSpaceTimeGantt() {
    const canvas = els.stGanttCanvas;
    const vp = els.stGanttViewport;
    if (!canvas || !stData) return;

    rebuildSpaceTimeGantt();
    if (ganttEventsBound) return;
    ganttEventsBound = true;

    // 绑定放大 / 缩小 / 全览按钮
    if (els.stZoomInBtn) {
      els.stZoomInBtn.addEventListener("click", () => applyGanttZoom(ganttZoom * 1.8));
    }
    if (els.stZoomOutBtn) {
      els.stZoomOutBtn.addEventListener("click", () => applyGanttZoom(ganttZoom / 1.8));
    }
    if (els.stZoomResetBtn) {
      els.stZoomResetBtn.addEventListener("click", () => applyGanttZoom(1));
    }

    // 支持在时间轴区域直接用鼠标滚轮以“当前选中时间”为中心流畅放缩
    if (vp) {
      vp.addEventListener(
        "wheel",
        (e) => {
          if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.35 : 1 / 1.35;
            applyGanttZoom(ganttZoom * factor);
          }
        },
        { passive: false }
      );
    }

    let draggingGantt = false;
    const seekFromPointer = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const pct = (clientX - rect.left) / rect.width;
      setSpaceTimeYear(percentToYear(pct));
    };
    canvas.addEventListener("pointerdown", (e) => {
      if (e.target.classList.contains("st-faction-bar") || e.target.classList.contains("st-dynasty-bar")) return;
      draggingGantt = true;
      pausePlayback();
      seekFromPointer(e.clientX);
    });
    window.addEventListener("pointermove", (e) => {
      if (!draggingGantt) return;
      seekFromPointer(e.clientX);
    });
    window.addEventListener("pointerup", () => {
      draggingGantt = false;
    });
  }

  function setSpaceTimeYear(year, opts = {}) {
    currentYear = Math.max(stData.minYear, Math.min(stData.maxYear, year));
    const rounded = Math.round(currentYear);

    if (els.stSlider) {
      els.stSlider.value = String(Math.round(yearToPercent(currentYear) * 10));
      els.stSlider.setAttribute("aria-valuetext", formatYearFull(rounded));
    }
    if (els.stSliderYear) els.stSliderYear.textContent = formatYearShort(rounded);
    if (els.stYearReadout) els.stYearReadout.textContent = formatYearFull(rounded);
    if (els.stPlayhead) els.stPlayhead.style.left = `${yearToPercent(currentYear)}%`;
    keepPlayheadInView();

    const activeDyns = stData.centralDynasties.filter((d) => rounded >= d.start && rounded <= d.end);
    const prefix = stData.topPillPrefix || "中原";
    if (els.stDynastyPill) {
      if (activeDyns.length > 1) {
        els.stDynastyPill.textContent = `重叠并立：${activeDyns.map((d) => d.name).join(" ⇄ ")}`;
        els.stDynastyPill.classList.add("is-overlap");
      } else if (activeDyns.length === 1) {
        els.stDynastyPill.textContent = `${prefix}：${activeDyns[0].name}`;
        els.stDynastyPill.classList.remove("is-overlap");
      } else {
        els.stDynastyPill.textContent = `${prefix}：过渡期`;
        els.stDynastyPill.classList.remove("is-overlap");
      }
    }

    const climate =
      stData.climateEpochs.find((c) => rounded >= c.start && rounded <= c.end) ||
      stData.climateEpochs[0];
    const subPrefix = stData.subPillPrefix || "气候";
    if (els.stClimatePill) {
      els.stClimatePill.textContent = `${subPrefix}：${climate.label}`;
      els.stClimatePill.title = climate.tempNote;
    }

    const liveNames = [];
    factionBarEls.forEach(({ el, faction }) => {
      const isLive = rounded >= faction.startYear && rounded <= faction.endYear;
      el.classList.toggle("is-live", isLive);
      if (isLive) liveNames.push(faction.shortName);
    });
    if (els.stActiveFactions) {
      const actLabel = currentScope === "world" ? "活跃文明" : "周边活跃";
      els.stActiveFactions.textContent =
        liveNames.length > 0 ? `${actLabel}：${liveNames.join(" · ")}` : `${actLabel}：酝酿期`;
    }

    let nearestMoment = null;
    let minDiff = Infinity;
    stData.moments.forEach((m) => {
      const diff = Math.abs(m.year - rounded);
      if (diff < minDiff) {
        minDiff = diff;
        nearestMoment = m;
      }
    });
    if (els.stMomentNote && nearestMoment) {
      if (minDiff <= 85) {
        els.stMomentNote.textContent = `📍 ${formatYearShort(nearestMoment.year)} · ${nearestMoment.title}：${nearestMoment.summary}`;
      } else {
        els.stMomentNote.textContent = `🌡 ${climate.label}：${climate.tempNote}`;
      }
    }

    if (atlas3D) {
      atlas3D.setYear(currentYear);
      if (opts.autoFocusMoment && nearestMoment && minDiff <= 120) {
        if (nearestMoment.lonLat) {
          atlas3D.focusLonLat(nearestMoment.lonLat[0], nearestMoment.lonLat[1], 9.4);
        } else if (nearestMoment.pos) {
          atlas3D.focusLocation(nearestMoment.pos[0], nearestMoment.pos[1]);
        }
      }
    }
  }

  function startPlayback() {
    if (isPlaying) return;
    if (currentYear >= stData.maxYear - 2) currentYear = stData.minYear;
    isPlaying = true;
    lastFrameTs = performance.now();
    els.stPlayBtn.textContent = "⏸ 暂停时空演变";
    els.stPlayBtn.classList.add("playing");
    requestAnimationFrame(playbackTick);
  }

  function pausePlayback() {
    isPlaying = false;
    lastFrameTs = null;
    if (els.stPlayBtn) {
      els.stPlayBtn.textContent = "▶ 播放五千年时空演变";
      els.stPlayBtn.classList.remove("playing");
    }
  }

  function playbackTick(ts) {
    if (!isPlaying) return;
    if (lastFrameTs === null) lastFrameTs = ts;
    const dtSec = Math.min(0.1, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    const nextYear = currentYear + dtSec * 38 * playSpeed;
    if (nextYear >= stData.maxYear) {
      setSpaceTimeYear(stData.maxYear);
      pausePlayback();
      return;
    }
    setSpaceTimeYear(nextYear);
    requestAnimationFrame(playbackTick);
  }

  function initSpaceTimeControls() {
    if (els.stSlider) {
      els.stSlider.addEventListener("input", () => {
        pausePlayback();
        setSpaceTimeYear(percentToYear(Number(els.stSlider.value) / 1000));
      });
    }
    if (els.stPlayBtn) {
      els.stPlayBtn.addEventListener("click", () => {
        if (isPlaying) pausePlayback();
        else startPlayback();
      });
    }
    if (els.stSpeedBtn) {
      const speeds = [1, 2, 4];
      let sIdx = 0;
      els.stSpeedBtn.addEventListener("click", () => {
        sIdx = (sIdx + 1) % speeds.length;
        playSpeed = speeds[sIdx];
        els.stSpeedBtn.textContent = `${playSpeed}× 速度`;
      });
    }
  }

  function initThreeScenes() {
    if (typeof L !== "undefined" && typeof window.HistoricalAtlasRealMap === "function") {
      atlas3D = new window.HistoricalAtlasRealMap(els.atlasHost, els.atlasOverlay);
    } else if (typeof THREE !== "undefined" && typeof window.HistoricalAtlas3D === "function") {
      atlas3D = new window.HistoricalAtlas3D(els.atlasHost, els.atlasOverlay);
    } else {
      els.atlasHost.innerHTML =
        '<div style="padding:24px;color:#e6c278;">地图引擎未能加载，请检查脚本文件。</div>';
    }

    els.resetViewBtn.addEventListener("click", () => {
      if (atlas3D) atlas3D.resetView();
    });

    els.orbitToggleBtn.addEventListener("click", () => {
      if (!atlas3D) return;
      const on = atlas3D.toggleAutoOrbit();
      if (atlas3D instanceof window.HistoricalAtlasRealMap) {
        els.orbitToggleBtn.textContent = on ? "🏛 疆域" : "🏛 疆域(关)";
        els.orbitToggleBtn.classList.toggle("active", on);
      } else {
        els.orbitToggleBtn.textContent = on ? "⏸ 环游" : "▶ 环游";
      }
    });
  }

  const CHAPTER_IMAGE_FILES = {
    prologue: "assets/images/prologue.jpg",
    xiongnu: "assets/images/xiongnu.jpg",
    xianbei: "assets/images/xianbei.jpg",
    turkic: "assets/images/turkic.jpg",
    khitan_jurchen: "assets/images/khitan_jurchen.jpg",
    mongol: "assets/images/mongol.jpg",
    tibet_xixia: "assets/images/tibet_xixia.jpg",
    manchu: "assets/images/manchu.jpg",
    epilogue: "assets/images/epilogue.jpg",
    tang_zhenguan: "assets/images/tang_zhenguan.jpg",
    tang_wuzhou: "assets/images/tang_wuzhou.jpg",
    tang_kaiyuan: "assets/images/tang_kaiyuan.jpg",
    tang_anshi: "assets/images/tang_anshi.jpg",
    ming_hongwu: "assets/images/ming_hongwu.jpg",
    ming_yongle: "assets/images/ming_yongle.jpg",
    ming_middle: "assets/images/ming_middle.jpg",
    ming_late: "assets/images/ming_late.jpg"
  };

  function getChapterImagePath(ch) {
    if (ch && ch.image) return ch.image;
    return (ch && CHAPTER_IMAGE_FILES[ch.id]) || "assets/images/cover.jpg";
  }

  function getChapterArtwork(ch) {
    if (artworks[ch.id]) return artworks[ch.id];
    const mapArt = {
      tang_zhenguan: "tang_changan",
      tang_wuzhou: "tang_wuzhou",
      tang_kaiyuan: "tang_kaiyuan",
      tang_anshi: "tang_anshi",
      ming_hongwu: "ming_hongwu",
      ming_yongle: "ming_yongle",
      ming_middle: "ming_middle",
      ming_late: "ming_late"
    };
    return artworks[mapArt[ch.id]] || artworks.prologue;
  }

  function renderChapter(idx, opts = {}) {
    const vol = getCurrentVolume();
    currentChapterIdx = Math.max(0, Math.min(vol.chapters.length - 1, idx));
    const ch = vol.chapters[currentChapterIdx];

    document.querySelectorAll(".toc-item").forEach((el, i) => {
      el.classList.toggle("active", activeView === "reader" && i === currentChapterIdx);
    });

    if (els.progressText) {
      els.progressText.textContent = `${vol.volumeNumber} · 第 ${currentChapterIdx + 1} / ${vol.chapters.length} 篇`;
    }

    const svgMarkup = getChapterArtwork(ch);
    const imgPath = getChapterImagePath(ch);

    // 匹配本章的时空坐标节点
    const chapterMoments = stData.moments.filter((m) => m.chapterId === ch.id);
    const volToDynasty = {
      vol_xiazhou: "zhou",
      vol_qin: "qin",
      vol_han: "han",
      vol_sanguo: "sanguo",
      vol_jin: "jin",
      vol_nanbeichao: "beichao",
      vol_suitang: "sui",
      vol2_tang: "tang",
      vol_wudai: "wudai",
      vol_beisong: "song",
      vol_liaojinxia: "liaojinxia",
      vol_nansong: "song",
      vol_yuan: "yuan",
      vol3_ming: "ming",
      vol_qing: "qing"
    };
    const shortcutRightBtn =
      vol.id === "vol1_steppe"
        ? `<button type="button" class="st-inline-lineage-link" data-open-lineage="${ch.id}">🧬 查看民族血缘图谱 →</button>`
        : `<button type="button" class="st-inline-lineage-link" data-open-dynasty="${volToDynasty[vol.id] || "tang"}">👑 查看朝代与政权图谱 →</button>`;

    const anchorsHtml =
      chapterMoments.length > 0
        ? `
      <div class="chapter-spacetime-strip">
        <div class="chapter-st-heading">
          <span>📍 本章时空坐标（点击自动浮层展开中文时空地图并定位）</span>
          ${shortcutRightBtn}
        </div>
        <div class="chapter-st-pills">
          ${chapterMoments
            .map(
              (m, i) => `
            <button type="button" class="st-anchor-btn ${i === 0 ? "active" : ""}" data-moment-id="${m.id}">
              <span class="st-anchor-year">${formatYearShort(m.year)}</span>
              <span>${m.title}</span>
            </button>`
            )
            .join("")}
        </div>
      </div>`
        : "";

    const factsHtml = (ch.keyFacts || [])
      .map(
        (f) => `
      <div class="fact-card">
        <div class="fact-label">${f.label}</div>
        <div class="fact-value">${f.value}</div>
      </div>`
      )
      .join("");

    const sectionsHtml = (ch.sections || [])
      .map(
        (sec) => `
      <section class="history-section">
        <h3>${sec.heading}</h3>
        ${sec.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      </section>`
      )
      .join("");

    const folkloreHtml = (ch.folklore || [])
      .map(
        (item) => `
      <article class="folklore-card">
        <div class="folklore-header">
          <span class="folklore-stamp">⚠ 野史标注</span>
          <span class="folklore-tag">${item.tag}</span>
        </div>
        <div class="folklore-title">${item.title}</div>
        <p class="folklore-story">${item.story}</p>
        <div class="factcheck-box">
          <strong>【正史考辨】</strong>${item.factCheck.replace(/^正史[^：]*：/, "")}
        </div>
      </article>`
      )
      .join("");

    const prevCh = currentChapterIdx > 0 ? vol.chapters[currentChapterIdx - 1] : null;
    const nextCh = currentChapterIdx < vol.chapters.length - 1 ? vol.chapters[currentChapterIdx + 1] : null;

    const rawChapterHtml = `
      <article class="chapter-paper">
        <div class="chapter-meta-row">
          <span class="chapter-num-pill">${vol.volumeNumber} · ${ch.number}</span>
          <span class="chapter-era-badge">⏳ ${ch.era}</span>
          <span class="chapter-region-badge">🗺 ${ch.regionLabel}</span>
        </div>

        <h2 class="chapter-title">${ch.title}</h2>
        <p class="chapter-subtitle">${ch.subtitle}</p>

        ${anchorsHtml}

        <figure class="illustration-frame">
          <div class="illustration-canvas illustration-clickable" title="点击放大赏析高清历史画卷">
            <img class="chapter-art-img" src="${imgPath}" alt="${ch.title}" />
            <span class="illustration-zoom-hint">🔍 点击赏析原图</span>
          </div>
          <figcaption class="illustration-caption">
            <span>${ch.imageCaption}</span>
            <span style="white-space:nowrap;color:#847463;">高清典藏画卷</span>
          </figcaption>
        </figure>

        <div class="key-facts-grid">${factsHtml}</div>

        ${sectionsHtml}

        ${
          ch.artifact && ch.artifactTitle
            ? `
        <section class="chapter-artifact-card" aria-label="本章专属馆藏文物图鉴">
          <div id="chapter-artifact-photo-wrap" class="chapter-artifact-stage is-photo-stage" title="点击放大高清馆藏文物图片">
            <img
              id="chapter-artifact-img"
              class="chapter-artifact-img"
              src="assets/images/artifacts/${ch.artifact}.jpg"
              alt="${ch.artifactTitle.replace(/[（(][^）)]*3D[^）)]*[）)]/gi, "").trim()}"
              loading="lazy"
            />
            <span class="chapter-artifact-zoom">🔍 点击赏析</span>
          </div>
          <div class="chapter-artifact-meta">
            <div class="chapter-artifact-badge">🏺 本章专属馆藏器物图鉴</div>
            <h4>${ch.artifactTitle.replace(/[（(][^）)]*3D[^）)]*[）)]/gi, "").trim()}</h4>
            <p>${ch.artifactDesc || ""}</p>
          </div>
        </section>`
            : ""
        }

        <section class="folklore-block">
          <div class="folklore-section-title">
            <h3>🏮 史海拾遗 · 野史与演义（已与正史区分标注）</h3>
          </div>
          ${folkloreHtml}
        </section>

        <nav class="chapter-pager">
          <button class="pager-btn prev" id="btn-prev-chapter" ${prevCh ? "" : "disabled"}>
            <div class="pager-dir">← 上一章</div>
            <div class="pager-label">${prevCh ? `${prevCh.number} · ${prevCh.title}` : "已是本卷首章"}</div>
          </button>
          <button class="pager-btn next" id="btn-next-chapter" ${nextCh ? "" : "disabled"}>
            <div class="pager-dir">下一章 →</div>
            <div class="pager-label">${nextCh ? `${nextCh.number} · ${nextCh.title}` : "已是本卷终章"}</div>
          </button>
        </nav>
      </article>
    `;

    els.chapterContainer.innerHTML =
      typeof window.enhanceHistoricalHtml === "function"
        ? window.enhanceHistoricalHtml(rawChapterHtml, { isWorld: currentScope === "world" })
        : rawChapterHtml;

    // 绑定正文时空锚点按钮（点击自动展开浮层地图并聚焦真实经纬度）
    els.chapterContainer.querySelectorAll(".st-anchor-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        pausePlayback();
        const mid = btn.dataset.momentId;
        const m = stData.moments.find((item) => item.id === mid);
        if (!m) return;
        els.chapterContainer.querySelectorAll(".st-anchor-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        openMapDrawer();
        setSpaceTimeYear(m.year);
        setTimeout(() => {
          if (atlas3D) {
            if (m.lonLat) atlas3D.focusLonLat(m.lonLat[0], m.lonLat[1], 8.8);
            else if (m.pos) atlas3D.focusLocation(m.pos[0], m.pos[1]);
          }
        }, 120);
      });
    });

    // 绑定民族血缘图谱或朝代帝王表快捷按钮
    els.chapterContainer.querySelectorAll("[data-open-lineage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mapChapterToNode = {
          prologue: "huaxia",
          xiongnu: "xiongnu",
          xianbei: "xianbei",
          turkic: "turk",
          khitan_jurchen: "khitan",
          mongol: "mongol",
          tibet_xixia: "tibet",
          manchu: "manchu",
          epilogue: "huaxia"
        };
        switchView("lineage", mapChapterToNode[btn.dataset.openLineage] || "xianbei");
      });
    });

    els.chapterContainer.querySelectorAll("[data-open-dynasty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("dynasty", btn.dataset.openDynasty);
      });
    });

    const prevBtn = document.getElementById("btn-prev-chapter");
    const nextBtn = document.getElementById("btn-next-chapter");
    if (prevBtn && prevCh) {
      prevBtn.addEventListener("click", () => {
        renderChapter(currentChapterIdx - 1);
        renderTOC();
      });
    }
    if (nextBtn && nextCh) {
      nextBtn.addEventListener("click", () => {
        renderChapter(currentChapterIdx + 1);
        renderTOC();
      });
    }

    const artCanvas = els.chapterContainer.querySelector(".illustration-canvas");
    const artImg = els.chapterContainer.querySelector(".chapter-art-img");
    if (artImg) {
      artImg.addEventListener("error", () => {
        if (artCanvas && svgMarkup) artCanvas.innerHTML = svgMarkup;
      });
      if (artCanvas) {
        artCanvas.addEventListener("click", () => {
          openLightbox(imgPath, ch.title, `${ch.number} · ${ch.title} — ${ch.imageCaption}`);
        });
      }
    }

    els.readerScroll.scrollTop = 0;

    if (atlas3D) atlas3D.setChapter(ch);
    const artifactPhotoWrap = document.getElementById("chapter-artifact-photo-wrap");
    if (artifactPhotoWrap && ch.artifact) {
      const cleanTitle = (ch.artifactTitle || "").replace(/[（(][^）)]*3D[^）)]*[）)]/gi, "").trim();
      artifactPhotoWrap.addEventListener("click", () => {
        openLightbox(
          `assets/images/artifacts/${ch.artifact}.jpg`,
          cleanTitle,
          `${cleanTitle} — ${ch.artifactDesc || ""}`
        );
      });
    }

    // 历朝文物高清实物图鉴卡片点击全屏赏析
    els.chapterContainer.querySelectorAll(".relic-gallery-card[data-lightbox-src]").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(
          card.dataset.lightboxSrc,
          card.dataset.lightboxTitle || "",
          card.dataset.lightboxCaption || card.dataset.lightboxTitle || ""
        );
      });
    });

    // 世界史 GDP 排名演变互动图表挂载
    const gdpWidgetHost = document.getElementById("world-gdp-race-widget");
    if (gdpWidgetHost) {
      mountWorldGdpRaceWidget(gdpWidgetHost);
    }

    // 世界各国国旗与相似国旗对比组件挂载
    const flagsWidgetHost = document.getElementById("world-flags-widget-host");
    if (flagsWidgetHost && typeof window.mountWorldFlagsWidget === "function") {
      window.mountWorldFlagsWidget(flagsWidgetHost);
    }

    if (!opts.skipYearReset) {
      pausePlayback();
      const targetYear =
        chapterMoments.length > 0
          ? chapterMoments[0].year
          : ch.id === "epilogue"
            ? 1759
            : ch.eraStart;
      setSpaceTimeYear(targetYear);
    }

    els.atlasSubtitle.textContent = `${vol.volumeNumber} · ${ch.number} · ${ch.regionLabel}`;

    const routes = (ch.mapConfig && ch.mapConfig.routes) || [];
    els.atlasLegend.innerHTML = routes
      .map(
        (r) =>
          `<span class="legend-chip"><span class="legend-dot" style="background:${hexToCss(r.color)};"></span>${r.name}</span>`
      )
      .join("");

    syncUrlHash();
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.artLightbox && !els.artLightbox.classList.contains("hidden")) {
        closeLightbox();
        return;
      }
      if (isMapDrawerOpen && window.innerWidth <= 1180) {
        closeMapDrawer();
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      hideCover(false);
      if (els.sidebarSearchInput) els.sidebarSearchInput.focus();
      return;
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === "KeyM" || e.key.toLowerCase() === "m")) {
      e.preventDefault();
      toggleMapDrawer();
      return;
    }
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "/") {
      e.preventDefault();
      if (els.sidebarSearchInput) els.sidebarSearchInput.focus();
      return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.code === "KeyM" || e.key.toLowerCase() === "m")) {
      e.preventDefault();
      toggleMapDrawer();
      return;
    }
    if (activeView === "reader") {
      if (e.key === "ArrowRight") {
        renderChapter(currentChapterIdx + 1);
        renderTOC();
      }
      if (e.key === "ArrowLeft") {
        renderChapter(currentChapterIdx - 1);
        renderTOC();
      }
    }
    if (e.code === "Space" && e.target === document.body) {
      e.preventDefault();
      if (isPlaying) pausePlayback();
      else startPlayback();
    }
  });

  // 初始化全部模块
  initScopeSwitcher();
  initCover();
  initSidebarIndex();
  initMapDrawerControls();
  initSpaceTimeGantt();
  initSpaceTimeControls();
  initThreeScenes();
  initMapSearch();
  initDynastyModule();
  initLineageModule();

  let gdpRaceTimer = null;

  function mountWorldGdpRaceWidget(host) {
    if (gdpRaceTimer) {
      clearInterval(gdpRaceTimer);
      gdpRaceTimer = null;
    }

    const COLOR_MAP = {
      中国: "#c83228",
      印度: "#d47a24",
      美国: "#2b5f9e",
      英国: "#3b8bb0",
      德国: "#4a5a6a",
      日本: "#c94b64",
      法国: "#5b76b8",
      意大利: "#4d8a5a",
      罗马帝国: "#a8362a",
      阿拉伯帝国: "#2e8b6a",
      奥斯曼帝国: "#256d54",
      波斯: "#8e6a3a",
      俄国: "#7d4e8c",
      苏联: "#9e2b2b",
      俄罗斯: "#7d4e8c",
      西班牙: "#c98528",
      巴西: "#3a9a65",
      加拿大: "#b55046"
    };

    const SNAPSHOTS = [
      {
        year: "公元 1 年",
        era: "西汉 · 古印度 · 罗马和平",
        unit: "% 全球份额（Maddison PPP）",
        note: "古典农耕鼎盛期：古印度与中国西汉合计占据全球 GDP 约 58%，地中海罗马帝国紧随其后。",
        rows: [
          { name: "印度", val: 32.9 },
          { name: "中国", val: 26.2 },
          { name: "罗马帝国", val: 21.5 },
          { name: "波斯", val: 4.1 },
          { name: "日本", val: 0.5 }
        ]
      },
      {
        year: "1000 年",
        era: "北宋 · 印度诸国 · 阿拉伯黄金时代",
        unit: "% 全球份额（Maddison PPP）",
        note: "北宋商品经济爆发、交子与活字印刷问世，中国与印度稳居世界前二，伊斯兰世界与拜占庭繁荣。",
        rows: [
          { name: "印度", val: 28.9 },
          { name: "中国", val: 22.7 },
          { name: "阿拉伯帝国", val: 11.2 },
          { name: "意大利", val: 2.3 },
          { name: "法国", val: 2.2 },
          { name: "日本", val: 2.7 },
          { name: "英国", val: 0.7 }
        ]
      },
      {
        year: "1500 年",
        era: "大明中叶 · 大航海前夜",
        unit: "% 全球份额（Maddison PPP）",
        note: "哥伦布刚抵达美洲，全球财富中心仍在亚洲：明朝以约四分之一世界份额高居第一。",
        rows: [
          { name: "中国", val: 24.9 },
          { name: "印度", val: 24.4 },
          { name: "意大利", val: 4.7 },
          { name: "法国", val: 4.4 },
          { name: "德国", val: 3.3 },
          { name: "日本", val: 3.1 },
          { name: "奥斯曼帝国", val: 2.7 },
          { name: "英国", val: 1.1 }
        ]
      },
      {
        year: "1700 年",
        era: "清康熙 · 莫卧儿巅峰 · 欧洲启蒙",
        unit: "% 全球份额（Maddison PPP）",
        note: "莫卧儿印度与康熙大清并驾齐驱，西欧靠大西洋贸易与殖民扩张开始加速追赶。",
        rows: [
          { name: "印度", val: 24.4 },
          { name: "中国", val: 22.3 },
          { name: "法国", val: 5.3 },
          { name: "日本", val: 4.1 },
          { name: "意大利", val: 3.9 },
          { name: "德国", val: 3.7 },
          { name: "英国", val: 2.9 },
          { name: "俄国", val: 2.6 }
        ]
      },
      {
        year: "1820 年",
        era: "工业革命爆发 · 大分流最后拐点",
        unit: "% 全球份额（Maddison PPP）",
        note: "清朝人口突破3.8亿最后一次以32.9%登顶，但英国凭借蒸汽机与近代金融开启全球逆转。",
        rows: [
          { name: "中国", val: 32.9 },
          { name: "印度", val: 16.0 },
          { name: "法国", val: 5.5 },
          { name: "英国", val: 5.2 },
          { name: "俄国", val: 5.4 },
          { name: "德国", val: 3.9 },
          { name: "日本", val: 3.0 },
          { name: "美国", val: 1.8 }
        ]
      },
      {
        year: "1870 年",
        era: "维多利亚“世界工厂”与美国工业腾飞",
        unit: "% 全球份额（Maddison PPP）",
        note: "大分流全面兑现：欧美工业国彻底拉开代差，英国与美国直追中国，德法俄同步工业化。",
        rows: [
          { name: "中国", val: 17.1 },
          { name: "印度", val: 12.1 },
          { name: "英国", val: 9.0 },
          { name: "美国", val: 8.9 },
          { name: "俄国", val: 7.5 },
          { name: "德国", val: 6.5 },
          { name: "法国", val: 6.5 },
          { name: "意大利", val: 3.8 }
        ]
      },
      {
        year: "1913 年",
        era: "一战前夜 · 美国登顶世界第一",
        unit: "% 全球份额（Maddison PPP）",
        note: "美国借第二次工业革命以压倒性优势稳居世界第一，德国超越英国成为欧洲第一工业强国。",
        rows: [
          { name: "美国", val: 18.9 },
          { name: "中国", val: 8.8 },
          { name: "德国", val: 8.7 },
          { name: "俄国", val: 8.5 },
          { name: "英国", val: 8.2 },
          { name: "印度", val: 7.5 },
          { name: "法国", val: 5.3 },
          { name: "日本", val: 2.6 }
        ]
      },
      {
        year: "1960 年",
        era: "冷战鼎盛 · 美苏两极与西欧复苏",
        unit: "万亿美元（名义 GDP）",
        note: "二战后美国占全球名义产出近40%；苏联重工业居全球第二；西欧与日本加速战后复兴。",
        rows: [
          { name: "美国", val: 0.54 },
          { name: "苏联", val: 0.25 },
          { name: "德国", val: 0.084 },
          { name: "英国", val: 0.073 },
          { name: "法国", val: 0.062 },
          { name: "中国", val: 0.060 },
          { name: "日本", val: 0.044 },
          { name: "意大利", val: 0.040 }
        ]
      },
      {
        year: "1980 年",
        era: "日本制造业奇迹 · 中国改革开放启幕",
        unit: "万亿美元（名义 GDP）",
        note: "日本稳居世界第二大经济体，联邦德国与法英紧随其后；中国刚刚启动改革开放（0.31万亿）。",
        rows: [
          { name: "美国", val: 2.86 },
          { name: "日本", val: 1.13 },
          { name: "苏联", val: 1.07 },
          { name: "德国", val: 0.95 },
          { name: "法国", val: 0.70 },
          { name: "英国", val: 0.56 },
          { name: "意大利", val: 0.48 },
          { name: "中国", val: 0.31 }
        ]
      },
      {
        year: "1995 年",
        era: "冷战结束 · 美元与日元泡沫高峰",
        unit: "万亿美元（名义 GDP）",
        note: "广场协议后日元飙升，日本名义 GDP 达 5.55 万亿（一度逼近美国的72%）；中国跃入世界前八。",
        rows: [
          { name: "美国", val: 7.64 },
          { name: "日本", val: 5.55 },
          { name: "德国", val: 2.59 },
          { name: "法国", val: 1.60 },
          { name: "英国", val: 1.35 },
          { name: "意大利", val: 1.17 },
          { name: "巴西", val: 0.77 },
          { name: "中国", val: 0.73 }
        ]
      },
      {
        year: "2010 年",
        era: "入世十年 · 中国历史性跃居世界第二",
        unit: "万亿美元（名义 GDP）",
        note: "2008全球金融危机后，中国凭完整产业链与基建于 2010 年正式超越日本，跃居全球第二大经济体！",
        rows: [
          { name: "美国", val: 15.05 },
          { name: "中国", val: 6.09 },
          { name: "日本", val: 5.76 },
          { name: "德国", val: 3.42 },
          { name: "法国", val: 2.65 },
          { name: "英国", val: 2.49 },
          { name: "巴西", val: 2.21 },
          { name: "意大利", val: 2.13 }
        ]
      },
      {
        year: "2025 年",
        era: "AI 与多极时代 · 美中双雄与印度跃升",
        unit: "万亿美元（IMF 名义估算）",
        note: "美国与人工智能科技驱动稳居第一，中国稳居第二（按购买力平价 PPP 居全球第一），德国重回第三，印度跻身全球前五。",
        rows: [
          { name: "美国", val: 29.8 },
          { name: "中国", val: 19.2 },
          { name: "德国", val: 4.74 },
          { name: "日本", val: 4.18 },
          { name: "印度", val: 4.10 },
          { name: "英国", val: 3.73 },
          { name: "法国", val: 3.21 },
          { name: "意大利", val: 2.42 }
        ]
      }
    ];

    let idx = SNAPSHOTS.length - 1;
    let playing = false;

    host.innerHTML = `
      <div class="gdp-race-head">
        <div>
          <span class="gdp-race-year" id="gdp-race-year"></span>
          <span class="gdp-race-era" id="gdp-race-era"></span>
        </div>
        <div class="gdp-race-controls">
          <button type="button" class="pill-btn active" id="gdp-play-btn">▶ 播放两千年排名演变</button>
          <span class="gdp-race-unit" id="gdp-race-unit"></span>
        </div>
      </div>
      <div class="gdp-year-pills" id="gdp-year-pills">
        ${SNAPSHOTS.map((s, i) => `<button type="button" class="gdp-year-pill" data-gdp-idx="${i}">${s.year.replace(" 年", "").replace("公元 ", "AD")}</button>`).join("")}
      </div>
      <div class="gdp-bars-list" id="gdp-bars-list"></div>
      <p class="gdp-race-note" id="gdp-race-note"></p>
    `;

    const yearEl = host.querySelector("#gdp-race-year");
    const eraEl = host.querySelector("#gdp-race-era");
    const unitEl = host.querySelector("#gdp-race-unit");
    const listEl = host.querySelector("#gdp-bars-list");
    const noteEl = host.querySelector("#gdp-race-note");
    const playBtn = host.querySelector("#gdp-play-btn");
    const pills = Array.from(host.querySelectorAll(".gdp-year-pill"));

    const renderSnap = (i) => {
      idx = Math.max(0, Math.min(SNAPSHOTS.length - 1, i));
      const snap = SNAPSHOTS[idx];
      const sorted = [...snap.rows].sort((a, b) => b.val - a.val);
      const maxVal = sorted[0].val || 1;
      const isPct = snap.unit.startsWith("%");

      yearEl.textContent = snap.year;
      eraEl.textContent = snap.era;
      unitEl.textContent = `口径：${snap.unit}`;
      noteEl.textContent = `💡 阶段解读：${snap.note}`;

      pills.forEach((p, pi) => p.classList.toggle("active", pi === idx));

      listEl.innerHTML = sorted
        .map((r, rank) => {
          const pct = Math.max(5, (r.val / maxVal) * 100);
          const color = COLOR_MAP[r.name] || "#6c7a89";
          const valText = isPct ? `${r.val.toFixed(1)}%` : `$${r.val.toFixed(2)} 万亿`;
          return `
            <div class="gdp-bar-row">
              <span class="gdp-rank-num">#${rank + 1}</span>
              <span class="gdp-country-name">${r.name}</span>
              <div class="gdp-bar-track">
                <div class="gdp-bar-fill" style="width:${pct.toFixed(1)}%;background:${color};"></div>
              </div>
              <span class="gdp-bar-val">${valText}</span>
            </div>
          `;
        })
        .join("");
    };

    pills.forEach((p) => {
      p.addEventListener("click", () => {
        if (playing) {
          playing = false;
          clearInterval(gdpRaceTimer);
          gdpRaceTimer = null;
          playBtn.textContent = "▶ 播放两千年排名演变";
        }
        renderSnap(Number(p.dataset.gdpIdx));
      });
    });

    playBtn.addEventListener("click", () => {
      if (playing) {
        playing = false;
        clearInterval(gdpRaceTimer);
        gdpRaceTimer = null;
        playBtn.textContent = "▶ 播放两千年排名演变";
        return;
      }
      playing = true;
      playBtn.textContent = "⏸ 暂停演变";
      if (idx >= SNAPSHOTS.length - 1) renderSnap(0);
      gdpRaceTimer = setInterval(() => {
        if (!document.body.contains(host)) {
          clearInterval(gdpRaceTimer);
          gdpRaceTimer = null;
          return;
        }
        if (idx >= SNAPSHOTS.length - 1) {
          playing = false;
          clearInterval(gdpRaceTimer);
          gdpRaceTimer = null;
          playBtn.textContent = "▶ 重播两千年排名演变";
          return;
        }
        renderSnap(idx + 1);
      }, 1350);
    });

    renderSnap(idx);
  }

  // 统一 URL Hash 路由：支持每一卷/章节/图谱独立 URL，刷新页面或分享链接原样恢复，支持浏览器前进/后退
  function applyRouteFromHash(rawHash) {
    const cleaned = decodeURIComponent((rawHash || window.location.hash || "").replace(/^#\/?/, "")).trim();
    isApplyingRoute = true;
    try {
      if (!cleaned) {
        if (currentScope !== "china") switchScope("china", { skipWelcome: true });
        switchView("welcome");
        return;
      }

      const segs = cleaned.split("/").filter(Boolean);
      let targetScope = null;
      let targetKey = segs[0];
      let targetCh = segs[1] || null;

      if (segs[0] === "china" || segs[0] === "world") {
        targetScope = segs[0];
        targetKey = segs[1] || "";
        targetCh = segs[2] || null;
      } else {
        // 兼容旧版或简短 hash（如 #vol_sanguo、#wvol_ai、#dynasty、#sanguo_chibi）
        if (worldVolumes.some((v) => v.id === segs[0] || v.chapters.some((c) => c.id === segs[0]))) {
          targetScope = "world";
        } else {
          targetScope = "china";
        }
      }

      if (targetScope && targetScope !== currentScope) {
        switchScope(targetScope, { skipWelcome: true });
      }

      if (!targetKey || targetKey === "welcome") {
        switchView("welcome");
        return;
      }
      if (targetKey === "dynasty") {
        switchView("dynasty", currentScope === "world" ? "w_rome" : "tang");
        return;
      }
      if (targetKey === "lineage" && currentScope === "china") {
        switchView("lineage", "xianbei");
        return;
      }
      if (targetKey === "spacetime" || targetKey === "worldchart") {
        if (currentScope !== "world") switchScope("world", { skipWelcome: true });
        switchView("worldchart");
        return;
      }

      // 兼容旧别名
      const aliasVol = targetKey === "tang" ? "vol2_tang" : targetKey === "ming" ? "vol3_ming" : targetKey;
      const vIdx = volumes.findIndex((v) => v.id === aliasVol);
      if (vIdx >= 0) {
        let chIdx = 0;
        if (targetCh) {
          const foundCh = volumes[vIdx].chapters.findIndex((c) => c.id === targetCh);
          if (foundCh >= 0) chIdx = foundCh;
        }
        selectVolume(vIdx, chIdx);
        return;
      }

      // 按章节 id 查找
      for (let v = 0; v < volumes.length; v++) {
        const cIdx = volumes[v].chapters.findIndex((c) => c.id === targetKey);
        if (cIdx >= 0) {
          selectVolume(v, cIdx);
          return;
        }
      }

      switchView("welcome");
    } finally {
      isApplyingRoute = false;
      syncUrlHash({ replace: true });
    }
  }

  window.addEventListener("hashchange", () => {
    if (isApplyingRoute) return;
    applyRouteFromHash(window.location.hash);
  });

  applyRouteFromHash(window.location.hash);
})();
