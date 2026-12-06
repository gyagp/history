// 《史海浮沉录 · 世界史》独立全球时空与疆域数据层（公元前 3100 年 — 公元 2026 年）
// 与中国史时间轴及地图完全独立：支持全球经纬度视野（[-60, -170] 到 [78, 175]）、不绘制中国长城/400mm线，按全球时代与文明板块独立推演

window.WORLD_SPACETIME_DATA = {
  scope: "world",
  minYear: -3100,
  maxYear: 2026,
  defaultYear: -331,
  defaultCenter: [28, 22],
  defaultZoom: 2.25,
  maxBounds: [
    [-68, -178],
    [80, 178]
  ],
  ganttTitle: "📊 世界文明时空对照（滚轮可缩放 · 上：世界大时代 · 下：各大帝国与文明板块）",
  topPillPrefix: "世界时代",
  subPillPrefix: "文明主轴",

  centralDynasties: [
    { name: "大河文明（埃及·两河·印度·中华）", start: -3100, end: -800, color: "#a87638" },
    { name: "轴心时代（希腊·波斯·先秦百家）", start: -800, end: -300, color: "#3b7ea1" },
    { name: "古典帝国（罗马·汉·安息·贵霜）", start: -300, end: 476, color: "#b8362a" },
    { name: "中世纪（唐宋·拜占庭·阿拉伯·欧洲）", start: 476, end: 1453, color: "#5e6f8c" },
    { name: "文艺复兴、大航海与明清", start: 1400, end: 1650, color: "#c98528" },
    { name: "启蒙、革命与工业化", start: 1650, end: 1914, color: "#2d7c70" },
    { name: "两次世界大战", start: 1914, end: 1945, color: "#7a3b3b" },
    { name: "冷战与多极全球化时代", start: 1945, end: 2026, color: "#2c5f9e" }
  ],

  climateEpochs: [
    { start: -3100, end: -1200, label: "青铜大河文明期", tempNote: "尼罗河与幼发拉底河孕育人类最早文字、法典与金字塔", shiftLat: 0 },
    { start: -1199, end: -300, label: "铁器与轴心时代", tempNote: "希腊哲学、波斯行省制与佛教同时绽放，地中海商路贯通", shiftLat: 0 },
    { start: -299, end: 476, label: "罗马和平与欧亚联通", tempNote: "地中海成为“罗马内湖”，丝路两端连接汉朝与罗马", shiftLat: 0 },
    { start: 477, end: 1453, label: "欧亚交锋与黄金商贸", tempNote: "拜占庭、阿拉伯智慧宫与欧亚草原商道重塑旧大陆", shiftLat: 0 },
    { start: 1454, end: 1760, label: "全球大航海时代", tempNote: "哥伦布、达伽马与麦哲伦首次把五大洲七大洋连成一体", shiftLat: 0 },
    { start: 1761, end: 1914, label: "蒸汽与电气工业革命", tempNote: "机器大生产、铁路与轮船改写人类生产力与世界版图", shiftLat: 0 },
    { start: 1915, end: 1945, label: "全球大战与旧秩序崩塌", tempNote: "反法西斯同盟战胜纳粹与军国主义，联合国由此诞生", shiftLat: 0 },
    { start: 1946, end: 2026, label: "太空、信息与多极时代", tempNote: "阿波罗登月、互联网与全球科技协作开启人类新纪元", shiftLat: 0 }
  ],

  // 世界各大文明与帝国并行甘特条（4 行，含贯穿五千年的中华文明主轴）
  factions: [
    { id: "w_egypt", name: "古埃及 / 美索不达米亚", shortName: "埃及·两河", chapterId: "world_egypt_meso", cssColor: "#c89238", startYear: -3100, endYear: -332, row: 1 },
    { id: "w_greece_persia", name: "波斯 · 古希腊 · 亚历山大", shortName: "希腊·波斯", chapterId: "world_greece", cssColor: "#3b8bb0", startYear: -800, endYear: -146, row: 2 },
    { id: "w_rome", name: "罗马共和国 / 罗马帝国", shortName: "罗马帝国", chapterId: "world_rome", cssColor: "#c23b2b", startYear: -509, endYear: 476, row: 3 },
    { id: "w_byzantium", name: "拜占庭帝国（东罗马）", shortName: "拜占庭", chapterId: "world_rome", cssColor: "#7e5a8c", startYear: 395, endYear: 1453, row: 3 },
    { id: "w_islam", name: "阿拉伯帝国 · 奥斯曼帝国", shortName: "阿拉伯·奥斯曼", chapterId: "world_islam", cssColor: "#2e8b6a", startYear: 632, endYear: 1922, row: 1 },
    { id: "w_ren_voy", name: "文艺复兴 · 海洋帝国", shortName: "文艺复兴·大航海", chapterId: "world_voyages", cssColor: "#d48828", startYear: 1400, endYear: 1750, row: 2 },
    { id: "w_china_civ", name: "中华文明（良渚·夏商周·汉唐宋元明清至现代中国）", shortName: "中华文明（五千年绵延）", chapterId: "world_egypt_meso", cssColor: "#c44536", startYear: -3100, endYear: 2026, row: 4 },
    { id: "w_britain", name: "工业革命 · 大英与列强", shortName: "工业革命·日不落", chapterId: "world_industrial", cssColor: "#2f6b9e", startYear: 1760, endYear: 1945, row: 3 },
    { id: "w_modern", name: "现代世界 · 美苏与多极化", shortName: "二战·冷战·当代", chapterId: "world_coldwar", cssColor: "#3b6ea5", startYear: 1914, endYear: 2026, row: 2 }
  ],

  // 真实全球经纬度历史帝国疆域多边形（与时间轴联动）
  territorySnapshots: [
    // === 上古大河文明（前3100 — 前550） ===
    {
      id: "wt_egypt",
      name: "古埃及王国（尼罗河流域）",
      startYear: -3100,
      endYear: -332,
      color: "#d49a38",
      labelPos: [30.8, 27.0],
      polygon: [
        [28.5, 31.3], [32.8, 31.4], [34.2, 27.5], [33.5, 21.5], [30.0, 21.5], [28.0, 26.5]
      ]
    },
    {
      id: "wt_meso",
      name: "美索不达米亚（苏美尔·巴比伦·亚述）",
      startYear: -3100,
      endYear: -539,
      color: "#3b8bb0",
      labelPos: [44.4, 33.2],
      polygon: [
        [37.5, 37.2], [43.5, 37.6], [48.5, 33.5], [48.2, 29.8], [43.0, 30.2], [38.0, 33.5]
      ]
    },
    {
      id: "wt_indus",
      name: "古印度文明（哈拉帕 / 孔雀王朝）",
      startYear: -2600,
      endYear: -185,
      color: "#d46a38",
      labelPos: [76.5, 25.5],
      polygon: [
        [67.5, 25.0], [72.0, 33.0], [82.0, 28.0], [88.0, 22.5], [79.0, 15.0], [72.5, 20.5]
      ]
    },

    // === 希腊、波斯与亚历山大帝国（前800 — 前146） ===
    {
      id: "wt_greece",
      name: "古希腊城邦世界（雅典·斯巴达）",
      startYear: -800,
      endYear: -146,
      color: "#3b8bb0",
      labelPos: [23.0, 38.5],
      polygon: [
        [19.5, 40.5], [26.5, 41.2], [28.2, 37.5], [25.0, 35.0], [20.5, 36.8]
      ]
    },
    {
      id: "wt_persia",
      name: "波斯第一帝国（阿契美尼德）",
      startYear: -550,
      endYear: -330,
      color: "#b87a24",
      labelPos: [52.5, 32.5],
      polygon: [
        [27.0, 40.5], [38.0, 41.5], [52.0, 39.5], [68.0, 38.5], [71.5, 30.5],
        [61.0, 25.2], [48.0, 29.5], [34.5, 29.5], [29.0, 31.2], [26.5, 37.0]
      ]
    },
    {
      id: "wt_alexander",
      name: "亚历山大帝国（横跨欧亚非）",
      startYear: -334,
      endYear: -301,
      color: "#d95343",
      labelPos: [44.0, 35.5],
      polygon: [
        [20.5, 41.8], [32.0, 42.0], [48.0, 40.5], [68.0, 40.2], [73.5, 31.5],
        [64.0, 25.0], [48.0, 29.5], [33.0, 24.5], [25.0, 31.5], [21.5, 37.5]
      ]
    },

    // === 罗马帝国与拜占庭（前264 — 1453） ===
    {
      id: "wt_rome",
      name: "罗马帝国（地中海内湖）",
      startYear: -264,
      endYear: 476,
      color: "#c23b2b",
      labelPos: [14.5, 42.0],
      polygon: [
        [-9.2, 38.5], [-5.0, 43.8], [0.5, 52.5], [8.5, 49.5], [20.5, 47.0],
        [30.0, 44.5], [40.5, 40.5], [38.5, 31.5], [32.0, 25.5], [15.0, 31.5],
        [-6.5, 35.5]
      ]
    },
    {
      id: "wt_byzantium",
      name: "拜占庭帝国（东罗马）",
      startYear: 395,
      endYear: 1453,
      color: "#7e5a8c",
      labelPos: [29.0, 40.5],
      polygon: [
        [18.5, 43.0], [28.5, 43.5], [39.5, 40.8], [36.5, 36.2], [27.0, 35.8], [20.5, 38.0]
      ]
    },
    {
      id: "wt_frank",
      name: "法兰克王国 / 神圣罗马帝国",
      startYear: 481,
      endYear: 1806,
      color: "#4a6fa5",
      labelPos: [9.5, 49.0],
      polygon: [
        [-1.5, 44.0], [2.5, 51.0], [14.5, 54.0], [17.0, 47.0], [12.0, 43.5], [3.5, 43.2]
      ]
    },

    // === 阿拉伯帝国与奥斯曼帝国（632 — 1922） ===
    {
      id: "wt_caliphate",
      name: "阿拉伯帝国（倭马亚 / 阿拔斯）",
      startYear: 632,
      endYear: 1258,
      color: "#2e8b6a",
      labelPos: [44.0, 29.0],
      polygon: [
        [-8.5, 37.5], [10.0, 37.0], [34.5, 36.5], [52.0, 39.5], [68.5, 39.5],
        [67.5, 25.5], [56.0, 22.0], [45.0, 13.5], [34.5, 23.5], [12.0, 28.0], [-7.5, 31.5]
      ]
    },
    {
      id: "wt_ottoman",
      name: "奥斯曼帝国（横跨欧亚非）",
      startYear: 1299,
      endYear: 1922,
      color: "#2d7a5e",
      labelPos: [34.0, 38.5],
      polygon: [
        [16.0, 46.0], [29.0, 46.5], [44.0, 41.0], [48.5, 30.0], [39.0, 21.0],
        [31.0, 24.5], [10.0, 33.5], [18.0, 40.5]
      ]
    },

    // === 文艺复兴、大航海与全球殖民帝国（1492 — 1945） ===
    {
      id: "wt_spain_americas",
      name: "西班牙新大陆与海洋贸易帝国",
      startYear: 1492,
      endYear: 1824,
      color: "#d48828",
      labelPos: [-84.0, 12.0],
      polygon: [
        [-115.0, 32.0], [-95.0, 29.0], [-75.0, 21.0], [-62.0, 8.0], [-70.0, -35.0],
        [-77.0, -18.0], [-82.0, 4.0], [-105.0, 20.0]
      ]
    },
    {
      id: "wt_british_india",
      name: "大英帝国（不列颠 · 印度 · 全球海权）",
      startYear: 1757,
      endYear: 1947,
      color: "#c83b2b",
      labelPos: [78.0, 23.0],
      polygon: [
        [67.0, 24.5], [74.0, 35.0], [88.5, 27.5], [97.0, 20.5], [80.0, 8.0], [72.5, 19.0]
      ]
    },
    {
      id: "wt_europe_ind",
      name: "工业革命欧洲（英·法·德·俄）",
      startYear: 1760,
      endYear: 1945,
      color: "#2f6b9e",
      labelPos: [10.0, 51.0],
      polygon: [
        [-6.0, 50.0], [-4.0, 58.0], [28.0, 60.0], [38.0, 52.0], [22.0, 44.0], [-5.0, 43.0]
      ]
    },

    // === 现当代世界格局（1776 — 2026） ===
    {
      id: "wt_usa",
      name: "美利坚合众国（北美工业与科技大国）",
      startYear: 1776,
      endYear: 2026,
      color: "#2b5f9e",
      labelPos: [-98.0, 39.5],
      polygon: [
        [-124.0, 48.0], [-95.0, 49.0], [-68.0, 45.0], [-75.0, 35.0], [-81.0, 25.5],
        [-97.0, 26.5], [-117.0, 32.5]
      ]
    },
    {
      id: "wt_ussr",
      name: "苏联（1922—1991 冷战两极之一）",
      startYear: 1922,
      endYear: 1991,
      color: "#b82d24",
      labelPos: [72.0, 60.0],
      polygon: [
        [24.0, 52.0], [35.0, 68.0], [105.0, 72.0], [165.0, 66.0], [140.0, 46.0],
        [80.0, 44.0], [54.0, 40.0], [32.0, 46.0]
      ]
    },
    {
      id: "wt_eu",
      name: "欧洲一体化（欧盟）",
      startYear: 1957,
      endYear: 2026,
      color: "#2e6ba8",
      labelPos: [10.0, 49.5],
      polygon: [
        [-9.0, 38.0], [-4.0, 48.5], [18.0, 60.0], [26.0, 52.0], [24.0, 38.0], [2.0, 41.0]
      ]
    },

    // === 东亚中华文明（贯穿五千年全球地图对照） ===
    {
      id: "wt_china_origin",
      name: "中华文明起源（良渚 · 仰韶 · 陶寺 · 红山）",
      startYear: -3100,
      endYear: -2071,
      color: "#c45b36",
      labelPos: [114.5, 34.0],
      polygon: [
        [107.5, 35.5], [112.5, 42.0], [122.0, 42.5], [122.0, 30.0], [118.0, 29.0], [108.5, 32.5]
      ]
    },
    {
      id: "wt_china_sandai",
      name: "中国 · 夏商周三代与春秋战国",
      startYear: -2070,
      endYear: -222,
      color: "#b86b35",
      labelPos: [113.5, 34.5],
      polygon: [
        [103.5, 35.5], [110.5, 40.5], [122.0, 40.5], [121.8, 30.8], [119.5, 27.5],
        [112.0, 27.0], [104.5, 29.0]
      ]
    },
    {
      id: "wt_china_qinhan",
      name: "中国 · 秦汉帝国（丝路东端）",
      startYear: -221,
      endYear: 580,
      color: "#c23b2b",
      labelPos: [111.0, 33.5],
      polygon: [
        [75.5, 39.5], [96.0, 41.0], [116.5, 41.5], [126.0, 40.0], [121.8, 30.8],
        [119.5, 24.5], [108.5, 20.5], [100.0, 24.5], [102.5, 34.5], [88.0, 37.5]
      ]
    },
    {
      id: "wt_china_tangsong",
      name: "中国 · 隋唐盛世与两宋文明",
      startYear: 581,
      endYear: 1270,
      color: "#d48828",
      labelPos: [111.5, 34.0],
      polygon: [
        [73.5, 41.5], [95.0, 45.5], [120.0, 45.0], [128.0, 41.0], [121.8, 30.8],
        [119.5, 24.5], [108.5, 20.0], [100.5, 24.5], [102.0, 34.5], [82.0, 36.5]
      ]
    },
    {
      id: "wt_khwarazm",
      name: "花剌子模帝国（中亚阿姆河 · 伊朗 · 阿富汗）",
      startYear: 1077,
      endYear: 1231,
      color: "#1f8a9c",
      labelPos: [61.5, 39.2],
      polygon: [
        [46.5, 38.5], [53.5, 42.5], [61.0, 44.0], [69.5, 43.2], [72.5, 38.5],
        [69.5, 32.0], [61.5, 25.5], [52.0, 27.5], [47.0, 32.5]
      ]
    },
    {
      id: "wt_mongol_eurasia",
      name: "蒙古帝国（四大汗国 · 横跨欧亚3300万km²）",
      startYear: 1206,
      endYear: 1368,
      color: "#c47024",
      labelPos: [72.0, 46.5],
      polygon: [
        [24.0, 48.0], [36.0, 58.0], [65.0, 62.0], [105.0, 58.0], [134.0, 52.0],
        [130.0, 40.0], [122.0, 30.0], [110.0, 21.0], [96.0, 26.0], [72.0, 35.0],
        [58.0, 26.0], [43.0, 30.0], [36.0, 37.5], [29.0, 45.0]
      ]
    },
    {
      id: "wt_china_yuan",
      name: "元帝国与蒙古横跨欧亚体系",
      startYear: 1271,
      endYear: 1367,
      color: "#a85624",
      labelPos: [108.0, 40.5],
      polygon: [
        [74.0, 40.0], [88.0, 53.0], [128.0, 56.0], [136.0, 44.0], [122.0, 31.0],
        [115.0, 22.0], [100.0, 22.5], [84.0, 29.0]
      ]
    },
    {
      id: "wt_china_mingqing",
      name: "中国 · 明清帝国",
      startYear: 1368,
      endYear: 1911,
      color: "#b8362a",
      labelPos: [108.0, 35.5],
      polygon: [
        [74.0, 39.5], [88.0, 50.5], [126.0, 53.0], [135.5, 43.5], [122.0, 31.0],
        [121.0, 23.0], [109.0, 19.0], [98.0, 24.5], [84.0, 29.0]
      ]
    },
    {
      id: "wt_china_modern",
      name: "现代中国（五千年中华文明复兴）",
      startYear: 1912,
      endYear: 2026,
      color: "#c82d24",
      labelPos: [105.0, 35.5],
      polygon: [
        [73.6, 39.5], [82.0, 47.0], [90.0, 48.2], [96.5, 42.8], [111.5, 43.2],
        [119.5, 49.5], [124.5, 53.2], [134.8, 48.3], [130.6, 42.6], [124.2, 39.8],
        [122.0, 37.0], [121.8, 30.8], [121.5, 24.5], [114.0, 22.0], [109.0, 18.8],
        [102.0, 21.8], [97.5, 27.5], [87.5, 27.8], [78.5, 32.5]
      ]
    }
  ],

  // 全球关键时空锚点
  moments: [
    { id: "wm_liangzhu", year: -3050, title: "中国良渚古城与古埃及同期迈入早期文明国家", chapterId: "world_egypt_meso", lonLat: [119.99, 30.39], summary: "与尼罗河、两河文明同步，长江下游良渚筑起大型水利王城，开启中华五千年文明史。" },
    { id: "wm_pyramids", year: -2560, title: "吉萨胡夫大金字塔建成，古埃及王权巅峰", chapterId: "world_egypt_meso", lonLat: [31.13, 29.98], summary: "230万块巨石堆砌的几何奇迹，屹立尼罗河畔四千五百年。" },
    { id: "wm_hammurabi", year: -1754, title: "古巴比伦《汉谟拉比法典》镌刻成文法先河", chapterId: "world_egypt_meso", lonLat: [44.42, 32.54], summary: "“以眼还眼，以牙还牙”的楔形文字石碑，奠定古代成文法传统。" },
    { id: "wm_confucius", year: -500, title: "东西方轴心时代同频：孔子、释迦牟尼与古希腊哲学家", chapterId: "world_greece", lonLat: [116.98, 35.59], summary: "春秋百家、印度佛教与古希腊理性哲学在欧亚大陆两端几乎同时爆发，塑造人类核心精神底色。" },
    { id: "wm_marathon", year: -490, title: "希波战争马拉松战役与雅典黄金时代", chapterId: "world_greece", lonLat: [23.96, 38.15], summary: "希腊城邦重装步兵击退波斯大军，迎来伯里克利与苏格拉底、柏拉图、亚里士多德哲学盛世。" },
    { id: "wm_alexander", year: -331, title: "亚历山大高加米拉破波斯，开启希腊化时代", chapterId: "world_greece", lonLat: [43.25, 36.36], summary: "十余年东征横跨希腊、埃及、波斯至印度河，深度融合东西方古典文明。" },
    { id: "wm_silkroad", year: -138, title: "张骞凿空西域，丝绸之路贯通大汉与地中海罗马世界", chapterId: "world_rome", lonLat: [108.94, 34.34], summary: "长安至罗马的陆上大动脉打通，丝绸、造纸术与西域作物重塑欧亚古代贸易网。" },
    { id: "wm_caesar", year: -49, title: "凯撒渡过卢比孔河，罗马由共和迈向帝国", chapterId: "world_rome", lonLat: [12.49, 41.9], summary: "屋大维开创元首制与两百年“罗马和平”，罗马法与建筑惠及整个西方世界。" },
    { id: "wm_byzantine", year: 537, title: "查士丁尼编纂《民法大全》与建成圣索菲亚大教堂", chapterId: "world_rome", lonLat: [28.98, 41.01], summary: "东罗马帝国守望欧亚咽喉千年，保存了大量古希腊罗马学术典籍。" },
    { id: "wm_changan_tang", year: 742, title: "大唐长安百万国际都会与阿拉伯巴格达交相辉映", chapterId: "world_islam", lonLat: [108.94, 34.26], summary: "长安汇聚波斯、粟特、阿拉伯与日本遣唐使，造纸术、印刷术与瓷器陆续西传。" },
    { id: "wm_baghdad", year: 830, title: "巴格达“智慧宫”与阿拉伯百年翻译运动", chapterId: "world_islam", lonLat: [44.36, 33.31], summary: "融合希腊哲学、印度数字与中华造纸术，代数学、医学与天文学冠绝中世纪世界。" },
    { id: "wm_zhenghe", year: 1405, title: "郑和宝船七下西洋，领先大航海时代近一世纪", chapterId: "world_voyages", lonLat: [118.8, 32.06], summary: "明代巨型船队远航印度洋直抵东非沿岸，开启亚非和平海上贸易高峰。" },
    { id: "wm_1453", year: 1453, title: "奥斯曼攻克君士坦丁堡，中世纪落幕并倒逼大航海", chapterId: "world_islam", lonLat: [28.98, 41.01], summary: "拜占庭学者西迁点燃文艺复兴，陆上香料商路受阻直接刺激西欧寻找海上新航路。" },
    { id: "wm_florence", year: 1436, title: "佛罗伦萨圣母百花大教堂穹顶落成，文艺复兴腾飞", chapterId: "world_renaissance", lonLat: [11.25, 43.77], summary: "达·芬奇、米开朗基罗、拉斐尔与哥白尼伽利略重塑人类艺术与现代科学精神。" },
    { id: "wm_columbus", year: 1492, title: "哥伦布横渡大西洋抵达美洲，“哥伦布大交换”开启", chapterId: "world_voyages", lonLat: [-74.5, 24.0], summary: "玉米、马铃薯、番茄与美洲白银重塑全球农业与经济，世界首次连为一体。" },
    { id: "wm_magellan", year: 1522, title: "麦哲伦船队完成人类首次环球航行", chapterId: "world_voyages", lonLat: [-6.0, 37.38], summary: "用实际航迹证明地圆学说，大航海时代全面确立。" },
    { id: "wm_watt", year: 1769, title: "瓦特改良蒸汽机，第一次工业革命在英国爆发", chapterId: "world_industrial", lonLat: [-1.89, 52.48], summary: "人类告别数千年畜力水力时代，火车、轮船与现代工厂彻底重塑生产力。" },
    { id: "wm_french_rev", year: 1789, title: "攻占巴士底狱与《人权宣言》，现代政治启蒙浪潮", chapterId: "world_industrial", lonLat: [2.35, 48.85], summary: "与英国宪政、美国《独立宣言》共同确立近代法治与公民权利基石。" },
    { id: "wm_meiji", year: 1868, title: "19世纪全球化：电气革命、明治维新与列强争霸", chapterId: "world_empires19", lonLat: [139.69, 35.69], summary: "电力、内燃机、电报与跨洲铁路将世界压缩，也埋下帝国主义世界大战火种。" },
    { id: "wm_ww2_end", year: 1945, title: "反法西斯战争胜利与联合国成立", chapterId: "world_ww12", lonLat: [13.4, 52.52], summary: "人类以惨重代价击败法西斯轴心国，确立战后国际秩序与非殖民化浪潮。" },
    { id: "wm_apollo", year: 1969, title: "阿波罗 11 号登月与互联网、AI 全球数字纪元", chapterId: "world_coldwar", lonLat: [-80.6, 28.57], summary: "“个人一小步，人类一大步”——冷战后全球化与人工智能推动人类文明迈向新纪元。" }
  ]
};
