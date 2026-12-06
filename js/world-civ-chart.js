// 《史海浮沉录 · 世界史》5000年世界文明演进时空脉络图（Space-Time Map）
// 灵感对标经典挂图：纵向 5000 年真实时间轴（前3500年 — 公元2026年），横向 18 个现代主要国家与六大文明圈对照，
// 直观呈现跨国大帝国（罗马、波斯、阿拉伯、奥斯曼、蒙古、英属印度等）如何横跨今日国界，并支持悬停年份扫描、缩放、搜索、筛选与点击直达对应国家/帝国专卷！

(function () {
  const GROUPS = [
    { id: "americas", name: "美洲文明", color: "#8c6d46" },
    { id: "western", name: "西方基督教文明圈", color: "#3b76a8" },
    { id: "islamic", name: "伊斯兰 / 西亚北非文明圈", color: "#2d8a68" },
    { id: "african", name: "非洲文明", color: "#5d8a3b" },
    { id: "indian", name: "印度文明圈", color: "#c9822b" },
    { id: "eastasia", name: "儒家东亚文明圈", color: "#c4382c" },
    { id: "slavic", name: "东正教 / 斯拉夫文明圈", color: "#7a5296" }
  ];

  // 18 个现代国家列（与挂图顺序高度对齐，每个列绑定对应专卷 ID 与现代国旗）
  const COUNTRIES = [
    { id: "mexico", name: "墨西哥", flag: "🇲🇽", group: "americas", volId: "wvol_voyages" },
    { id: "usa", name: "美国", flag: "🇺🇸", group: "western", volId: "wvol_usa" },
    { id: "uk", name: "英国", flag: "🇬🇧", group: "western", volId: "wvol_uk" },
    { id: "spain", name: "西班牙", flag: "🇪🇸", group: "western", volId: "wvol_voyages" },
    { id: "france", name: "法国", flag: "🇫🇷", group: "western", volId: "wvol_france" },
    { id: "germany", name: "德国", flag: "🇩🇪", group: "western", volId: "wvol_germany" },
    { id: "italy", name: "意大利", flag: "🇮🇹", group: "western", volId: "wvol_rome" },
    { id: "greece", name: "希腊", flag: "🇬🇷", group: "western", volId: "wvol_greece" },
    { id: "turkey", name: "土耳其", flag: "🇹🇷", group: "islamic", volId: "wvol_turkey" },
    { id: "egypt", name: "埃及", flag: "🇪🇬", group: "islamic", volId: "wvol_egypt_meso" },
    { id: "iraq", name: "伊拉克", flag: "🇮🇶", group: "islamic", volId: "wvol_egypt_meso" },
    { id: "iran", name: "伊朗", flag: "🇮🇷", group: "islamic", volId: "wvol_persia" },
    { id: "ethiopia", name: "埃塞俄比亚", flag: "🇪🇹", group: "african", volId: "wvol_egypt_meso" },
    { id: "india", name: "印度", flag: "🇮🇳", group: "indian", volId: "wvol_india" },
    { id: "china", name: "中国", flag: "🇨🇳", group: "eastasia", volId: "china:vol_xiazhou" },
    { id: "korea", name: "朝鲜半岛", flag: "🇰🇷", group: "eastasia", volId: "wvol_korea" },
    { id: "japan", name: "日本", flag: "🇯🇵", group: "eastasia", volId: "wvol_japan" },
    { id: "russia", name: "俄罗斯", flag: "🇷🇺", group: "slavic", volId: "wvol_coldwar" }
  ];

  // 左侧大时代分期色带
  const ERAS = [
    { start: -3500, end: -2000, label: "早期文明期", color: "#9e7b56" },
    { start: -2000, end: -800, label: "青铜时代", color: "#b88a44" },
    { start: -800, end: -200, label: "轴心时代", color: "#c97a38" },
    { start: -200, end: 500, label: "古典帝国期", color: "#b8362a" },
    { start: 500, end: 1000, label: "中世纪早期", color: "#4d788a" },
    { start: 1000, end: 1500, label: "中世纪盛期", color: "#3d8575" },
    { start: 1500, end: 1800, label: "大航海与近代", color: "#c88628" },
    { start: 1800, end: 1945, label: "工业与大战", color: "#5c6878" },
    { start: 1945, end: 2026, label: "现当代全球化", color: "#2b5f9e" }
  ];

  // 核心历史区块：cols: [startColIdx, endColIdx]（支持单国纵向延续，也支持罗马/波斯/阿拉伯/蒙古/奥斯曼等横向跨国覆盖！）
  // 列索引：0墨 1美 2英 3西 4法 5德 6意 7希 8土 9埃 10伊拉克 11伊朗 12埃塞 13印 14中 15朝 16日 17俄
  const BLOCKS = [
    // --- 美洲（墨西哥 0，美国 1） ---
    { label: "奥尔梅克文明", start: -1200, end: -400, c0: 0, c1: 0, color: "#b89658", note: "中美洲最古老母体文明，巨石头像与早期历法。" },
    { label: "玛雅 · 特奥蒂瓦坎", start: -400, end: 900, c0: 0, c1: 0, color: "#c89d42", note: "玛雅古典期象形文字、金字塔与太阳历高度发达。" },
    { label: "托尔特克 · 阿兹特克", start: 900, end: 1521, c0: 0, c1: 0, color: "#b57438", note: "特诺奇蒂特兰水上雄都，1521年为西班牙征服者所灭。" },
    { label: "新西班牙总督区", start: 1521, end: 1821, c0: 0, c1: 0, color: "#9c8248", note: "西班牙殖民统治三百年，白银源源流向欧洲与中国。" },
    { label: "墨西哥共和国", start: 1821, end: 2026, c0: 0, c1: 0, color: "#4d8a5a", note: "1821年脱离西班牙独立，拉美大国。" },

    { label: "印第安原住民部落", start: -1000, end: 1607, c0: 1, c1: 1, color: "#b89e72", note: "北美广袤原野上的易洛魁、苏族等印第安文化。" },
    { label: "英属北美十三州", start: 1607, end: 1776, c0: 1, c1: 1, color: "#5e86b8", note: "五月花号与英国清教徒殖民地奠定北美自治传统。" },
    { label: "美利坚合众国", start: 1776, end: 2026, c0: 1, c1: 1, color: "#2b5f9e", volId: "wvol_usa", note: "1776年《独立宣言》建国，两次工业革命与二战后成为全球超级大国。" },

    // --- 英国（2） ---
    { label: "不列颠凯尔特部落", start: -800, end: 43, c0: 2, c1: 2, color: "#7698b8", note: "巨石阵古文明与凯尔特部落时代。" },
    { label: "罗马不列颠行省", start: 43, end: 410, c0: 2, c1: 2, color: "#c26b5c", note: "哈德良长城标定罗马帝国西北边界。" },
    { label: "盎格鲁-撒克逊七国", start: 410, end: 1066, c0: 2, c1: 2, color: "#588cb0", note: "日耳曼部落渡海建立英格兰王国雏形。" },
    { label: "诺曼 · 金雀花王朝", start: 1066, end: 1485, c0: 2, c1: 2, color: "#467aa4", volId: "wvol_uk", note: "1066诺曼征服、1215《大宪章》与英法百年战争。" },
    { label: "都铎 · 斯图亚特", start: 1485, end: 1707, c0: 2, c1: 2, color: "#3b6e9e", volId: "wvol_uk", note: "伊丽莎白破无敌舰队、1688光荣革命确立君主立宪。" },
    { label: "大英帝国（日不落）", start: 1707, end: 1945, c0: 2, c1: 2, color: "#25578a", volId: "wvol_uk", note: "工业革命世界工厂，全球海权与金融霸主。" },
    { label: "现代英国", start: 1945, end: 2026, c0: 2, c1: 2, color: "#2f6b9e", volId: "wvol_uk", note: "战后非殖民化，现代金融与科技大国。" },

    // --- 西班牙（3） ---
    { label: "伊比利亚 / 迦太基", start: -800, end: -206, c0: 3, c1: 3, color: "#d49842", note: "腓尼基与迦太基殖民伊比利亚半岛。" },
    { label: "西哥特王国", start: 418, end: 711, c0: 3, c1: 3, color: "#688c9e", note: "日耳曼西哥特人建立半岛王国。" },
    { label: "后倭马亚 · 科尔多瓦", start: 711, end: 1031, c0: 3, c1: 3, color: "#3b8a6b", note: "伊斯兰伊比利亚文化鼎盛，与收复失地运动拉锯。" },
    { label: "卡斯蒂利亚 · 阿拉贡", start: 1031, end: 1492, c0: 3, c1: 3, color: "#c98a32", note: "1492年完成收复失地并资助哥伦布发现新大陆。" },
    { label: "西班牙哈布斯堡帝国", start: 1492, end: 1700, c0: 3, c1: 3, color: "#c26e24", volId: "wvol_voyages", note: "首个全球“日不落”海洋殖民帝国，控制美洲白银。" },
    { label: "波旁王朝 · 现代西班牙", start: 1700, end: 2026, c0: 3, c1: 3, color: "#b87a38", note: "拿破仑入侵与拉美独立后逐步转型现代欧洲民主国家。" },

    // --- 法国（4） ---
    { label: "高卢部落", start: -700, end: -51, c0: 4, c1: 4, color: "#5e92b5", note: "凯尔特高卢人聚居地，前51年被凯撒高卢战争征服。" },
    { label: "法兰克王国（查理曼）", start: 481, end: 843, c0: 4, c1: 5, color: "#4a78a8", volId: "wvol_france", note: "墨洛温与加洛林王朝统一西欧，843凡尔登条约三分出法、德、意雏形！" },
    { label: "西法兰克 · 卡佩王朝", start: 843, end: 1328, c0: 4, c1: 4, color: "#446fa2", volId: "wvol_france", note: "巴黎王权逐步强化，哥特教堂与巴黎大学兴起。" },
    { label: "瓦卢瓦 · 波旁绝对王权", start: 1328, end: 1789, c0: 4, c1: 4, color: "#345e96", volId: "wvol_france", note: "百年战争贞德复国、路易十四太阳王称霸欧陆、启蒙运动爆发。" },
    { label: "法国大革命 · 拿破仑", start: 1789, end: 1870, c0: 4, c1: 4, color: "#2d538a", volId: "wvol_france", note: "《人权宣言》《拿破仑法典》横扫欧洲封建旧制。" },
    { label: "法兰西共和国", start: 1870, end: 2026, c0: 4, c1: 4, color: "#264a7e", volId: "wvol_france", note: "第三至第五共和国，现代欧盟核心创始国。" },

    // --- 德国（5） ---
    { label: "日耳曼部落时期", start: -500, end: 481, c0: 5, c1: 5, color: "#c45a28", note: "条顿堡森林大破罗马军团，4—5世纪民族大迁徙改写欧洲。" },
    { label: "神圣罗马帝国（德意志诸邦）", start: 843, end: 1806, c0: 5, c1: 5, color: "#68829e", volId: "wvol_germany", note: "东法兰克演进为神圣罗马帝国，1517马丁·路德宗教改革，长期邦国林立。" },
    { label: "普鲁士 · 德意志帝国", start: 1806, end: 1918, c0: 5, c1: 5, color: "#495d75", volId: "wvol_germany", note: "俾斯麦铁血政策1871年统一德国，第二次工业革命跃居欧陆第一强国。" },
    { label: "魏玛 · 纳粹二战浩劫", start: 1918, end: 1945, c0: 5, c1: 5, color: "#783a3a", volId: "wvol_germany", note: "希特勒法西斯发动二战给人类带来空前灾难，1945年彻底战败。" },
    { label: "两德分裂 → 现代德国", start: 1945, end: 2026, c0: 5, c1: 5, color: "#3d5e7a", volId: "wvol_germany", note: "彻底历史反思（华沙之跪）、1990柏林墙倒塌统一，欧洲最大经济体。" },

    // --- 意大利（6）与跨国罗马帝国（3-8/9） ---
    { label: "伊特鲁里亚 · 罗马王政", start: -800, end: -509, c0: 6, c1: 6, color: "#c47838", note: "前753罗马建城，吸收伊特鲁里亚与希腊城邦文明。" },
    { label: "罗马共和国", start: -509, end: -27, c0: 3, c1: 6, color: "#c85642", volId: "wvol_rome", note: "元老院共和制与罗马法，布匿战争灭迦太基称霸西地中海。" },
    { label: "罗马帝国（地中海内湖）", start: -27, end: 395, c0: 3, c1: 9, color: "#b8362a", volId: "wvol_rome", note: "屋大维开创“罗马和平”，横跨西班牙、高卢、意大利、希腊、小亚细亚与埃及！" },
    { label: "西罗马 · 伦巴第王国", start: 395, end: 774, c0: 6, c1: 6, color: "#8e5c52", note: "476西罗马灭亡，西欧步入中世纪。" },
    { label: "教皇国 · 威尼斯 · 文艺复兴城邦", start: 774, end: 1861, c0: 6, c1: 6, color: "#c8862b", volId: "wvol_renaissance", note: "佛罗伦萨、威尼斯、热那亚引领14—16世纪欧洲文艺复兴与现代金融。" },
    { label: "统一意大利王国 / 共和国", start: 1861, end: 2026, c0: 6, c1: 6, color: "#3f7d58", note: "加里波第与加富尔1861完成意大利统一，现代七国集团成员。" },

    // --- 希腊（7） ---
    { label: "爱琴文明（克里特 · 迈锡尼）", start: -2000, end: -1100, c0: 7, c1: 7, color: "#5e9eb8", note: "米诺斯迷宫与特洛伊战争史诗时代。" },
    { label: "古希腊城邦黄金时代", start: -800, end: -338, c0: 7, c1: 7, color: "#2c7da0", volId: "wvol_greece", note: "雅典民主、斯巴达、希波战争与苏格拉底柏拉图亚里士多德哲学巅峰。" },
    { label: "亚历山大帝国 / 希腊化", start: -338, end: -146, c0: 7, c1: 11, color: "#3b8bb0", volId: "wvol_greece", note: "亚历山大十年东征灭波斯，横跨希腊、埃及、两河至伊朗印度河，开启希腊化时代！" },
    { label: "拜占庭帝国（东罗马）", start: 395, end: 1453, c0: 7, c1: 8, color: "#7e5a8c", volId: "wvol_rome", note: "定都君士坦丁堡守望欧亚咽喉千年，《民法大全》与圣索菲亚大教堂。" },
    { label: "现代希腊", start: 1830, end: 2026, c0: 7, c1: 7, color: "#347aa8", note: "1830年摆脱奥斯曼独立，现代欧洲国家。" },

    // --- 土耳其（8） ---
    { label: "赫梯帝国", start: -1650, end: -1180, c0: 8, c1: 8, color: "#7a9e68", note: "人类最早大规模冶铁帝国，与拉美西斯二世签人类首份和平条约。" },
    { label: "吕底亚 / 弗里吉亚", start: -1180, end: -546, c0: 8, c1: 8, color: "#9c8248", note: "前600年吕底亚铸造人类历史上第一批标准化金币。" },
    { label: "奥斯曼帝国（横跨巴尔干/西亚/北非）", start: 1299, end: 1922, c0: 7, c1: 10, color: "#256d54", volId: "wvol_turkey", note: "1453攻克君士坦丁堡，苏莱曼大帝时期横跨巴尔干、土耳其、埃及与两河流域！" },
    { label: "土耳其共和国", start: 1923, end: 2026, c0: 8, c1: 8, color: "#b82d24", volId: "wvol_turkey", note: "凯末尔推行彻底世俗化与拉丁字母改革，屹立欧亚海峡咽喉。" },

    // --- 埃及（9） ---
    { label: "古埃及 · 古王国（金字塔）", start: -3100, end: -2181, c0: 9, c1: 9, color: "#d49a38", volId: "wvol_egypt_meso", note: "美尼斯统一上下埃及，吉萨胡夫金字塔与象形文字。" },
    { label: "中王国 · 新王国（拉美西斯）", start: -2055, end: -1070, c0: 9, c1: 9, color: "#c4842c", volId: "wvol_egypt_meso", note: "图坦卡蒙与拉美西斯二世帝国黄金时代。" },
    { label: "后期王朝 · 托勒密埃及", start: -1070, end: -30, c0: 9, c1: 9, color: "#a87638", note: "先后受波斯与亚历山大统治，亚历山大图书馆冠绝地中海。" },
    { label: "法蒂玛 · 阿尤布 · 马穆鲁克", start: 969, end: 1517, c0: 9, c1: 9, color: "#2e8b6a", note: "萨拉丁抗击十字军、马穆鲁克1260年阿音扎鲁特首挫蒙古西征。" },
    { label: "现代埃及", start: 1922, end: 2026, c0: 9, c1: 9, color: "#c48428", note: "苏伊士运河战略咽喉与阿拉伯世界人口大国。" },

    // --- 伊拉克两河（10）与阿拉伯帝国（9-11） ---
    { label: "苏美尔 · 阿卡德城邦", start: -3500, end: -2000, c0: 10, c1: 10, color: "#4a8cb0", volId: "wvol_egypt_meso", note: "人类最早城市、轮子、60进制与楔形文字诞生于此。" },
    { label: "古巴比伦（汉谟拉比）", start: -1894, end: -1595, c0: 10, c1: 10, color: "#3a789c", volId: "wvol_egypt_meso", note: "《汉谟拉比法典》开创成文法先河。" },
    { label: "亚述 · 新巴比伦帝国", start: -1365, end: -539, c0: 10, c1: 10, color: "#346a8e", note: "铁骑亚述与空中花园新巴比伦。" },
    { label: "阿拉伯帝国（倭马亚 / 阿拔斯）", start: 632, end: 1258, c0: 9, c1: 11, color: "#288462", volId: "wvol_islam", note: "伊斯兰黄金时代！巴格达智慧宫融合希腊哲学、印度数字与中华造纸术，横跨埃及、两河至伊朗！" },
    { label: "现代伊拉克", start: 1921, end: 2026, c0: 10, c1: 10, color: "#4a7a68", note: "两河流域古文明故土与中东石油要地。" },

    // --- 伊朗 / 波斯（11）与波斯大帝国（8-11） ---
    { label: "埃兰文明 · 米底王国", start: -2700, end: -550, c0: 11, c1: 11, color: "#5f8c78", note: "伊朗高原古老城邦与伊朗语族兴起。" },
    { label: "波斯第一帝国（阿契美尼德）", start: -550, end: -330, c0: 8, c1: 11, color: "#2b8a72", volId: "wvol_persia", note: "居鲁士与大流士建成首个横跨亚非欧的超级帝国，涵盖土耳其、埃及、两河与伊朗！" },
    { label: "安息（帕提亚）帝国", start: -247, end: 224, c0: 10, c1: 11, color: "#3a8c76", volId: "wvol_persia", note: "与西汉张骞通使建交，充当汉朝与罗马之间的丝路枢纽。" },
    { label: "萨珊波斯帝国", start: 224, end: 651, c0: 10, c1: 11, color: "#2a7c66", volId: "wvol_persia", note: "与罗马/拜占庭抗衡四百年，与盛唐长安深度交流马球与金银工艺。" },
    { label: "蒙古伊儿汗国 · 帖木儿", start: 1258, end: 1501, c0: 10, c1: 11, color: "#9c622c", volId: "wvol_mongol", note: "旭烈兀西征建立伊儿汗国，波斯文化反同化征服者。" },
    { label: "萨非 · 恺加 · 现代伊朗", start: 1501, end: 2026, c0: 11, c1: 11, color: "#1f758a", volId: "wvol_persia", note: "伊斯法罕“半个世界”复兴波斯民族国家，1935改称伊朗。" },

    // --- 埃塞俄比亚（12） ---
    { label: "阿克苏姆王国", start: -100, end: 940, c0: 12, c1: 12, color: "#4d8a3b", note: "古代红海贸易强国，与罗马、波斯、中国并称当时四大强国之一。" },
    { label: "所罗门王朝（埃塞俄比亚帝国）", start: 1270, end: 1974, c0: 12, c1: 12, color: "#3e7a34", note: "1896阿杜瓦战役大败意大利，非洲极少数从未被彻底殖民的古国。" },
    { label: "现代埃塞俄比亚", start: 1974, end: 2026, c0: 12, c1: 12, color: "#528c44", note: "非洲联盟总部所在地，东非人口大国。" },

    // --- 印度（13） ---
    { label: "印度河哈拉帕文明", start: -2600, end: -1500, c0: 13, c1: 13, color: "#d49a48", volId: "wvol_india", note: "摩亨佐-达罗规划完备的早期城市排水系统。" },
    { label: "吠陀时代 · 十六雄国", start: -1500, end: -322, c0: 13, c1: 13, color: "#c98a38", volId: "wvol_india", note: "《奥义书》与前6世纪释迦牟尼创立佛教。" },
    { label: "孔雀王朝（阿育王）", start: -322, end: -185, c0: 13, c1: 13, color: "#9a4d78", volId: "wvol_india", note: "首次大致统一南亚次大陆，大力向亚洲弘扬佛法。" },
    { label: "贵霜帝国 · 笈多黄金时代", start: 30, end: 550, c0: 13, c1: 13, color: "#c47c2b", volId: "wvol_india", note: "犍陀罗艺术、那烂陀寺与发明包含“0”的十进制数字！" },
    { label: "戒日 · 拉其普特 · 朱罗诸邦", start: 550, end: 1206, c0: 13, c1: 13, color: "#b87a38", note: "唐代玄奘西天取经时期，南印度朱罗王朝海贸极盛。" },
    { label: "德里苏丹国", start: 1206, end: 1526, c0: 13, c1: 13, color: "#9e6b3b", note: "伊斯兰文化与印度教碰撞融合的北印政权。" },
    { label: "莫卧儿帝国（泰姬陵）", start: 1526, end: 1757, c0: 13, c1: 13, color: "#c86d24", volId: "wvol_india", note: "阿克巴大帝与沙贾汗，1700年占全球GDP约24%。" },
    { label: "英属印度", start: 1757, end: 1947, c0: 13, c1: 13, color: "#5e7a9e", volId: "wvol_india", note: "东印度公司与英国殖民统治，甘地非暴力不合作运动。" },
    { label: "印度共和国", start: 1947, end: 2026, c0: 13, c1: 13, color: "#d47a24", volId: "wvol_india", note: "1947独立，当代全球人口第一与增长最快主要经济体之一。" },

    // --- 中国（14） ---
    { label: "五千年探源（良渚·陶寺·红山）", start: -3300, end: -2070, c0: 14, c1: 14, color: "#a87648", volId: "china:vol_xiazhou", note: "良渚水利王城与玉琮礼制，实证五千年中华文明！" },
    { label: "夏 · 商 · 西周", start: -2070, end: -771, c0: 14, c1: 14, color: "#b8823c", volId: "china:vol_xiazhou", note: "青铜礼乐、殷墟甲骨文与周公礼制。" },
    { label: "春秋 · 战国（百家争鸣）", start: -770, end: -221, c0: 14, c1: 14, color: "#c46c32", volId: "china:vol_chunqiu", note: "儒道墨法兵轴心思想大爆发。" },
    { label: "秦 · 两汉帝国", start: -221, end: 220, c0: 14, c1: 14, color: "#c83b2b", volId: "china:vol_han", note: "大一统郡县制、丝绸之路与造纸术。" },
    { label: "魏晋南北朝（五胡大融合）", start: 220, end: 589, c0: 14, c1: 14, color: "#687a8c", volId: "china:vol_nanbeichao", note: "衣冠南渡开发江南与北方胡汉大融合。" },
    { label: "隋 · 大唐盛世", start: 581, end: 907, c0: 14, c1: 14, color: "#c43424", volId: "china:vol2_tang", note: "科举制、三省六部、大运河与万国来朝长安。" },
    { label: "五代 · 两宋 · 辽夏金", start: 907, end: 1279, c0: 14, c1: 14, color: "#c98528", volId: "china:vol_beisong", note: "活字印刷、指南针、火药、交子与宋词高峰。" },
    { label: "大元 · 蒙古欧亚体系", start: 1271, end: 1368, c0: 14, c1: 14, color: "#a45724", volId: "china:vol_yuan", note: "行省制与“蒙古和平”横贯欧亚大陆。" },
    { label: "大明帝国", start: 1368, end: 1644, c0: 14, c1: 14, color: "#b82d24", volId: "china:vol3_ming", note: "紫禁城、郑和七下西洋、全球白银贸易与四大名著。" },
    { label: "大清帝国", start: 1644, end: 1912, c0: 14, c1: 14, color: "#2d6a4f", volId: "china:vol_qing", note: "康乾盛世奠定现代版图，晚清三千年未有大变局。" },
    { label: "近现代中国（复兴腾飞）", start: 1912, end: 2026, c0: 14, c1: 14, color: "#c82420", volId: "china:vol_gaige", note: "辛亥革命、抗战胜利、1949新中国与改革开放伟大复兴！" },

    // --- 朝鲜半岛（15） ---
    { label: "古朝鲜", start: -1100, end: -108, c0: 15, c1: 15, color: "#6a9e68", note: "箕子/卫满朝鲜与汉四郡时期。" },
    { label: "高句丽 · 百济 · 新罗三国", start: -57, end: 668, c0: 15, c1: 15, color: "#b55d52", volId: "wvol_korea", note: "半岛三国鼎立，668新罗联唐统一大同江以南。" },
    { label: "统一新罗 · 渤海", start: 668, end: 918, c0: 15, c1: 15, color: "#c86248", note: "全面吸收大唐律令与佛教文化。" },
    { label: "高丽王朝（Korea由来）", start: 918, end: 1392, c0: 15, c1: 15, color: "#7a9e6c", volId: "wvol_korea", note: "高丽青瓷与世界最早金属活字印本。" },
    { label: "李氏朝鲜（518年）", start: 1392, end: 1910, c0: 15, c1: 15, color: "#4a8a7a", volId: "wvol_korea", note: "世宗大王创《训民正音》谚文，壬辰抗倭。" },
    { label: "日据 → 现代韩国 / 朝鲜", start: 1910, end: 2026, c0: 15, c1: 15, color: "#3b6fa5", volId: "wvol_korea", note: "1945光复后南北分治，韩国缔造“汉江奇迹”。" },

    // --- 日本（16） ---
    { label: "绳纹时代", start: -1500, end: -300, c0: 16, c1: 16, color: "#7c92a8", note: "渔猎采集与绳纹陶器史前文化。" },
    { label: "弥生 · 古坟时代", start: -300, end: 592, c0: 16, c1: 16, color: "#688ca8", note: "稻作与铁器经半岛中国传入，大和王权兴起。" },
    { label: "飞鸟 · 奈良 · 平安（遣唐使）", start: 592, end: 1185, c0: 16, c1: 16, color: "#c47a74", volId: "wvol_japan", note: "大化改新效法大唐、仿长安建京都、《源氏物语》。" },
    { label: "镰仓 · 室町 · 战国幕府", start: 1185, end: 1603, c0: 16, c1: 16, color: "#b56a52", volId: "wvol_japan", note: "武士幕府政治，织田信长、丰臣秀吉、德川家康。" },
    { label: "江户幕府（锁国265年）", start: 1603, end: 1868, c0: 16, c1: 16, color: "#8c7258", volId: "wvol_japan", note: "浮世绘与町人文化繁盛，1853黑船来航破门。" },
    { label: "明治维新 → 二战 → 现代日本", start: 1868, end: 2026, c0: 16, c1: 16, color: "#c84b60", volId: "wvol_japan", note: "工业化后堕入军国主义战败，战后制造业腾飞跃居发达国家。" },

    // --- 俄罗斯（17） ---
    { label: "东斯拉夫部落", start: 300, end: 882, c0: 17, c1: 17, color: "#8c82a8", note: "东欧平原斯拉夫人与瓦良格商路。" },
    { label: "基辅罗斯", start: 882, end: 1240, c0: 17, c1: 17, color: "#766ea0", note: "988年皈依东正教，俄罗斯、乌克兰、白俄罗斯共同母体。" },
    { label: "金帐汗国统治 · 莫斯科崛起", start: 1240, end: 1480, c0: 17, c1: 17, color: "#a46a38", volId: "wvol_mongol", note: "拔都西征征服罗斯，莫斯科公国在“鞑靼枷锁”下逐步统一东北罗斯。" },
    { label: "俄国沙皇 · 俄罗斯帝国", start: 1480, end: 1917, c0: 17, c1: 17, color: "#5f4c8c", volId: "wvol_reforms", note: "伊凡雷帝、彼得大帝西化改革、叶卡捷琳娜东扩至太平洋。" },
    { label: "苏联（1922—1991）", start: 1917, end: 1991, c0: 17, c1: 17, color: "#b82d24", volId: "wvol_coldwar", note: "十月革命、斯大林格勒反法西斯胜利、首位宇航员加加林与美苏冷战两极。" },
    { label: "俄罗斯联邦", start: 1991, end: 2026, c0: 17, c1: 17, color: "#4e5a8c", note: "1991苏联解体后继承其主要遗产，横跨欧亚最大领土国。" }
  ];

  // 非线性时间映射：把最遥远稀疏的“前3500—前1000”适度压缩，把信息密度极高的“前500—2026”拉开，让每个朝代/国家清晰易读！
  const BREAKPOINTS = [
    { y: -3500, px: 0 },
    { y: -2000, px: 190 },
    { y: -1000, px: 390 },
    { y: -500, px: 590 },
    { y: 0, px: 820 },
    { y: 500, px: 1050 },
    { y: 1000, px: 1290 },
    { y: 1500, px: 1590 },
    { y: 1800, px: 1840 },
    { y: 2026, px: 2110 }
  ];
  const TOTAL_Y_PX = BREAKPOINTS[BREAKPOINTS.length - 1].px;

  function yearToY(yr) {
    const clamped = Math.max(-3500, Math.min(2026, yr));
    for (let i = 0; i < BREAKPOINTS.length - 1; i++) {
      const a = BREAKPOINTS[i];
      const b = BREAKPOINTS[i + 1];
      if (clamped >= a.y && clamped <= b.y) {
        const t = (clamped - a.y) / (b.y - a.y);
        return a.px + t * (b.px - a.px);
      }
    }
    return TOTAL_Y_PX;
  }

  function yToYear(px) {
    const c = Math.max(0, Math.min(TOTAL_Y_PX, px));
    for (let i = 0; i < BREAKPOINTS.length - 1; i++) {
      const a = BREAKPOINTS[i];
      const b = BREAKPOINTS[i + 1];
      if (c >= a.px && c <= b.px) {
        const t = (c - a.px) / (b.px - a.px);
        return Math.round(a.y + t * (b.y - a.y));
      }
    }
    return 2026;
  }

  function fmtYear(y) {
    const r = Math.round(y);
    if (r === 0) return "公元元年";
    return r < 0 ? `前${Math.abs(r)}年` : `${r}年`;
  }

  class WorldCivSpacetimeChart {
    constructor(opts) {
      this.host = opts.host;
      this.onOpenTarget = opts.onOpenTarget; // (volId) => void
      this.activeGroup = "all";
      this.searchQuery = "";
      this.zoom = 1;
      this.selectedBlock = null;
      if (this.host) this.render();
    }

    render() {
      const groupPillsHtml = [
        { id: "all", name: "全部 18 国（全景）" },
        ...GROUPS
      ]
        .map(
          (g) =>
            `<button type="button" class="lineage-filter-btn ${g.id === this.activeGroup ? "active" : ""}" data-wcm-group="${g.id}">${g.name}</button>`
        )
        .join("");

      this.host.innerHTML = `
        <div class="wcm-toolbar">
          <div class="lineage-filter-group" id="wcm-group-filters">${groupPillsHtml}</div>
          <div class="wcm-right-tools">
            <input type="search" id="wcm-search" class="dynasty-search-input" placeholder="🔍 搜国家/帝国（如 罗马、波斯、奥斯曼、唐、幕府）" value="${this.searchQuery}" />
            <div class="dyn-tl-zoom-group" aria-label="脉络图横向缩放">
              <button type="button" class="st-zoom-btn" id="wcm-zoom-out" title="缩小视图">－</button>
              <span class="dyn-tl-zoom-val" id="wcm-zoom-val">${Math.round(this.zoom * 100)}%</span>
              <button type="button" class="st-zoom-btn" id="wcm-zoom-in" title="放大看细节">＋</button>
              <button type="button" class="st-zoom-btn" id="wcm-zoom-reset" title="适应屏宽">适屏</button>
            </div>
          </div>
        </div>

        <div class="wcm-live-bar" id="wcm-live-bar">
          🕰 <strong>5000年世界文明演进时空脉络图</strong>：纵向为公元前3500年至今，横向对应 <strong>18 个现代国家</strong>；悬停任意高度可横扫当年全球各国同期所处朝代，点击任意政权块查看详情或直达专卷！
        </div>

        <div class="wcm-detail-strip hidden" id="wcm-detail-strip"></div>

        <div class="wcm-scroll-viewport" id="wcm-scroll-viewport">
          <div class="wcm-svg-host" id="wcm-svg-host"></div>
        </div>
      `;

      this.host.querySelectorAll("[data-wcm-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeGroup = btn.dataset.wcmGroup;
          this.host.querySelectorAll("[data-wcm-group]").forEach((b) => b.classList.toggle("active", b === btn));
          this._drawSvg();
        });
      });

      const searchEl = this.host.querySelector("#wcm-search");
      if (searchEl) {
        searchEl.addEventListener("input", () => {
          this.searchQuery = (searchEl.value || "").trim().toLowerCase();
          this._drawSvg();
        });
      }

      const zIn = this.host.querySelector("#wcm-zoom-in");
      const zOut = this.host.querySelector("#wcm-zoom-out");
      const zReset = this.host.querySelector("#wcm-zoom-reset");
      if (zIn) zIn.addEventListener("click", () => { this.zoom = Math.min(1.8, +(this.zoom + 0.2).toFixed(2)); this._drawSvg(); });
      if (zOut) zOut.addEventListener("click", () => { this.zoom = Math.max(0.7, +(this.zoom - 0.2).toFixed(2)); this._drawSvg(); });
      if (zReset) zReset.addEventListener("click", () => { this.zoom = 1; this._drawSvg(); });

      this._drawSvg();
    }

    _drawSvg() {
      const svgHost = this.host.querySelector("#wcm-svg-host");
      const liveBar = this.host.querySelector("#wcm-live-bar");
      const zoomVal = this.host.querySelector("#wcm-zoom-val");
      if (!svgHost) return;
      if (zoomVal) zoomVal.textContent = `${Math.round(this.zoom * 100)}%`;

      const visCountries =
        this.activeGroup === "all"
          ? COUNTRIES.map((c, idx) => ({ ...c, origIdx: idx }))
          : COUNTRIES.map((c, idx) => ({ ...c, origIdx: idx })).filter((c) => c.group === this.activeGroup);

      const origToVis = new Map();
      visCountries.forEach((c, vi) => origToVis.set(c.origIdx, vi));

      const leftAxisW = 104;
      const rightPad = 18;
      const headerH = 56;
      const footerH = 74;
      const colW = Math.round((this.activeGroup === "all" ? 84 : 138) * this.zoom);
      const W = leftAxisW + visCountries.length * colW + rightPad;
      const H = headerH + TOTAL_Y_PX + footerH;

      // 左侧时代色带
      const eraBandsSvg = ERAS.map((e) => {
        const y1 = headerH + yearToY(e.start);
        const y2 = headerH + yearToY(e.end);
        const midY = (y1 + y2) / 2;
        return `
          <rect x="6" y="${y1.toFixed(1)}" width="24" height="${Math.max(4, y2 - y1 - 1).toFixed(1)}" rx="4" fill="${e.color}" opacity="0.88" />
          <text x="18" y="${midY.toFixed(1)}" text-anchor="middle" dominant-baseline="middle"
            fill="#fff8ea" font-size="10" font-weight="700" style="writing-mode:vertical-rl;letter-spacing:1.5px;">${e.label}</text>
        `;
      }).join("");

      // 纵向刻度网格线（每 500 年 / 后期每 100 年）
      const ticks = [-3500, -3000, -2500, -2000, -1500, -1000, -500, 0, 500, 1000, 1200, 1400, 1500, 1600, 1700, 1800, 1900, 1945, 2026];
      const gridSvg = ticks
        .map((yr) => {
          const y = headerH + yearToY(yr);
          const isZero = yr === 0;
          return `
            <line x1="${leftAxisW - 6}" y1="${y.toFixed(1)}" x2="${W - rightPad}" y2="${y.toFixed(1)}"
              stroke="${isZero ? "#e65b4c" : "rgba(255,240,210,0.14)"}"
              stroke-width="${isZero ? 1.8 : 1}"
              stroke-dasharray="${isZero ? "6 4" : "2 4"}" />
            <text x="${leftAxisW - 10}" y="${(y + 3.5).toFixed(1)}" text-anchor="end"
              fill="${isZero ? "#ff9e8e" : "#d8ccb6"}" font-size="${isZero ? 11 : 10}" font-weight="${isZero ? 700 : 600}">
              ${yr === 0 ? "公元元年" : yr < 0 ? "前" + Math.abs(yr) : yr}
            </text>
          `;
        })
        .join("");

      // 顶部 & 底部现代国家栏（一目了然对应今天哪个国家）
      const colGuidesSvg = visCountries
        .map((c, vi) => {
          const x = leftAxisW + vi * colW;
          const grp = GROUPS.find((g) => g.id === c.group);
          const gColor = (grp && grp.color) || "#6c7a89";
          return `
            <rect x="${x}" y="${headerH}" width="${colW}" height="${TOTAL_Y_PX}"
              fill="${vi % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.08)"}" />
            <line x1="${x}" y1="${headerH}" x2="${x}" y2="${headerH + TOTAL_Y_PX}" stroke="rgba(255,240,210,0.1)" stroke-width="1" />
            <!-- 顶部国家名 -->
            <rect x="${x + 2}" y="8" width="${colW - 4}" height="42" rx="6" fill="rgba(20,26,35,0.92)" stroke="${gColor}" stroke-width="1.4" />
            <text x="${x + colW / 2}" y="25" text-anchor="middle" fill="#fff6e2" font-size="13">${c.flag}</text>
            <text x="${x + colW / 2}" y="42" text-anchor="middle" fill="#f3e2c2" font-size="11.5" font-weight="700" font-family="serif">${c.name}</text>
            <!-- 底部现代国家名 + 文明圈底栏 -->
            <rect x="${x + 2}" y="${headerH + TOTAL_Y_PX + 8}" width="${colW - 4}" height="42" rx="6" fill="rgba(20,26,35,0.95)" stroke="${gColor}" stroke-width="1.6" />
            <text x="${x + colW / 2}" y="${headerH + TOTAL_Y_PX + 25}" text-anchor="middle" fill="#fff6e2" font-size="13">${c.flag}</text>
            <text x="${x + colW / 2}" y="${headerH + TOTAL_Y_PX + 42}" text-anchor="middle" fill="#ffe6b5" font-size="11.5" font-weight="700" font-family="serif">${c.name}</text>
          `;
        })
        .join("");

      // 底部文明圈大括号色条
      const groupBarsSvg = [];
      let curGrp = null;
      let grpStart = 0;
      visCountries.forEach((c, vi) => {
        if (c.group !== curGrp) {
          if (curGrp !== null) groupBarsSvg.push({ id: curGrp, s: grpStart, e: vi - 1 });
          curGrp = c.group;
          grpStart = vi;
        }
        if (vi === visCountries.length - 1) groupBarsSvg.push({ id: curGrp, s: grpStart, e: vi });
      });
      const footerGroupsSvg = groupBarsSvg
        .map((gb) => {
          const grp = GROUPS.find((g) => g.id === gb.id);
          const x = leftAxisW + gb.s * colW + 2;
          const bw = (gb.e - gb.s + 1) * colW - 4;
          const y = headerH + TOTAL_Y_PX + 54;
          return `
            <rect x="${x}" y="${y}" width="${bw}" height="16" rx="4" fill="${grp.color}" opacity="0.92" />
            <text x="${x + bw / 2}" y="${y + 11.5}" text-anchor="middle" fill="#fffaf0" font-size="10" font-weight="700">${bw >= 62 ? grp.name : grp.name.slice(0, 2)}</text>
          `;
        })
        .join("");

      // 历史政权区块（单国纵向块 + 跨国大帝国横向跨列块）
      const q = this.searchQuery;
      const renderedBlocks = [];
      BLOCKS.forEach((b, bIdx) => {
        const coveredVis = [];
        for (let ci = b.c0; ci <= b.c1; ci++) {
          if (origToVis.has(ci)) coveredVis.push(origToVis.get(ci));
        }
        if (coveredVis.length === 0) return;

        const minV = Math.min(...coveredVis);
        const maxV = Math.max(...coveredVis);
        const x = leftAxisW + minV * colW + 2.5;
        const bw = (maxV - minV + 1) * colW - 5;
        const y1 = headerH + yearToY(b.start) + 1;
        const y2 = headerH + yearToY(b.end) - 1;
        const bh = Math.max(15, y2 - y1);
        const isMulti = maxV > minV;

        const hit = q && (b.label.toLowerCase().includes(q) || (b.note || "").toLowerCase().includes(q));
        const dimmed = q && !hit;

        // 文本智能换行/裁剪避免溢框
        const charsPerLine = Math.max(3, Math.floor((bw - 8) / 11));
        const lines = [];
        let rem = b.label;
        const maxLines = bh >= 48 ? 3 : bh >= 28 ? 2 : 1;
        while (rem.length > 0 && lines.length < maxLines) {
          if (rem.length <= charsPerLine || lines.length === maxLines - 1) {
            lines.push(rem.length > charsPerLine + 1 ? rem.slice(0, charsPerLine) + "…" : rem);
            break;
          }
          lines.push(rem.slice(0, charsPerLine));
          rem = rem.slice(charsPerLine);
        }
        const fontSize = isMulti ? 12 : bw >= 92 ? 11 : 10;
        const lineH = fontSize + 3;
        const textStartY = y1 + bh / 2 - ((lines.length - 1) * lineH) / 2 + 3.5;

        const textSvg = lines
          .map(
            (ln, li) =>
              `<text x="${(x + bw / 2).toFixed(1)}" y="${(textStartY + li * lineH).toFixed(1)}" text-anchor="middle" fill="#fffaf2" font-size="${fontSize}" font-weight="${isMulti ? 700 : 600}" font-family="serif" style="text-shadow:0 1px 2px rgba(0,0,0,0.55);pointer-events:none;">${ln}</text>`
          )
          .join("");

        renderedBlocks.push(`
          <g class="wcm-block ${hit ? "is-hit" : ""} ${dimmed ? "is-dimmed" : ""}" data-block-idx="${bIdx}" style="cursor:pointer;">
            <title>${b.label}（${fmtYear(b.start)} — ${fmtYear(b.end)}）\n${b.note || ""}</title>
            <rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}"
              rx="${isMulti ? 6 : 4}" fill="${b.color}" fill-opacity="${isMulti ? 0.9 : 0.84}"
              stroke="${hit ? "#ffe680" : isMulti ? "#ffe3a3" : "rgba(255,250,240,0.42)"}"
              stroke-width="${hit ? 2.6 : isMulti ? 1.8 : 1}" />
            ${textSvg}
          </g>
        `);
      });

      svgHost.innerHTML = `
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="wcm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5000年世界文明演进时空脉络图">
          <rect x="0" y="0" width="${W}" height="${H}" fill="#141a24" rx="12" />
          ${eraBandsSvg}
          ${colGuidesSvg}
          ${gridSvg}
          <g>${renderedBlocks.join("")}</g>
          ${footerGroupsSvg}
          <line id="wcm-scanline" x1="${leftAxisW - 6}" y1="-10" x2="${W - rightPad}" y2="-10"
            stroke="#ffe082" stroke-width="1.6" stroke-dasharray="5 3" opacity="0" pointer-events="none" />
        </svg>
      `;

      // 点击政权块展开详情并支持直达专卷
      const detailStrip = this.host.querySelector("#wcm-detail-strip");
      svgHost.querySelectorAll(".wcm-block").forEach((el) => {
        el.addEventListener("click", () => {
          const b = BLOCKS[Number(el.dataset.blockIdx)];
          if (!b || !detailStrip) return;
          const coveredNames = COUNTRIES.slice(b.c0, b.c1 + 1)
            .map((c) => `${c.flag} ${c.name}`)
            .join(" · ");
          const targetVol = b.volId || COUNTRIES[b.c0].volId;
          detailStrip.classList.remove("hidden");
          detailStrip.innerHTML = `
            <div class="wcm-detail-main">
              <span class="dyn-color-pill" style="background:${b.color};">${b.label}</span>
              <strong>${fmtYear(b.start)} — ${fmtYear(b.end)}</strong>
              <span class="wcm-detail-countries">对应今日国家：${coveredNames}</span>
            </div>
            <p class="wcm-detail-note">${b.note || ""}</p>
            ${
              targetVol
                ? `<button type="button" class="pill-btn active" id="wcm-jump-vol">📖 进入对应专卷细读 →</button>`
                : ""
            }
          `;
          const jBtn = detailStrip.querySelector("#wcm-jump-vol");
          if (jBtn && this.onOpenTarget) {
            jBtn.addEventListener("click", () => this.onOpenTarget(targetVol));
          }
        });
      });

      // 悬停横向扫描线：实时对照该年份全球各国正处于什么朝代/阶段！
      const svgEl = svgHost.querySelector("svg");
      const scanline = svgHost.querySelector("#wcm-scanline");
      if (svgEl && scanline) {
        svgEl.addEventListener("mousemove", (e) => {
          const rect = svgEl.getBoundingClientRect();
          const my = ((e.clientY - rect.top) / rect.height) * H;
          const relY = my - headerH;
          if (relY < 0 || relY > TOTAL_Y_PX) {
            scanline.setAttribute("opacity", "0");
            return;
          }
          scanline.setAttribute("y1", my.toFixed(1));
          scanline.setAttribute("y2", my.toFixed(1));
          scanline.setAttribute("opacity", "0.95");
          const yr = yToYear(relY);
          const active = BLOCKS.filter((b) => yr >= b.start && yr <= b.end);
          const pick = active.slice(0, 7).map((b) => `<strong>${b.label}</strong>`).join(" · ");
          if (liveBar) {
            liveBar.innerHTML = `⏳ 横向扫描 <strong>${fmtYear(yr)}</strong> 同期世界：${pick || "早期文明酝酿"}${active.length > 7 ? ` 等 ${active.length} 个政权` : ""}`;
          }
        });
        svgEl.addEventListener("mouseleave", () => {
          scanline.setAttribute("opacity", "0");
        });
      }
    }
  }

  window.WorldCivSpacetimeChart = WorldCivSpacetimeChart;
})();
