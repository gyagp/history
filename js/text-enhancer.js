// 《史海浮沉录》阅读体验增强引擎：
// 1) 为全书历史生僻字、易误读古人名/地名/族名自动标注规范汉语拼音（HTML <ruby> 注音，清雅不杂乱）
// 2) 为世界史中的关键外国历史专有名词自动补充原语言标注（每节首次出现标注一次，学术清晰）

(function () {
  // 高频历史生僻词与易误读多音专名（优先按完整词组精准匹配，避免误伤常见字）
  const PINYIN_PHRASES = [
    ["番禺", "<ruby>番<rt>pān</rt></ruby><ruby>禺<rt>yú</rt></ruby>"],
    ["崤山", "<ruby>崤<rt>xiáo</rt></ruby>山"],
    ["汜水", "<ruby>汜<rt>sì</rt></ruby>水"],
    ["荥阳", "<ruby>荥<rt>xíng</rt></ruby>阳"],
    ["亳州", "<ruby>亳<rt>bó</rt></ruby>州"],
    ["谯郡", "<ruby>谯<rt>qiáo</rt></ruby>郡"],
    ["歙州", "<ruby>歙<rt>shè</rt></ruby>州"],
    ["石峁", "石<ruby>峁<rt>mǎo</rt></ruby>"],
    ["玉琮", "玉<ruby>琮<rt>cóng</rt></ruby>"],
    ["涿鹿", "<ruby>涿<rt>zhuō</rt></ruby>鹿"],
    ["折德扆", "折德<ruby>扆<rt>yǐ</rt></ruby>"],
    ["萧咄李", "萧<ruby>咄<rt>duō</rt></ruby>李"],
    ["刘綎", "刘<ruby>綎<rt>tǐng</rt></ruby>"],
    ["鄢郢", "<ruby>鄢<rt>yān</rt></ruby><ruby>郢<rt>yǐng</rt></ruby>"],
    ["郢城", "<ruby>郢<rt>yǐng</rt></ruby>城"],
    ["郢都", "<ruby>郢<rt>yǐng</rt></ruby>都"],
    ["鄢城", "<ruby>鄢<rt>yān</rt></ruby>城"],
    ["睢水", "<ruby>睢<rt>suī</rt></ruby>水"],
    ["淝水", "<ruby>淝<rt>féi</rt></ruby>水"],
    ["鄱阳湖", "<ruby>鄱<rt>pó</rt></ruby>阳湖"],
    ["濠州", "<ruby>濠<rt>háo</rt></ruby>州"],
    ["蓟州", "<ruby>蓟<rt>jì</rt></ruby>州"],
    ["涿郡", "<ruby>涿<rt>zhuō</rt></ruby>郡"],
    ["章邯", "章<ruby>邯<rt>hán</rt></ruby>"],
    ["范雎", "范<ruby>雎<rt>jū</rt></ruby>"],
    ["荀子", "<ruby>荀<rt>xún</rt></ruby>子"],
    ["皋陶", "<ruby>皋<rt>gāo</rt></ruby><ruby>陶<rt>yáo</rt></ruby>"],
    ["伊尹", "伊尹"],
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
    ["玉琮", "玉<ruby>琮<rt>cóng</rt></ruby>"],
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
    ["番禺", "<ruby>番<rt>pān</rt></ruby><ruby>禺<rt>yú</rt></ruby>"],
    ["会试", "会试"],
    ["商辂", "商<ruby>辂<rt>lù</rt></ruby>"],
    ["钱棨", "钱<ruby>棨<rt>qǐ</rt></ruby>"],
    ["彀中", "<ruby>彀<rt>gòu</rt></ruby>中"],
    ["稷下学宫", "<ruby>稷<rt>jì</rt></ruby>下学宫"],
    ["公输班", "公输班"],
    ["马槊", "马<ruby>槊<rt>shuò</rt></ruby>"],
    ["左仆射", "左<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["尚书仆射", "尚书<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["左右仆射", "左右<ruby>仆<rt>pú</rt></ruby><ruby>射<rt>yè</rt></ruby>"],
    ["大司马", "大司马"],
    ["火耗", "火耗"],
    ["姒氏", "<ruby>姒<rt>sì</rt></ruby>氏"],
    ["姒文命", "<ruby>姒<rt>sì</rt></ruby>文命"],
    ["姒启", "<ruby>姒<rt>sì</rt></ruby>启"],
    ["姒履癸", "<ruby>姒<rt>sì</rt></ruby>履癸"],
    ["周赧王", "周<ruby>赧<rt>nǎn</rt></ruby>王"],
    ["楛矢", "<ruby>楛<rt>hù</rt></ruby>矢"],
    ["朱载坖", "朱载<ruby>坖<rt>jì</rt></ruby>"]
  ].filter(([k, v]) => k !== v);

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
    ["规模定律", "Scaling Laws"]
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

    return transformHtmlTextNodes(html, (text) => {
      let out = text;

      // 1. 生僻字/多音历史专名注音（如果旁边紧跟括号手写拼音则跳过重复注音）
      for (let i = 0; i < PINYIN_PHRASES.length; i++) {
        const [word, rubyHtml] = PINYIN_PHRASES[i];
        if (!out.includes(word)) continue;
        // 避免重复标注已经手写括号拼音的词（如 冒顿（mò dú））
        if (out.includes(`${word}（`) && /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(out.slice(out.indexOf(word), out.indexOf(word) + 18))) {
          continue;
        }
        out = out.split(word).join(rubyHtml);
      }

      // 2. 世界史专用名词附加原语言（每段/每块首次出现标注一次）
      if (isWorld) {
        for (let i = 0; i < WORLD_ORIGINAL_TERMS.length; i++) {
          const [term, orig] = WORLD_ORIGINAL_TERMS[i];
          if (seenForeign.has(term) || !out.includes(term)) continue;
          const idx = out.indexOf(term);
          const after = out.slice(idx + term.length, idx + term.length + 14);
          // 如果文中本身已经写了括号英文则不重复追加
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
      }

      return out;
    });
  }

  window.enhanceHistoricalHtml = enhanceHistoricalHtml;
})();
