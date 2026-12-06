// 《史海浮沉录》阅读体验增强引擎：
// 1) 为全书历史生僻字、易误读古人名/地名/族名自动标注规范汉语拼音（HTML <ruby> 注音，清雅不杂乱）
// 2) 为世界史中的关键外国历史专有名词自动补充原语言标注（每节首次出现标注一次，学术清晰）

(function () {
  // 一、多音字与高频历史专名优先词表（先匹配词组以精准处理多音字，如 镐京=hào、栎阳=yuè、秦桧=huì、番禺=pān yú）
  const PINYIN_PHRASES = [
    ["镐京", "<ruby>镐<rt>hào</rt></ruby>京"],
    ["雒阳", "<ruby>雒<rt>luò</rt></ruby>阳"],
    ["栎阳", "<ruby>栎<rt>yuè</rt></ruby>阳"],
    ["秦桧", "秦<ruby>桧<rt>huì</rt></ruby>"],
    ["拂菻", "拂<ruby>菻<rt>lǐn</rt></ruby>"],
    ["身毒", "<ruby>身<rt>yuān</rt></ruby><ruby>毒<rt>dú</rt></ruby>"],
    ["暹罗", "<ruby>暹<rt>xiān</rt></ruby>罗"],
    ["大食", "大<ruby>食<rt>shí</rt></ruby>"],
    ["大宛", "大<ruby>宛<rt>yuān</rt></ruby>"],
    ["六安", "<ruby>六<rt>lù</rt></ruby>安"],
    ["于阗", "于<ruby>阗<rt>tián</rt></ruby>"],
    ["焉耆", "焉<ruby>耆<rt>qí</rt></ruby>"],
    ["番禺", "<ruby>番<rt>pān</rt></ruby><ruby>禺<rt>yú</rt></ruby>"],
    ["崤山", "<ruby>崤<rt>xiáo</rt></ruby>山"],
    ["汜水", "<ruby>汜<rt>sì</rt></ruby>水"],
    ["荥阳", "<ruby>荥<rt>xíng</rt></ruby>阳"],
    ["亳州", "<ruby>亳<rt>bó</rt></ruby>州"],
    ["谯郡", "<ruby>谯<rt>qiáo</rt></ruby>郡"],
    ["歙州", "<ruby>歙<rt>shè</rt></ruby>州"],
    ["九嵕山", "九<ruby>嵕<rt>zōng</rt></ruby>山"],
    ["石峁", "石<ruby>峁<rt>mǎo</rt></ruby>"],
    ["玉琮", "玉<ruby>琮<rt>cóng</rt></ruby>"],
    ["涿鹿", "<ruby>涿<rt>zhuō</rt></ruby>鹿"],
    ["折德扆", "折德<ruby>扆<rt>yǐ</rt></ruby>"],
    ["萧咄李", "萧<ruby>咄<rt>duō</rt></ruby>李"],
    ["刘綎", "刘<ruby>綎<rt>tǐng</rt></ruby>"],
    ["陈寅恪", "陈寅<ruby>恪<rt>kè</rt></ruby>"],
    ["王贲", "王<ruby>贲<rt>bēn</rt></ruby>"],
    ["华佗", "华<ruby>佗<rt>tuó</rt></ruby>"],
    ["金兀术", "金<ruby>兀<rt>wù</rt></ruby>术"],
    ["单雄信", "<ruby>单<rt>shàn</rt></ruby>雄信"],
    ["句读", "句<ruby>读<rt>dòu</rt></ruby>"],
    ["鄢郢", "<ruby>鄢<rt>yān</rt></ruby><ruby>郢<rt>yǐng</rt></ruby>"],
    ["郢城", "<ruby>郢<rt>yǐng</rt></ruby>城"],
    ["郢都", "<ruby>郢<rt>yǐng</rt></ruby>都"],
    ["鄢城", "<ruby>鄢<rt>yān</rt></ruby>城"],
    ["睢水", "<ruby>睢<rt>suī</rt></ruby>水"],
    ["淝水", "<ruby>淝<rt>féi</rt></ruby>水"],
    ["鄱阳湖", "<ruby>鄱<rt>pó</rt></ruby>阳湖"],
    ["濠州", "<ruby>濠<rt>háo</rt></ruby>州"],
    ["涿郡", "<ruby>涿<rt>zhuō</rt></ruby>郡"],
    ["章邯", "章<ruby>邯<rt>hán</rt></ruby>"],
    ["范雎", "范<ruby>雎<rt>jū</rt></ruby>"],
    ["荀子", "<ruby>荀<rt>xún</rt></ruby>子"],
    ["皋陶", "<ruby>皋<rt>gāo</rt></ruby><ruby>陶<rt>yáo</rt></ruby>"],
    ["冒顿", "<ruby>冒<rt>mò</rt></ruby><ruby>顿<rt>dú</rt></ruby>"],
    ["阏氏", "<ruby>阏<rt>yān</rt></ruby><ruby>氏<rt>zhī</rt></ruby>"],
    ["单于", "<ruby>单<rt>chán</rt></ruby><ruby>于<rt>yú</rt></ruby>"],
    ["吐谷浑", "<ruby>吐<rt>tǔ</rt></ruby><ruby>谷<rt>yù</rt></ruby>浑"],
    ["大月氏", "大<ruby>月<rt>ròu</rt></ruby><ruby>氏<rt>zhī</rt></ruby>"],
    ["月氏", "<ruby>月<rt>ròu</rt></ruby><ruby>氏<rt>zhī</rt></ruby>"],
    ["龟兹", "<ruby>龟<rt>qiū</rt></ruby><ruby>兹<rt>cí</rt></ruby>"],
    ["靺鞨", "<ruby>靺<rt>mò</rt></ruby><ruby>鞨<rt>hé</rt></ruby>"],
    ["挹娄", "<ruby>挹<rt>yì</rt></ruby>娄"],
    ["敕勒", "<ruby>敕<rt>chì</rt></ruby>勒"],
    ["回纥", "回<ruby>纥<rt>hé</rt></ruby>"],
    ["回鹘", "回<ruby>鹘<rt>hú</rt></ruby>"],
    ["颉利", "<ruby>颉<rt>xié</rt></ruby>利"],
    ["吐蕃", "吐<ruby>蕃<rt>bō</rt></ruby>"],
    ["逻些", "逻<ruby>些<rt>suō</rt></ruby>"],
    ["可汗", "<ruby>可<rt>kè</rt></ruby><ruby>汗<rt>hán</rt></ruby>"],
    ["拓跋", "<ruby>拓<rt>tuò</rt></ruby><ruby>跋<rt>bá</rt></ruby>"],
    ["宇文邕", "宇文<ruby>邕<rt>yōng</rt></ruby>"],
    ["李存勗", "李存<ruby>勗<rt>xù</rt></ruby>"],
    ["石敬瑭", "石敬<ruby>瑭<rt>táng</rt></ruby>"],
    ["赵匡胤", "赵匡<ruby>胤<rt>yìn</rt></ruby>"],
    ["赵昺", "赵<ruby>昺<rt>bǐng</rt></ruby>"],
    ["朱棣", "朱<ruby>棣<rt>dì</rt></ruby>"],
    ["朱祐樘", "朱<ruby>祐<rt>yòu</rt></ruby><ruby>樘<rt>chēng</rt></ruby>"],
    ["朱厚熜", "朱厚<ruby>熜<rt>cōng</rt></ruby>"],
    ["朱载坖", "朱载<ruby>坖<rt>jì</rt></ruby>"],
    ["朱载堉", "朱载<ruby>堉<rt>yù</rt></ruby>"],
    ["胤禛", "<ruby>胤<rt>yìn</rt></ruby><ruby>禛<rt>zhēn</rt></ruby>"],
    ["多尔衮", "多尔<ruby>衮<rt>gǔn</rt></ruby>"],
    ["噶尔丹", "<ruby>噶<rt>gá</rt></ruby>尔丹"],
    ["鳌拜", "<ruby>鳌<rt>áo</rt></ruby>拜"],
    ["甄鄩", "甄<ruby>鄩<rt>xún</rt></ruby>"],
    ["斟鄩", "斟<ruby>鄩<rt>xún</rt></ruby>"],
    ["利簋", "利<ruby>簋<rt>guǐ</rt></ruby>"],
    ["何尊", "何<ruby>尊<rt>zūn</rt></ruby>"],
    ["瓯脱", "<ruby>瓯<rt>ōu</rt></ruby>脱"],
    ["郅支", "<ruby>郅<rt>zhì</rt></ruby>支"],
    ["呼韩邪", "呼韩<ruby>邪<rt>yé</rt></ruby>"],
    ["蹋顿", "<ruby>蹋<rt>tà</rt></ruby>顿"],
    ["澶渊", "<ruby>澶<rt>chán</rt></ruby>渊"],
    ["燕云十六州", "<ruby>燕<rt>yān</rt></ruby>云十六州"],
    ["妫州", "<ruby>妫<rt>guī</rt></ruby>州"],
    ["蔚州", "<ruby>蔚<rt>yù</rt></ruby>州"],
    ["王侁", "王<ruby>侁<rt>shēn</rt></ruby>"],
    ["郾城", "<ruby>郾<rt>yǎn</rt></ruby>城"],
    ["背嵬军", "背<ruby>嵬<rt>wéi</rt></ruby>军"],
    ["张郃", "张<ruby>郃<rt>hé</rt></ruby>"],
    ["王濬", "王<ruby>濬<rt>jùn</rt></ruby>"],
    ["钱镠", "钱<ruby>镠<rt>liú</rt></ruby>"],
    ["钱弘俶", "钱弘<ruby>俶<rt>chù</rt></ruby>"],
    ["李悝", "李<ruby>悝<rt>kuī</rt></ruby>"],
    ["范蠡", "范<ruby>蠡<rt>lǐ</rt></ruby>"],
    ["阖闾", "<ruby>阖<rt>hé</rt></ruby><ruby>闾<rt>lǘ</rt></ruby>"],
    ["城濮", "城<ruby>濮<rt>pú</rt></ruby>"],
    ["会稽", "<ruby>会<rt>kuài</rt></ruby><ruby>稽<rt>jī</rt></ruby>"],
    ["孙膑", "孙<ruby>膑<rt>bìn</rt></ruby>"],
    ["商鞅", "商<ruby>鞅<rt>yāng</rt></ruby>"],
    ["嬴政", "<ruby>嬴<rt>yíng</rt></ruby>政"],
    ["阿房宫", "<ruby>阿<rt>ē</rt></ruby><ruby>房<rt>páng</rt></ruby>宫"],
    ["井陉", "井<ruby>陉<rt>xíng</rt></ruby>"],
    ["垓下", "<ruby>垓<rt>gāi</rt></ruby>下"],
    ["犍陀罗", "<ruby>犍<rt>jiān</rt></ruby>陀罗"],
    ["怛罗斯", "<ruby>怛<rt>dá</rt></ruby>罗斯"],
    ["花剌子模", "花<ruby>剌<rt>là</rt></ruby>子模"],
    ["马嵬坡", "马<ruby>嵬<rt>wéi</rt></ruby>坡"],
    ["鼙鼓", "<ruby>鼙<rt>pí</rt></ruby>鼓"],
    ["狼筅", "狼<ruby>筅<rt>xiǎn</rt></ruby>"],
    ["鸣镝", "鸣<ruby>镝<rt>dí</rt></ruby>"],
    ["青铜鍑", "青铜<ruby>鍑<rt>fù</rt></ruby>"],
    ["楛矢石砮", "<ruby>楛<rt>hù</rt></ruby>矢石<ruby>砮<rt>nǔ</rt></ruby>"],
    ["九斿白纛", "九<ruby>斿<rt>yóu</rt></ruby>白<ruby>纛<rt>dào</rt></ruby>"],
    ["狼头金纛", "狼头金<ruby>纛<rt>dào</rt></ruby>"],
    ["金瓯永固杯", "金<ruby>瓯<rt>ōu</rt></ruby>永固杯"],
    ["笏板", "<ruby>笏<rt>hù</rt></ruby>板"],
    ["玉笏", "玉<ruby>笏<rt>hù</rt></ruby>"],
    ["武曌", "武<ruby>曌<rt>zhào</rt></ruby>"],
    ["李勣", "李<ruby>勣<rt>jì</rt></ruby>"],
    ["徐世勣", "徐世<ruby>勣<rt>jì</rt></ruby>"],
    ["尉迟恭", "<ruby>尉<rt>yù</rt></ruby><ruby>迟<rt>chí</rt></ruby>恭"],
    ["尉迟迥", "<ruby>尉<rt>yù</rt></ruby><ruby>迟<rt>chí</rt></ruby><ruby>迥<rt>jiǒng</rt></ruby>"],
    ["瘞埋", "<ruby>瘗<rt>yì</rt></ruby>埋"],
    ["瘗埋", "<ruby>瘗<rt>yì</rt></ruby>埋"],
    ["燎祭", "<ruby>燎<rt>liào</rt></ruby>祭"],
    ["饕餮", "<ruby>饕<rt>tāo</rt></ruby><ruby>餮<rt>tiè</rt></ruby>"],
    ["夔龙", "<ruby>夔<rt>kuí</rt></ruby>龙"],
    ["木兰秋狝", "木兰秋<ruby>狝<rt>xiǎn</rt></ruby>"],
    ["四时捺钵", "四时<ruby>捺<rt>nà</rt></ruby><ruby>钵<rt>bō</rt></ruby>"],
    ["榷场", "<ruby>榷<rt>què</rt></ruby>场"],
    ["獬豸", "<ruby>獬<rt>xiè</rt></ruby><ruby>豸<rt>zhì</rt></ruby>"],
    ["孛儿只斤", "<ruby>孛<rt>bó</rt></ruby>儿只斤"],
    ["妥懽帖睦尔", "妥<ruby>懽<rt>huān</rt></ruby>帖睦尔"],
    ["王龁", "王<ruby>龁<rt>hé</rt></ruby>"],
    ["龙且", "龙<ruby>且<rt>jū</rt></ruby>"],
    ["商辂", "商<ruby>辂<rt>lù</rt></ruby>"],
    ["钱棨", "钱<ruby>棨<rt>qǐ</rt></ruby>"],
    ["彀中", "<ruby>彀<rt>gòu</rt></ruby>中"],
    ["稷下学宫", "<ruby>稷<rt>jì</rt></ruby>下学宫"],
    ["马槊", "马<ruby>槊<rt>shuò</rt></ruby>"],
    ["左仆射", "左<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["尚书仆射", "尚书<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["左右仆射", "左右<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["姒氏", "<ruby>姒<rt>sì</rt></ruby>氏"],
    ["姒文命", "<ruby>姒<rt>sì</rt></ruby>文命"],
    ["姒启", "<ruby>姒<rt>sì</rt></ruby>启"],
    ["姒履癸", "<ruby>姒<rt>sì</rt></ruby>履癸"],
    ["周赧王", "周<ruby>赧<rt>nǎn</rt></ruby>王"],
    ["楛矢", "<ruby>楛<rt>hù</rt></ruby>矢"]
  ];

  // 二、基于现代汉语常用字表（GB2312 一级字）筛选出的全书生僻/次常用历史汉字注音表
  // 凡非现代日常高频常用字（GBK 及 GB2312 二级字中的历史地名、帝王名、礼器、文言词）自动标注规范拼音
  const RARE_CHAR_PINYIN = {
    // 明确要求及高频古地名/古字
    "蓟": "jì", "雒": "luò", "邺": "yè", "兖": "yǎn", "汴": "biàn", "潼": "tóng",
    "濡": "rú", "泗": "sì", "泾": "jīng", "淇": "qí", "淞": "sōng", "渚": "zhǔ",
    "湟": "huáng", "滕": "téng", "漯": "luò", "潢": "huáng", "瀛": "yíng", "鄱": "pó",
    "濠": "háo", "涿": "zhuō", "妫": "guī", "郾": "yǎn", "郢": "yǐng", "鄢": "yān",
    "睢": "suī", "淝": "féi", "崤": "xiáo", "汜": "sì", "荥": "xíng", "亳": "bó",
    "谯": "qiáo", "歙": "shè", "峁": "mǎo", "婺": "wù", "岐": "qí", "岷": "mín",
    "嵩": "sōng", "秣": "mò", "绛": "jiàng", "芷": "zhǐ", "鄯": "shàn", "阪": "bǎn",
    "颍": "yǐng", "骊": "lí", "轵": "zhǐ", "浒": "hǔ", "畿": "jī", "陲": "chuí",
    // GBK 级生僻帝王名/人名/器物字
    "繄": "yī", "囏": "jiān", "燮": "xiè", "湦": "shēng", "阆": "làng", "赧": "nǎn",
    "繻": "xū", "聃": "dān", "猃": "xiǎn", "狁": "yǔn", "虢": "guó", "靓": "jìng",
    "钊": "zhāo", "佗": "tuó", "嵬": "wéi", "臼": "jiù",
    "冏": "jiǒng", "乂": "yì", "颙": "yóng", "羯": "jié", "苌": "cháng",
    "逖": "tì", "楫": "jí", "愍": "mǐn", "殍": "piǎo", "庾": "yǔ", "巳": "sì",
    "嵕": "zōng", "愬": "sù", "旻": "mín", "昇": "shēng", "昐": "fēn", "柷": "chù",
    "槃": "pán", "湉": "tián", "漼": "cuǐ", "濙": "yíng", "炆": "wén", "玠": "jiè",
    "珪": "guī", "珰": "dāng", "璟": "jǐng", "矟": "shuò", "祇": "qí", "禵": "tí",
    "罍": "léi", "遹": "yù", "铚": "zhì", "锜": "qí",
    // GB2312 二级生僻历史人名/谥号/年号/族名/礼器/古词
    "丕": "pī", "亘": "gèn", "亵": "xiè", "仄": "zè", "仞": "rèn", "佘": "shé",
    "佚": "yì", "佞": "nìng", "佶": "jí", "侑": "yòu", "侬": "nóng", "俎": "zǔ",
    "俸": "fèng", "俾": "bǐ", "偃": "yǎn", "僖": "xī", "儇": "xuān", "冢": "zhǒng",
    "凫": "fú", "勰": "xié", "匦": "guǐ", "卺": "jǐn", "厥": "jué", "咫": "zhǐ",
    "唳": "lì", "墀": "chí", "夙": "sù", "奘": "zàng", "奚": "xī", "妲": "dá",
    "娲": "wā", "婢": "bì", "嫔": "pín", "孚": "fú", "宕": "dàng", "寰": "huán",
    "岑": "cén", "峥": "zhēng", "嵘": "róng", "帷": "wéi", "幄": "wò", "幔": "màn",
    "廪": "lǐn", "廿": "niàn", "弋": "yì", "弑": "shì", "弼": "bì", "徙": "xǐ",
    "徭": "yáo", "徵": "zhēng", "忾": "kài", "怆": "chuàng", "恪": "kè", "恺": "kǎi",
    "悚": "sǒng", "懿": "yì", "戛": "jiá", "戟": "jǐ", "戬": "jiǎn", "扈": "hù",
    "摭": "zhí", "擘": "bò", "旌": "jīng", "旒": "liú", "昀": "yún", "昊": "hào",
    "晏": "yàn", "晔": "yè", "晖": "huī", "曜": "yào", "枭": "xiāo", "柩": "jiù",
    "桀": "jié", "桎": "zhì", "梃": "tǐng", "梏": "gù", "楫": "jí", "歃": "shà",
    "殇": "shāng", "殒": "yǔn", "氐": "dī", "洵": "xún", "浞": "zhuó", "渎": "dú",
    "溥": "pǔ", "漕": "cáo", "瀚": "hàn", "炀": "yáng", "烨": "yè", "焘": "tāo",
    "煜": "yù", "熹": "xī", "牍": "dú", "牒": "dié", "犷": "guǎng", "玺": "xǐ",
    "琊": "yá", "璩": "qú", "眈": "dān", "睐": "lài", "瞰": "kàn", "矜": "jīn",
    "矶": "jī", "砭": "biān", "碣": "jié", "礴": "bó", "祀": "sì", "祚": "zuò",
    "祜": "hù", "祠": "cí", "祯": "zhēn", "禧": "xǐ", "稹": "zhěn", "穹": "qióng",
    "窦": "dòu", "竺": "zhú", "笈": "jí", "筠": "yún", "箸": "zhù", "籁": "lài",
    "縻": "mí", "纣": "zhòu", "缟": "gǎo", "缢": "yì", "罂": "yīng", "羁": "jī",
    "羲": "xī", "翊": "yì", "翦": "jiǎn", "耆": "qí", "胄": "zhòu", "胥": "xū",
    "脍": "kuài", "腓": "féi", "腴": "yú", "膺": "yīng", "臬": "niè", "舫": "fǎng",
    "苜": "mù", "苴": "jū", "苻": "fú", "葩": "pā", "葺": "qì", "蓿": "xu",
    "薰": "xūn", "虿": "chài", "蜚": "fēi", "蜿": "wān", "袈": "jiā", "袤": "mào",
    "裟": "shā", "褚": "chǔ", "觞": "shāng", "讧": "hòng", "诏": "zhào", "诙": "huī",
    "诿": "wěi", "谏": "jiàn", "谕": "yù", "谟": "mó", "谡": "sù", "谥": "shì",
    "谪": "zhé", "貂": "diāo", "赈": "zhèn", "跸": "bì", "跻": "jī", "踵": "zhǒng",
    "蹶": "jué", "轶": "yì", "轼": "shì", "辄": "zhé", "辇": "niǎn", "辎": "zī",
    "迦": "jiā", "遨": "áo", "邃": "suì", "邸": "dǐ", "鎏": "liú", "鏖": "áo",
    "钰": "yù", "钴": "gǔ", "钿": "diàn", "铠": "kǎi", "铮": "zhēng", "铿": "kēng",
    "锵": "qiāng", "镌": "juān", "镳": "biāo", "闱": "wéi", "闳": "hóng", "闵": "mǐn",
    "阗": "tián", "阙": "què", "阡": "qiān", "鞯": "jiān", "韪": "wěi", "韬": "tāo",
    "顼": "xū", "颢": "hào", "饷": "xiǎng", "馑": "jǐn", "驸": "fù", "骁": "xiāo",
    "骈": "pián", "骞": "qiān", "骥": "jì", "骰": "tóu", "鬟": "huán", "鸠": "jiū",
    "麾": "huī", "黜": "chù", "黢": "qū"
  };

  const RARE_CHAR_REGEX = new RegExp(`[${Object.keys(RARE_CHAR_PINYIN).join("")}]`, "g");

  // 世界史专用术语原语言注释表（仅在世界史内容中按首次出现自动追加）
  const WORLD_ORIGINAL_TERMS = [
    ["楔形文字", "Cuneiform"],
    ["汉谟拉比法典", "Code of Hammurabi"],
    ["象形文字", "Hieroglyphs"],
    ["莎草纸", "Papyrus"],
    ["罗塞塔石碑", "Rosetta Stone"],
    ["帕特农神庙", "Παρθενών / Parthenon"],
    ["马拉松战役", "Battle of Marathon"],
    ["萨拉米斯海战", "Battle of Salamis"],
    ["伯罗奔尼撒战争", "Peloponnesian War"],
    ["希腊化时代", "Hellenistic Period"],
    ["高加米拉", "Gaugamela"],
    ["阿契美尼德", "Achaemenid / هخامنشیان"],
    ["波斯波利斯", "Persepolis / تخت جمشید"],
    ["居鲁士大帝", "Cyrus the Great / کوروش بزرگ"],
    ["布匿战争", "Punic Wars"],
    ["坎尼战役", "Battle of Cannae"],
    ["卢比孔河", "Rubicon"],
    ["元首制", "Principatus"],
    ["罗马和平", "Pax Romana"],
    ["十二铜表法", "Lex Duodecim Tabularum"],
    ["民法大全", "Corpus Juris Civilis"],
    ["查士丁尼法典", "Codex Justinianus"],
    ["圣索菲亚大教堂", "Hagia Sophia / Αγία Σοφία"],
    ["君士坦丁堡", "Constantinople / Κωνσταντινούπολις"],
    ["智慧宫", "Bayt al-Hikma / بيت الحكمة"],
    ["代数学", "Al-Jabr / الجبر"],
    ["阿拔斯王朝", "Abbasid Caliphate / العباسيون"],
    ["奥斯曼帝国", "Osmanlı İmparatorluğu"],
    ["耶尼切里", "Yeniçeri"],
    ["文艺复兴", "Renaissance"],
    ["人文主义", "Humanism / Umanesimo"],
    ["宗教改革", "Reformation"],
    ["天体运行论", "De revolutionibus"],
    ["自然哲学的数学原理", "Philosophiæ Naturalis Principia Mathematica"],
    ["卡拉维尔帆船", "Caravela"],
    ["哥伦布大交换", "Columbian Exchange"],
    ["大宪章", "Magna Carta"],
    ["光荣革命", "Glorious Revolution"],
    ["权利法案", "Bill of Rights"],
    ["独立宣言", "Declaration of Independence"],
    ["人权宣言", "Déclaration des droits de l'homme"],
    ["拿破仑法典", "Code Napoléon"],
    ["凡尔赛宫", "Château de Versailles"],
    ["巴黎公社", "Commune de Paris"],
    ["启蒙运动", "Enlightenment / Aufklärung"],
    ["工业革命", "Industrial Revolution"],
    ["国富论", "The Wealth of Nations"],
    ["物种起源", "On the Origin of Species"],
    ["共产党宣言", "Manifest der Kommunistischen Partei"],
    ["华沙之跪", "Kniefall von Warschau"],
    ["大化改新", "大化改新 / Taika Reform"],
    ["明治维新", "明治維新 / Meiji Ishin"],
    ["浮世绘", "浮世絵 / Ukiyo-e"],
    ["源氏物语", "源氏物語 / Genji Monogatari"],
    ["幕府", "幕府 / Bakufu"],
    ["泰姬陵", "ताज महल / Taj Mahal"],
    ["非暴力不合作运动", "Satyagraha"],
    ["训民正音", "훈민정음 / Hunminjeongeum"],
    ["谚文", "한글 / Hangul"],
    ["凯末尔", "Mustafa Kemal Atatürk"],
    ["巴洛克", "Baroque"],
    ["印象派", "Impressionnisme"],
    ["立体派", "Cubisme"],
    ["星月夜", "De sterrennacht"],
    ["蒙娜丽莎", "La Gioconda / Mona Lisa"],
    ["恩尼格玛", "Enigma"],
    ["联合国", "United Nations"],
    ["阿波罗 11 号", "Apollo 11"],
    ["奥斯特里茨", "Austerlitz"],
    ["阿莱西亚", "Alesia"],
    ["萨拉热窝", "Sarajevo"],
    ["斯大林格勒战役", "Сталинградская битва"],
    ["诺曼底登陆", "Operation Overlord"],
    ["金本位", "Gold Standard"],
    ["布雷顿森林体系", "Bretton Woods System"],
    ["弗洛林金币", "Fiorino d'oro"],
    ["复式记账法", "Double-entry bookkeeping"],
    ["英格兰银行", "Bank of England"],
    ["阿姆斯特丹证券交易所", "Amsterdam Stock Exchange"],
    ["郁金香泡沫", "Tulip Mania"],
    ["波托西银矿", "Cerro Rico de Potosí"],
    ["吕底亚", "Lydia"],
    ["比特币", "Bitcoin"],
    ["梭伦改革", "Solonian Constitution"],
    ["彼得大帝", "Пётр Великий / Peter the Great"],
    ["罗斯福新政", "New Deal"],
    ["图灵机", "Turing Machine"],
    ["冯·诺依曼架构", "Von Neumann architecture"],
    ["摩尔定律", "Moore's Law"],
    ["万维网", "World Wide Web"],
    ["达特茅斯会议", "Dartmouth Workshop"],
    ["图灵测试", "Turing Test"],
    ["深度学习", "Deep Learning"],
    ["规模定律", "Scaling Laws"],
    ["蒙古和平", "Pax Mongolica"],
    ["大扎撒", "Yassa"],
    ["金帐汗国", "Golden Horde"],
    ["马可·波罗", "Marco Polo"],
    ["伊本·白图泰", "Ibn Battuta"],
    ["十字军东征", "Crusades"],
    ["威斯特伐利亚和约", "Peace of Westphalia"],
    ["麦克斯韦方程组", "Maxwell's Equations"],
    ["狭义相对论", "Special Relativity"],
    ["广义相对论", "General Relativity"],
    ["量子力学", "Quantum Mechanics"],
    ["元素周期表", "Periodic Table"]
  ];

  // 仅处理 HTML 字符串中的文本节点（跳过标签属性、已存在的 <ruby> 或 <code> 标签）
  function transformHtmlTextNodes(html, replacer) {
    if (!html || typeof html !== "string") return html;
    const parts = html.split(/(<[^>]+>)/g);
    let insideRuby = 0;
    for (let i = 0; i < parts.length; i++) {
      const token = parts[i];
      if (!token) continue;
      if (token.startsWith("<")) {
        if (/^<ruby\b/i.test(token)) insideRuby++;
        else if (/^<\/ruby>/i.test(token)) insideRuby = Math.max(0, insideRuby - 1);
        continue;
      }
      if (insideRuby > 0) continue;
      parts[i] = replacer(token);
    }
    return parts.join("");
  }

  function enhanceHistoricalHtml(html, opts) {
    if (!html || typeof html !== "string") return html;
    const isWorld = !!(opts && opts.isWorld);
    const seenForeign = new Set();

    // 第一轮：优先匹配多音词组与历史专名（避免拆字导致多音字误读）
    let stage1 = transformHtmlTextNodes(html, (text) => {
      let out = text;
      for (let i = 0; i < PINYIN_PHRASES.length; i++) {
        const [word, rubyHtml] = PINYIN_PHRASES[i];
        if (!out.includes(word)) continue;
        // 避免重复标注已经手写括号拼音的词（如 冒顿（mò dú））
        if (out.includes(`${word}（`) && /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(out.slice(out.indexOf(word), out.indexOf(word) + 18))) {
          continue;
        }
        out = out.split(word).join(rubyHtml);
      }
      return out;
    });

    // 第二轮：自动为其余所有非现代常用字的生僻字（GB2312二级字/GBK生僻字）补全 <ruby> 注音
    let stage2 = transformHtmlTextNodes(stage1, (text) => {
      return text.replace(RARE_CHAR_REGEX, (ch, offset, str) => {
        const after = str.slice(offset + 1, offset + 12);
        if (/^[（(][a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ\s]+[）)]/i.test(after)) {
          return ch;
        }
        const py = RARE_CHAR_PINYIN[ch];
        return py ? `<ruby>${ch}<rt>${py}</rt></ruby>` : ch;
      });
    });

    if (!isWorld) return stage2;

    // 第三轮：世界史专用名词附加原语言（每块首次出现标注一次）
    return transformHtmlTextNodes(stage2, (text) => {
      let out = text;
      for (let i = 0; i < WORLD_ORIGINAL_TERMS.length; i++) {
        const [term, orig] = WORLD_ORIGINAL_TERMS[i];
        if (seenForeign.has(term) || !out.includes(term)) continue;
        const idx = out.indexOf(term);
        const after = out.slice(idx + term.length, idx + term.length + 14);
        if (/^[（(][A-Za-zÀ-ÿ\u0370-\u03FF\u0600-\u06FF\u0400-\u04FF\u0900-\u097F\uAC00-\uD7AF]/.test(after)) {
          seenForeign.add(term);
          continue;
        }
        seenForeign.add(term);
        out =
          out.slice(0, idx) +
          `${term}<span class="foreign-orig">（${orig}）</span>` +
          out.slice(idx + term.length);
      }
      return out;
    });
  }

  window.enhanceHistoricalHtml = enhanceHistoricalHtml;
})();
