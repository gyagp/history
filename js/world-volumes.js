// 《史海浮沉录 · 世界史》全十一卷内容 + 世界帝国全景图谱数据
// 涵盖：世界帝国图谱、大河文明（埃及两河）、古希腊与亚历山大、罗马与拜占庭、阿拉伯与奥斯曼、
// 文艺复兴与科学革命、大航海时代、启蒙革命与工业革命、19世纪殖民与变革、两次世界大战、冷战与信息时代、世界十大名将排行

(function () {
  window.WORLD_ATLAS_DATA = {
    eraGroups: [
      { id: "all", label: "全部世界文明" },
      { id: "ancient", label: "上古大河与古典" },
      { id: "medieval", label: "中世纪与欧亚" },
      { id: "early_mod", label: "大航海与近代" },
      { id: "modern", label: "现代世界格局" }
    ],
    overlaps: [
      { period: "前3100 — 至今（五千年唯一未中断）", pair: "中华文明 ⇄ 全球各大古文明与现代大国", ids: ["w_china", "w_egypt"], note: "中华文明与古埃及、两河、古印度同步迈入早期文明，历经夏商周、秦汉、唐宋元明清至现代中国五千年从未断绝。" },
      { period: "前3100 — 前539（并行2500余年）", pair: "古埃及 ⇄ 美索不达米亚", ids: ["w_egypt", "w_meso"], note: "尼罗河与两河流域几乎同步诞生文字与国家，长期在叙利亚巴勒斯坦展开拉锯与通商。" },
      { period: "前550 — 前330（对峙220年）", pair: "古希腊城邦 ⇄ 波斯第一帝国", ids: ["w_greece", "w_persia"], note: "希波战争塑造了西方自由城邦与东方大帝国的第一次世纪碰撞。" },
      { period: "632 — 1453（交锋820年）", pair: "拜占庭帝国 ⇄ 阿拉伯 / 奥斯曼", ids: ["w_byzantine", "w_arab"], note: "地中海东岸基督教与伊斯兰两大文明历经八百年战争与学术交流。" },
      { period: "1947 — 1991（冷战44年）", pair: "美国（北约） ⇄ 苏联（华约）", ids: ["w_usa", "w_ussr"], note: "核威慑下的两极对峙，催生登月竞赛与互联网雏形，1991年以苏联解体告终。" }
    ],
    flowNodes: [
      { id: "w_china", label: "中华文明（五千年绵延）", years: "前3100—至今", x: 540, y: 50, w: 148, color: "#c4382c" },
      { id: "w_india", label: "印度文明（哈拉帕·莫卧儿·现代）", years: "前2600—至今", x: 540, y: 315, w: 136, color: "#d47a24" },
      { id: "w_egypt", label: "古埃及", years: "前3100—前332", x: 92, y: 120, w: 92, color: "#c89238" },
      { id: "w_meso", label: "两河文明", years: "前3100—前539", x: 92, y: 245, w: 92, color: "#3b8bb0" },
      { id: "w_persia", label: "波斯帝国", years: "前550—前330", x: 230, y: 245, w: 96, color: "#b87a24" },
      { id: "w_greece", label: "古希腊·亚历山大", years: "前800—前146", x: 230, y: 120, w: 118, color: "#2c7da0" },
      { id: "w_rome", label: "罗马帝国", years: "前509—476", x: 382, y: 182, w: 100, color: "#c23b2b" },
      { id: "w_byzantine", label: "拜占庭", years: "395—1453", x: 525, y: 112, w: 88, color: "#7e5a8c" },
      { id: "w_arab", label: "阿拉伯帝国", years: "632—1258", x: 525, y: 245, w: 98, color: "#2e8b6a" },
      { id: "w_mongol", label: "蒙古帝国（四大汗国）", years: "1206—1368", x: 600, y: 180, w: 108, color: "#a85624" },
      { id: "w_ottoman", label: "奥斯曼帝国", years: "1299—1922", x: 672, y: 245, w: 100, color: "#256d54" },
      { id: "w_europe", label: "文艺复兴·大航海", years: "1400—1760", x: 672, y: 112, w: 122, color: "#c98528" },
      { id: "w_britain", label: "工业革命·大英", years: "1760—1945", x: 836, y: 182, w: 116, color: "#2f6b9e" },
      { id: "w_usa", label: "美国与现代西方", years: "1776—至今", x: 1018, y: 116, w: 116, color: "#2b5f9e" },
      { id: "w_ussr", label: "苏联与多极世界", years: "1922—1991/至今", x: 1018, y: 250, w: 122, color: "#b82d24" }
    ],
    flowEdges: [
      ["w_egypt", "w_greece"], ["w_meso", "w_persia"], ["w_persia", "w_greece"],
      ["w_greece", "w_rome"], ["w_rome", "w_byzantine"], ["w_rome", "w_europe"],
      ["w_persia", "w_arab"], ["w_arab", "w_ottoman"], ["w_byzantine", "w_ottoman"],
      ["w_byzantine", "w_europe"], ["w_europe", "w_britain"], ["w_britain", "w_usa"], ["w_britain", "w_ussr"]
    ],
    dynasties: [
      {
        id: "w_china", eraGroup: "ancient", guohao: "中华文明（良渚·夏商周·秦汉·唐宋元明清至现代中国）", title: "中华文明（五千年连续演进）",
        period: "约公元前 3300 年 — 至今", duration: "五千余年（唯一未中断的古老大文明）", surname: "多朝代传承 · 汉字与礼乐一脉相承",
        capital: "长安（西安）· 洛阳 · 开封 · 南京 · 北京", founder: "炎黄 · 大禹 · 秦始皇 · 历代雄主", color: "#c4382c",
        atlasYear: 742, atlasLonLat: [108.94, 34.26], volumeId: "china:vol_xiazhou",
        riseType: "大河农耕探源 · 郡县科举大一统",
        howGainedPower: "自五千余年前良渚、红山、陶寺“满天星斗”迈入文明社会，经夏商周礼乐与春秋战国诸子百家奠基，秦汉确立郡县大一统、隋唐创立三省六部与科举制、两宋推动商业科技高峰、元明清实现多民族版图整合，近代历经磨难后通过改革开放实现伟大复兴。",
        summary: "与世界史地图上的中华文明疆域完全同步！四大发明（造纸术、印刷术、火药、指南针）、丝绸之路与瓷器深刻重塑了欧亚与现代世界史。",
        emperorNote: "跨时代核心代表（点击右侧按钮直达《中国史》全部 35 卷）",
        emperors: [
          { title: "首位大一统皇帝", name: "秦始皇嬴政", eraName: "秦朝", reign: "前221—前210", note: "废分封行郡县、书同文车同轨，奠定两千年帝国架构。" },
          { title: "丝路开拓雄主", name: "汉武帝刘彻", eraName: "西汉", reign: "前141—前87", note: "张骞凿空西域打通丝绸之路，与西方罗马遥相呼应。" },
          { title: "天可汗盛世舵手", name: "唐太宗李世民", eraName: "大唐", reign: "626—649", note: "贞观之治开启万国来朝盛唐，长安成为世界第一国际都会。" },
          { title: "远洋与京师奠基者", name: "明成祖朱棣", eraName: "大明", reign: "1402—1424", note: "营建北京紫禁城，遣郑和七下西洋领先大航海近百年。" }
        ]
      },
      {
        id: "w_india", eraGroup: "ancient", guohao: "哈拉帕 · 孔雀王朝 · 笈多 · 莫卧儿 · 现代印度", title: "印度文明",
        period: "约公元前 2600 年 — 至今", duration: "四千六百余年", surname: "多王朝轮替（孔雀/笈多/莫卧儿）",
        capital: "华氏城 · 德里 · 阿格拉", founder: "月护王 / 阿育王 / 巴布尔", color: "#d47a24",
        atlasYear: -260, atlasLonLat: [78.04, 27.17], volumeId: "wvol_india",
        riseType: "印度河恒河大河文明 · 宗教数学巨擘",
        howGainedPower: "印度河哈拉帕城市文明与恒河流域吠陀文化交融，前322年孔雀王朝首次大致统一南亚次大陆，4—6世纪笈多王朝贡献包含“0”的十进制数字，16世纪莫卧儿帝国创经济建筑高峰，1947年摆脱英属殖民独立。",
        summary: "孕育佛教与印度教，发明全球通用十进制数字，农耕时代长期与中国并列世界前两大经济体。",
        emperorNote: "代表历史人物",
        emperors: [
          { title: "孔雀王朝雄主", name: "阿育王", eraName: "孔雀王朝", reign: "前268—前232", note: "统一南亚大部并推动佛教走向全亚洲。" },
          { title: "莫卧儿明君", name: "阿克巴大帝", eraName: "莫卧儿帝国", reign: "1556—1605", note: "推行宗教宽容与赋税改革，缔造南亚繁盛高峰。" },
          { title: "独立运动精神领袖", name: "圣雄甘地", eraName: "非暴力不合作", reign: "1915—1948", note: "引领印度摆脱大英帝国殖民统治赢得独立。" }
        ]
      },
      {
        id: "w_egypt", eraGroup: "ancient", guohao: "古埃及（上下埃及统一）", title: "古埃及文明",
        period: "公元前 3100 年 — 公元前 332 年", duration: "约 2768 年", surname: "31 个法老王朝",
        capital: "孟菲斯 · 底比斯（卢克索）", founder: "美尼斯（纳尔迈）", color: "#c89238",
        atlasYear: -2560, atlasLonLat: [31.13, 29.98], volumeId: "wvol_egypt_meso",
        riseType: "尼罗河泛滥协作 · 武力统一上下埃及",
        howGainedPower: "尼罗河每年精准泛滥带来肥沃黑土，催生高度集中的水利与历法管理体系；约前3100年上埃及国王纳尔迈（美尼斯）北征征服下埃及三角洲，戴上象征统一的红白双冠，建立人类最早的大一统领土国家。",
        summary: "金字塔、象形文字、太阳历与莎草纸的诞生地，跨越古、中、新三大王国近三千年而不绝。",
        emperorNote: "核心代表法老",
        emperors: [
          { title: "开国法老", name: "纳尔迈（美尼斯）", eraName: "第一王朝", reign: "约前3100", note: "统一上下埃及，定都孟菲斯。" },
          { title: "金字塔建造者", name: "胡夫", eraName: "第四王朝", reign: "前2589—前2566", note: "建成高146米的吉萨大金字塔。" },
          { title: "太阳神之子", name: "拉美西斯二世", eraName: "第十九王朝", reign: "前1279—前1213", note: "卡迭石战役后与赫梯签订人类首份和平条约。" }
        ]
      },
      {
        id: "w_meso", eraGroup: "ancient", guohao: "苏美尔 · 阿卡德 · 古巴比伦 · 亚述", title: "美索不达米亚两河文明",
        period: "公元前 3500 年 — 公元前 539 年", duration: "近 3000 年", surname: "多民族城邦与帝国轮替",
        capital: "乌鲁克 · 巴比伦 · 尼尼微", founder: "萨尔贡 / 汉谟拉比", color: "#3b8bb0",
        atlasYear: -1754, atlasLonLat: [44.42, 32.54], volumeId: "wvol_egypt_meso",
        riseType: "灌溉城邦兴起 · 霸主兼并建帝国",
        howGainedPower: "幼发拉底河与底格里斯河冲积平原率先诞生城市、轮子、60进制与楔形文字；前2334年阿卡德王萨尔贡征服苏美尔城邦建立人类首个跨族群帝国，前18世纪汉谟拉比再以强兵与成文法统一两河。",
        summary: "人类文明的真正摇篮：今日的一小时60分、一周7天、圆周360度与成文法皆源于此。",
        emperorNote: "代表君主",
        emperors: [
          { title: "阿卡德大帝", name: "萨尔贡", eraName: "阿卡德帝国", reign: "前2334—前2279", note: "建立人类历史上首个多城邦帝国。" },
          { title: "立法之王", name: "汉谟拉比", eraName: "古巴比伦", reign: "前1792—前1750", note: "颁布《汉谟拉比法典》，统一两河流域。" },
          { title: "新巴比伦雄主", name: "尼布甲尼撒二世", eraName: "新巴比伦", reign: "前605—前562", note: "营建伊什塔尔城门与传说中的空中花园。" }
        ]
      },
      {
        id: "w_greece", eraGroup: "ancient", guohao: "雅典 · 斯巴达 · 马其顿帝国", title: "古希腊与亚历山大帝国",
        period: "公元前 800 年 — 公元前 146 年", duration: "650 余年", surname: "城邦民主 / 阿吉德王朝",
        capital: "雅典 · 斯巴达 · 佩拉 · 亚历山大港", founder: "克里斯提尼 / 腓力二世 / 亚历山大", color: "#2c7da0",
        atlasYear: -331, atlasLonLat: [23.72, 37.98], volumeId: "wvol_greece",
        riseType: "海洋城邦自治 · 马其顿方阵东征",
        howGainedPower: "爱琴海多山多岛地貌孕育数以百计独立城邦，雅典通过梭伦与克里斯提尼改革首创公民民主，击退波斯后成为海上霸主；北方马其顿王腓力二世革新长矛方阵统一希腊，其子亚历山大十年东征灭波斯建立横跨欧亚非的大帝国。",
        summary: "奠定西方哲学、逻辑学、几何学、戏剧、奥林匹克与民主政治的古典明灯。",
        emperorNote: "代表领袖",
        emperors: [
          { title: "雅典黄金舵手", name: "伯里克利", eraName: "雅典全盛期", reign: "前461—前429", note: "修建帕特农神庙，推动公民民主与文化艺术巅峰。" },
          { title: "马其顿征服者", name: "亚历山大大帝", eraName: "亚历山大帝国", reign: "前336—前323", note: "高加米拉破波斯，打通欧亚非希腊化世界，一生未尝一败。" }
        ]
      },
      {
        id: "w_persia", eraGroup: "ancient", guohao: "波斯帝国（阿契美尼德 / 萨珊）", title: "波斯帝国",
        period: "公元前 550 年 — 公元前 330 年（萨珊至651）", duration: "两度称雄欧亚", surname: "阿契美尼德 / 萨珊王室",
        capital: "波斯波利斯 · 泰西封", founder: "居鲁士大帝", color: "#b87a24",
        atlasYear: -490, atlasLonLat: [52.89, 29.93], volumeId: "wvol_greece",
        riseType: "推翻米底起兵 · 宽容治理跨洲帝国",
        howGainedPower: "原为伊朗高原小藩王的居鲁士大帝率波斯人推翻米底帝国，继而连灭吕底亚与新巴比伦，以尊重各族宗教习俗、设立行省总督制与御道驿站，建成人类史上首个真正横跨亚非欧三大洲的超级帝国。",
        summary: "首创行省制与宽容治国理念，大流士御道与驿站体系深刻影响了后世欧亚大帝国。",
        emperorNote: "代表大王",
        emperors: [
          { title: "万王之王", name: "居鲁士大帝", eraName: "阿契美尼德", reign: "前559—前530", note: "灭巴比伦解放犹太人，颁布《居鲁士圆柱》宽容诏书。" },
          { title: "制度缔造者", name: "大流士一世", eraName: "阿契美尼德", reign: "前522—前486", note: "划分20行省、修筑波斯御道、统一金银币。" }
        ]
      },
      {
        id: "w_rome", eraGroup: "ancient", guohao: "罗马共和国 · 罗马帝国", title: "罗马帝国",
        period: "公元前 509 年 — 公元 476 年", duration: "近千年", surname: "元老院共和 / 儒略·克劳狄等诸朝",
        capital: "罗马 · 米兰 · 拉文纳", founder: "屋大维（奥古斯都）", color: "#c23b2b",
        atlasYear: 117, atlasLonLat: [12.49, 41.9], volumeId: "wvol_rome",
        riseType: "公民军团扩张 · 内战后元首集权",
        howGainedPower: "罗马城邦逐出国王建共和国后，凭高凝聚力公民军团与灵活同盟体系在三次布匿战争击败迦太基、称霸地中海；公元前1世纪凯撒与屋大维在军团支持下赢得内战，保留共和外衣却确立皇帝实权（元首制）。",
        summary: "把地中海变成帝国“内湖”，留下《十二铜表法》与罗马法体系、拉丁字母、混凝土穹顶与公路网。",
        emperorNote: "核心领袖",
        emperors: [
          { title: "终身独裁官", name: "尤利乌斯·凯撒", eraName: "共和末期", reign: "前49—前44", note: "征服高卢、改革儒略历，遇刺于元老院。" },
          { title: "开国皇帝", name: "屋大维（奥古斯都）", eraName: "元首制确立", reign: "前27—14", note: "终结百年内战，开启两百年“罗马和平”。" },
          { title: "最佳元首", name: "图拉真", eraName: "五贤帝时代", reign: "98—117", note: "罗马帝国疆域在117年达到历史最大。" },
          { title: "改宗与迁都者", name: "君士坦丁大帝", eraName: "帝国重构", reign: "306—337", note: "颁布《米兰敕令》使基督教合法化，营建君士坦丁堡。" }
        ]
      },
      {
        id: "w_byzantine", eraGroup: "medieval", guohao: "东罗马帝国（拜占庭）", title: "拜占庭帝国",
        period: "公元 395 年 — 公元 1453 年", duration: "1058 年", surname: "查士丁尼 / 巴西尔 / 巴列奥略等",
        capital: "君士坦丁堡（今伊斯坦布尔）", founder: "君士坦丁 / 狄奥多西分治", color: "#7e5a8c",
        atlasYear: 537, atlasLonLat: [28.98, 41.01], volumeId: "wvol_rome",
        riseType: "帝国东西分治 · 扼守博斯普鲁斯海峡",
        howGainedPower: "395年罗马正式东西分治，西罗马于476年亡于日耳曼蛮族，而坐拥欧亚黄金水道君士坦丁堡的东罗马凭借雄厚商业税收、三重城墙与希腊火秘技，独立存续超过一千年。",
        summary: "中世纪基督教世界的灯塔，编纂《查士丁尼法典》并孕育了东正教与斯拉夫文化圈。",
        emperorNote: "代表皇帝",
        emperors: [
          { title: "法典之帝", name: "查士丁尼一世", eraName: "复兴巅峰", reign: "527—565", note: "编纂《民法大全》、建圣索菲亚大教堂、一度收复意大利北非。" },
          { title: "末代殉国帝", name: "君士坦丁十一世", eraName: "1453陷落", reign: "1449—1453", note: "奥斯曼攻破君士坦丁堡时亲自持剑巷战阵亡。" }
        ]
      },
      {
        id: "w_arab", eraGroup: "medieval", guohao: "四大哈里发 · 倭马亚（白衣大食）· 阿拔斯（黑衣大食）", title: "阿拉伯帝国",
        period: "公元 632 年 — 公元 1258 年", duration: "626 年", surname: "古莱什部落 · 倭马亚 / 阿拔斯家族",
        capital: "麦地那 → 大马士革 → 巴格达", founder: "阿布·伯克尔 / 穆阿维叶", color: "#2e8b6a",
        atlasYear: 830, atlasLonLat: [44.36, 33.31], volumeId: "wvol_islam",
        riseType: "宗教凝聚部落 · 趁拜占庭波斯两败俱伤崛起",
        howGainedPower: "7世纪初伊斯兰教将原本四分五裂的阿拉伯半岛部落凝为高度团结的共同体；趁拜占庭与萨珊波斯长期互耗精疲力竭之际，阿拉伯骑兵以惊人速度灭波斯、夺叙利亚埃及与北非西班牙，建成横跨欧亚非的大帝国。",
        summary: "开启伊斯兰黄金时代，巴格达智慧宫承接希腊、印度与中华科技，并将阿拉伯数字与造纸术传入欧洲。",
        emperorNote: "代表哈里发",
        emperors: [
          { title: "黄金时代哈里发", name: "哈伦·拉希德", eraName: "阿拔斯巅峰", reign: "786—809", note: "《一千零一夜》时代背景，巴格达成为当时与长安并肩的世界大都会。" },
          { title: "智慧宫创立者", name: "马蒙", eraName: "百年翻译运动", reign: "813—833", note: "重金译介柏拉图、亚里士多德与印度天文数学典籍。" }
        ]
      },
      {
        id: "w_mongol", eraGroup: "medieval", guohao: "大蒙古国（大元 + 钦察/察合台/伊儿/窝阔台四大汗国）", title: "蒙古帝国",
        period: "公元 1206 年 — 公元 1368 年", duration: "162 年（部分汗国延续更久）", surname: "孛儿只斤氏",
        capital: "哈拉和林 → 大都（北京）· 萨莱 · 大不里士", founder: "成吉思汗（铁木真）", color: "#a85624",
        atlasYear: 1260, atlasLonLat: [72.0, 44.0], volumeId: "wvol_mongol",
        riseType: "统一草原诸部 · 三次西征横扫欧亚",
        howGainedPower: "1206年铁木真以千户制与《大扎撒》法典整合蒙古各部，借超强机动骑兵、严密情报与攻城工程兵发动三次西征，数十年间横扫东亚、中亚、中东与东欧，建成人类史上疆域最辽阔的连续陆地帝国。",
        summary: "既以铁血征服终结阿拔斯王朝并重塑东欧俄罗斯格局，又以“蒙古和平”与欧亚大驿站打通首次陆上全球化，加速火药、印刷术西传与马可·波罗东游。",
        emperorNote: "代表大汗与汗国雄主",
        emperors: [
          { title: "太祖成吉思汗", name: "铁木真", eraName: "大蒙古国", reign: "1206—1227", note: "统一蒙古高原，颁行《大扎撒》，发动首次西征灭花剌子模。" },
          { title: "钦察汗国创建者", name: "拔都", eraName: "金帐汗国", reign: "1242—1255", note: "统帅长子西征席卷俄罗斯、波兰与匈牙利，建立金帐汗国。" },
          { title: "伊儿汗国创建者", name: "旭烈兀", eraName: "伊儿汗国", reign: "1256—1265", note: "1258年攻克巴格达灭阿拔斯王朝，开启波斯伊儿汗时代。" },
          { title: "元世祖大汗", name: "忽必烈", eraName: "大元帝国", reign: "1260—1294", note: "定都大都（北京），统一中国，接待马可·波罗开启“蒙古和平”鼎盛期。" }
        ]
      },
      {
        id: "w_ottoman", eraGroup: "medieval", guohao: "奥斯曼帝国", title: "奥斯曼帝国",
        period: "公元 1299 年 — 公元 1922 年", duration: "623 年", surname: "奥斯曼家族",
        capital: "布尔萨 → 君士坦丁堡（伊斯坦布尔）", founder: "奥斯曼一世", color: "#256d54",
        atlasYear: 1453, atlasLonLat: [28.98, 41.01], volumeId: "wvol_islam",
        riseType: "安纳托利亚突厥公国崛起 · 火炮破君士坦丁堡",
        howGainedPower: "原为小亚细亚边缘一支突厥骑兵部落，凭借近卫军团（耶尼切里）与率先规模化使用巨型攻城火炮，1453年二十一岁的穆罕默德二世攻破千年坚城君士坦丁堡，继而囊括巴尔干、西亚与北非。",
        summary: "控制欧亚陆海咽喉长达数世纪，客观上倒逼欧洲开启大航海时代；一战战败后由凯末尔建立现代土耳其。",
        emperorNote: "代表苏丹",
        emperors: [
          { title: "征服者", name: "穆罕默德二世", eraName: "1453定都", reign: "1451—1481", note: "陆地拖船越过金角湾、巨炮破君士坦丁堡。" },
          { title: "立法者大帝", name: "苏莱曼一世", eraName: "帝国极盛", reign: "1520—1566", note: "帝国疆域与法律建筑达巅峰，兵临维也纳城下。" }
        ]
      },
      {
        id: "w_europe", eraGroup: "early_mod", guohao: "意大利城邦 · 西班牙 · 葡萄牙 · 荷兰", title: "文艺复兴与海洋帝国",
        period: "公元 1400 年 — 公元 1760 年", duration: "近代世界序幕", surname: "美第奇 / 哈布斯堡 / 波旁等",
        capital: "佛罗伦萨 · 里斯本 · 马德里 · 阿姆斯特丹", founder: "达伽马 / 哥伦布 / 麦哲伦等", color: "#c98528",
        atlasYear: 1492, atlasLonLat: [11.25, 43.77], volumeId: "wvol_voyages",
        riseType: "商业银行兴起 · 远洋航海与科学革命",
        howGainedPower: "意大利商业城邦凭借地中海贸易与复式记账银行积累巨富，点燃人文主义文艺复兴；葡西两国王室重金赞助远洋探险，凭远洋帆船与火炮绕过奥斯曼封锁，率先建立跨洋白银贸易与殖民帝国，荷兰则开创股份公司与现代金融。",
        summary: "人文解放、科学革命与全球航海三重共振，首次把人类五大洲编织进同一个全球市场。",
        emperorNote: "时代巨擘",
        emperors: [
          { title: "文艺复兴巨匠", name: "达·芬奇 & 米开朗基罗", eraName: "15—16世纪", note: "绘画、解剖、工程与建筑全才，树立人文主义巅峰。" },
          { title: "新大陆发现者", name: "克里斯托弗·哥伦布", eraName: "1492首航", reign: "1492—1504", note: "四渡大西洋连接旧大陆与美洲，引发哥伦布大交换。" }
        ]
      },
      {
        id: "w_britain", eraGroup: "early_mod", guohao: "大英帝国 · 法国 · 德意志 · 俄国", title: "工业革命与列强时代",
        period: "公元 1760 年 — 公元 1945 年", duration: "近两百年", surname: "议会君主制 / 近代民族国家",
        capital: "伦敦 · 巴黎 · 柏林 · 圣彼得堡", founder: "瓦特 / 拿破仑 / 俾斯麦等", color: "#2f6b9e",
        atlasYear: 1769, atlasLonLat: [-0.12, 51.5], volumeId: "wvol_industrial",
        riseType: "光荣革命立宪 · 蒸汽工业与海权霸权",
        howGainedPower: "英国率先完成1688年光荣革命确立产权保护与议会制，叠加煤炭资源、海外贸易资本与瓦特蒸汽机引爆工业革命，工业产值一度占全球近半，靠皇家海军建成覆盖全球四分之一陆地的“日不落帝国”。",
        summary: "工业生产力呈指数级井喷，但列强殖民扩张与利益失衡最终酿成20世纪两次空前世界大战。",
        emperorNote: "关键人物",
        emperors: [
          { title: "法兰西皇帝", name: "拿破仑·波拿巴", eraName: "第一帝国", reign: "1804—1815", note: "颁布《拿破仑法典》横扫欧陆旧封建，终败于滑铁卢。" },
          { title: "维多利亚女王", name: "维多利亚", eraName: "日不落巅峰", reign: "1837—1901", note: "在位63年，见证英国铁路、水晶宫世博与全球海权顶峰。" }
        ]
      },
      {
        id: "w_usa", eraGroup: "modern", guohao: "美利坚合众国", title: "美国与现代西方体系",
        period: "公元 1776 年 — 今日", duration: "250 年", surname: "总统共和制（宪法三权分立）",
        capital: "华盛顿", founder: "乔治·华盛顿", color: "#2b5f9e",
        atlasYear: 1969, atlasLonLat: [-77.03, 38.9], volumeId: "wvol_coldwar",
        riseType: "北美独立战争 · 两次工业革命与二战后崛起",
        howGainedPower: "北美十三殖民地发动独立战争摆脱英国殖民统治，制定首部成文联邦宪法；19世纪凭西进拓荒、南北战争废奴统一市场与爱迪生、福特引领的第二次工业革命跃居世界第一工业国，并在二战后成为超级大国。",
        summary: "从农业邦联成长为科技、金融与航天超级大国，同时深刻影响当代国际秩序。",
        emperorNote: "代表总统",
        emperors: [
          { title: "美国国父", name: "乔治·华盛顿", eraName: "首任总统", reign: "1789—1797", note: "领导独立战争并主动放弃终身制，确立两届任期传统。" },
          { title: "废奴总统", name: "亚伯拉罕·林肯", eraName: "南北战争", reign: "1861—1865", note: "颁布《解放黑人奴隶宣言》，维护联邦统一。" },
          { title: "新政与反法西斯领袖", name: "富兰克林·罗斯福", eraName: "大萧条与二战", reign: "1933—1945", note: "推行罗斯福新政并领导同盟国打赢二战。" }
        ]
      },
      {
        id: "w_ussr", eraGroup: "modern", guohao: "苏维埃社会主义共和国联盟（苏联）", title: "苏联与冷战多极化",
        period: "公元 1922 年 — 公元 1991 年", duration: "69 年", surname: "联邦制苏维埃国家",
        capital: "莫斯科", founder: "弗拉基米尔·列宁", color: "#b82d24",
        atlasYear: 1945, atlasLonLat: [37.61, 55.75], volumeId: "wvol_coldwar",
        riseType: "十月革命建政 · 重工业化与卫国战争胜利",
        howGainedPower: "1917年一战引发沙俄崩溃，布尔什维克发动十月革命建立世界首个社会主义国家，1922年成立苏联；通过五年计划迅速工业化，并在二战东线斯大林格勒等血战中付出2700万人代价粉碎纳粹德军主力，跃升为冷战两极之一。",
        summary: "发射人类首颗人造卫星与首位宇航员加加林，但僵化的计划经济与军备竞赛拖垮国力，1991年解体，世界步入多极化。",
        emperorNote: "代表领袖",
        emperors: [
          { title: "缔造者", name: "列宁", eraName: "十月革命与新经济政策", reign: "1917—1924", note: "领导十月革命，奠定苏联国家体制。" },
          { title: "二战统帅", name: "斯大林", eraName: "工业化与卫国战争", reign: "1924—1953", note: "快速工业化并领导苏联赢得反法西斯战争胜利。" }
        ]
      }
    ]
  };

  window.WORLD_VOLUMES = [
    // 1. 大河文明：古埃及与美索不达米亚
    {
      id: "wvol_egypt_meso",
      volumeNumber: "大河",
      shortTitle: "埃及与两河",
      category: "ancient",
      coverImage: "assets/images/world_egypt_meso.jpg",
      volumeTitle: "人类文明的黎明：古埃及金字塔与美索不达米亚两河奇迹",
      eraSpan: "公元前 3500 年 — 公元前 332 年",
      accentColor: "#c89238",
      intro: "在欧洲尚处石器时代之时，尼罗河与幼发拉底河畔已矗立起宏伟金字塔、神庙塔楼与人类最早的文字与成文法典。",
      chapters: [
        {
          id: "world_egypt_meso",
          number: "专篇",
          title: "金字塔、楔形文字与《汉谟拉比法典》：人类如何告别蒙昧？",
          subtitle: "从苏美尔泥板账本、一小时 60 分到尼罗河太阳历，看见我们日常生活里的五千年基因",
          era: "公元前 3500 年 — 公元前 332 年",
          eraStart: -2560,
          eraEnd: -332,
          regionLabel: "尼罗河吉萨 · 巴比伦 · 乌鲁克 · 印度河",
          image: "assets/images/world_egypt_meso.jpg",
          imageCaption: "金字塔与巴比伦通天塔：大河定期泛滥催生了人类最早的城市、文字、几何学与成文法律。",
          accentColor: "#c89238",
          artifact: "world_pyramid",
          artifactTitle: "吉萨黄金顶金字塔与方尖碑（3D 模型）",
          artifactDesc: "高 146.6 米的胡夫大金字塔由 230 万块巨石精确拼合，底座东西南北方位误差不到 0.05 度。",
          mapConfig: {
            centerLonLat: [38.0, 31.0],
            zoomDist: 9.2,
            routes: [
              { name: "新月沃地古代商贸与军事大动脉（孟菲斯→耶路撒冷→大马士革→巴比伦）", color: 0xe8bb66, lonLats: [[31.23, 30.04], [35.21, 31.77], [36.29, 33.51], [44.42, 32.54]] }
            ],
            markers: [
              { name: "吉萨金字塔（古埃及）", lonLat: [31.13, 29.98], color: 0xe8bb66 },
              { name: "巴比伦古城（汉谟拉比法典）", lonLat: [44.42, 32.54], color: 0x4daac4 },
              { name: "乌鲁克（人类最早城市与楔形文字）", lonLat: [45.63, 31.32], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "苏美尔与古巴比伦：我们今天的时间制度竟是五千年前发明的",
              paragraphs: [
                "约公元前 3500 年，生活在今伊拉克南部的<strong>苏美尔人</strong>在幼发拉底河与底格里斯河之间建成乌鲁克、乌尔等人类最早的城市，发明了<strong>轮子、青铜冶炼与楔形文字</strong>。更惊人的是，他们采用 <strong>60 进制</strong>计数——这就是为什么今天全世界依然规定一小时等于 60 分钟、一分钟 60 秒、圆周 360 度！",
                "公元前 18 世纪，古巴比伦国王<strong>汉谟拉比</strong>统一两河流域，并将 282 条法律刻在黑色玄武岩石柱上公之于众——《汉谟拉比法典》虽然带有鲜明奴隶制等级烙印与“以眼还眼”同态复仇原则，却首次确立了<strong>成文法公开与契约赔偿</strong>的法治观念。"
              ]
            },
            {
              heading: "尼罗河的赠礼：古埃及三千年稳定奇迹",
              paragraphs: [
                "历史之父希罗多德赞叹“埃及是尼罗河的赠礼”。尼罗河每年准时在七月泛滥、退水后留下肥沃黑泥，埃及人据此算出一年 <strong>365 天太阳历</strong>（今日公历的源头）、发展出测量土地的<strong>几何学</strong>与书写用的<strong>莎草纸</strong>。前 2560 年建成的胡夫大金字塔保持“世界最高建筑”纪录长达 3800 年，直到 1889 年巴黎埃菲尔铁塔落成才被刷新！"
              ]
            }
          ],
          keyFacts: [
            { label: "文明最早发明", value: "楔形文字 · 象形文字 · 轮子 · 60进制 · 365天历法" },
            { label: "人类首份和约", value: "前1259年埃及拉美西斯二世与赫梯《卡迭石和约》" },
            { label: "文字破译钥匙", value: "1799年发现的罗塞塔石碑（商博良破译象形文字）" }
          ],
          folklore: [
            {
              title: "历史辟谣：金字塔真的是十万名被皮鞭抽打的奴隶修出来的吗？",
              tag: "考古颠覆 · 真实账本",
              story:
                "好莱坞电影和古老传说总把金字塔描绘成法老驱赶数以十万计战俘奴隶在烈日下哀嚎堆砌的血泪工程。",
              factCheck:
                "考古考辨：20 世纪末以来，考古学家在吉萨金字塔旁发掘出庞大的<strong>工匠村、面包房、啤酒厂与医疗墓地</strong>，证实建造主力并非奴隶，而是尼罗河泛滥农闲期领取国家粮食、牛肉与啤酒酬劳的<strong>自由埃及农民与专业石匠</strong>（约两三万人轮班），甚至在工地墙上留下了“胡夫之友队”等自豪涂鸦！"
            }
          ]
        }
      ]
    },

    // 2. 古希腊与亚历山大帝国
    {
      id: "wvol_greece",
      volumeNumber: "希腊",
      shortTitle: "古希腊与波斯",
      category: "ancient",
      coverImage: "assets/images/world_greece.jpg",
      volumeTitle: "爱琴海的理性之光：雅典民主、斯巴达与亚历山大东征",
      eraSpan: "公元前 800 年 — 公元前 146 年",
      accentColor: "#2c7da0",
      intro: "一边是公民大会辩论、苏格拉底追问真理、阿基米德撬动地球的雅典明灯；一边是波斯大军压境的温泉关血战，以及亚历山大十年横扫欧亚非的希腊化狂潮。",
      chapters: [
        {
          id: "world_greece",
          number: "专篇",
          title: "从希波战争到亚历山大东征：西方理性的源头与东西方第一次大融合",
          subtitle: "为什么说“言必称希腊”？马拉松长跑、欧几里得几何与犍陀罗佛像竟源于同一脉",
          era: "公元前 800 年 — 公元前 323 年",
          eraStart: -490,
          eraEnd: -323,
          regionLabel: "雅典 · 斯巴达 · 温泉关 · 亚历山大港 · 巴比伦",
          image: "assets/images/world_greece.jpg",
          imageCaption: "帕特农神庙俯瞰爱琴海：古希腊在短短两百年内点亮了人类哲学、科学、艺术与政治的璀璨星河。",
          accentColor: "#2c7da0",
          artifact: "world_column",
          artifactTitle: "古希腊雅典柱式与三层桨战舰意象（3D 模型）",
          artifactDesc: "严谨的黄金比例大理石柱式，映照出古希腊人崇尚数学秩序与理性之美的精神内核。",
          mapConfig: {
            centerLonLat: [44.0, 35.5],
            zoomDist: 9.8,
            routes: [
              { name: "亚历山大大帝东征欧亚非万里路线（马其顿→埃及→高加米拉→波斯波利斯→印度河）", color: 0xd95343, lonLats: [[22.5, 40.76], [29.9, 31.2], [43.25, 36.36], [52.89, 29.93], [66.9, 39.6], [72.8, 33.7]] }
            ],
            markers: [
              { name: "雅典（帕特农神庙·民主与哲学中心）", lonLat: [23.72, 37.98], color: 0x4daac4 },
              { name: "高加米拉（前331亚历山大破波斯决战）", lonLat: [43.25, 36.36], color: 0xd95343 },
              { name: "亚历山大港（古代世界最大图书馆）", lonLat: [29.9, 31.2], color: 0xe8bb66 }
            ]
          },
          sections: [
            {
              heading: "雅典与斯巴达：希波战争催生的黄金世纪",
              paragraphs: [
                "公元前 490 至前 479 年，横跨欧亚非的<strong>波斯第一帝国</strong>两度西征希腊。面对十倍强敌，民主商贸城邦<strong>雅典</strong>在<strong>马拉松战役</strong>与<strong>萨拉米斯海战</strong>（靠三层桨战舰击沉波斯舰队）力挽狂澜，尚武寡头城邦<strong>斯巴达</strong>则由国王列奥尼达率三百勇士在<strong>温泉关</strong>血战殉国。战后雅典迎来伯里克利黄金时代：<strong>苏格拉底、柏拉图、亚里士多德</strong>师徒三代奠定西方哲学与逻辑体系，希罗多德与修昔底德开创史学，欧几里得与阿基米德筑起数理大厦。"
              ]
            },
            {
              heading: "亚历山大大帝东征：希腊化时代与意外影响中国艺术",
              paragraphs: [
                "希腊城邦内战（伯罗奔尼撒战争）耗尽元气后，北方马其顿王国崛起。亚里士多德的弟子<strong>亚历山大大帝</strong>年仅二十岁即位，公元前 334 年率四万马其顿长矛方阵与伙伴骑兵东征，十年间在高加米拉击溃波斯王大流士三世、征服埃及与中亚，兵锋直抵印度河畔，一生未尝一败！他沿途兴建七十余座以自己名字命名的城市，开启波澜壮阔的<strong>希腊化时代</strong>——古希腊雕塑美学传到中亚犍陀罗后，竟催生出人类第一批<strong>写实风格佛像</strong>，随后沿丝绸之路传入中国云冈与敦煌石窟！"
              ]
            }
          ],
          keyFacts: [
            { label: "希腊三贤", value: "苏格拉底 → 柏拉图 → 亚里士多德" },
            { label: "古典双雄", value: "雅典（海洋民主文化）vs 斯巴达（陆权尚武纪律）" },
            { label: "文明交汇彩蛋", value: "希腊化雕刻直接影响了佛教犍陀罗造像与云冈大佛" }
          ],
          folklore: [
            {
              title: "历史典故：现代奥运“马拉松”为什么恰好是 42.195 公里？",
              tag: "体育史 · 趣闻考证",
              story:
                "公元前 490 年马拉松战役大胜后，信使菲迪皮茨一口气狂奔回雅典报捷，喊出一句“我们胜利了！”便力竭倒地身亡。",
              factCheck:
                "正史考辨：马拉松平原到雅典实际距离约 40 公里；之所以精准定格在 <strong>42.195 公里</strong>，其实是因为 1908 年伦敦奥运会时，英国王室要求起点设在温莎城堡草坪（方便小王子观看）、终点恰好停在主体育场皇家包厢正前方，一量正好 26 英里 385 码（42.195 公里），从此成为国际标准！"
            }
          ]
        }
      ]
    },

    // 3. 罗马与拜占庭
    {
      id: "wvol_rome",
      volumeNumber: "罗马",
      shortTitle: "罗马与拜占庭",
      category: "ancient",
      coverImage: "assets/images/world_rome.jpg",
      volumeTitle: "永恒之城与千年东罗马：法典、军团与地中海霸权",
      eraSpan: "公元前 509 年 — 公元 1453 年",
      accentColor: "#b82d24",
      intro: "条条大路通罗马。从台伯河畔弹丸小邦到横跨欧亚非的超级帝国，罗马人用公民军团、元老院政治、罗马法与混凝土穹顶奠定了整个欧洲文明的骨架。",
      chapters: [
        {
          id: "world_rome",
          number: "专篇",
          title: "从凯撒“骰子已掷下”到查士丁尼《民法大全》：罗马为何塑造了西方两千年？",
          subtitle: "布匿战争、罗马和平、基督教国教化，以及东罗马帝国守望欧亚咽喉的千年传奇",
          era: "公元前 509 年 — 公元 1453 年",
          eraStart: -49,
          eraEnd: 1453,
          regionLabel: "罗马 · 迦太基 · 高卢 · 君士坦丁堡",
          image: "assets/images/world_rome.jpg",
          imageCaption: "斗兽场、输水道与鹰旗军团：罗马帝国不仅靠刀剑征服地中海，更靠法律、道路与公民权凝聚四方。",
          accentColor: "#b82d24",
          artifact: "world_column",
          artifactTitle: "罗马万神殿穹顶与鹰旗意象（3D 模型）",
          artifactDesc: "罗马人发明的火山灰混凝土让两千年前的万神殿无钢筋穹顶至今屹立不倒。",
          mapConfig: {
            centerLonLat: [16.5, 41.0],
            zoomDist: 9.6,
            routes: [
              { name: "凯撒征服高卢并渡卢比孔河入罗马路线（前58-前49年）", color: 0xd95343, lonLats: [[2.35, 48.85], [4.83, 45.76], [12.4, 44.14], [12.49, 41.9]] },
              { name: "帝国双都轴线（罗马 ↔ 君士坦丁堡）", color: 0xe8bb66, lonLats: [[12.49, 41.9], [22.94, 40.64], [28.98, 41.01]] }
            ],
            markers: [
              { name: "罗马（帝国首都·斗兽场与元老院）", lonLat: [12.49, 41.9], color: 0xd95343 },
              { name: "迦太基（三次布匿战争宿敌）", lonLat: [10.32, 36.85], color: 0xe8bb66 },
              { name: "君士坦丁堡（拜占庭千年帝国都城）", lonLat: [28.98, 41.01], color: 0x7e5a8c }
            ]
          },
          sections: [
            {
              heading: "布匿战争、凯撒与两百年“罗马和平”",
              paragraphs: [
                "罗马共和国历经三次惨烈的<strong>布匿战争</strong>（甚至在坎尼战役被迦太基名将汉尼拔一战歼灭七万大军仍绝不投降），终凭大西庇阿反攻非洲彻底消灭宿敌，独霸地中海。公元前 49 年，征服高卢的传奇统帅<strong>尤利乌斯·凯撒</strong>率军渡过卢比孔河赢得内战，虽然在元老院遇刺身亡，但其养子<strong>屋大维（奥古斯都）</strong>于前 27 年开创罗马帝国，迎来长达两百年的“罗马和平（Pax Romana）”。在此期间，罗马铺设了总长超八万公里的石板大道、推行成文<strong>罗马法</strong>，并通过丝绸之路与东方的汉朝间接遥相呼应（汉史称罗马为“<strong>大秦</strong>”）。"
              ]
            },
            {
              heading: "西罗马落幕与拜占庭千年余晖",
              paragraphs: [
                "395 年帝国东西分治，西罗马在蛮族大迁徙冲击下于 476 年灭亡，西欧步入中世纪封建割据；而东部的<strong>拜占庭帝国</strong>却在君士坦丁堡延续了整整一千年！527 年<strong>查士丁尼一世</strong>编纂<strong>《民法大全》</strong>，成为今日大陆法系与现代民法典的直接基石。直到 1453 年奥斯曼火炮轰开城墙，罗马正统才真正谢幕，而逃往意大利的拜占庭学者带去的古希腊典籍，恰好点燃了欧洲文艺复兴。"
              ]
            }
          ],
          keyFacts: [
            { label: "三大制度遗产", value: "罗马法（民法源头）· 拉丁字母 · 儒略历/公历基础" },
            { label: "东西呼应", value: "与秦汉并立的欧亚双雄，中国古籍称罗马为“大秦”" },
            { label: "历史拐点", value: "476西罗马灭亡（中世纪始）· 1453东罗马灭亡（中世纪终）" }
          ],
          folklore: [
            {
              title: "历史冷知识：今天的 7 月（July）和 8 月（August）为什么都固定是 31 天？",
              tag: "历法彩蛋 · 凯撒与屋大维",
              story:
                "传说屋大维眼红养父凯撒名字命名的 7 月（July）有 31 天，而以自己尊号命名的 8 月（August）只有 30 天，便硬生生从 2 月扣了一天补给 8 月，害得 2 月只剩 28 天！",
              factCheck:
                "正史考辨：7 月确为纪念凯撒（Julius）、8 月确为纪念屋大维（Augustus），但现代历史学家考证罗马旧历里 2 月原本就最短（用于年末岁祭），凯撒制定儒略历时 8 月本就是 31 天，并非屋大维小气偷来的——不过这个趣谈倒把欧洲历法的罗马烙印讲得深入人心。"
            }
          ]
        }
      ]
    },

    // 4. 阿拉伯黄金时代与奥斯曼帝国
    {
      id: "wvol_islam",
      volumeNumber: "伊斯兰",
      shortTitle: "阿拉伯与奥斯曼",
      category: "medieval",
      coverImage: "assets/images/world_islam.jpg",
      volumeTitle: "沙漠绿洲到巴格达智慧宫：阿拉伯黄金时代与奥斯曼帝国",
      eraSpan: "公元 632 年 — 公元 1922 年",
      accentColor: "#2e8b6a",
      intro: "当西欧深陷中世纪“黑暗时代”之际，巴格达与科尔多瓦却灯火通明：代数学（Algebra）、医院制度、光学实验、中国造纸术与希腊哲学在这里交融发光。",
      chapters: [
        {
          id: "world_islam",
          number: "专篇",
          title: "百年翻译运动与 1453 君士坦丁堡：沟通东西方的文明超级中转站",
          subtitle: "从怛罗斯之战带走中华造纸术，到奥斯曼巨炮倒逼欧洲走向大航海",
          era: "公元 632 年 — 公元 1922 年",
          eraStart: 632,
          eraEnd: 1922,
          regionLabel: "麦加 · 大马士革 · 巴格达 · 科尔多瓦 · 伊斯坦布尔",
          image: "assets/images/world_islam.jpg",
          imageCaption: "巴格达智慧宫的星盘与灯火：阿拉伯帝国成为中世纪保存和传播东西方科技火种的关键桥梁。",
          accentColor: "#2e8b6a",
          artifact: "world_astrolabe",
          artifactTitle: "黄金黄铜星盘（3D 模型）",
          artifactDesc: "阿拉伯天文学家完善的多功能星盘，既能观测星辰定方位，后来更成为欧洲大航海时代不可或缺的导航神器。",
          mapConfig: {
            centerLonLat: [36.0, 34.0],
            zoomDist: 9.8,
            routes: [
              { name: "造纸术与印度数字经阿拉伯西传欧洲之路（撒马尔罕→巴格达→开罗→西班牙）", color: 0x3fb381, lonLats: [[66.96, 39.65], [44.36, 33.31], [31.23, 30.04], [-4.77, 37.88]] }
            ],
            markers: [
              { name: "巴格达（阿拔斯王朝·智慧宫中心）", lonLat: [44.36, 33.31], color: 0x3fb381 },
              { name: "伊斯坦布尔（1453奥斯曼帝国新都）", lonLat: [28.98, 41.01], color: 0xd95343 },
              { name: "科尔多瓦（中世纪欧洲最繁华学术名城）", lonLat: [-4.77, 37.88], color: 0xe8bb66 }
            ]
          },
          sections: [
            {
              heading: "巴格达“智慧宫”：中世纪人类科技的保存者与放大器",
              paragraphs: [
                "8 至 13 世纪的阿拔斯王朝（唐宋史书称“黑衣大食”）在首都<strong>巴格达</strong>兴建世界级学术中心<strong>智慧宫</strong>，掀起长达百年的“大翻译运动”：希腊哲学、波斯历法、印度十进制数字与 751 年怛罗斯之战后传入的<strong>中国造纸术</strong>在这里激烈碰撞。数学家花剌子模写出《代数学》（英文 Algebra 即源自其书名，Algorithm 算法源自其名字！），伊本·西那《医典》被欧洲大学当了五百年权威教材，海什木则首创现代受控科学实验法。"
              ]
            },
            {
              heading: "奥斯曼崛起与 1453：一颗炮弹改写世界格局",
              paragraphs: [
                "1258 年蒙古西征攻陷巴格达后，伊斯兰世界权杖逐渐交棒给安纳托利亚崛起的<strong>奥斯曼帝国</strong>。1453 年，苏丹穆罕默德二世用重达数十吨的巨炮与“陆地行舟”奇计攻克君士坦丁堡，随后独霸欧亚陆路与东地中海商道。高昂的香料丝绸关税，迫使葡萄牙与西班牙冒险驶入未知的茫茫大西洋——无意间拉开了人类全球大航海时代的帷幕。"
              ]
            }
          ],
          keyFacts: [
            { label: "文明传递功勋", value: "西传中国造纸术/指南针 · 传播印度“阿拉伯数字”" },
            { label: "科学词源遗产", value: "Algebra（代数）· Algorithm（算法）· Zenith（天顶）" },
            { label: "历史大拐点", value: "1453奥斯曼控扼商路 → 间接引爆欧洲大航海" }
          ],
          folklore: [
            {
              title: "真实奇计：1453 年攻打君士坦丁堡时，奥斯曼军队真的把七十艘战舰抬上山顶翻山越岭？",
              tag: "军事奇迹 · 陆地行舟",
              story:
                "君士坦丁堡金角湾入口被拜占庭用一条巨型铁链锁死，奥斯曼舰队根本开不进去，结果一夜醒来守军目瞪口呆地看到几十艘敌舰凭空漂在湾里！",
              factCheck:
                "正史考辨：千真万确！二十一岁的穆罕默德二世连夜命工兵在山坡上铺设涂满牛油的巨型原木滑道，动用数千头牛和上万士兵，硬生生把七十余艘木质战船在夜间拉过陆地山丘滑入金角湾，从最薄弱的侧翼彻底击垮了千年坚城防线。"
            }
          ]
        }
      ]
    },

    // 5. 文艺复兴与科学革命
    {
      id: "wvol_renaissance",
      volumeNumber: "复兴",
      shortTitle: "文艺复兴与科学",
      category: "early_mod",
      coverImage: "assets/images/world_renaissance.jpg",
      volumeTitle: "人的觉醒与科学诞生：文艺复兴、宗教改革与牛顿力学",
      eraSpan: "公元 1350 年 — 公元 1700 年",
      accentColor: "#b86b24",
      intro: "从佛罗伦萨画室里的《蒙娜丽莎》与大卫雕像，到古登堡活字印刷术引爆知识革命，再到哥白尼、伽利略与牛顿用数学解开宇宙奥秘——欧洲就此按下现代文明的启动键。",
      chapters: [
        {
          id: "world_renaissance",
          number: "专篇",
          title: "达·芬奇、马丁·路德与艾萨克·牛顿：重塑人类大脑的三次精神巨震",
          subtitle: "为什么说没有印刷术与科学革命，就没有今天的现代世界？",
          era: "公元 1350 年 — 公元 1700 年",
          eraStart: 1436,
          eraEnd: 1687,
          regionLabel: "佛罗伦萨 · 威尼斯 · 德意志美因茨 · 剑桥",
          image: "assets/images/world_renaissance.jpg",
          imageCaption: "百花大教堂穹顶沐浴晨光：欧洲借复兴古典之名，完成了从神权至上向人性与科学理性的伟大跃迁。",
          accentColor: "#b86b24",
          artifact: "world_astrolabe",
          artifactTitle: "天体浑仪与望远镜星盘（3D 模型）",
          artifactDesc: "1609 年伽利略将自制望远镜对准星空，发现木星四颗卫星，彻底动摇了延续千年的地心说。",
          mapConfig: {
            centerLonLat: [8.5, 47.5],
            zoomDist: 8.6,
            routes: [
              { name: "文艺复兴与科学革命北传轴线（佛罗伦萨→美因茨印刷中心→波兰→英国剑桥）", color: 0xe8bb66, lonLats: [[11.25, 43.77], [8.27, 50.0], [18.6, 53.0], [0.12, 52.2]] }
            ],
            markers: [
              { name: "佛罗伦萨（美第奇家族·文艺复兴摇篮）", lonLat: [11.25, 43.77], color: 0xe8bb66 },
              { name: "美因茨（1450古登堡金属活字印刷）", lonLat: [8.27, 50.0], color: 0x4daac4 },
              { name: "剑桥（1687牛顿《自然哲学的数学原理》）", lonLat: [0.12, 52.2], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "人文觉醒与古登堡印刷术的知识大爆炸",
              paragraphs: [
                "14 世纪黑死病动摇了人们对中世纪教会的盲从，意大利富裕城邦（佛罗伦萨、威尼斯）借赞助古典艺术掀起<strong>文艺复兴</strong>：但丁、彼特拉克高扬<strong>人文主义</strong>，<strong>达·芬奇、米开朗基罗、拉斐尔</strong>“三杰”把人体美与透视法推向巅峰。1450 年德国人<strong>古登堡</strong>发明机械金属活字印刷机，书籍价格暴跌百倍，直接引爆了马丁·路德的<strong>宗教改革</strong>，打破天主教廷对思想与圣经解释的绝对垄断。"
              ]
            },
            {
              heading: "科学革命：苹果落地与人类首次用数学读懂宇宙",
              paragraphs: [
                "思想牢笼一破，<strong>科学革命</strong>势不可挡：1543 年波兰天文学家<strong>哥白尼</strong>发表《天体运行论》提出日心说；<strong>开普勒</strong>发现行星椭圆轨道；<strong>伽利略</strong>开创实验物理学并把望远镜指向星空；1687 年英国科学家<strong>艾萨克·牛顿</strong>发表巨著《自然哲学的数学原理》，用万有引力与三大运动定律统一了天上星辰与地上落体的规律——人类从此确信宇宙是有规律可循、可以用数学与实验认知的，直接为百年后的工业革命埋下引擎。"
              ]
            }
          ],
          keyFacts: [
            { label: "三大思想引擎", value: "文艺复兴（人性）· 宗教改革（信仰自由）· 科学革命（理性）" },
            { label: "信息革命1.0", value: "1450年古登堡活字印刷机让知识普及普通市民" },
            { label: "科学奠基年", value: "1687年牛顿《自然哲学的数学原理》出版" }
          ],
          folklore: [
            {
              title: "科学趣闻：牛顿真是被一颗苹果正好砸在脑袋上，瞬间想出万有引力的吗？",
              tag: "科学史 · 真实细节",
              story:
                "人人都听过牛顿在苹果树下打盹，一颗苹果啪地砸在他脑门上，他一拍大腿顿悟了万有引力。",
              factCheck:
                "史料考辨：牛顿老乡兼传记作者斯图克利确实记录过牛顿晚年回忆：“1666 年伦敦闹大瘟疫我回老家躲疫，喝茶时看见花园里的苹果垂直落地，便思考为何它不横向或向上飞，而总是直指地心？”所以<strong>看见苹果落地触发思考是真的</strong>，只不过没砸到脑袋，且他此后足足用微积分严密推算验证了二十年才发表！"
            }
          ]
        }
      ]
    },

    // 6. 大航海时代
    {
      id: "wvol_voyages",
      volumeNumber: "航海",
      shortTitle: "大航海时代",
      category: "early_mod",
      coverImage: "assets/images/world_voyages.jpg",
      volumeTitle: "地理大发现与全球联通：改变人类餐桌与财富流向的大航海",
      eraSpan: "公元 1487 年 — 公元 1650 年",
      accentColor: "#1f6f9e",
      intro: "迪亚士绕过好望角、哥伦布横渡大西洋、达·伽马抵达印度、麦哲伦环球航行——这是人类第一次真正看清地球全貌，也是白银、香料、农作物与殖民血泪交织的世纪巨变。",
      chapters: [
        {
          id: "world_voyages",
          number: "专篇",
          title: "哥伦布、达·伽马与麦哲伦：为什么“哥伦布大交换”养活了半个世界？",
          subtitle: "没有大航海，中国就没有辣椒、玉米、红薯和番茄，欧洲也没有白银与咖啡",
          era: "公元 1487 年 — 公元 1650 年",
          eraStart: 1492,
          eraEnd: 1600,
          regionLabel: "里斯本 · 好望角 · 加勒比海 · 马尼拉 · 印度卡利卡特",
          image: "assets/images/world_voyages.jpg",
          imageCaption: "卡拉维尔帆船劈波斩浪：大航海将彼此隔绝数万年的新旧大陆重新拼接成地球村。",
          accentColor: "#1f6f9e",
          artifact: "ming_ship",
          artifactTitle: "远洋帆船与航海罗盘意象（3D 模型）",
          artifactDesc: "融合中国指南针、阿拉伯三角帆与欧洲多桅船体的卡拉维尔帆船，让逆风远洋成为现实。",
          mapConfig: {
            centerLonLat: [-15.0, 12.0],
            zoomDist: 11.4,
            routes: [
              { name: "哥伦布1492首航路线（西班牙→加那利群岛→巴哈马/古巴）", color: 0xe8bb66, lonLats: [[-6.9, 37.2], [-15.4, 28.1], [-74.5, 24.0], [-79.0, 21.5]] },
              { name: "达·伽马1498绕非洲好望角直达印度航线", color: 0x3fb381, lonLats: [[-9.14, 38.72], [-17.4, 14.7], [18.42, -34.35], [40.7, -15.0], [75.78, 11.25]] },
              { name: "马尼拉大帆船太平洋白银贸易（墨西哥→菲律宾→中国）", color: 0x4daac4, lonLats: [[-99.9, 16.85], [-155.0, 18.0], [144.7, 13.4], [120.98, 14.6], [118.0, 24.4]] }
            ],
            markers: [
              { name: "里斯本 / 塞维利亚（大航海出发母港）", lonLat: [-9.14, 38.72], color: 0xe8bb66 },
              { name: "圣萨尔瓦多（1492哥伦布登陆新大陆）", lonLat: [-74.5, 24.0], color: 0xd95343 },
              { name: "好望角（1488迪亚士/达伽马绕行）", lonLat: [18.42, -34.35], color: 0x3fb381 },
              { name: "马尼拉（美洲白银流入中国明清枢纽）", lonLat: [120.98, 14.6], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "四大航路开辟与人类餐桌的彻底重塑",
              paragraphs: [
                "1488 年迪亚士抵达非洲最南端好望角；1492 年<strong>哥伦布</strong>坚信地球是圆的、向西航行企图直达中国与印度，意外撞上了美洲新大陆；1498 年<strong>达·伽马</strong>绕过好望角直抵印度，带回的胡椒收益高达航行成本六十倍；1519—1522 年<strong>麦哲伦船队</strong>完成人类首次环球航行。",
                "大航海引发了人类史上影响最深远的物种流动——<strong>哥伦布大交换</strong>：美洲的<strong>玉米、马铃薯、红薯、花生、番茄、辣椒、可可</strong>传遍欧亚（正是红薯玉米让明清中国人口从一亿飙升至四亿，也让川菜湘菜有了灵魂辣椒！），而旧大陆的马、牛、小麦与不幸致命的天花病毒也传入美洲，导致印第安原住民人口锐减，并伴随惨无人道的跨大西洋黑奴贸易与殖民掠夺。与此同时，美洲玻利维亚波托西银矿开采的海量白银经马尼拉大帆船源源不断流入中国换取丝绸瓷器，形成了人类第一个真正意义上的<strong>全球经济体系</strong>。"
              ]
            }
          ],
          keyFacts: [
            { label: "四位探险先驱", value: "迪亚士(1488) · 哥伦布(1492) · 达伽马(1498) · 麦哲伦(1522)" },
            { label: "改变世界的餐桌", value: "玉米 · 红薯 · 土豆 · 辣椒 · 番茄（全来自美洲！）" },
            { label: "双面历史代价", value: "全球贸易诞生，同时伴随美洲原住民灾难与黑奴贸易" }
          ],
          folklore: [
            {
              title: "历史乌龙：哥伦布到死都以为自己去了印度，所以把美洲土著叫“印第安人”？",
              tag: "大航海真相 · 地理误算",
              story:
                "哥伦布四次横渡大西洋，临终前还坚信自己发现的就是《马可·波罗游记》里盛产黄金的东亚与印度群岛！",
              factCheck:
                "正史考辨：千真万确！哥伦布严重低估了地球周长，把加勒比海诸岛当成了“西印度群岛”，把当地居民叫成“印度人（Indians，译作印第安人）”。直到另一位意大利航海家<strong>亚美利哥·韦斯普奇</strong>确认这是一块全新大陆，制图师才以他的名字将新大陆命名为 <strong>America（亚美利加洲）</strong>。"
            }
          ]
        }
      ]
    },

    // 7. 启蒙、革命与工业革命
    {
      id: "wvol_industrial",
      volumeNumber: "工业",
      shortTitle: "启蒙与工业革命",
      category: "early_mod",
      coverImage: "assets/images/world_industrial.jpg",
      volumeTitle: "双元革命：现代民主法治诞生与蒸汽轰鸣的工业时代",
      eraSpan: "公元 1688 年 — 公元 1850 年",
      accentColor: "#2d7c70",
      intro: "英国光荣革命、美国独立战争、法国大革命重构了现代政治蓝图；瓦特蒸汽机与工厂铁路则把人类带出延续一万年的农业社会，造就“大分流”时代。",
      chapters: [
        {
          id: "world_industrial",
          number: "专篇",
          title: "从《人权宣言》到瓦特蒸汽机：为什么人类财富在 1800 年后突然垂直起飞？",
          subtitle: "解读政治启蒙革命与第一次工业革命如何联手创造现代社会",
          era: "公元 1688 年 — 公元 1850 年",
          eraStart: 1769,
          eraEnd: 1850,
          regionLabel: "伦敦 · 伯明翰 · 曼彻斯特 · 巴黎 · 费城",
          image: "assets/images/world_industrial.jpg",
          imageCaption: "钢铁高架与蒸汽机车：工业革命是继一万年前农业起源以来，人类文明最剧烈的生产力跃迁。",
          accentColor: "#2d7c70",
          artifact: "world_gear",
          artifactTitle: "蒸汽飞轮与工业齿轮（3D 模型）",
          artifactDesc: "煤与铁的结合、热能转化为机械能，让一台蒸汽机的力量超越数百匹战马。",
          mapConfig: {
            centerLonLat: [-18.0, 46.0],
            zoomDist: 10.6,
            routes: [
              { name: "启蒙思想与工业化跨大西洋双循环（英国工业腹地 ↔ 巴黎 ↔ 北美费城）", color: 0x3fb381, lonLats: [[-1.89, 52.48], [2.35, 48.85], [-75.16, 39.95]] }
            ],
            markers: [
              { name: "伯明翰/曼彻斯特（蒸汽机与世界首个工业城市）", lonLat: [-1.89, 52.48], color: 0x3fb381 },
              { name: "巴黎（1789法国大革命与《人权宣言》）", lonLat: [2.35, 48.85], color: 0xd95343 },
              { name: "费城（1776美国《独立宣言》签署地）", lonLat: [-75.16, 39.95], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "启蒙运动与三大资产阶级革命：把权力关进宪法笼子",
              paragraphs: [
                "17—18 世纪，洛克、孟德斯鸠、伏尔泰、卢梭与亚当·斯密（《国富论》）点燃<strong>启蒙运动</strong>，提出天赋人权、三权分立、主权在民与自由市场理念。1688 年英国<strong>光荣革命</strong>与《权利法案》确立议会至上君主立宪；1776 年北美发布《独立宣言》并于 1787 年制定联邦宪法；1789 年<strong>法国大革命</strong>发布《人权宣言》，随后<strong>拿破仑</strong>虽两度称帝却用《拿破仑法典》把废除封建特权、法律面前人人平等的现代原则传遍整个欧洲大陆。"
              ]
            },
            {
              heading: "蒸汽革命：为什么工业革命率先发生在英国而非别处？",
              paragraphs: [
                "1765 年珍妮纺纱机问世，1769 年<strong>詹姆斯·瓦特</strong>改良出高效率联动蒸汽机，1825 年史蒂芬孙建成世界第一条蒸汽铁路。英国之所以率先引爆工业革命，源于四大合力：完善的<strong>专利与产权保护制度</strong>（发明家能合法暴富）、丰富的浅层<strong>煤炭铁矿</strong>、全球海贸带来的<strong>巨额资本与广阔市场</strong>，以及相对高昂的人工工资倒逼资本家疯狂研发省力机器。短短半个世纪，英国生铁产量与棉布产量暴涨数十倍，东西方延续千年的经济平衡就此被彻底打破（史称“<strong>大分流</strong>”）。"
              ]
            }
          ],
          keyFacts: [
            { label: "政治三座里程碑", value: "1688英国《权利法案》· 1776美国独立 · 1789法国大革命" },
            { label: "工业三大标志", value: "珍妮纺纱机 · 瓦特改良蒸汽机 · 蒸汽机车与铁路" },
            { label: "经济史拐点", value: "“大分流”——工业国生产力瞬间碾压传统农业帝国" }
          ],
          folklore: [
            {
              title: "历史纠偏：瓦特发明蒸汽机真是小时候看“烧开水顶起茶壶盖”想出来的？",
              tag: "科学神话 · 真实工匠精神",
              story:
                "小学课本常说小瓦特盯着灶台上沸腾的茶壶盖叮当作响，灵感一闪便发明了蒸汽机。",
              factCheck:
                "正史考辨：早在瓦特出生前二十多年，英国人纽科门就已发明出用于矿井抽水的初代蒸汽机（缺点是极其耗煤）！瓦特是格拉斯哥大学的精密仪器修理师，他在修理纽科门机模型时苦心钻研热力学，创造性地加装了<strong>“分离式冷凝器”</strong>将热效率提高四倍，又发明曲轴联动装置让蒸汽机能带动各种工厂机器——伟大创新靠的是持续工程迭代，而非茶壶盖一拍脑袋。"
            }
          ]
        }
      ]
    },

    // 8. 19世纪：电气时代、民族统一与殖民高潮
    {
      id: "wvol_empires19",
      volumeNumber: "近代",
      shortTitle: "19世纪电气与变革",
      category: "early_mod",
      coverImage: "assets/images/world_empires19.jpg",
      volumeTitle: "19世纪世界风云：第二次工业革命、德日崛起与殖民瓜分",
      eraSpan: "公元 1850 年 — 公元 1914 年",
      accentColor: "#4a6fa5",
      intro: "电灯点亮黑夜、汽车飞机升空、电报跨海连线；美国南北战争后登顶世界工业第一、俾斯麦统一德意志、日本明治维新脱亚入欧，但世界也被列强瓜分殆尽。",
      chapters: [
        {
          id: "world_empires19",
          number: "专篇",
          title: "电力、汽车、德意统一与日本明治维新：一战前夜的疯狂竞速",
          subtitle: "为什么 1860—1900 这短短四十年，几乎奠定了今天所有大国的雏形？",
          era: "公元 1850 年 — 公元 1914 年",
          eraStart: 1868,
          eraEnd: 1914,
          regionLabel: "伦敦 · 柏林 · 纽约 · 东京",
          image: "assets/images/world_empires19.jpg",
          imageCaption: "铁甲巨轮与跨洲铁路：19 世纪后期电气与化工革命重塑了人类现代生活方式，也加剧了列强冲突。",
          accentColor: "#4a6fa5",
          artifact: "world_gear",
          artifactTitle: "电气时代工业飞轮与齿轮（3D 模型）",
          artifactDesc: "法拉第电磁感应、爱迪生电灯、特斯拉交流电、卡尔·本茨汽车与莱特兄弟飞机密集爆发。",
          mapConfig: {
            centerLonLat: [35.0, 42.0],
            zoomDist: 11.2,
            routes: [
              { name: "19世纪三大新兴工业强国崛起坐标（美国纽约 ↔ 德国柏林 ↔ 日本东京）", color: 0xe8bb66, lonLats: [[-74.0, 40.71], [13.4, 52.52], [139.69, 35.69]] }
            ],
            markers: [
              { name: "柏林（1871俾斯麦铁血统一德意志）", lonLat: [13.4, 52.52], color: 0x4a6fa5 },
              { name: "纽约（第二次工业革命世界金融工业新中心）", lonLat: [-74.0, 40.71], color: 0x4daac4 },
              { name: "东京（1868明治维新快速工业化）", lonLat: [139.69, 35.69], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "第二次工业革命与 1860 年代全球改革浪潮",
              paragraphs: [
                "19 世纪下半叶，<strong>第二次工业革命</strong>由美德两国领跑：法拉第发现电磁感应、西门子发明发电机、爱迪生与特斯拉点亮电气时代、卡尔·本茨造出内燃机汽车、莱特兄弟于 1903 年首次驾机升空，贝尔电话与马可尼无线电彻底消除了距离。同时，达尔文发表《物种起源》掀起生命科学革命，马克思恩格斯发表《共产党宣言》深刻影响二十世纪世界历史。",
                "1860 年代更神奇地成为全球大变革十年：1861 年俄国农奴制改革、1861—1865 年美国南北战争废奴并迈向世界第一工业国、1868 年日本<strong>明治维新</strong>在三十年内实现近代化却走上军国主义侵略歧途、1871 年铁血宰相<strong>俾斯麦</strong>三次王朝战争统一德意志帝国。当新兴的德意志要求“阳光下的地盘”而全球已被英法瓜分完毕时，人类正一步步滑向 1914 年的深渊。"
              ]
            }
          ],
          keyFacts: [
            { label: "科技大爆发", value: "电力 · 内燃机汽车 · 电话电报 · 飞机(1903) · 进化论" },
            { label: "1860年代大转折", value: "俄国改革 · 美国内战 · 日本明治维新 · 德国统一" },
            { label: "暗藏火药桶", value: "协约国（英法俄）vs 同盟国（德奥意）军备竞赛" }
          ],
          folklore: [
            {
              title: "科技大战：爱迪生为了打压特斯拉的“交流电”，竟然当众拿交流电去电大象？",
              tag: "电流之战 · 真实商业暗战",
              story:
                "19 世纪末，发明大王爱迪生力推“直流电”，他的前员工天才尼古拉·特斯拉则与威斯汀豪斯联手推广可远距离输电的“交流电”，双方爆发惨烈“电流之战”！",
              factCheck:
                "正史考辨：爱迪生团队确实通过公开电击动物、甚至暗中促成美国第一把交流电电椅来抹黑交流电“极其危险”。但科学效率终究战胜商业炒作：1893 年芝加哥世博会与尼亚加拉水电站全部采用交流电并大获成功，奠定了今天全世界电网的交流输电标准。"
            }
          ]
        }
      ]
    },

    // 9. 两次世界大战
    {
      id: "wvol_ww12",
      volumeNumber: "大战",
      shortTitle: "两次世界大战",
      category: "modern",
      coverImage: "assets/images/world_ww12.jpg",
      volumeTitle: "人类文明的至暗与新生：一战、二战与联合国诞生",
      eraSpan: "公元 1914 年 — 公元 1945 年",
      accentColor: "#8f2b24",
      intro: "萨拉热窝一声枪响终结欧洲百年和平；短短二十年后法西斯阴影再度笼罩全球。在东亚、东欧、北非与太平洋的浴血奋战中，世界反法西斯同盟用巨大牺牲换来和平秩序。",
      chapters: [
        {
          id: "world_ww12",
          number: "专篇",
          title: "从凡尔登绞肉机到诺曼底与 1945 胜利：战争如何彻底重构现代国际秩序？",
          subtitle: "复盘一战四大帝国崩塌、二战三大转折战役，以及欧洲殖民霸权的彻底终结",
          era: "公元 1914 年 — 公元 1945 年",
          eraStart: 1914,
          eraEnd: 1945,
          regionLabel: "萨拉热窝 · 斯大林格勒 · 诺曼底 · 中途岛 · 东方中国战场",
          image: "assets/images/world_ww12.jpg",
          imageCaption: "黎明划破硝烟：两场全球大战夺去近亿生命，却也催生了联合国与反殖民独立的现代世界格局。",
          accentColor: "#8f2b24",
          artifact: "modern_monument",
          artifactTitle: "世界反法西斯和平纪念碑（3D 模型）",
          artifactDesc: "铭记惨痛教训，捍卫和平发展——联合国宪章由此成为战后人类共同底线。",
          mapConfig: {
            centerLonLat: [24.0, 46.0],
            zoomDist: 10.4,
            routes: [
              { name: "二战欧洲反攻双箭（东线斯大林格勒→柏林 · 西线诺曼底→柏林）", color: 0xd95343, lonLats: [[44.51, 48.7], [21.01, 52.23], [13.4, 52.52], [-0.5, 49.35]] }
            ],
            markers: [
              { name: "萨拉热窝（1914一战导火索）", lonLat: [18.41, 43.85], color: 0xe8bb66 },
              { name: "斯大林格勒（1942-43二战核心转折点）", lonLat: [44.51, 48.7], color: 0xd95343 },
              { name: "诺曼底（1944盟军开辟西欧第二战场）", lonLat: [-0.5, 49.35], color: 0x4daac4 },
              { name: "柏林（1945年5月纳粹德国无条件投降）", lonLat: [13.4, 52.52], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "第一次世界大战（1914—1918）：四大帝国同时崩塌",
              paragraphs: [
                "1914 年 6 月奥匈王储在萨拉热窝遇刺，瞬间引爆欧洲盟约连锁反应。原本以为“圣诞节前回家”的战争迅速演变为机枪、毒气、坦克与铁丝网交织的惨烈堑壕绞肉机（凡尔登、索姆河伤亡均逾百万）。1918 年大战结束，<strong>德意志、奥匈、沙俄、奥斯曼四大古老帝国同时灰飞烟灭</strong>，俄国爆发十月革命，而苛刻的《凡尔赛和约》叠加 1929 年全球经济大萧条，不幸给希特勒与法西斯极端主义提供了温床。"
              ]
            },
            {
              heading: "第二次世界大战（1931/1939—1945）：全球反法西斯同盟的伟大胜利",
              paragraphs: [
                "从 1931 年中国抗击日本侵略、1939 年德国闪击波兰，到 1941 年苏德战争爆发与珍珠港事件，全球逾六十国卷入空前浩劫。1942—1943 年间，<strong>斯大林格勒战役</strong>（东线）、<strong>中途岛海战</strong>（太平洋）、<strong>阿拉曼战役</strong>（北非）与<strong>中国东方主战场</strong>顽强牵制共同扭转战局；1944 年诺曼底登陆开辟欧洲第二战场。1945 年 5 月德国投降、9 月日本签署投降书，<strong>联合国</strong>正式成立，延续数百年的西方老牌殖民体系也随之瓦解，亚非拉数十个新兴独立国家登上历史舞台。"
              ]
            }
          ],
          keyFacts: [
            { label: "一战结局", value: "德/奥匈/沙俄/奥斯曼四大帝国解体" },
            { label: "二战关键转折", value: "斯大林格勒 · 中途岛 · 阿拉曼 · 诺曼底 · 中国战场" },
            { label: "战后新秩序", value: "联合国成立 · 五大常任理事国 · 殖民体系瓦解" }
          ],
          folklore: [
            {
              title: "科技改变战局：二战能提前两年结束，竟多亏一位数学家造出的“早期计算机”？",
              tag: "真实传奇 · 恩尼格玛密码",
              story:
                "纳粹德军用极其复杂的“恩尼格玛（Enigma）”加密机收发潜艇和陆军密电，号称百万年都破译不了，结果被英国布莱切利园一群数学家悄悄全看光了！",
              factCheck:
                "正史考辨：千真万确！在波兰数学家前期基础上，现代计算机科学之父<strong>艾伦·图灵</strong>设计出机电破译机“炸弹（Bombe）”，成功实时破译德军大西洋潜艇与北非军团密电。史学界公认这项绝密情报（Ultra）将欧洲战争至少缩短了两年，拯救了上千万生命，也直接催生了现代计算机科学。"
            }
          ]
        }
      ]
    },

    // 10. 冷战、太空与全球化数字时代
    {
      id: "wvol_coldwar",
      volumeNumber: "当代",
      shortTitle: "冷战与数字纪元",
      category: "modern",
      coverImage: "assets/images/world_coldwar.jpg",
      volumeTitle: "从冷战登月到人工智能：人类迈向星辰大海与全球互联",
      eraSpan: "公元 1945 年 — 今日",
      accentColor: "#2c5f9e",
      intro: "柏林墙起落、古巴导弹危机悬崖勒马、阿波罗 11 号踏上月球；随后互联网、芯片、新能源、欧盟诞生、中国与新兴经济体腾飞，人类站上了人工智能时代的门槛。",
      chapters: [
        {
          id: "world_coldwar",
          number: "专篇",
          title: "两极争霸、阿波罗登月与互联网革命：如何读懂我们身处的当代世界？",
          subtitle: "从冷战核威慑到多极全球化，科技浪潮如何一次次改写人类命运",
          era: "公元 1945 年 — 今日",
          eraStart: 1947,
          eraEnd: 2026,
          regionLabel: "华盛顿 · 莫斯科 · 柏林 · 硅谷 · 布鲁塞尔 · 东亚",
          image: "assets/images/world_coldwar.jpg",
          imageCaption: "火箭直刺深空：冷战太空竞赛与第三次科技革命意外为全人类铺设了卫星通信、芯片与互联网基石。",
          accentColor: "#2c5f9e",
          artifact: "world_astrolabe",
          artifactTitle: "太空轨道仪与全球互联意象（3D 模型）",
          artifactDesc: "从 1957 年首颗卫星到 1969 年登月，再到今日全球万亿级算力网络，人类视野首次跨越地球边界。",
          mapConfig: {
            centerLonLat: [10.0, 38.0],
            zoomDist: 11.4,
            routes: [
              { name: "当代全球科技与贸易大动脉（硅谷 ↔ 欧洲 ↔ 东亚中国/日韩）", color: 0x4daac4, lonLats: [[-122.0, 37.38], [-74.0, 40.71], [4.35, 50.85], [116.4, 39.9], [121.47, 31.23]] }
            ],
            markers: [
              { name: "肯尼迪航天中心（1969阿波罗11号登月）", lonLat: [-80.6, 28.57], color: 0xe8bb66 },
              { name: "柏林（1989柏林墙倒塌·冷战转折）", lonLat: [13.4, 52.52], color: 0x4daac4 },
              { name: "莫斯科（1957人类首颗人造卫星/1991解体）", lonLat: [37.61, 55.75], color: 0xd95343 },
              { name: "东亚经济引擎（全球制造业与科创高地）", lonLat: [121.47, 31.23], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "冷战四十四年（1947—1991）：核阴影与太空竞赛",
              paragraphs: [
                "二战后美苏两大超级大国因意识形态与地缘利益形成北约与华约<strong>两极冷战</strong>格局。1962 年<strong>古巴导弹危机</strong>曾将人类推到核毁灭边缘，幸在最后关头通过外交妥协惊险化解。冷战虽充满对抗，却倒逼出人类最壮观的科技冲刺：1957 年苏联发射首颗人造卫星、1961 年加加林首入太空；1969 年美国<strong>阿波罗 11 号</strong>实现人类首次登月！与此同时，欧洲痛定思痛走上联合之路（欧共体→欧盟），日本与亚洲四小龙经济腾飞，中国开启波澜壮阔的改革开放。1989 年柏林墙倒塌、1991 年苏联解体，冷战正式落幕。"
              ]
            },
            {
              heading: "第三次与第四次科技浪潮：迈向多极化与 AI 时代",
              paragraphs: [
                "冷战结束后，集成电路、个人电脑、万维网（WWW）、智能手机与高铁、清洁能源以前所未有的速度把八十亿人类紧密相连，全球极端贫困率大幅下降；进入 21 世纪二十年代，<strong>人工智能大模型、量子计算、深空探测与绿色能源</strong>正开启人类文明新一轮大跃迁。站在五千年世界史与五千年中华文明的交汇点回望：文明因交流而多彩，因互鉴而丰富。"
              ]
            }
          ],
          keyFacts: [
            { label: "太空丰碑", value: "1957首颗卫星 · 1961加加林 · 1969阿波罗11号登月" },
            { label: "格局剧变", value: "1989柏林墙倒塌 · 1991苏联解体 · 多极世界成型" },
            { label: "当代引擎", value: "芯片 · 互联网 · 新能源 · 人工智能" }
          ],
          folklore: [
            {
              title: "科技真相：阿波罗登月飞船上的主控电脑，算力还不如今天一个手机充电头？",
              tag: "航天史 · 真实数据",
              story:
                "有人质疑 1969 年没有现代电脑怎么可能登月？但其实阿波罗制导计算机（AGC）内存只有可怜的 72KB，却完成了往返 76 万公里的精准登月！",
              factCheck:
                "正史考辨：千真万确！AGC 虽然存储与主频极低，却由玛格丽特·汉密尔顿领衔写出了人类历史上最早具备极高实时容错能力的<strong>软件工程操作系统</strong>——在登月舱着陆前夕雷达误报过载时，正是 AGC 自动丢弃低优先级任务保住着陆引擎程序，才让阿姆斯特朗平安踏上月面！"
            }
          ]
        }
      ]
    },

    // 11. 世界十大名将排行
    {
      id: "wvol_generals",
      volumeNumber: "名将",
      shortTitle: "世界名将排行",
      category: "theme",
      coverImage: "assets/images/world_generals.jpg",
      volumeTitle: "世界十大统帅排行榜：亚历山大、汉尼拔、凯撒、拿破仑的丰功伟绩",
      eraSpan: "古典欧亚 — 近代欧洲 — 二战全球",
      accentColor: "#b82d24",
      intro: "与中华十大统帅遥相呼应，盘点外国战史中战略格局与战术艺术最登峰造极的十大军事巨匠，详述他们改变世界格局的传奇战役。",
      chapters: [
        {
          id: "world_generals",
          number: "专篇",
          title: "世界十大统帅丰功伟绩详解：从亚历山大、汉尼拔到拿破仑与朱可夫",
          subtitle: "西方“古典四大名将”与近代战争之神究竟强在哪里？",
          era: "公元前 334 年 — 公元 1945 年",
          eraStart: -331,
          eraEnd: 1945,
          regionLabel: "高加米拉 · 坎尼 · 阿莱西亚 · 奥斯特里茨 · 斯大林格勒",
          image: "assets/images/world_generals.jpg",
          imageCaption: "翻越阿尔卑斯与奥斯特里茨晨雾：顶级军事头脑以出奇制胜的战术改写了欧亚大陆政治版图。",
          accentColor: "#b82d24",
          artifact: "sanguo_blade",
          artifactTitle: "古典统帅权杖与战刃（3D 模型）",
          artifactDesc: "从马其顿长矛锤砧战术、汉尼拔坎尼双翼合围，到拿破仑军团炮兵集中打击，战争艺术不断进化。",
          mapConfig: {
            centerLonLat: [16.5, 44.5],
            zoomDist: 9.8,
            routes: [
              { name: "汉尼拔率战象翻越阿尔卑斯山奇袭罗马路线（前218-前216年）", color: 0xe8bb66, lonLats: [[-0.98, 37.6], [2.17, 41.38], [6.8, 45.2], [11.25, 43.77], [16.15, 41.29]] },
              { name: "拿破仑奥斯特里茨“三皇会战”东征路线（1805年）", color: 0xd95343, lonLats: [[2.35, 48.85], [10.0, 48.4], [16.76, 49.12]] }
            ],
            markers: [
              { name: "坎尼（前216汉尼拔人类史上最经典双翼合围）", lonLat: [16.15, 41.29], color: 0xe8bb66 },
              { name: "阿莱西亚（前52凯撒双层围墙反包围奇迹）", lonLat: [4.5, 47.53], color: 0x4daac4 },
              { name: "奥斯特里茨（1805拿破仑“三皇会战”巅峰）", lonLat: [16.76, 49.12], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "西方古典四大军神：亚历山大 · 汉尼拔 · 凯撒 · 大西庇阿",
              paragraphs: [
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.1</span><h4>亚历山大大帝 ——“锤砧战术大师 · 生涯不败”</h4><span class=\"gp-side\">🚩 代表：古希腊 · 马其顿王国与科林斯同盟</span><span class=\"gp-tag\">伊苏斯 · 高加米拉</span></div><p><strong>【时代背景】</strong>公元前4世纪后期，希腊城邦长期内耗衰弱，北方马其顿王国崛起并统一希腊，随即向统治西亚两百年的超级大国波斯第一帝国发起跨洲远征。</p><p><strong>【丰功伟绩】</strong>二十岁即位，十三年间横扫希腊、埃及、波斯、中亚至印度河，建立横跨欧亚非的大帝国。他在<strong>高加米拉战役</strong>以四万七千人迎战大流士三世逾十万波斯大军，用马其顿超长矛方阵作“铁砧”正面吸住敌军，自己亲率重装伙伴骑兵作“铁锤”斜切撕裂波斯中军直扑大流士，创造了古典时代最凌厉的协同歼灭战！</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.2</span><h4>汉尼拔·巴卡 ——“战略之父 · 坎尼合围鼻祖”</h4><span class=\"gp-side\">🚩 代表：北非 · 迦太基共和国（Carthage）</span><span class=\"gp-tag\">翻越阿尔卑斯 · 特拉西美诺湖 · 坎尼</span></div><p><strong>【时代背景】</strong>公元前3世纪末第二次布匿战争期间，新兴陆权强国罗马与北非海洋商业帝国迦太基展开决定西地中海归属的生死争霸。</p><p><strong>【丰功伟绩】</strong>公元前 218 年，汉尼拔出人意料地率步骑与战象在严冬翻越险峻阿尔卑斯山杀入意大利腹地！前 216 年<strong>坎尼战役</strong>成为两千年来全球军校必修第一课：他以五万杂牌军迎战罗马八万六千精锐，故意将弧形中军向后收缩诱敌深入，随即两翼重步兵向内挤压、骑兵绕后封口，竟将兵力远超己方的罗马大军包成死饺子全歼七万人！虽因后方支援断绝终败于大西庇阿，其战术才华仍令宿敌罗马人敬畏百年。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.3</span><h4>尤利乌斯·凯撒 ——“土木工程与机动作战奇才”</h4><span class=\"gp-side\">🚩 代表：古罗马 · 罗马共和国（Rome）</span><span class=\"gp-tag\">高卢战争 · 阿莱西亚 · 法萨卢斯</span></div><p><strong>【时代背景】</strong>公元前1世纪罗马共和国晚期，海外扩张令军阀贵族矛盾空前激化，元老院与军事强人之间濒临全面内战；高卢蛮族亦虎视眈眈威胁罗马北境。</p><p><strong>【丰功伟绩】</strong>八年高卢战争将整个西欧纳入罗马版图。公元前 52 年<strong>阿莱西亚围城战</strong>堪称冷兵器工程奇迹：凯撒率六万罗马军团围困城内八万高卢军，得知外部二十五万高卢援军杀到，他竟不撤退，反而连夜修筑了长达 35 公里的<strong>内外两圈木石防线</strong>，里外同时顶住五倍强敌并亲率预备队反击大获全胜！后又渡卢比孔河在法萨卢斯以少胜多击败庞培，登上罗马权力之巅。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.4</span><h4>拿破仑·波拿巴 ——“近代战争之神”</h4><span class=\"gp-side\">🚩 代表：法国 · 法兰西第一共和国 / 第一帝国</span><span class=\"gp-tag\">意大利战役 · 奥斯特里茨 · 耶拿</span></div><p><strong>【时代背景】</strong>1789 年法国大革命推翻波旁王室后，英、奥、俄、普等欧洲君主国连续组建七次反法同盟围攻新生法国，拿破仑在革命烽火与热兵器大规模军团时代脱颖而出。</p><p><strong>【丰功伟绩】</strong>炮兵出身的拿破仑彻底革新了近代战争：首创独立<strong>多兵种合成军团制</strong>、高速急行军与大炮群集中火力破点。从 26 岁意大利战役以少胜多打垮奥地利，到 1805 年<strong>奥斯特里茨“三皇会战”</strong>故意示弱诱使俄奥联军抽空中央普拉岑高地，随后大雾散尽一举拦腰斩断联军、以一战击垮第三次反法同盟，一生六十余战胜率惊人！其《拿破仑法典》更比他的刀剑活得更久，重塑了整个现代欧洲法律体系。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.5 — 10</span><h4>大西庇阿 · 贝利撒留 · 萨拉丁 · 苏沃洛夫 · 纳尔逊 · 朱可夫</h4><span class=\"gp-side\">🚩 代表：罗马 / 拜占庭 / 阿尤布 / 沙俄 / 英国 / 苏联</span><span class=\"gp-tag\">海陆战神群星</span></div><p><strong>【时代背景】</strong>横跨布匿战争（前202）、拜占庭收复西罗马（6世纪）、十字军东征（12世纪）、反法拿破仑战争（1805）直至二战反法西斯东线决战（1941—1945）。</p><p><strong>【丰功伟绩】</strong><strong>大西庇阿</strong>（代表罗马共和国）学透汉尼拔战术并在扎马战役亲手击败汉尼拔；<strong>贝利撒留</strong>（代表拜占庭帝国）屡以偏师收复北非与罗马城；<strong>萨拉丁</strong>（代表埃及叙利亚阿尤布王朝）哈丁战役全歼十字军收复耶路撒冷，且以仁慈骑士精神令对手狮心王理查折服；<strong>苏沃洛夫</strong>（代表俄罗斯帝国）一生六十余战无一败绩；<strong>纳尔逊</strong>（代表大英帝国皇家海军）在 1805 年特拉法加海战以两路纵队拦腰斩断法西联合舰队，奠定大英百年海权霸业；<strong>朱可夫</strong>（代表苏联红军）作为二战头号救火队长，先后指挥诺门罕、莫斯科保卫战、斯大林格勒反攻、库尔斯克大会战与攻克柏林，成为粉碎纳粹铁蹄的头号功臣！</p></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "西方兵学四大标杆", value: "亚历山大 · 汉尼拔 · 凯撒 · 拿破仑" },
            { label: "历史最著名合围", value: "前216年坎尼战役（“坎尼模式”沿用至现代）" },
            { label: "海权与二战双星", value: "特拉法加纳尔逊 · 柏林战役朱可夫" }
          ],
          folklore: [
            {
              title: "历史辟谣：拿破仑真的因为是个“一米五几的小矮子”才特别好战？",
              tag: "百年英式宣传 · 身高还原",
              story:
                "很多漫画把拿破仑画成滑稽的小矮个，甚至心理学还发明了“拿破仑情结”形容矮个子好斗。",
              factCheck:
                "正史考辨：这是英国战时漫画家利用<strong>法国旧尺与英国英寸换算差</strong>制造的百年假新闻！拿破仑尸检记录身高为“5 法国尺 2 英寸”，换算成公制高达 <strong>1.69—1.70 米</strong>，在 1800 年平均身高仅 1.65 米的法国男性中妥妥属于中等偏高！他看起来显得矮，纯粹是因为他身边总站着一米八几还戴高毛帽的帝国老近卫军。"
            }
          ]
        }
      ]
    }
  ];
})();
