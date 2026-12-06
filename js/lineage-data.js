// 《史海浮沉录》中国周边主要少数民族血缘与族源关系图谱数据
// 结合传统史籍记载、语言学分类与现代古DNA/体质人类学研究：
// - 四大族源主干分列横向四轨，纵轴严格对应历史时期（先秦两汉 → 魏晋南北朝 → 隋唐 → 辽宋夏金 → 元明清 → 今日回响）
// - 三类关系连线清晰区分：
//   1. direct  (实线)  核心直系演进 / 高度同源承袭
//   2. blend   (虚线)  政治收编 / 大规模通婚混血与融合
//   3. migrate (点线)  远迁欧亚或存在学术争议的渊源假说

window.LINEAGE_DATA = {
  branches: [
    {
      id: "xiongnu_turk",
      name: "匈奴—丁零—突厥系",
      subtitle: "草原游牧核心 · 突厥语族为主",
      color: "#b83227",
      bg: "rgba(184, 50, 39, 0.08)",
      xCenter: 155
    },
    {
      id: "donghu_mongol",
      name: "东胡—乌桓—鲜卑—蒙古系",
      subtitle: "兴安岭至漠北 · 蒙古语族主干",
      color: "#1e7594",
      bg: "rgba(30, 117, 148, 0.08)",
      xCenter: 425
    },
    {
      id: "sushen_manchu",
      name: "肃慎—女真—满洲系",
      subtitle: "白山黑水林海 · 满-通古斯语族",
      color: "#1f7d56",
      bg: "rgba(31, 125, 86, 0.08)",
      xCenter: 695
    },
    {
      id: "qiang_tibet",
      name: "古羌—吐蕃—西夏系",
      subtitle: "青藏与河湟 · 汉藏语系藏缅语族",
      color: "#b86814",
      bg: "rgba(184, 104, 20, 0.09)",
      xCenter: 945
    }
  ],

  eraBands: [
    { label: "先秦 · 两汉", y: 86 },
    { label: "魏晋南北朝", y: 184 },
    { label: "隋唐时期", y: 300 },
    { label: "辽宋夏金", y: 410 },
    { label: "元明清", y: 518 },
    { label: "今日传承", y: 626 }
  ],

  // 节点坐标基于 1160 x 690 SVG 画布（左侧留出 76px 时代标尺专列，四大泳道互不遮挡）
  nodes: [
    // === 第一轨：匈奴—丁零—突厥系 ===
    {
      id: "xiongnu",
      label: "匈奴",
      sub: "前3世纪—4世纪（东西/南北分裂）",
      branch: "xiongnu_turk",
      x: 162,
      y: 86,
      chapterId: "xiongnu",
      year: -209,
      language: "多族群游牧联盟（古叶尼塞/突厥/东亚混源）",
      lineageNote: "古DNA研究表明，匈奴是由蒙古高原本土游牧民吸收丁零与中亚斯基泰/月氏成分形成的跨族群联合体。冒顿初立时大破东胡，迫使东胡退保乌桓山、鲜卑山并臣服匈奴；但三百年后北匈奴败走，漠北十万余落匈奴反过来“皆自号鲜卑”，与东胡系深度融血。",
      fate: "历经两次大分裂：①西汉“东西匈奴”——东匈奴呼韩邪归汉和亲（昭君出塞），西匈奴郅支单于西迁康居，前36年被陈汤万里奔袭斩灭；②东汉“南北匈奴”——南匈奴内迁河套建汉赵融入华夏，北匈奴燕然战败后主力西迁中亚，留守十万余落并入鲜卑。"
    },
    {
      id: "dingling",
      label: "丁零 / 铁勒",
      sub: "贝加尔湖至漠北",
      branch: "xiongnu_turk",
      x: 274,
      y: 146,
      chapterId: "turkic",
      year: 552,
      language: "早期突厥语族核心",
      lineageNote: "先秦两汉称丁零，南北朝称高车（敕勒），隋唐称铁勒。他们与阿史那突厥虽同属突厥语大家庭，但分属不同部落集团（回纥即铁勒一支）。",
      fate: "演化为漠北回纥（回鹘）与中亚多个突厥语部落。"
    },
    {
      id: "huns",
      label: "欧洲匈人(?)",
      sub: "4—5世纪 · 西迁假说",
      branch: "xiongnu_turk",
      x: 140,
      y: 235,
      chapterId: "xiongnu",
      year: 350,
      language: "多族群混合（学界争议）",
      lineageNote: "北匈奴西迁后在中亚与乌拉尔、伊朗、突厥语族群长期混血。部分古DNA样本显示欧洲匈人精英层确实携带与蒙古高原匈奴高度相似的东北亚血统，但并非单一血统直传。",
      fate: "在阿提拉去世后瓦解，融入东欧与中亚各民族。"
    },
    {
      id: "turk",
      label: "突厥（阿史那）",
      sub: "552—745年",
      branch: "xiongnu_turk",
      x: 222,
      y: 300,
      chapterId: "turkic",
      year: 552,
      language: "古突厥语",
      lineageNote: "史载“盖匈奴之别种”，兴起于阿尔泰山（金山），融合了古代东北亚游牧基因与中亚欧亚草原西缘血统，曾臣服柔然为锻奴。",
      fate: "东突厥亡于唐及回鹘，大批贵族融入唐朝；西突厥衍生出葛逻禄、乌古斯等部。"
    },
    {
      id: "uyghur_old",
      label: "回纥 / 回鹘",
      sub: "744—840年 · 漠北汗国",
      branch: "xiongnu_turk",
      x: 282,
      y: 382,
      chapterId: "turkic",
      year: 745,
      language: "突厥语族",
      lineageNote: "源自铁勒袁纥部，与突厥同语系却非阿史那直系，推翻后突厥后称雄漠北百年，与唐朝长期和亲结盟。",
      fate: "840年漠北汗国崩溃后西迁，分化为高昌回鹘、甘州回鹘与葱岭西回鹘。"
    },
    {
      id: "west_turkic",
      label: "乌古斯 / 葛逻禄",
      sub: "中亚与西亚西迁支",
      branch: "xiongnu_turk",
      x: 154,
      y: 468,
      chapterId: "turkic",
      year: 745,
      language: "突厥语族（西支）",
      lineageNote: "西突厥瓦解后向中亚、西亚持续迁徙并与波斯、安纳托利亚原住民深度混血。",
      fate: "演变出塞尔柱帝国、奥斯曼帝国及哈萨克、乌兹别克、土库曼、土耳其等现代突厥语族群的文化与部分血缘源流。"
    },
    {
      id: "modern_uyghur",
      label: "维吾尔 · 裕固 · 哈萨克等",
      sub: "今日新疆及河西多民族",
      branch: "xiongnu_turk",
      x: 214,
      y: 626,
      chapterId: "epilogue",
      year: 1759,
      language: "现代突厥语族",
      lineageNote: "高昌回鹘与塔里木绿洲古居民（吐火罗、塞人、汉人等）长期融合形成现代维吾尔族；甘州回鹘演化为裕固族；另有大量西迁与草原融合成分。",
      fate: "成为中华民族多元一体格局中璀璨的西北组成部分。"
    },

    // === 第二轨：东胡—乌桓—鲜卑—契丹—蒙古系 ===
    {
      id: "donghu",
      label: "东胡",
      sub: "先秦—前206年",
      branch: "donghu_mongol",
      x: 484,
      y: 86,
      chapterId: "xianbei",
      year: -209,
      language: "原始蒙古语 / 准蒙古语系",
      lineageNote: "因居匈奴以东而称“东胡”，是乌桓、鲜卑、契丹、蒙古等几乎所有蒙古语族祖先的共同源头（与肃慎系相邻但分属不同大语系）。",
      fate: "被匈奴冒顿单于击破后，退保乌桓山与鲜卑山，分裂为乌桓与鲜卑两大直系分支。"
    },
    {
      id: "wuhuan",
      label: "乌桓（乌丸）",
      sub: "前2世纪—3世纪 · 辽西塞上",
      branch: "donghu_mongol",
      x: 550,
      y: 150,
      chapterId: "xianbei",
      year: 207,
      language: "古蒙古语系（与鲜卑同源近亲）",
      lineageNote: "东胡被冒顿击破后退保乌桓山的一支，与鲜卑“言语习俗皆同”。两汉时受护乌桓校尉管辖，以精锐骑兵著称，形成辽西、右北平、上谷三郡乌桓强部。",
      fate: "公元207年曹操远征白狼山斩单于蹋顿，二十余万乌桓内迁中原，“由是三郡乌丸为天下名骑”，魏晋后大部分融入汉族，塞外余部则并入鲜卑与库莫奚。"
    },
    {
      id: "xianbei",
      label: "鲜卑",
      sub: "2—6世纪 · 北魏/北周",
      branch: "donghu_mongol",
      x: 420,
      y: 184,
      chapterId: "xianbei",
      year: 386,
      language: "古蒙古语系为主（含多支）",
      lineageNote: "东胡直系后裔，与乌桓为同源兄弟部族。北匈奴西迁后，鲜卑收编漠北十万余落匈奴，“自号鲜卑”，形成极具活力的东胡+匈奴混血大族（拓跋、慕容、宇文等）。",
      fate: "南下建立北魏、前后燕、北周等，孝文帝改革后大部分改汉姓（元、陆、刘、穆等）直接融入华夏，催生关陇贵族与隋唐盛世。"
    },
    {
      id: "rouran",
      label: "柔然",
      sub: "4—6世纪 · 漠北汗国",
      branch: "donghu_mongol",
      x: 550,
      y: 228,
      chapterId: "xianbei",
      year: 450,
      language: "东胡—蒙古语系",
      lineageNote: "主体源自东胡鲜卑旧部（木骨闾所建），率先在草原使用“可汗”称号，长期与北魏南北对峙（《木兰辞》的战场对手）。",
      fate: "552年被原锻奴突厥击溃，部分西迁（学界认为与欧洲阿瓦尔人有关），部分并入室韦与契丹。"
    },
    {
      id: "shiwei",
      label: "室韦（蒙兀室韦）",
      sub: "隋唐 · 额尔古纳河",
      branch: "donghu_mongol",
      x: 536,
      y: 304,
      chapterId: "mongol",
      year: 900,
      language: "古蒙古语",
      lineageNote: "《旧唐书》载“室韦，契丹之别类也”，同为东胡鲜卑后裔；其中游牧于额尔古纳河畔的“蒙兀室韦”正是后来蒙古部的直系祖先！",
      fate: "唐末五代西迁至斡难河、克鲁伦河草原，发展壮大为蒙古诸部。"
    },
    {
      id: "khitan",
      label: "契丹（大辽）",
      sub: "916—1125年 / 西辽",
      branch: "donghu_mongol",
      x: 422,
      y: 410,
      chapterId: "khitan_jurchen",
      year: 1004,
      language: "契丹语（蒙古语系近亲分支）",
      lineageNote: "出自东胡鲜卑宇文部别支，与蒙古人是实打实的“亲堂兄弟”！契丹人自创大小字，建立大辽并一度让整个欧亚将中国称为 Cathay（契丹）。",
      fate: "辽亡后，耶律大石西迁建西辽；留居东北与中原者大量融入蒙古、女真与汉族；古DNA证实今日达斡尔族与契丹血缘极为接近。"
    },
    {
      id: "mongol",
      label: "蒙古（大元）",
      sub: "1206—1368年 · 北元",
      branch: "donghu_mongol",
      x: 514,
      y: 518,
      chapterId: "mongol",
      year: 1206,
      language: "蒙古语",
      lineageNote: "核心源于蒙兀室韦（东胡直系），成吉思汗统一漠北时吸收了大量突厥语系（乃蛮、克烈、汪古）与契丹旧部，构建了横跨欧亚的草原共同体。",
      fate: "建立元朝与四大汗国，后演化为现代蒙古族、达斡尔、东乡、土族等蒙古语族成员。"
    },
    {
      id: "modern_mongol",
      label: "蒙古族 · 达斡尔族等",
      sub: "草原与东北今日传承",
      branch: "donghu_mongol",
      x: 478,
      y: 626,
      chapterId: "epilogue",
      year: 1759,
      language: "现代蒙古语族",
      lineageNote: "现代蒙古族承袭蒙元主干，达斡尔族在语言、民俗与基因层面保留了显著的契丹渊源，另有大量东胡鲜卑后裔早已汇入北方汉族血脉。",
      fate: "共同构成中国北方辽阔草原的文化脊梁。"
    },

    // === 第三轨：肃慎—靺鞨—女真—满洲系 ===
    {
      id: "sushen",
      label: "肃慎 / 挹娄",
      sub: "先秦—汉魏 · 东北林海",
      branch: "sushen_manchu",
      x: 755,
      y: 86,
      chapterId: "khitan_jurchen",
      year: -200,
      language: "原始通古斯语系",
      lineageNote: "早至西周便向周王进贡“楛矢石砮”（木箭石箭头）。他们属于渔猎森林体系，与草原东胡（鲜卑/契丹/蒙古）在血缘与语言上分属不同主干！",
      fate: "两汉魏晋称挹娄，一脉相承生息于白山黑水之间。"
    },
    {
      id: "wuji",
      label: "勿吉 / 靺鞨",
      sub: "南北朝—隋唐 · 黑水与粟末",
      branch: "sushen_manchu",
      x: 755,
      y: 238,
      chapterId: "khitan_jurchen",
      year: 698,
      language: "古通古斯语",
      lineageNote: "南北朝称勿吉，隋唐称靺鞨，分为七大部：南方的粟末靺鞨建立“海东盛国”渤海国，北方的黑水靺鞨则是女真人的直系祖先。",
      fate: "渤海国被辽灭后，黑水靺鞨崛起改称“女真”。"
    },
    {
      id: "jurchen",
      label: "女真（大金）",
      sub: "1115—1234年",
      branch: "sushen_manchu",
      x: 755,
      y: 410,
      chapterId: "khitan_jurchen",
      year: 1115,
      language: "女真语（通古斯语族南支）",
      lineageNote: "由黑水靺鞨直系演进，完颜阿骨打建立金朝。金亡后，留居中原的女真人大多改汉姓融入汉族，留在东北林海的则演变为明代建州、海西、野人女真。",
      fate: "东北女真各部四百年后由努尔哈赤重新整合为满洲。"
    },
    {
      id: "manchu",
      label: "满洲（大清）",
      sub: "1616—1912年",
      branch: "sushen_manchu",
      x: 755,
      y: 518,
      chapterId: "manchu",
      year: 1644,
      language: "满语（满-通古斯语族）",
      lineageNote: "主体为明代建州、海西女真，但清代“满洲”同时是包容性极强的八旗共同体，入关前后与蒙古科尔沁等部深度联姻，并吸纳大量汉军与东北各族。",
      fate: "打破两千年长城魔咒实现多民族大一统，奠定今日中国版图。"
    },
    {
      id: "modern_manchu",
      label: "满族 · 锡伯 · 赫哲 · 鄂温克等",
      sub: "通古斯语族今日枝叶",
      branch: "sushen_manchu",
      x: 755,
      y: 626,
      chapterId: "epilogue",
      year: 1912,
      language: "满-通古斯语族",
      lineageNote: "满族直接承袭大清满洲主干；西迁新疆守边的锡伯族至今活态保留满文与满语口语；赫哲、鄂伦春、鄂温克等则同属通古斯森林渔猎近亲。",
      fate: "满汉习俗深度交融（如旗袍、京韵、北方饮食）。"
    },

    // === 第四轨：古羌—吐蕃—西夏系 ===
    {
      id: "qiang",
      label: "古羌（西羌）",
      sub: "先秦—两汉 · 河湟甘青",
      branch: "qiang_tibet",
      x: 1018,
      y: 86,
      chapterId: "tibet_xixia",
      year: -150,
      language: "汉藏语系（古羌/藏缅分支）",
      lineageNote: "甲骨文中即有“羌”字！现代分子人类学证实，汉族与藏族、羌族在约五六千年前拥有共同的黄河流域农业祖先（仰韶/马家窑文化），属血缘很近的汉藏大家庭。",
      fate: "一部分南入青藏高原与高原古人群融合形成吐蕃，另一部分留居甘青川北形成党项羌与现代羌族。"
    },
    {
      id: "tibet",
      label: "吐蕃",
      sub: "633—866年 · 雪域王朝",
      branch: "qiang_tibet",
      x: 966,
      y: 300,
      chapterId: "tibet_xixia",
      year: 641,
      language: "古藏语（汉藏语系藏缅语族）",
      lineageNote: "由南迁高原的古羌支系（发羌等）与青藏高原原住民长期融合而成。松赞干布统一高原并迎娶文成公主，开启汉藏千年亲缘纽带。",
      fate: "直接演变为现代藏族，文化辐射整个青藏与喜马拉雅地区。"
    },
    {
      id: "dangxiang",
      label: "党项羌 · 西夏",
      sub: "1038—1227年 · 大白高国",
      branch: "qiang_tibet",
      x: 1068,
      y: 410,
      chapterId: "tibet_xixia",
      year: 1038,
      language: "西夏语（藏缅语族羌语支）",
      lineageNote: "党项与吐蕃其实是同源于古羌的“亲兄弟”！唐代受吐蕃挤压东迁陕北宁夏，宋初李元昊建西夏，仿汉字创西夏文。",
      fate: "1227年亡于蒙古后，党项人作为独立民族逐渐消散，分别融入汉、藏、蒙古、回等族，川西木雅藏族仍保留部分党项语言文化基因。"
    },
    {
      id: "modern_tibet",
      label: "藏族 · 羌族 · 彝族等",
      sub: "汉藏大家庭今日枝叶",
      branch: "qiang_tibet",
      x: 1018,
      y: 626,
      chapterId: "epilogue",
      year: 1759,
      language: "汉藏语系藏缅语族",
      lineageNote: "吐蕃直系演变为现代藏族；甘青川北古羌留守支演变为现代羌族与藏彝走廊诸民族；与汉族共享深层汉藏同源血脉。",
      fate: "雪域高原与中原农耕文明血脉相连、生生不息。"
    },

    // === 中央跨谱系汇聚节点：华夏 / 中原汉族 ===
    {
      id: "huaxia",
      label: "华夏 / 中原汉族（大熔炉）",
      sub: "秦汉 → 隋唐 → 宋明 → 现代",
      branch: "huaxia",
      x: 604,
      y: 358,
      chapterId: "epilogue",
      year: 630,
      language: "汉语（汉藏语系）",
      lineageNote: "华夏文明绝非封闭孤岛！两千多年来，南匈奴、北魏鲜卑、唐代突厥降将、金元契丹女真与清代八旗持续双向通婚融入，现代北方汉族与周边民族在基因与姓氏上高度交织。",
      fate: "正如费孝通先生所言：多元一体，百川归海。"
    }
  ],

  // 关系连线（type: direct | blend | migrate）
  edges: [
    // 匈奴—突厥系
    { from: "xiongnu", to: "huns", type: "migrate", label: "北支西迁混血(?)" },
    { from: "xiongnu", to: "turk", type: "blend", label: "草原别种/遗民" },
    { from: "xiongnu", to: "xianbei", type: "blend", label: "十万余落并入鲜卑" },
    { from: "xiongnu", to: "huaxia", type: "blend", label: "南匈奴内迁融入" },
    { from: "dingling", to: "turk", type: "blend", label: "同语系融合" },
    { from: "dingling", to: "uyghur_old", type: "direct", label: "铁勒直系" },
    { from: "turk", to: "west_turkic", type: "migrate", label: "西突厥西迁" },
    { from: "turk", to: "huaxia", type: "blend", label: "东突厥归唐" },
    { from: "uyghur_old", to: "modern_uyghur", type: "direct", label: "高昌/甘州回鹘" },
    { from: "west_turkic", to: "modern_uyghur", type: "blend", label: "中亚突厥汇流" },

    // 东胡—乌桓—鲜卑—契丹—蒙古系
    { from: "donghu", to: "wuhuan", type: "direct", label: "东胡直系" },
    { from: "donghu", to: "xianbei", type: "direct", label: "东胡直系" },
    { from: "wuhuan", to: "xianbei", type: "blend", label: "塞外余部并入" },
    { from: "wuhuan", to: "huaxia", type: "blend", label: "白狼山后内迁融合" },
    { from: "xianbei", to: "rouran", type: "direct", label: "鲜卑旧部" },
    { from: "xianbei", to: "khitan", type: "direct", label: "宇文鲜卑别支" },
    { from: "xianbei", to: "shiwei", type: "direct", label: "北支演进" },
    { from: "xianbei", to: "huaxia", type: "blend", label: "孝文汉化/关陇" },
    { from: "rouran", to: "shiwei", type: "blend", label: "余部并入" },
    { from: "shiwei", to: "mongol", type: "direct", label: "蒙兀室韦直系" },
    { from: "khitan", to: "mongol", type: "blend", label: "大批并入蒙古" },
    { from: "khitan", to: "modern_mongol", type: "direct", label: "达斡尔渊源" },
    { from: "khitan", to: "huaxia", type: "blend", label: "中原融合" },
    { from: "mongol", to: "modern_mongol", type: "direct", label: "直系传承" },
    { from: "mongol", to: "manchu", type: "blend", label: "满蒙深度联姻" },

    // 肃慎—女真—满洲系
    { from: "sushen", to: "wuji", type: "direct", label: "一脉相承" },
    { from: "wuji", to: "jurchen", type: "direct", label: "黑水靺鞨直系" },
    { from: "jurchen", to: "manchu", type: "direct", label: "建州女真直系" },
    { from: "jurchen", to: "huaxia", type: "blend", label: "金亡留居中原" },
    { from: "manchu", to: "modern_manchu", type: "direct", label: "直系传承" },
    { from: "manchu", to: "huaxia", type: "blend", label: "清代满汉交融" },

    // 古羌—吐蕃—西夏系
    { from: "qiang", to: "tibet", type: "direct", label: "发羌入藏融合" },
    { from: "qiang", to: "dangxiang", type: "direct", label: "党项羌直系" },
    { from: "qiang", to: "huaxia", type: "blend", label: "汉藏远古同源" },
    { from: "tibet", to: "modern_tibet", type: "direct", label: "直系传承" },
    { from: "dangxiang", to: "modern_tibet", type: "blend", label: "木雅等支融合" },
    { from: "dangxiang", to: "huaxia", type: "blend", label: "西夏遗民融入" }
  ],

  // 三个最容易搞混的“血缘冷知识”
  mythBusters: [
    {
      title: "冷知识 ①：蒙古和满洲其实不是同一个血缘主干！",
      text: "很多人把北方游牧/渔猎民族混为一谈，其实蒙古、鲜卑、契丹同属「东胡—蒙古语系」草原亲戚；而女真与满洲源自「肃慎—通古斯语系」白山黑水森林渔猎体系，两者直到明末清初才通过政治联姻（满蒙联姻）深度结亲。"
    },
    {
      title: "冷知识 ②：神秘的西夏党项人，和吐蕃藏族其实是亲兄弟！",
      text: "西夏虽然盘踞西北大漠、文字长得像汉字，但党项羌与吐蕃均源自先秦「古羌」大家庭（同属汉藏语系藏缅语族），在血缘与底层语言上与汉、藏同根同源，反倒与蒙古、突厥相距甚远。"
    },
    {
      title: "冷知识 ③：古DNA揭示，没有绝对“纯血”的草原帝国",
      text: "匈奴曾融合东西欧亚血统，鲜卑曾收编十万余落匈奴，蒙古建国时吸纳大量突厥与契丹部族，而隋唐皇室与北方汉族亦流淌着鲜卑等族的血脉——血缘交融与文化认同才是历史真正的底色。"
    }
  ]
};
