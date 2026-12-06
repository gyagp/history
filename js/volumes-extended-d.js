// 《史海浮沉录》全朝代补全卷 + 历朝主要文物卷
// 补齐：夏商周 · 秦朝 · 两汉 · 两晋 · 南朝与北朝 · 北宋（含燕云十六州）· 辽西夏金（燕云十六州专章）· 元朝 · 历朝主要文物

(function () {
  window.EXTENDED_VOLUMES_D = [
    // === 夏商周 ===
    {
      id: "vol_xiazhou",
      volumeNumber: "三代",
      shortTitle: "夏商周",
      category: "dynasty",
      coverImage: "assets/images/dyn_xiazhou.jpg",
      volumeTitle: "夏商周三代：青铜礼乐、甲骨信史与诸子百家",
      eraSpan: "约公元前 2070 年 — 公元前 256 年",
      accentColor: "#9c7244",
      intro:
        "中华文明的源头时代：从二里头青铜爵、殷墟甲骨文、周公制礼作乐，到春秋五霸、战国七雄与儒道墨法诸子百家争鸣，奠定了三千年华夏思想的底色。",
      chapters: [
        {
          id: "dyn_xiazhou",
          number: "专篇",
          title: "从青铜礼乐到百家争鸣：三代如何铸就中华文明基因？",
          subtitle: "大禹治水、盘庚迁殷、周公礼乐与春秋战国的思想大爆发",
          era: "约公元前 2070 年 — 公元前 256 年",
          eraStart: -2070,
          eraEnd: -256,
          regionLabel: "洛阳二里头 · 安阳殷墟 · 西安镐京 · 曲阜",
          image: "assets/images/dyn_xiazhou.jpg",
          imageCaption: "九鼎礼乐映河洛：夏商周三代从部落联盟走向成熟礼乐文明，孕育出灿若星河的诸子百家。",
          accentColor: "#9c7244",
          artifact: "bronze_ding",
          artifactTitle: "商周青铜重器方鼎（3D 交互模型）",
          artifactDesc: "鼎不仅是炊具，更是国家政权与礼制等级的最高象征（“天子九鼎，诸侯七鼎”）。",
          mapConfig: {
            centerLonLat: [113.0, 35.0],
            zoomDist: 8.6,
            routes: [
              {
                name: "三代都城中轴（二里头→安阳殷墟→镐京→洛邑）",
                color: 0xe8bb66,
                lonLats: [
                  [112.7, 34.7], [114.35, 36.1], [108.95, 34.27], [112.45, 34.62]
                ]
              }
            ],
            markers: [
              { name: "二里头遗址（夏都斟鄩）", lonLat: [112.7, 34.7], color: 0x9c7244 },
              { name: "安阳殷墟（商朝后期都城）", lonLat: [114.35, 36.1], color: 0xd95343 },
              { name: "镐京（西周都城）", lonLat: [108.95, 34.27], color: 0x4daac4 },
              { name: "曲阜（孔子故里·礼乐圣地）", lonLat: [116.98, 35.59], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "五千年中华文明探源：夏朝之前已“满天星斗”",
              paragraphs: [
                "为什么常说<strong>“中华五千年文明”</strong>，而传统王朝史却从约公元前 2070 年的夏朝起算？现代“中华文明探源工程”早已用考古铁证给出答案：早在夏朝建立前 1000 多年，中华大地已步入文明社会！长江下游的<strong>良渚古城</strong>（约前 3300—2300 年，距今 5300 年）拥有世界最早的大型水利水坝、百万方宫殿台基与精美玉琮礼制；辽西<strong>红山文化</strong>牛河梁筑起宏伟女神庙与祭坛；中原与北方则崛起<strong>陶寺遗址</strong>（古观象台与朱书文字）及陕北<strong>石峁</strong>巨型石城，与古史传说里的<strong>炎黄、尧舜禹</strong>时代遥相呼应，形成“满天星斗”般的五千年文明画卷。"
              ]
            },
            {
              heading: "夏启家天下、殷墟甲骨与周代礼乐",
              paragraphs: [
                "约公元前 2070 年，大禹治水立功，其子启确立世袭制建立<strong>夏朝</strong>；约前 1600 年商汤灭夏建<strong>商朝</strong>，盘庚迁殷后留下十几万片<strong>甲骨文</strong>与重达 832 公斤的<strong>后母戊鼎</strong>，使中国进入确凿信史时代。前 1046 年周武王克商建立<strong>周朝</strong>，周公旦推行分封制、宗法制与礼乐制度，国祚长达 790 年，是中国最长寿的王朝。"
              ]
            },
            {
              heading: "春秋战国：大动荡里的“轴心时代”思想奇迹",
              paragraphs: [
                "公元前 770 年周平王东迁洛邑后，王室衰微，群雄争霸。齐桓公、晋文公、楚庄王等“春秋五霸”开启兼并，战国七雄（齐楚燕韩赵魏秦）展开铁器牛耕与变法竞赛。乱世之中思想彻底解放：<strong>孔子</strong>倡仁礼、<strong>老子</strong>悟道法自然、<strong>墨子</strong>呼兼爱非攻、<strong>韩非</strong>集法家大成、<strong>孙武</strong>著《孙子兵法》——这批先秦诸子奠定了中华民族两千五百年的精神坐标。"
              ]
            }
          ],
          keyFacts: [
            { label: "三代国祚", value: "夏约470年 · 商约554年 · 周790年" },
            { label: "文明基石", value: "甲骨文 · 青铜礼乐 · 儒道墨法诸子百家" },
            { label: "考古实证", value: "二里头遗址 · 安阳殷墟 · 曾侯乙编钟" }
          ],
          folklore: [
            {
              title: "野史考辨：夏朝“九鼎”后来去了哪里？真的被秦始皇派人捞上来了吗？",
              tag: "国宝谜案 · 汉画像石名场面",
              story:
                "传说大禹铸造象征九州的九座青铜巨鼎，传至周朝末年秦灭东周，运鼎入咸阳途中有一鼎神秘坠入泗水。秦始皇东巡时派上千人下水打捞，绳子刚拉出水面竟钻出一条苍龙一口咬断绳索，九鼎从此下落不明。",
              factCheck:
                "正史考辨：《史记》确实记载秦始皇曾在彭城“使千人没水求周鼎，弗得”（山东嘉祥武梁祠汉画像石还刻有“泗水捞鼎”生动画面）。不过现代史学认为，周王室衰微时九鼎大概率已被周天子或列国熔铸成了钱币或兵器，“沉入泗水”更像是古人寄托天命不绝的神秘传说。"
            }
          ]
        }
      ]
    },

    // === 秦朝 ===
    {
      id: "vol_qin",
      volumeNumber: "秦朝",
      shortTitle: "大秦帝国",
      category: "dynasty",
      coverImage: "assets/images/dyn_qin.jpg",
      volumeTitle: "大秦帝国：横扫六合、书同文与两千年帝制开端",
      eraSpan: "公元前 221 年 — 公元前 207 年",
      accentColor: "#4f5b66",
      intro:
        "虽仅存短短十五年，秦朝却亲手画出了中国之后两千一百年的制度底图：皇帝制、郡县制、书同文、车同轨、万里长城与驰道网，至今仍深刻塑造着中国人的共同认同。",
      chapters: [
        {
          id: "dyn_qin",
          number: "专篇",
          title: "六王毕、四海一：秦始皇如何用十年扫平六国并定义“中国”？",
          subtitle: "从郡县制、小篆统一到兵马俑地下军团，解析大秦速兴与速亡的密码",
          era: "公元前 221 年 — 公元前 207 年",
          eraStart: -221,
          eraEnd: -207,
          regionLabel: "咸阳 · 临潼兵马俑 · 九原长城 · 灵渠",
          image: "assets/images/dyn_qin.jpg",
          imageCaption: "黑旗烈烈，万俑拱卫：秦始皇以铁血效率终结五百年诸侯混战，创立中国首个大一统中央集权帝国。",
          accentColor: "#4f5b66",
          artifact: "reform_fangsheng",
          artifactTitle: "秦代青铜方升与兵马俑军阵意象（3D 交互模型）",
          artifactDesc: "秦朝以严密法度与标准化军工制造著称，每件兵器与量器皆刻工匠姓名以便溯源追责。",
          mapConfig: {
            centerLonLat: [110.5, 34.5],
            zoomDist: 9.2,
            routes: [
              {
                name: "秦灭六国主攻轴线（韩→赵→魏→楚→燕→齐，前230-前221）",
                color: 0xd95343,
                lonLats: [
                  [108.7, 34.33], [113.65, 34.75], [114.48, 36.6], [114.35, 34.8], [116.4, 39.9], [118.3, 36.8]
                ]
              }
            ],
            markers: [
              { name: "咸阳（大秦帝国首都）", lonLat: [108.7, 34.33], color: 0xd95343 },
              { name: "秦始皇陵兵马俑（西安临潼）", lonLat: [109.27, 34.38], color: 0xe8bb66 },
              { name: "桂林灵渠（连通长江与珠江水系）", lonLat: [110.67, 25.62], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "大秦如何取得政权：六代蓄势、商鞅耕战与十年扫平六国",
              paragraphs: [
                "秦国原本只是周孝王封在甘肃天水养马的西陲附庸小国。公元前 356 年秦孝公重用<strong>商鞅变法</strong>，彻底废除贵族世袭、推行军功爵制与重农耕战，将秦国锻造成一台高效战争机器；此后惠文王取巴蜀（修都江堰）、昭襄王用范雎“<strong>远交近攻</strong>”策与白起在长平全歼赵军四十万，彻底打破六国实力平衡。公元前 230 至前 221 年，秦王<strong>嬴政</strong>以摧枯拉朽之势十年连灭韩、赵、魏、楚、燕、齐六国，终结五百年分裂，自称<strong>始皇帝</strong>建立中国首个中央集权大一统帝国。"
              ]
            },
            {
              heading: "百代皆行秦政法：大一统制度的超级顶层设计",
              paragraphs: [
                "公元前 230 至前 221 年，秦王嬴政凭借商鞅以来六代积蓄，以“远交近攻”战略十年连灭韩、赵、魏、楚、燕、齐六国，自称<strong>始皇帝</strong>。他采纳李斯建议废分封、行<strong>郡县制</strong>（全国分三十六郡，长官由中央任免），统一文字（小篆）、货币（半两钱）、度量衡与车轨宽度，修建贯通全国的驰道、北击匈奴连筑万里长城、南凿灵渠平定岭南。",
                "然而大秦将战时总动员体制原封不动照搬到和平治国：阿房宫、骊山陵、长城、岭南四大工程同时征发数百万民夫，加之秦法严苛、沙丘政变后赵高胡亥专权，前 209 年大泽乡陈胜吴广揭竿而起，“王侯将相宁有种乎”一声呐喊，让大秦在建国仅十五年后轰然倒塌。"
              ]
            }
          ],
          keyFacts: [
            { label: "大一统基建", value: "郡县制 · 书同文 · 车同轨 · 驰道 · 灵渠" },
            { label: "世界第八奇迹", value: "秦始皇陵兵马俑（八千余尊千人千面）" },
            { label: "速亡警示", value: "“仁义不施而攻守之势异也”" }
          ],
          folklore: [
            {
              title: "考古辟谣：秦始皇陵地宫里真的有“水银做的江河大海”和“万年不灭人鱼膏长明灯”？",
              tag: "《史记》记载 · 现代物探",
              story:
                "《史记》说秦陵地宫“以水银为百川江河大海，机相灌输”，还有自动连发暗弩防盗墓贼。",
              factCheck:
                "正史考辨：现代地球物理与土壤汞含量探测证实，秦始皇陵封土核心区域确实存在<strong>极高浓度的强汞异常区</strong>，且分布轮廓隐约契合渤海与江河走向！司马迁关于“水银江河”的记载竟很可能是真的；至于长明灯则在封闭缺氧环境下不可能永燃。"
            }
          ]
        }
      ]
    },

    // === 两汉 ===
    {
      id: "vol_han",
      volumeNumber: "两汉",
      shortTitle: "大汉雄风",
      category: "dynasty",
      coverImage: "assets/images/dyn_han.jpg",
      volumeTitle: "大汉雄风：文景之治、丝路凿空与光武中兴",
      eraSpan: "公元前 202 年 — 公元 220 年",
      accentColor: "#2c6b94",
      intro:
        "“汉人、汉语、汉字、汉服”——四百年大汉王朝将中华文化认同深深烙印在民族名称里。从刘邦布衣称帝、张骞凿空西域、蔡伦改进造纸术，到班超投笔从戎，大汉奏响了古典东方与世界握手的第一声强音。",
      chapters: [
        {
          id: "dyn_han",
          number: "专篇",
          title: "强汉四百年：丝绸之路、盐铁大辩论与东汉科技爆发",
          subtitle: "从长安未央宫到洛阳太学，大汉如何成为同时代与罗马帝国并立的超级大国？",
          era: "公元前 202 年 — 公元 220 年",
          eraStart: -202,
          eraEnd: 220,
          regionLabel: "长安 · 河西四郡 · 西域都护府 · 洛阳",
          image: "assets/images/dyn_han.jpg",
          imageCaption: "凿空万里：张骞持节出使西域，将长安的丝绸瓷器与中亚天马葡萄编织成贯穿欧亚的文明动脉。",
          accentColor: "#2c6b94",
          artifact: "eagle_crown",
          artifactTitle: "汉代丝路天马与玉玺意象（3D 交互模型）",
          artifactDesc: "马踏飞燕、金缕玉衣与西域都护印，见证了大汉开放进取的雄浑气魄。",
          mapConfig: {
            centerLonLat: [96.5, 37.5],
            zoomDist: 10.4,
            routes: [
              {
                name: "张骞凿空西域与汉代陆上丝绸之路（长安→河西四郡→敦煌→大宛/安息）",
                color: 0xe8bb66,
                lonLats: [
                  [108.95, 34.27], [102.6, 37.9], [98.5, 39.8], [94.66, 40.14], [82.9, 41.7], [75.98, 39.47], [66.9, 39.6]
                ]
              }
            ],
            markers: [
              { name: "长安未央宫（西汉都城）", lonLat: [108.95, 34.27], color: 0xd95343 },
              { name: "敦煌 / 玉门关（丝路咽喉）", lonLat: [94.66, 40.14], color: 0xe8bb66 },
              { name: "乌垒城（前60年设西域都护府）", lonLat: [84.25, 41.78], color: 0x4daac4 },
              { name: "洛阳（东汉都城）", lonLat: [112.45, 34.62], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "两汉如何取得政权：刘邦楚汉翻盘建西汉，刘秀昆阳奇迹复东汉",
              paragraphs: [
                "<strong>西汉开国（前 202 年）</strong>：秦末陈胜吴广起义后，沛县泗水亭长<strong>刘邦</strong>起兵抗秦，于前 206 年率先入关中废秦苛法、与父老“约法三章”大得民心；鸿门宴隐忍退守汉中后，刘邦重用<strong>萧何</strong>守关中供粮、<strong>韩信</strong>明修栈道暗度陈仓横扫北方诸侯、<strong>张良</strong>运筹帷幄，历经四年楚汉战争于前 202 年在<strong>垓下</strong>十面埋伏击败西楚霸王项羽，在定陶称帝建立西汉。",
                "<strong>东汉中兴（公元 25 年）</strong>：西汉末年外戚王莽篡汉建“新”朝引发绿林赤眉大起义，没落汉室宗亲<strong>刘秀</strong>于南阳起兵，在 <strong>23 年昆阳之战</strong>以不到两万义军奇迹般击溃王莽四十二万主力，旋即借“复汉”旗帜收服河北豪强，于公元 25 年在鄗城称帝、定都洛阳重建汉室（史称东汉）。"
              ]
            },
            {
              heading: "西汉巅峰：文景休养、武帝拓土与昭宣中兴",
              paragraphs: [
                "公元前 202 年刘邦建立西汉，吸取秦亡教训推行轻徭薄赋与黄老无为，经文帝、景帝六十余年休养生息迎来<strong>文景之治</strong>。公元前 141 年<strong>汉武帝刘彻</strong>即位，开启中国历史首个“年号”（建元），对外派卫青、霍去病北逐匈奴、设河西四郡，派<strong>张骞两度出使西域</strong>开辟丝绸之路；对内推行推恩令削藩、盐铁官营、察举制与“罢黜百家、独尊儒术”。前 60 年汉宣帝设立<strong>西域都护府</strong>，标志着新疆地区正式纳入中国中央政府版图。"
              ]
            },
            {
              heading: "光武中兴与影响世界的东汉科技人文",
              paragraphs: [
                "历经王莽新朝短暂改制与战乱，公元 25 年“位面之子”<strong>刘秀（汉光武帝）</strong>在昆阳之战以少胜多重建东汉，定都洛阳，释放奴婢、以柔道治国创<strong>光武中兴</strong>。东汉更是古代科技井喷期：<strong>蔡伦</strong>改进造纸术让知识得以廉价普及全球，<strong>张衡</strong>发明候风地动仪与浑天仪，<strong>张仲景</strong>著《伤寒杂病论》、<strong>华佗</strong>创麻沸散，司马迁《史记》与班固《汉书》则立起中国正史双峰。"
              ]
            }
          ],
          keyFacts: [
            { label: "历史首创", value: "首个年号“建元” · 西域都护府 · 丝绸之路" },
            { label: "科技双壁", value: "蔡伦改进造纸术 · 张衡候风地动仪" },
            { label: "史学双峰", value: "司马迁《史记》 · 班固《汉书》" }
          ],
          folklore: [
            {
              title: "历史热梗：王莽被称为“穿越者”，他真的发明了游标卡尺和土地国有制？",
              tag: "新朝改革 · 历史趣谈",
              story:
                "西汉末年篡汉建“新”朝的王莽，在公元 9 年居然推行土地国有（王田制）、禁止买卖奴婢、政府低息贷款、所得税，甚至留下一把酷似现代游标卡尺的“青铜卡尺”！",
              factCheck:
                "正史考辨：王莽绝非穿越者，而是极端理想主义的<strong>儒家复古原教旨主义者</strong>！他的“王田制”其实是照搬《周礼》井田制，但脱离当时经济现实且朝令夕改、货币乱改二十八种，直接把富商地主和普通农民全都得罪光，迅速在绿林赤眉起义中覆灭。不过那把“新莽青铜卡尺”确实是真实珍贵文物，体现了汉代极高的精密工艺水平。"
            }
          ]
        }
      ]
    },

    // === 两晋（含八王之乱与五胡乱华） ===
    {
      id: "vol_jin",
      volumeNumber: "两晋",
      shortTitle: "两晋·五胡十六国",
      category: "dynasty",
      coverImage: "assets/images/dyn_jin.jpg",
      volumeTitle: "两晋与五胡十六国：八王之乱、五胡乱华、衣冠南渡与淝水奇迹",
      eraSpan: "公元 266 年 — 公元 420 年（十六国至 439 年）",
      accentColor: "#5c6f82",
      intro:
        "中国历史上最剧烈的崩塌与重组：西晋立国仅三十年便因“八王之乱”自我毁灭，随即引爆长达一百三十余年的“五胡乱华”（五胡十六国）与永嘉衣冠南渡；江南东晋靠“王与马共天下”与淝水之战守住文脉，更在乱世中绽放出王羲之与陶渊明的绝代魏晋风流。",
      chapters: [
        {
          id: "dyn_jin_bawang",
          number: "第一章",
          title: "八王之乱与五胡乱华：西晋为何短命崩溃，北方如何坠入十六国百年浩劫？",
          subtitle: "从贾南风干政、司马宗室十六年骨肉相残，到匈奴、鲜卑、羯、氐、羌五胡入华与永嘉衣冠南渡",
          era: "公元 291 年 — 公元 439 年",
          eraStart: 291,
          eraEnd: 439,
          regionLabel: "洛阳 · 长安 · 平阳（临汾）· 邺城 · 建康（南京）",
          image: "assets/images/dyn_jin.jpg",
          imageCaption: "从太康盛世到永嘉劫火：十六年八王内耗耗尽西晋精锐，直接引爆长达百余年的五胡十六国大动荡与胡汉大重组。",
          accentColor: "#7a3b3b",
          artifact: "sanguo_blade",
          artifactTitle: "西晋铁甲与北方骑兵兵刃",
          artifactDesc: "西晋宗室为争权竟主动引入鲜卑、匈奴雇佣骑兵参战，彻底打开了胡族逐鹿中原的闸门。",
          mapConfig: {
            centerLonLat: [113.2, 35.8],
            zoomDist: 8.6,
            routes: [
              {
                name: "311年永嘉之乱：刘渊/刘聪汉赵南下攻破洛阳与西晋衣冠南渡路线",
                color: 0xd95343,
                lonLats: [
                  [111.51, 36.08], [112.45, 34.62], [114.35, 34.8], [117.2, 32.6], [118.8, 32.06]
                ]
              },
              {
                name: "五胡主要内迁方向（匈奴/羯入山西 · 鲜卑入河北辽西 · 氐/羌入关中陇右）",
                color: 0xe8bb66,
                lonLats: [
                  [108.94, 34.27], [112.45, 34.62], [114.48, 36.6], [119.5, 41.5]
                ]
              }
            ],
            markers: [
              { name: "洛阳（291—306八王之乱核心 · 311年永嘉之乱陷落）", lonLat: [112.45, 34.62], color: 0xd95343 },
              { name: "平阳/临汾（304年匈奴刘渊建汉赵，十六国起点）", lonLat: [111.51, 36.08], color: 0xe8bb66 },
              { name: "长安（316年晋愍帝投降，西晋灭亡）", lonLat: [108.94, 34.27], color: 0x5c6f82 },
              { name: "邺城（后赵石勒/冉魏/前燕轮番争霸中心）", lonLat: [114.47, 36.28], color: 0x7e5a8c }
            ]
          },
          sections: [
            {
              heading: "两晋如何取得政权：司马氏三代篡魏建西晋，衣冠南渡立东晋",
              paragraphs: [
                "<strong>西晋开国（266 年）</strong>：曹魏权臣<strong>司马懿</strong>于 249 年发动<strong>高平陵之变</strong>剪除曹爽独揽魏政，经长子司马师、次子司马昭（263 年遣邓艾灭蜀）父子三代步步架空曹魏皇室；265/266 年，司马昭之子<strong>司马炎（晋武帝）</strong>逼迫魏元帝曹奂“禅让”称帝建西晋，并于 280 年发兵六路灭亡东吴，结束了近百年三国分裂。<strong>东晋偏安（317 年）</strong>：西晋在永嘉之乱覆灭后，逃至江南的琅琊王<strong>司马睿</strong>在北方顶级门阀琅琊王氏（王导、王敦）及江南大族拥立下于建康（南京）称帝续祚。"
              ]
            },
            {
              heading: "八王之乱（291—306年）：一场由“立傻太子 + 分封重兵”引爆的十六年宗室自毁",
              paragraphs: [
                "公元 280 年晋武帝司马炎灭吴统一天下，本有“太康之治”的短暂气象，却亲手埋下两颗剧毒定时炸弹：①为吸取曹魏宗室孤立的教训，大封二十七位同姓诸侯王并<strong>允许诸王自领重兵、统辖地方军政</strong>；②明知嫡长子司马衷（晋惠帝）智力低下，仍执意传位于他。",
                "公元 290 年司马炎一死，皇后<strong>贾南风</strong>（贾充之女）为独揽朝政，先借楚王司马玮之手杀掉辅政外戚杨骏与汝南王司马亮，再反手杀掉司马玮，彻底打破了皇室不得相残的底线。公元 300 年贾南风废杀太子司马遹后，赵王司马伦率军政变杀贾后并干脆篡位称帝，随即引爆了<strong>汝南王司马亮、楚王司马玮、赵王司马伦、齐王司马冏、长沙王司马乂、成都王司马颖、河间王司马颙、东海王司马越</strong>八位司马宗室长达十六年、前后两阶段的疯狂混战（史称<strong>八王之乱</strong>）。",
                "这场荒唐内战打光了西晋中央禁军与中原青壮，洛阳、长安屡遭洗劫，关中中原饿殍遍野；更致命的是，成都王司马颖与东海王司马越为打倒彼此，竟然<strong>主动招募内迁的匈奴、鲜卑、乌桓骑兵入关助战</strong>——让游牧首领亲眼看穿了西晋帝国的虚弱本质！"
              ]
            },
            {
              heading: "五胡乱华 / 五胡十六国（304—439年）：永嘉劫火、五胡谱系与北方大洗牌",
              paragraphs: [
                "早在东汉至曹魏时期，朝廷便将归附的塞外游牧部落大量迁入山西、关中、河北边郡耕牧纳税，形成<strong>匈奴、鲜卑、羯、氐、羌</strong>“五胡”与汉民杂居的格局（西晋大臣江统曾写《徙戎论》力劝迁出，却被朝廷束之高阁）。当八王之乱把中原打成废墟，五胡豪强顺势揭竿而起，开启了长达 135 年的<strong>五胡十六国时期</strong>（传统史称“五胡乱华”，现代史学亦称“五胡入华”大动荡与大融合期）：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>五胡族群</th><th>主要分布与来源</th><th>建立的代表政权（十六国主力）</th><th>核心人物与历史转折</th></tr></thead><tbody><tr><td><strong>匈奴</strong></td><td>南匈奴内迁山西并州（平阳一带）</td><td><strong>汉赵（前赵）、北凉、胡夏</strong></td><td><strong>刘渊、刘聪</strong>（304年首建汉赵，311年攻破洛阳制造“<strong>永嘉之乱</strong>”，316年灭西晋）</td></tr><tr><td><strong>羯（jié）</strong></td><td>中亚塞种/匈奴别部，居山西上党</td><td><strong>后赵</strong></td><td><strong>石勒</strong>（由奴隶逆袭统一北方大半）、<strong>石虎</strong>（暴虐酷烈，死后引发冉闵“杀胡令”与后赵崩盘）</td></tr><tr><td><strong>鲜卑</strong></td><td>源自大兴安岭，分慕容、拓跋、乞伏、秃发诸部</td><td><strong>前燕、后燕、南燕、西秦、南凉 → 北魏</strong></td><td>慕容垂、<strong>拓跋珪/拓跋焘</strong>（最终于 439 年灭北凉统一北方，终结十六国进入北朝！）</td></tr><tr><td><strong>氐（dī）</strong></td><td>源自甘陕川交界古老农牧族群</td><td><strong>成汉、前秦、后凉</strong></td><td><strong>苻坚</strong>与汉相<strong>王猛</strong>（曾于 376 年短暂统一北方，383年淝水之战败于东晋后帝国瞬间解体）</td></tr><tr><td><strong>羌（qiāng）</strong></td><td>源自甘青川高原古羌族</td><td><strong>后秦</strong></td><td><strong>姚苌、姚兴</strong>（后秦奉佛兴学，延请高僧<strong>鸠摩罗什</strong>于长安译出海量汉传佛经）</td></tr></tbody></table></div>",
                "公元 311 年（永嘉五年），匈奴汉赵大军攻破洛阳，焚毁宫庙、俘虏晋怀帝，屠杀王公士民三万余人（史称<strong>永嘉之乱</strong>）；316 年再破长安俘杀晋愍帝，西晋灭亡。随后百余年间北方政权如走马灯般更迭（实际前后建国逾二十余个，因北魏崔鸿《十六国春秋》定名“十六国”），战火与屠杀令华北人口锐减、中原千里无鸡鸣；但另一面，百万中原士民“<strong>衣冠南渡</strong>”彻底激活了长江流域与江南经济，而留在北方的五胡政权亦在王猛、崔浩与北魏孝文帝等推动下深度汉化，最终在剧烈阵痛后锻造出极具生命力的隋唐新华夏！"
              ]
            }
          ],
          keyFacts: [
            { label: "八王之乱", value: "291—306年（贾后乱政 + 八位司马诸王16年自毁）" },
            { label: "五胡族群", value: "匈奴 · 鲜卑 · 羯 · 氐 · 羌（十六国 304—439年）" },
            { label: "两大转折点", value: "311永嘉之乱（西晋崩塌衣冠南渡）· 439北魏统一北方" }
          ],
          folklore: [
            {
              title: "历史热议：五胡十六国期间的“冉闵《杀胡令》”在正史上究竟是怎么回事？",
              tag: "十六国血火 · 正史考辨",
              story:
                "网络上常把冉魏武悼天王冉闵渲染成挽救北方汉人的孤胆战神，传说一道《杀胡令》就把羯族彻底赶出历史舞台。",
              factCheck:
                "正史考辨：《晋书》与《资治通鉴》确载公元 350 年后赵石虎死后诸子争位，汉人养孙<strong>冉闵</strong>乘乱夺权建“冉魏”，因石鉴勾结羯胡暗杀自己而下令屠胡（仅邺城一带便杀二十余万，连许多高鼻深目的胡人乃至误伤汉民亦遭惨祸），确实重创了凶暴的后赵羯族政权；但冉闵本人出身后赵军阀集团、两年后（352年）便在魏昌败于慕容鲜卑前燕被杀。这一惨烈悲剧正是当时北方多族混战、民不聊生的残酷缩影。"
            }
          ]
        },
        {
          id: "dyn_jin",
          number: "第二章",
          title: "东晋衣冠南渡、淝水奇迹与魏晋风度",
          subtitle: "为什么“王与马，共天下”的东晋能在淝水以八万北府兵击溃前秦百万大军？",
          era: "公元 317 年 — 公元 420 年",
          eraStart: 317,
          eraEnd: 420,
          regionLabel: "建康（南京）· 绍兴兰亭 · 安徽淝水",
          image: "assets/images/dyn_jin.jpg",
          imageCaption: "曲水流觞兰亭序，谈笑折冲淝水捷：两晋士人在乱世动荡中写就了中国美学最潇洒的一页。",
          accentColor: "#5c6f82",
          artifact: "keju_brush",
          artifactTitle: "兰亭书卷与魏晋文房",
          artifactDesc: "王羲之“天下第一行书”《兰亭集序》诞生于东晋永和九年，开启中国书法自觉美学高峰。",
          mapConfig: {
            centerLonLat: [116.8, 32.0],
            zoomDist: 8.6,
            routes: [
              {
                name: "西晋永嘉之乱衣冠南渡主干路线（洛阳→淮河→建康南京）",
                color: 0x4daac4,
                lonLats: [
                  [112.45, 34.62], [114.35, 34.8], [117.2, 32.6], [118.8, 32.06]
                ]
              }
            ],
            markers: [
              { name: "洛阳（西晋旧都）", lonLat: [112.45, 34.62], color: 0x5c6f82 },
              { name: "淝水古战场（383年以八万破八十万）", lonLat: [116.78, 32.57], color: 0xd95343 },
              { name: "建康（南京·东晋都城）", lonLat: [118.8, 32.06], color: 0x3fb381 },
              { name: "会稽兰亭（绍兴·王羲之曲水流觞）", lonLat: [120.5, 29.93], color: 0xe8bb66 }
            ]
          },
          sections: [
            {
              heading: "“王与马，共天下”与淝水之战的绝地奇迹",
              paragraphs: [
                "永嘉衣冠南渡后，公元 317 年司马睿在琅琊王氏（王导、王敦）及江南本土世族共同拥立下，于建康（今南京）重建<strong>东晋</strong>，形成皇帝与顶级门阀分享权力的“<strong>王与马，共天下</strong>”政治格局（先后历经王、庾、桓、谢四大家族轮流执政）。与此同时，祖逖“闻鸡起舞、中流击楫”与桓温三次北伐，虽未能彻底收复中原，却守住了江淮防线。",
                "公元 383 年，统一北方的前秦天王<strong>苻坚</strong>亲率号称八十七万的各族联军大举南下，企图一举灭晋。生死存亡关头，东晋宰相<strong>谢安</strong>镇定自若、弈棋退敌，派谢石、谢玄率八万精锐<strong>北府兵</strong>在<strong>淝水之战</strong>利用前秦军内部民族离心与后撤失控的破绽一举大破敌军，留下“投鞭断流、风声鹤唳、草木皆兵”一连串千古成语——此战不仅保住了江南半壁江山与汉文化火种，更令前秦瞬间解体、北方再度陷入分裂，直接延续了南方政权两百年！"
              ]
            },
            {
              heading: "乱世里的艺术自觉：王羲之、顾恺之与陶渊明",
              paragraphs: [
                "政治愈是动荡，士人的个体精神与审美愈是觉醒。东晋永和九年（353 年）上巳节，书圣<strong>王羲之</strong>与谢安等四十二位名士在会稽山阴兰亭曲水流觞，酒酣挥毫写下“天下第一行书”<strong>《兰亭集序》</strong>；画圣<strong>顾恺之</strong>绘出《洛神赋图》《女史箴图》提出“以形写神”；不愿为五斗米折腰的<strong>陶渊明</strong>归隐田园，写下“采菊东篱下，悠然见南山”与《桃花源记》，成为中国文人千年不朽的精神避风港。"
              ]
            }
          ],
          keyFacts: [
            { label: "政治格局", value: "王与马共天下（琅琊王氏、陈郡谢氏门阀轮政）" },
            { label: "以少胜多巅峰", value: "383年淝水之战（谢安/谢玄八万北府兵破前秦）" },
            { label: "艺术绝唱", value: "王羲之《兰亭集序》· 顾恺之 · 陶渊明" }
          ],
          folklore: [
            {
              title: "野史趣谈：晋惠帝听说灾民没饭吃，真的蠢到说出“何不食肉糜”？",
              tag: "《晋书》实录 · 荒诞帝王",
              story:
                "天下大荒百姓饿死无数，大臣奏报皇帝，晋惠帝司马衷一脸天真地反问：“没有米饭吃，他们为什么不喝肉粥（肉糜）呢？”",
              factCheck:
                "正史考辨：这句话确凿记载于正史<strong>《晋书·惠帝纪》</strong>！司马衷智力存在明显缺陷，晋武帝明知长子痴呆却因偏爱孙子司马遹执意立储，直接导致贾南风干政与八王之乱，成了中国历史上“立嫡不立贤”最惨痛的教训之一。"
            }
          ]
        }
      ]
    },

    // === 南朝与北朝 ===
    {
      id: "vol_nanbeichao",
      volumeNumber: "南北朝",
      shortTitle: "南朝与北朝",
      category: "dynasty",
      coverImage: "assets/images/dyn_nanbeichao.jpg",
      volumeTitle: "南北朝双线史诗：南朝宋齐梁陈 × 北朝五代大融合",
      eraSpan: "公元 420 年 — 公元 589 年",
      accentColor: "#4d788a",
      intro:
        "并非只有南朝偏安，而是南北双雄隔江竞逐的一百七十年！南方宋、齐、梁、陈续写江南文脉与祖冲之科技奇迹；北方北魏、东魏、西魏、北齐、北周在胡汉大融合中锻造出统一中国的关陇脊梁。",
      chapters: [
        {
          id: "dyn_nanbeichao",
          number: "专篇",
          title: "隔江双线竞逐：南朝寒门战神与北朝府兵融合奇迹",
          subtitle: "刘裕气吞万里如虎、北魏孝文帝汉化、北周宇文邕灭齐——为什么最终是北朝统一了南朝？",
          era: "公元 420 年 — 公元 589 年",
          eraStart: 420,
          eraEnd: 589,
          regionLabel: "建康（南朝）· 平城 / 洛阳 / 邺城 / 长安（北朝）",
          image: "assets/images/dyn_nanbeichao.jpg",
          imageCaption: "南朝四百八十寺，北朝云冈石窟光：在看似分裂的一百七十年里，中华文明完成了能量最充沛的基因重组。",
          accentColor: "#4d788a",
          artifact: "buddha_halo",
          artifactTitle: "南北朝石窟佛光与六朝青瓷（3D 交互模型）",
          artifactDesc: "云冈、龙门石窟与敦煌莫高窟在南北朝迎来黄金开凿期，胡汉审美水乳交融。",
          mapConfig: {
            centerLonLat: [114.2, 34.5],
            zoomDist: 8.8,
            routes: [
              {
                name: "南朝刘裕北伐收复洛阳长安（417年）与南北对峙线",
                color: 0x3fb381,
                lonLats: [
                  [118.8, 32.06], [117.2, 34.26], [112.45, 34.62], [108.95, 34.27]
                ]
              },
              {
                name: "北朝中枢演进（平城大同→洛阳→邺城 / 西魏北周长安）",
                color: 0xe8bb66,
                lonLats: [
                  [113.3, 40.1], [112.45, 34.62], [114.4, 36.3], [108.95, 34.27]
                ]
              }
            ],
            markers: [
              { name: "建康（南京·南朝宋齐梁陈四代国都）", lonLat: [118.8, 32.06], color: 0x3fb381 },
              { name: "洛阳 / 平城（北魏双都）", lonLat: [112.45, 34.62], color: 0x4daac4 },
              { name: "邺城（东魏 / 北齐都城）", lonLat: [114.4, 36.3], color: 0xd95343 },
              { name: "长安（西魏 / 北周关陇集团基地）", lonLat: [108.95, 34.27], color: 0xe8bb66 }
            ]
          },
          sections: [
            {
              heading: "南朝（宋·齐·梁·陈）：战神开局、文风鼎盛与侯景之乱",
              paragraphs: [
                "公元 420 年，南朝第一战神<strong>刘裕（宋武帝）</strong>代东晋建刘宋，他曾率军灭南燕、破后秦、收复洛阳长安，“金戈铁马，气吞万里如虎”。此后南方历经<strong>宋、齐、梁、陈</strong>四朝，均定都建康（南京）。南朝虽政权更迭频繁，却诞生了把圆周率精准算到 3.1415926 领先世界一千年的<strong>祖冲之</strong>、写出《文心雕龙》的刘勰与崇佛兴文的梁武帝萧衍。可惜 548 年“侯景之乱”彻底摧毁了江南士族元气，南朝从此由盛转衰。"
              ]
            },
            {
              heading: "北朝（北魏·东魏·西魏·北齐·北周）：为什么是北朝统一了中国？",
              paragraphs: [
                "与南朝并行的是同样波澜壮阔的<strong>北朝五代</strong>：拓跋鲜卑建<strong>北魏</strong>统一北方，孝文帝迁都洛阳推行全面汉化；六镇起义后北魏分裂为高欢掌控的<strong>东魏（后为北齐）</strong>与宇文泰掌控的<strong>西魏（后为北周）</strong>。西魏北周虽然地盘最弱，但宇文泰天才般地创立<strong>府兵制</strong>与<strong>关陇军事贵族集团</strong>，将鲜卑铁骑武勇与汉族士大夫制度完美融合。公元 577 年北周武帝宇文邕灭北齐统一北方，四年后外戚杨坚代周建隋并在 589 年灭南陈——历经胡汉大熔炉淬炼的北朝体系，最终迎来了大一统的隋唐盛世！"
              ]
            }
          ],
          keyFacts: [
            { label: "南朝四代", value: "刘宋 → 南齐 → 萧梁 → 南陈（均都建康）" },
            { label: "北朝五代", value: "北魏 → 东魏/西魏 → 北齐/北周" },
            { label: "科技与文化", value: "祖冲之圆周率 · 《齐民要术》 · 云冈龙门石窟" }
          ],
          folklore: [
            {
              title: "史海奇人：梁武帝萧衍当了 48 年皇帝，居然四次跑去同泰寺“出家当和尚”？",
              tag: "南朝奇闻 · 正史实录",
              story:
                "梁武帝萧衍痴迷佛教，四次脱下龙袍跑进同泰寺当杂役和尚，大臣们只好每次凑出几亿钱去寺庙把皇帝“赎”回来，搞得国库空虚、寺庙富可敌国。",
              factCheck:
                "正史考辨：这竟然完全是正史实情！杜牧名句“南朝四百八十寺，多少楼台烟雨中”正是梁武帝崇佛风潮的写照。另外，今天汉传佛教出家人严格“吃素不吃肉”的传统，正是梁武帝颁布《断酒肉文》确立下来的，影响中国一千五百年。"
            }
          ]
        }
      ]
    },

    // === 北宋 ===
    {
      id: "vol_beisong",
      volumeNumber: "北宋",
      shortTitle: "北宋风华",
      category: "dynasty",
      coverImage: "assets/images/dyn_beisong.jpg",
      volumeTitle: "北宋风华：清明上河、三大发明与燕云十六州的百年纠葛",
      eraSpan: "公元 960 年 — 公元 1127 年",
      accentColor: "#3d8575",
      intro:
        "陈寅恪先生盛赞“华夏民族之文化，历数千载之演进，造极于赵宋之世”。活字印刷、交子纸币、汴京不夜城与苏轼范仲淹文坛群星背后，却是失去燕云十六州后挥之不去的北方边防宿命。",
      chapters: [
        {
          id: "dyn_beisong",
          number: "专篇",
          title: "汴京不夜城与百年边防困局：读懂北宋的极致繁华与燕云之痛",
          subtitle: "从杯酒释兵权、澶渊之盟到《清明上河图》，重新认识两宋文明的巅峰高度",
          era: "公元 960 年 — 公元 1127 年",
          eraStart: 960,
          eraEnd: 1127,
          regionLabel: "东京开封 · 澶州 · 燕云十六州 · 洛阳",
          image: "assets/images/dyn_beisong.jpg",
          imageCaption: "虹桥舟楫连夜市：北宋打破坊市宵禁，将古代城市商业、科技与文人雅趣推向全新纪元。",
          accentColor: "#3d8575",
          artifact: "iron_pagoda",
          artifactTitle: "开封琉璃铁塔与宋代活字印刷意象（3D 交互模型）",
          artifactDesc: "北宋诞生了活字印刷、指南针航海、火药实战与世界最早纸币“交子”，堪称古代科技黄金时代。",
          mapConfig: {
            centerLonLat: [115.0, 36.8],
            zoomDist: 8.6,
            routes: [
              {
                name: "宋辽澶渊之盟对峙线（开封→澶州→燕云十六州长城防线）",
                color: 0xe8bb66,
                lonLats: [
                  [114.35, 34.8], [115.03, 35.76], [116.4, 39.9], [113.3, 40.1]
                ]
              }
            ],
            markers: [
              { name: "东京汴梁（开封·《清明上河图》原型）", lonLat: [114.35, 34.8], color: 0x3fb381 },
              { name: "澶州（1004年澶渊之盟百廿年和平）", lonLat: [115.03, 35.76], color: 0xe8bb66 },
              { name: "燕云十六州（幽州北京/云州大同·北宋百年执念）", lonLat: [116.4, 39.9], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "北宋如何取得政权：960 年陈桥兵变黄袍加身与“先南后北”统一",
              paragraphs: [
                "后周世宗柴荣英年早逝，年仅七岁的幼帝柴宗训即位。公元 960 年正月初一，掌握后周核心禁军的殿前都点检<strong>赵匡胤</strong>奉命率军北上抵御传闻中的契丹北汉联军，行至开封东北四十里的<strong>陈桥驿</strong>时，赵普与部将发动精心策划的<strong>“陈桥兵变”</strong>，把早已缝好的黄袍披在醉卧的赵匡胤身上拥立为帝。赵匡胤与将士约法三章“不扰宗室、不惊百姓”，兵不血刃回师开封受禅建<strong>北宋</strong>；继而通过<strong>“杯酒释兵权”</strong>和平解除禁军大将兵权，并采纳“先南后北”方略先后平定荆南、后蜀、南汉、南唐与吴越纳土归宋，终结了唐末五代一百五十年的军阀混战。"
              ]
            },
            {
              heading: "无燕云十六州之险：北宋为何只能定都平原开封？",
              paragraphs: [
                "960 年赵匡胤“陈桥兵变”建立北宋后，以“杯酒释兵权”终结了唐末五代一百五十年的武将篡权循环，确立了“与士大夫共治天下”的文官传统。然而，石敬瑭早年割给契丹的<strong>燕云十六州</strong>（今北京、天津北部、河北北部及山西北部，手握居庸关、古北口、雁门关等全部长城天险）始终未能收回！",
                "因为没有燕云山脉长城作屏障，华北平原一马平川，辽军铁骑数日即可兵临黄河。北宋不得不将都城留在依托大运河供粮的平原城市开封，常年养兵百万以肉身代替长城。1004 年<strong>澶渊之盟</strong>后，北宋用区区三十万岁币换来宋辽长达 120 年和平与巨额榷场贸易顺差，由此腾飞出震撼世界的经济与文化高峰：<strong>毕昇活字印刷</strong>、<strong>交子纸币</strong>、<strong>五大名窑瓷器</strong>，以及欧阳修、范仲淹、司马光、苏轼、沈括组成的超级士大夫天团。可惜 1120 年宋徽宗为圆“收回燕云十六州”执念与金订立“海上之盟”，反而引狼入室，于 1127 年酿成靖康之耻。"
              ]
            }
          ],
          keyFacts: [
            { label: "三大科技突破", value: "活字印刷 · 指南针航海 · 交子纸币" },
            { label: "核心战略痛点", value: "失燕云十六州，被迫驻重兵守平原开封" },
            { label: "文坛全明星", value: "唐宋八大家北宋独占六席（欧苏王曾）" }
          ],
          folklore: [
            {
              title: "历史热闻：宋仁宗半夜饿了想吃碗烤羊肉，为什么忍着饿也不敢叫御厨？",
              tag: "《宋史》暖闻 · 仁君典范",
              story:
                "宋仁宗半夜嘴馋想吃烧羊，忍到天亮才说。宫人问他为何不传膳，仁宗叹道：“朕要是今晚要了一回烧羊，御厨往后每天夜里都会提前宰羊备着，太浪费生灵和民脂民膏了！”",
              factCheck:
                "正史考辨：确为宋代史料实录！宋仁宗在位 42 年以宽厚仁慈著称，连他去世消息传到敌国辽朝时，辽道宗都握着宋使的手痛哭“四十二年不识兵革矣”，为他建衣冠冢祭奠。正是在仁宗一朝宽松包容的氛围里，诞生了北宋最辉煌的文人黄金时代。"
            }
          ]
        }
      ]
    },

    // === 辽·西夏·金（燕云十六州专章） ===
    {
      id: "vol_liaojinxia",
      volumeNumber: "辽夏金",
      shortTitle: "辽西夏金·燕云",
      category: "dynasty",
      coverImage: "assets/images/dyn_liaojinxia.jpg",
      volumeTitle: "辽·西夏·金与燕云十六州：改变中国四百年国运的战略咽喉",
      eraSpan: "公元 916 年 — 公元 1234 年（燕云十六州 432 年浮沉）",
      accentColor: "#b56a35",
      intro:
        "为什么一块东起山海关、西至大同的“燕云十六州”，牵动了五代、辽、北宋、金、元、明整整六个王朝、长达 432 年的铁血厮杀？本卷以燕云十六州为主线，看清北方多民族政权与中原的博弈全貌。",
      chapters: [
        {
          id: "dyn_liaojinxia",
          number: "专篇",
          title: "燕云十六州 432 年风云录：从石敬瑭割地到徐达收复幽燕",
          subtitle: "幽、蓟、瀛、莫、涿、檀、顺、新、妫、儒、武、云、应、寰、朔、蔚——十六州为何价值连城？",
          era: "公元 936 年 — 公元 1368 年",
          eraStart: 936,
          eraEnd: 1368,
          regionLabel: "幽州（北京）· 云州（大同）· 居庸关 · 雁门关",
          image: "assets/images/dyn_liaojinxia.jpg",
          imageCaption: "居庸雄关锁幽燕：手握燕云十六州即握住华北平原制高点与长城天险，得燕云者得北方主动权。",
          accentColor: "#b56a35",
          artifact: "iron_pagoda",
          artifactTitle: "辽代释迦木塔与燕云雄关意象（3D 交互模型）",
          artifactDesc: "山西应县木塔（辽代建造，属燕云十六州之一的应州）屹立近千年不倒，见证幽燕沧桑。",
          mapConfig: {
            centerLonLat: [115.2, 40.0],
            zoomDist: 8.4,
            routes: [
              {
                name: "燕云十六州长城咽喉防线（朔州→应州→云州大同→居庸关→幽州北京→蓟州）",
                color: 0xd95343,
                lonLats: [
                  [112.43, 39.33], [113.18, 39.56], [113.3, 40.1], [116.07, 40.29], [116.4, 39.9], [117.4, 40.05]
                ]
              }
            ],
            markers: [
              { name: "幽州（北京·辽南京/金中都）", lonLat: [116.4, 39.9], color: 0xd95343 },
              { name: "云州（大同·辽西京·燕云西翼枢纽）", lonLat: [113.3, 40.1], color: 0xe8bb66 },
              { name: "应州（应县木塔·燕云十六州重镇）", lonLat: [113.18, 39.56], color: 0x4daac4 },
              { name: "兴庆府（银川·西夏国都）", lonLat: [106.2, 38.48], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "十六州究竟在哪里？为何丢失它就等于拆掉了中原防盗门？",
              paragraphs: [
                "公元 936 年后晋石敬瑭割让给契丹辽朝的<strong>燕云十六州</strong>，具体包括以幽州（今北京）为核心的关东山前七州（幽、蓟、瀛、莫、涿、檀、顺），以及以云州（今大同）为核心的山西雁北九山后州（新、妫、儒、武、云、应、寰、朔、蔚）。",
                "从真实地形地图上一眼便能看清其致命价值：太行山与燕山山脉恰恰盘踞在燕云十六州境内，<strong>古北口、居庸关、紫荆关、倒马关、雁门关</strong>全部落在这一带！过去汉唐凭长城关隘居高临下扼守游牧骑兵；燕云一丢，辽、金铁骑就如同站在了华北平原屋顶上，不仅让北宋失去了优质战马产地与产铁重镇，更让后周柴荣、宋太宗高梁河与雍熙北伐（杨业殉国）、宋徽宗海上之盟前赴后继惨烈折戟。"
              ]
            },
            {
              heading: "从辽南京、金中都到元大都：燕云催生了北京八百年国都史",
              paragraphs: [
                "历史同样充满奇妙的辩证法：正因为辽朝在幽州设立<strong>辽南京（燕京）</strong>、金朝海陵王正式迁都于此称<strong>金中都</strong>、元世祖忽必烈在其东北重建<strong>元大都</strong>，原本只是边疆重镇的幽州，一步步跃升为整合草原与中原的全国政治中心！直到 1368 年明将<strong>徐达、常遇春</strong>挥师北伐攻克大都，失落 432 年的燕云十六州重归汉家王朝；四十年后明成祖朱棣毅然迁都北京“天子守国门”，把燕云防线直接变成了帝国心脏。"
              ]
            }
          ],
          keyFacts: [
            { label: "十六州全名", value: "幽蓟瀛莫涿檀顺 · 新妫儒武云应寰朔蔚" },
            { label: "流转 432 年", value: "936割辽 → 1122归金 → 1215入蒙元 → 1368明徐达收复" },
            { label: "意外历史遗产", value: "辽南京→金中都→元大都→明清北京，成就八百年古都" }
          ],
          folklore: [
            {
              title: "历史感慨：北宋其实曾短暂“买回”过燕云七州，为何短短三年就酿成靖康大祸？",
              tag: "海上之盟 · 惨痛教训",
              story:
                "1122 年北宋联合金国夹攻垂死的辽国，结果宋军连衰弱的辽军都打不赢，最后花了海量岁币才从金军手里“买”回一座被洗劫一空的幽州空城，宋徽宗竟喜滋滋地改名“燕山府”大庆特庆。",
              factCheck:
                "正史考辨：这正是《宋史》最令人扼腕的“海上之盟”惨剧！北宋此战彻底暴露了自身禁军腐败无能的底牌，让原本尚存顾忌的金国看穿了北宋外强中干。短短三年后（1125 年），金兵便挥师南下，直捣开封酿成靖康之耻。"
            }
          ]
        }
      ]
    },

    // === 元朝 ===
    {
      id: "vol_yuan",
      volumeNumber: "元朝",
      shortTitle: "大元帝国",
      category: "dynasty",
      coverImage: "assets/images/dyn_yuan.jpg",
      volumeTitle: "大元帝国：行省创制、北京中轴与欧亚大交融",
      eraSpan: "公元 1271 年 — 公元 1368 年",
      accentColor: "#9c5624",
      intro:
        "“大哉乾元”——忽必烈以《易经》定国号大元，结束自唐末以来三百七十年的南北分裂。首创行省制、设立宣政院管辖西藏、澎湖巡检司经略台湾、规划北京中轴线，更迎来了元曲与青花瓷的惊艳绽放。",
      chapters: [
        {
          id: "dyn_yuan",
          number: "专篇",
          title: "忽必烈与大都气象：行省制、郭守敬历法与青花瓷时代",
          subtitle: "短短九十八年大元王朝，为何留下了至今仍在使用的省制、北京城与元曲瑰宝？",
          era: "公元 1271 年 — 公元 1368 年",
          eraStart: 1271,
          eraEnd: 1368,
          regionLabel: "元大都（北京）· 元上都 · 泉州刺桐港 · 西藏宣政院",
          image: "assets/images/dyn_yuan.jpg",
          imageCaption: "星图观象耀大都：大元将广袤欧亚的商贸、天文与瓷艺汇聚于北京中轴与泉州海港。",
          accentColor: "#9c5624",
          artifact: "paiza_tablet",
          artifactTitle: "元代八思巴文驿站牌符（3D 交互模型）",
          artifactDesc: "持有元朝金银牌符的驿使可凭“站赤”日行数百里，维系横跨东亚的庞大行政网络。",
          mapConfig: {
            centerLonLat: [108.0, 36.0],
            zoomDist: 10.6,
            routes: [
              {
                name: "元代重修京杭大运河直达北京（杭州→大都）与泉州海上丝路",
                color: 0xe8bb66,
                lonLats: [
                  [116.4, 39.9], [116.3, 37.4], [117.2, 34.2], [120.15, 30.28], [118.6, 24.9]
                ]
              }
            ],
            markers: [
              { name: "元大都（北京中轴线奠基）", lonLat: [116.4, 39.9], color: 0xd95343 },
              { name: "泉州（马可波罗赞誉世界第一大港）", lonLat: [118.6, 24.9], color: 0x4daac4 },
              { name: "拉萨（宣政院首次纳入中央直辖）", lonLat: [91.1, 29.65], color: 0xe8bb66 },
              { name: "澎湖巡检司（管辖台湾澎湖）", lonLat: [119.57, 23.57], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "大元如何取得政权：从成吉思汗统一草原、联宋灭金到忽必烈崖山定鼎",
              paragraphs: [
                "元朝的建立源自横扫欧亚的蒙古帝国：1206 年<strong>铁木真</strong>统一漠北蒙古各部称成吉思汗建立大蒙古国，先后于 1227 年灭西夏、1234 年窝阔台联手南宋灭亡金朝，彻底掌控中国北方。1260 年成吉思汗之孙<strong>忽必烈</strong>在汉地世侯与汉臣（刘秉忠、郝经等）大力支持下争夺汗位胜出，1271 年取《易经》“大哉乾元”之意正式定国号<strong>大元</strong>、建都大都（北京）；随后历经六年攻克南宋咽喉襄阳樊城、派伯颜渡江破临安，最终于 <strong>1279 年崖山海战</strong>灭亡南宋，结束了自安史之乱与唐末五代以来长达三百余年的南北大分裂。"
              ]
            },
            {
              heading: "四大制度与科技遗产：至今仍在我们身边",
              paragraphs: [
                "1271 年忽必烈采纳刘秉忠等汉臣建议建国号<strong>大元</strong>，1279 年统一全国，创下多项沿用至今的制度基建：①创立<strong>行中书省（行省制）</strong>，今日中国绝大多数省名与轮廓源自元代；②设立<strong>宣政院</strong>将西藏正式纳入中央直辖，设<strong>澎湖巡检司</strong>管辖澎湖台湾；③取直重修<strong>京杭大运河</strong>（不再绕道洛阳），由天文学家<strong>郭守敬</strong>制定精准度与现行公历仅差 26 秒的《授时历》；④景德镇烧制出震撼世界的<strong>元青花</strong>，关汉卿、马致远、王实甫则写下与唐诗宋词并称的<strong>元曲</strong>。"
              ]
            }
          ],
          keyFacts: [
            { label: "制度基建", value: "行省制 · 宣政院（西藏）· 澎湖巡检司（台湾）" },
            { label: "科技文化", value: "郭守敬《授时历》· 元曲四大家 · 元青花" },
            { label: "速亡主因", value: "皇位频争 + 钞法滥印通胀 + 民族等级矛盾" }
          ],
          folklore: [
            {
              title: "历史冷知识：今天的“北京中轴线”和胡同，其实都是元朝人设计出来的？",
              tag: "城市史 · 真实档案",
              story:
                "很多人以为北京城格局是明成祖朱棣一手画出来的，其实早在 1267 年，忽必烈就请汉族大师<strong>刘秉忠</strong>按《周礼·考工记》“前朝后市、左祖右社”规划出了整座元大都！",
              factCheck:
                "正史考辨：千真万确！今天北京的钟鼓楼、什刹海、北海、中轴线基本骨架与“胡同”（源自蒙古语“水井”一词）均成型于元大都；明成祖营建紫禁城时，正是在元大都中轴线的基础上略微南移并加以恢弘升级。"
            }
          ]
        }
      ]
    },

    // === 历朝主要文物卷 ===
    {
      id: "vol_relics",
      volumeNumber: "国宝卷",
      shortTitle: "历朝主要文物",
      category: "theme",
      coverImage: "assets/images/relic_bronze.jpg",
      volumeTitle: "历朝主要文物典藏：一眼万年，二十八件镇国重器巡礼",
      eraSpan: "新石器时代 — 夏商周 — 秦汉 — 隋唐 — 宋元明清",
      accentColor: "#b8862d",
      intro:
        "文物是不会说谎的历史现场。从贾湖骨笛、良渚玉琮、后母戊鼎、三星堆神树、越王勾践剑、马踏飞燕，到唐三彩、清明上河图、汝窑天青、元青花鬼谷子下山、明孝端皇后凤冠与清乾隆金瓯永固杯——用两篇高清图鉴纵览中华五千年国宝精粹！",
      chapters: [
        {
          id: "relic_bronze",
          number: "上篇",
          title: "礼玉青铜与帝国雄风：先秦至魏晋南北朝镇国重器全览",
          subtitle: "后母戊鼎、曾侯乙编钟、越王勾践剑、秦兵马俑、马踏飞燕与《兰亭集序》",
          era: "距今 8000 年 — 公元 589 年",
          eraStart: -2070,
          eraEnd: 589,
          regionLabel: "国家博物馆 · 河南博物院 · 湖北省博 · 陕西历博 · 甘肃省博",
          image: "assets/images/relic_bronze.jpg",
          imageCaption: "吉金铸史，琢玉通神：先秦青铜的庄严神秘与秦汉雕塑的昂扬生命力，构成中华艺术的双重源头。",
          accentColor: "#b8862d",
          artifact: "bronze_ding",
          artifactTitle: "中华青铜礼鼎（3D 交互模型）",
          artifactDesc: "青铜礼器铭刻着没有被后世篡改的第一手历史，如利簋、毛公鼎、何尊（最早出现“中国”二字）。",
          mapConfig: {
            centerLonLat: [110.0, 34.5],
            zoomDist: 9.6,
            routes: [
              {
                name: "中国早期顶级国宝出土与博物馆藏珍带（武威→宝鸡西安→安阳郑州→随州武汉）",
                color: 0xe8bb66,
                lonLats: [
                  [102.63, 37.93], [107.15, 34.36], [108.95, 34.27], [114.35, 36.1], [113.38, 31.69], [114.3, 30.58]
                ]
              }
            ],
            markers: [
              { name: "安阳/北京国博（后母戊鼎）", lonLat: [114.35, 36.1], color: 0xe8bb66 },
              { name: "宝鸡（何尊·最早“中国”铭文）", lonLat: [107.15, 34.36], color: 0xd95343 },
              { name: "武汉湖北省博（曾侯乙编钟/越王勾践剑）", lonLat: [114.3, 30.58], color: 0x3fb381 },
              { name: "武威/兰州（铜奔马·马踏飞燕）", lonLat: [102.63, 37.93], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "先秦至魏晋南北朝·镇国重器实物图鉴（点击可高清放大）",
              paragraphs: [
                "<div class=\"relic-gallery-grid\"><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/liangzhu_cong.jpg\" data-lightbox-title=\"新石器 · 良渚玉琮王\" data-lightbox-caption=\"浙江良渚博物院藏 · 距今约5000年，刻有精美神人兽面纹，实证中华五千年玉礼文明\"><img src=\"assets/images/relics/liangzhu_cong.jpg\" alt=\"良渚玉琮王\" loading=\"lazy\"/><figcaption><strong>良渚玉琮王</strong><span>史前 · 良渚博物院</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/houmuwu_ding.jpg\" data-lightbox-title=\"商朝 · 后母戊鼎\" data-lightbox-caption=\"中国国家博物馆藏 · 重达832.84公斤，世界上出土最重的古代青铜礼器\"><img src=\"assets/images/relics/houmuwu_ding.jpg\" alt=\"后母戊鼎\" loading=\"lazy\"/><figcaption><strong>后母戊鼎</strong><span>商朝 · 国家博物馆</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/hezun.jpg\" data-lightbox-title=\"西周 · 何尊\" data-lightbox-caption=\"宝鸡青铜器博物院藏 · 内底铭文“宅兹中国”是“中国”一词最早的实物见证\"><img src=\"assets/images/relics/hezun.jpg\" alt=\"西周何尊\" loading=\"lazy\"/><figcaption><strong>西周何尊</strong><span>西周 · 宝鸡青铜器院</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/goujian_sword.jpg\" data-lightbox-title=\"春秋 · 越王勾践剑\" data-lightbox-caption=\"湖北省博物馆藏 · 地下沉睡2400年依然寒光凛冽、一剑可划破二十余层宣纸\"><img src=\"assets/images/relics/goujian_sword.jpg\" alt=\"越王勾践剑\" loading=\"lazy\"/><figcaption><strong>越王勾践剑</strong><span>春秋 · 湖北省博</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/zenghouyi_bells.jpg\" data-lightbox-title=\"战国 · 曾侯乙编钟\" data-lightbox-caption=\"湖北省博物馆藏 · 65件青铜编钟五声十二律齐全，一钟双音震撼世界音乐史\"><img src=\"assets/images/relics/zenghouyi_bells.jpg\" alt=\"曾侯乙编钟\" loading=\"lazy\"/><figcaption><strong>曾侯乙编钟</strong><span>战国 · 湖北省博</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/terracotta_warriors.jpg\" data-lightbox-title=\"秦朝 · 秦始皇陵兵马俑\" data-lightbox-caption=\"秦始皇帝陵博物院藏 · 八千陶俑千人千面，世界第八大奇迹\"><img src=\"assets/images/relics/terracotta_warriors.jpg\" alt=\"秦始皇陵兵马俑\" loading=\"lazy\"/><figcaption><strong>秦始皇陵兵马俑</strong><span>秦朝 · 西安临潼</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/flying_horse.jpg\" data-lightbox-title=\"东汉 · 铜奔马（马踏飞燕）\" data-lightbox-caption=\"甘肃省博物馆藏 · 三足腾空、一足轻踏飞燕，古代力学与雕塑美学巅峰\"><img src=\"assets/images/relics/flying_horse.jpg\" alt=\"马踏飞燕\" loading=\"lazy\"/><figcaption><strong>马踏飞燕（铜奔马）</strong><span>东汉 · 甘肃省博</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/changxin_lamp.jpg\" data-lightbox-title=\"西汉 · 长信宫灯\" data-lightbox-caption=\"河北博物院藏 · 鎏金宫女执灯，利用中空右臂导烟入腹，两千年前的环保黑科技\"><img src=\"assets/images/relics/changxin_lamp.jpg\" alt=\"长信宫灯\" loading=\"lazy\"/><figcaption><strong>长信宫灯</strong><span>西汉 · 河北博物院</span></figcaption></figure></div>"
              ]
            },
            {
              heading: "先秦至魏晋南北朝·历朝顶级国宝一览表",
              paragraphs: [
                "以下每一件均为国家首批禁止出境展览级别的中华镇国重器：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>朝代</th><th>代表国宝</th><th>馆藏地</th><th>历史与艺术巅峰价值</th></tr></thead><tbody><tr><td><strong>史前 / 夏</strong></td><td><strong>贾湖骨笛 · 良渚玉琮王 · 绿松石龙形器</strong></td><td>河南/浙江/二里头</td><td>8000年前七声音阶骨笛；良渚神人兽面玉礼；二里头“华夏第一龙”</td></tr><tr><td><strong>商朝</strong></td><td><strong>后母戊鼎 · 四羊方尊 · 三星堆青铜神树</strong></td><td>国博 / 三星堆</td><td>832公斤世界最重青铜礼器；失蜡分铸绝技；古蜀通天宇宙观</td></tr><tr><td><strong>西周</strong></td><td><strong>何尊 · 利簋 · 毛公鼎</strong></td><td>宝鸡 / 国博 / 台北故宫</td><td>何尊铭文“宅兹中国”为<strong>“中国”一词最早实物</strong>；毛公鼎铭文长达500字</td></tr><tr><td><strong>春秋战国</strong></td><td><strong>越王勾践剑 · 曾侯乙编钟 · 莲鹤方壶</strong></td><td>湖北省博 / 河南博物院</td><td>千年不锈菱形暗纹青铜剑；65件青铜编钟一钟双音震撼世界音乐史</td></tr><tr><td><strong>秦朝</strong></td><td><strong>秦始皇陵兵马俑 · 铜车马 · 商鞅方升</strong></td><td>秦始皇帝陵 / 上博</td><td>八千陶俑千人千面；“青铜之冠”彩绘铜车马；统一标准度量衡铁证</td></tr><tr><td><strong>两汉</strong></td><td><strong>马踏飞燕（铜奔马）· 长信宫灯 · 马王堆素纱单衣 · 五星出东方利中国锦</strong></td><td>甘肃/河北/湖南/新疆</td><td>凌空飞驰的力学美学奇迹；49克蝉翼丝绸；环保虹吸导烟鎏金宫灯</td></tr><tr><td><strong>魏晋南北朝</strong></td><td><strong>《兰亭集序》摹本 · 《洛神赋图》· 云冈/龙门石窟造像 · 釉下彩青瓷</strong></td><td>故宫 / 辽博 / 各地石窟</td><td>书法与人物画自觉高峰；胡汉审美交融的石窟雕塑黄金时代</td></tr></tbody></table></div>",
                "尤其值得铭记的是西周<strong>何尊</strong>：1963 年出土于陕西宝鸡，清洗铜锈后内底显现 122 字铭文，其中“<strong>宅兹中国</strong>”四字将“中国”二字的实物记录定格在三千年前的周成王时代！"
              ]
            }
          ],
          keyFacts: [
            { label: "“中国”最早实物", value: "西周青铜器何尊铭文“宅兹中国”" },
            { label: "古代乐器奇迹", value: "战国曾侯乙编钟（五声十二律一钟双音）" },
            { label: "汉代丝绸巅峰", value: "马王堆素纱单衣（重仅49克）" }
          ],
          folklore: [
            {
              title: "考古奇闻：越王勾践剑埋在湿润墓水里 2400 年，出土时竟然一划割破 20 层宣纸？",
              tag: "冶金黑科技 · 真实奇迹",
              story:
                "1965 年湖北江陵望山一号墓泡满地下水，考古队员拔出剑鞘那一刻，寒光闪闪的越王勾践剑竟然毫无锈迹，轻轻一试便划破二十多层纸！",
              factCheck:
                "正史考辨：千真万确！现代科学检测解开了千年之谜：①剑身含铜与锡配比精准（剑脊柔韧、剑刃锋利）；②表面菱形花纹经过了极高含硫量的硫化处理，形成致密抗氧化膜；③紧贴剑身的漆木剑鞘与墓室白膏泥营造了近乎真空隔氧环境，成就了中国古代冶金史巅峰。"
            }
          ]
        },
        {
          id: "relic_porcelain",
          number: "下篇",
          title: "盛世金银、天青瓷韵与紫禁珍宝：隋唐至明清传世国宝巡礼",
          subtitle: "唐三彩、清明上河图、宋汝窑、元青花、明孝端皇后凤冠与清翠玉白菜",
          era: "公元 581 年 — 公元 1912 年",
          eraStart: 581,
          eraEnd: 1912,
          regionLabel: "北京故宫 · 陕西历博 · 台北故宫 · 南京博物院",
          image: "assets/images/relic_porcelain.jpg",
          imageCaption: "雨过天青云破处，万缕金丝织凤冠：隋唐至明清文物凝聚了中国瓷器、书画与宫廷工艺的绝世之美。",
          accentColor: "#2c5f7c",
          artifact: "ming_vase",
          artifactTitle: "传世青花瓷与天青名窑意象（3D 交互模型）",
          artifactDesc: "“China”因瓷器得名——从唐代南青北白、宋代五大名窑到元明清青花彩瓷，中国瓷器风靡全球千年。",
          mapConfig: {
            centerLonLat: [115.5, 33.5],
            zoomDist: 9.2,
            routes: [
              {
                name: "中国瓷都与皇室珍宝艺术走廊（西安→宝丰汝窑→景德镇→南京→北京故宫）",
                color: 0x4daac4,
                lonLats: [
                  [108.95, 34.27], [113.06, 33.87], [117.18, 29.29], [118.8, 32.06], [116.4, 39.9]
                ]
              }
            ],
            markers: [
              { name: "西安陕西历博（镶金兽首玛瑙杯/唐三彩）", lonLat: [108.95, 34.22], color: 0xe8bb66 },
              { name: "景德镇（元青花/明清御窑瓷都）", lonLat: [117.18, 29.29], color: 0x4daac4 },
              { name: "北京故宫（清明上河图/千里江山图/汝窑）", lonLat: [116.4, 39.92], color: 0xd95343 },
              { name: "台北故宫（翠玉白菜/毛公鼎/富春山居图）", lonLat: [121.55, 25.1], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "隋唐至明清·传世国宝实物图鉴（点击可高清放大）",
              paragraphs: [
                "<div class=\"relic-gallery-grid\"><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/agate_rhyton.jpg\" data-lightbox-title=\"唐朝 · 镶金兽首玛瑙杯\" data-lightbox-caption=\"陕西历史博物馆藏 · 俏色缠丝玛瑙雕就来通杯，盛唐丝路中外合璧绝品\"><img src=\"assets/images/relics/agate_rhyton.jpg\" alt=\"镶金兽首玛瑙杯\" loading=\"lazy\"/><figcaption><strong>镶金兽首玛瑙杯</strong><span>盛唐 · 陕西历博</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/qingming_scroll.jpg\" data-lightbox-title=\"北宋 · 《清明上河图》\" data-lightbox-caption=\"北京故宫博物院藏 · 张择端绘北宋东京汴梁虹桥夜市，中国风俗画千古巅峰\"><img src=\"assets/images/relics/qingming_scroll.jpg\" alt=\"清明上河图\" loading=\"lazy\"/><figcaption><strong>《清明上河图》</strong><span>北宋 · 北京故宫</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/qianli_jiangshan.jpg\" data-lightbox-title=\"北宋 · 《千里江山图》\" data-lightbox-caption=\"北京故宫博物院藏 · 18岁天才王希孟以孔雀石青绿矿彩绘就十二米绝世山水\"><img src=\"assets/images/relics/qianli_jiangshan.jpg\" alt=\"千里江山图\" loading=\"lazy\"/><figcaption><strong>《千里江山图》</strong><span>北宋 · 北京故宫</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/ruyao_bowl.jpg\" data-lightbox-title=\"北宋 · 汝窑天青无纹水仙盆\" data-lightbox-caption=\"台北故宫博物院藏 · 传世唯一通体无开片汝瓷，雨过天青云破处的宋代极简美学\"><img src=\"assets/images/relics/ruyao_bowl.jpg\" alt=\"汝窑天青水仙盆\" loading=\"lazy\"/><figcaption><strong>汝窑天青水仙盆</strong><span>北宋 · 台北故宫</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/yuan_bluewhite.jpg\" data-lightbox-title=\"元朝 · 青花萧何月下追韩信梅瓶\" data-lightbox-caption=\"南京博物院藏 · 进口波斯苏麻离青钴料与景德镇高岭土成就的元青花绝品\"><img src=\"assets/images/relics/yuan_bluewhite.jpg\" alt=\"元青花梅瓶\" loading=\"lazy\"/><figcaption><strong>元青花追韩信梅瓶</strong><span>元朝 · 南京博物院</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/ming_phoenix_crown.jpg\" data-lightbox-title=\"明朝 · 孝端皇后九龙九凤冠\" data-lightbox-caption=\"中国国家博物馆藏 · 镶嵌四千余颗珍珠与百余宝石，明代点翠工艺巅峰\"><img src=\"assets/images/relics/ming_phoenix_crown.jpg\" alt=\"明孝端皇后凤冠\" loading=\"lazy\"/><figcaption><strong>孝端皇后九龙凤冠</strong><span>明朝 · 国家博物馆</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/jinou_cup.jpg\" data-lightbox-title=\"清朝 · 金瓯永固杯\" data-lightbox-caption=\"北京故宫博物院藏 · 乾隆皇帝元旦开笔仪式的最高礼器，寓意江山永固\"><img src=\"assets/images/relics/jinou_cup.jpg\" alt=\"金瓯永固杯\" loading=\"lazy\"/><figcaption><strong>金瓯永固杯</strong><span>清朝 · 北京故宫</span></figcaption></figure><figure class=\"relic-gallery-card\" data-lightbox-src=\"assets/images/relics/jadeite_cabbage.jpg\" data-lightbox-title=\"清朝 · 翠玉白菜\" data-lightbox-caption=\"台北故宫博物院藏 · 巧用天然翡翠白绿俏色雕出菜叶与螽斯蝗虫，寓意清白多福\"><img src=\"assets/images/relics/jadeite_cabbage.jpg\" alt=\"翠玉白菜\" loading=\"lazy\"/><figcaption><strong>翠玉白菜</strong><span>清朝 · 台北故宫</span></figcaption></figure></div>"
              ]
            },
            {
              heading: "隋唐至明清·历朝传世国宝全景图鉴表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>朝代</th><th>代表国宝</th><th>馆藏地</th><th>历史与工艺巅峰价值</th></tr></thead><tbody><tr><td><strong>隋唐</strong></td><td><strong>镶金兽首玛瑙杯 · 舞马衔杯纹银壶 · 唐三彩载乐骆驼俑 · 《步辇图》</strong></td><td>陕西历博 / 北京故宫</td><td>丝路中外工艺合璧巅峰；盛唐胡风音乐与开明帝王气度实录</td></tr><tr><td><strong>五代两宋</strong></td><td><strong>《清明上河图》· 《千里江山图》· 汝窑天青无纹水仙盆 · 《韩熙载夜宴图》</strong></td><td>北京故宫 / 台北故宫</td><td>古代风俗画与青绿山水绝唱；“纵有家财万贯，不如汝瓷一片”极简美学</td></tr><tr><td><strong>辽夏金</strong></td><td><strong>应县木塔 · 辽三彩罗汉 · 西夏鎏金铜牛 · 契丹黄金面具</strong></td><td>山西/国博/宁夏/内蒙</td><td>北方草原与中原工艺的瑰丽交响，世界现存最高纯木古塔</td></tr><tr><td><strong>元朝</strong></td><td><strong>元青花萧何月下追韩信梅瓶 · 鬼谷子下山大罐 · 《富春山居图》</strong></td><td>南博 / 浙博 / 台北故宫</td><td>波斯苏麻离青料与景德镇高岭土天作之合，开启全球青花热潮</td></tr><tr><td><strong>明朝</strong></td><td><strong>孝端皇后九龙九凤冠 · 永乐青花压手杯 · 《永乐大典》残卷 · 成化斗彩鸡缸杯</strong></td><td>国博 / 北京故宫</td><td>4000颗珍珠百余宝石点翠凤冠；古典百科全书与彩瓷巅峰</td></tr><tr><td><strong>清朝</strong></td><td><strong>金瓯永固杯 · 翠玉白菜 · 肉形石 · 大禹治水图玉山 · 乾隆各种釉彩大瓶</strong></td><td>北京故宫 / 台北故宫</td><td>清宫造办处集大成之炫技工艺，玉雕、珐琅彩与十七种釉彩同烧奇迹</td></tr></tbody></table></div>",
                "从古朴庄重的商周青铜，到华丽奔放的盛唐金银，再到极简素雅的宋代汝瓷与繁复华美的明清珍宝——中国文物史本身，就是一部看得见、摸得着的<strong>中华美学演变史</strong>。"
              ]
            }
          ],
          keyFacts: [
            { label: "宋代五大名窑", value: "汝 · 官 · 哥 · 钧 · 定（汝窑为魁）" },
            { label: "传世十大名画代表", value: "《清明上河图》《千里江山图》《富春山居图》" },
            { label: "镇馆顶流文创原型", value: "明孝端皇后凤冠 · 铜奔马 · 镶金兽首玛瑙杯" }
          ],
          folklore: [
            {
              title: "国宝传奇：北宋 18 岁天才少年王希孟画完《千里江山图》，为何从此在历史上彻底消失？",
              tag: "艺术谜案 · 故宫镇院之宝",
              story:
                "近十二米长的青绿山水巅峰《千里江山图》，竟是北宋十八岁画院少年<strong>王希孟</strong>在宋徽宗亲自指点下用半年画成的！可画完这幅绝世巨作后，史书再无一字关于王希孟的记载。",
              factCheck:
                "正史考辨：蔡京在画卷题跋里确凿写明王希孟“年十八”，因耗尽心血不久便英年早逝（未满二十岁）。整卷以珍贵孔雀石、蓝铜矿研磨矿彩绘制，九百年后展开依然青绿璀璨如新，成了中国绘画史上最璀璨的一颗流星。"
            }
          ]
        }
      ]
    }
  ];

  // === 新增：春秋卷、战国卷、诸子百家卷 ===
  window.EXTENDED_VOLUMES_D.push(
    {
      id: "vol_chunqiu",
      volumeNumber: "春秋",
      shortTitle: "春秋霸业",
      category: "dynasty",
      coverImage: "assets/images/dyn_chunqiu.jpg",
      volumeTitle: "春秋霸业：礼崩乐坏、五霸争雄与孔子轴心觉醒",
      eraSpan: "公元前 770 年 — 公元前 476 年",
      accentColor: "#b87a24",
      intro:
        "“礼乐征伐自诸侯出。”平王东迁后周室衰微，齐桓公九合诸侯、晋文公退避三舍、楚庄王问鼎中原、越王勾践卧薪尝胆——在贵族尚礼的最后黄金年代里，孔子与老子点亮了中华两千五百年的思想灯塔。",
      chapters: [
        {
          id: "dyn_chunqiu",
          number: "专篇",
          title: "春秋五霸、卧薪尝胆与孔老相遇：尚礼时代最后的华彩",
          subtitle: "从齐桓公尊王攘夷、城濮之战到吴越争霸，读懂春秋与战国的本质区别",
          era: "公元前 770 年 — 公元前 476 年",
          eraStart: -770,
          eraEnd: -476,
          regionLabel: "临淄（齐）· 曲沃（晋）· 郢都（楚）· 曲阜 · 会稽（越）",
          image: "assets/images/dyn_chunqiu.jpg",
          imageCaption: "葵丘会盟与杏坛弦歌：春秋时代既见车战争霸、一诺千金，更迎来了孔子与老子的轴心思想大爆发。",
          accentColor: "#b87a24",
          artifact: "bronze_ding",
          artifactTitle: "春秋楚王问鼎与越王剑意象（3D 模型）",
          artifactDesc: "“问鼎轻重”与“卧薪尝胆”浓缩了春秋贵族政治由尊周守礼向兼并称霸过渡的全部张力。",
          mapConfig: {
            centerLonLat: [115.5, 34.0],
            zoomDist: 8.8,
            routes: [
              {
                name: "春秋五霸核心角逐带（齐临淄→晋绛城→洛邑→楚郢都→吴姑苏/越会稽）",
                color: 0xe8bb66,
                lonLats: [
                  [118.3, 36.81], [111.5, 35.6], [112.45, 34.62], [112.2, 30.35], [120.6, 31.3], [120.58, 30.0]
                ]
              }
            ],
            markers: [
              { name: "临淄（齐桓公与管仲九合诸侯）", lonLat: [118.3, 36.81], color: 0xe8bb66 },
              { name: "曲阜（孔子杏坛讲学·儒家发源）", lonLat: [116.98, 35.59], color: 0x3fb381 },
              { name: "城濮（前632晋文公退避三舍破楚）", lonLat: [115.48, 35.55], color: 0x4daac4 },
              { name: "会稽/姑苏（吴越争霸·卧薪尝胆）", lonLat: [120.58, 30.0], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "名称由来：为什么叫“春秋”？",
              paragraphs: [
                "<strong>“春秋”之名，源自鲁国编年体史书《春秋》！</strong>古代周朝各诸侯国都有官方史官按四季记录国家大事，通常以“春、秋”二季代指一整年（所以“春秋”在先秦原本就是各国史书的通称，例如《墨子》里提到“百国春秋”）。公元前 722 年至前 481 年，孔子晚年根据鲁国官修史书整理修订出<strong>《春秋》</strong>，以极精炼的“微言大义”记录了这 242 年的列国兴衰与礼崩乐坏。因为这部书影响实在太大，后世史家便直接以<strong>“春秋”</strong>命名东周前半段（习惯上从公元前 770 年周平王东迁洛邑算起，至前 476 年止，合称“春秋时期”）。"
              ]
            },
            {
              heading: "春秋五霸：争的是“盟主尊号”，而非彻底灭国",
              paragraphs: [
                "公元前 770 年周平王东迁洛邑，史称东周，前期即是<strong>春秋时代</strong>。与后来你死我活的战国不同，春秋诸侯仍打着“<strong>尊王攘夷</strong>”旗号、遵循贵族车战礼仪（如宋襄公不鼓不成列、晋文公兑现承诺<strong>退避三舍</strong>）：<strong>齐桓公</strong>任用管仲改革变法率先“九合诸侯，一匡天下”；<strong>晋文公</strong>在城濮之战大破楚军确立晋国百年霸业；<strong>秦穆公</strong>独霸西戎；<strong>楚庄王</strong>“不鸣则已，一鸣惊人”并于洛阳郊外“问鼎中原”；春秋末年江南<strong>吴王阖闾（任孙武破楚）</strong>与<strong>越王勾践（卧薪尝胆灭吴）</strong>上演压轴大戏。"
              ]
            },
            {
              heading: "礼崩乐坏中的奇迹：孔子、老子与私学诞生",
              paragraphs: [
                "正因旧贵族垄断崩塌，原本只属于王室的“学在官府”流向民间。鲁国人<strong>孔子</strong>首创私学、提出“<strong>有教无类</strong>”“仁者爱人”，周游列国十四年虽未得重用，却整理“六经”塑造了中华文明两千五百年的伦理脊梁；周王室守藏史<strong>老子</strong>西出函谷关留下五千言《道德经》，以“道法自然、无为而治”撑起中国人的另一重精神世界。"
              ]
            }
          ],
          keyFacts: [
            { label: "春秋五霸", value: "齐桓公 · 晋文公 · 秦穆公 · 楚庄王 · 宋襄公/吴越" },
            { label: "战争风格", value: "贵族战车礼仪战，争“盟主”霸权为主" },
            { label: "思想丰碑", value: "孔子创私学儒家 · 老子著《道德经》· 孙武著兵法" }
          ],
          folklore: [
            {
              title: "史学趣谈：范蠡帮越王勾践灭掉吴国后，真的带着西施泛舟太湖经商成了“陶朱公”财神？",
              tag: "越绝书 · 急流勇退",
              story:
                "灭吴大功告成后，范蠡看透勾践“可与同患难，不可与同安乐”，果断辞官留下名言“蜚鸟尽，良弓藏；狡兔死，走狗烹”，带着绝世美女西施泛舟五湖、三散家财成为商圣陶朱公！",
              factCheck:
                "正史考辨：范蠡急流勇退、劝文种离开（文种不听果然被勾践赐死）、赴定陶经商巨富称“陶朱公”均为《史记》确凿信史；至于“带西施泛舟太湖”则出自东汉《越绝书》的浪漫文学记载，寄托了中国人对功成身退、美人配英雄的最高人生理想。"
            }
          ]
        }
      ]
    },
    {
      id: "vol_zhanguo",
      volumeNumber: "战国",
      shortTitle: "战国七雄",
      category: "dynasty",
      coverImage: "assets/images/dyn_zhanguo.jpg",
      volumeTitle: "战国七雄：变法图强、合纵连横与铁血兼并大时代",
      eraSpan: "公元前 475 年 — 公元前 221 年",
      accentColor: "#a82820",
      intro:
        "三家分晋、田氏代齐撕下最后一块温情礼乐面纱：齐楚燕韩赵魏秦七雄展开全方位变法、步骑大战与合纵连横；稷下学宫百家争鸣，最终在长平血战后汇向大秦一统。",
      chapters: [
        {
          id: "dyn_zhanguo",
          number: "专篇",
          title: "三家分晋、七雄变法与长平血战：中国如何从分裂走向大一统？",
          subtitle: "从魏国李悝吴起首霸、商鞅强秦、苏秦张仪纵横，到百家争鸣的思想绝唱",
          era: "公元前 475 年 — 公元前 221 年",
          eraStart: -475,
          eraEnd: -221,
          regionLabel: "咸阳（秦）· 邯郸（赵）· 临淄稷下学宫（齐）· 长平",
          image: "assets/images/dyn_zhanguo.jpg",
          imageCaption: "七雄旌旗映关山：铁器牛耕、郡县官僚与数十万级大兵团歼灭战，彻底重塑了古代中国的国家形态。",
          accentColor: "#a82820",
          artifact: "reform_fangsheng",
          artifactTitle: "战国变法青铜方升与兵符意象（3D 模型）",
          artifactDesc: "谁先打破贵族世袭、实行彻底的军功官僚变法，谁就握住了统一天下的钥匙。",
          mapConfig: {
            centerLonLat: [113.5, 35.2],
            zoomDist: 8.8,
            routes: [
              {
                name: "战国合纵连横主轴（秦咸阳 ↔ 魏大梁/赵邯郸 ↔ 齐临淄 ↔ 楚郢都）",
                color: 0xd95343,
                lonLats: [
                  [108.7, 34.33], [112.92, 35.8], [114.48, 36.6], [118.3, 36.81], [114.35, 34.8], [112.2, 30.35]
                ]
              }
            ],
            markers: [
              { name: "咸阳（秦国·商鞅变法与统一基地）", lonLat: [108.7, 34.33], color: 0xd95343 },
              { name: "长平（前260秦赵决战定鼎统一大势）", lonLat: [112.92, 35.8], color: 0xe8bb66 },
              { name: "临淄稷下学宫（战国百家争鸣思想中心）", lonLat: [118.3, 36.81], color: 0x3fb381 },
              { name: "邯郸（赵武灵王胡服骑射）", lonLat: [114.48, 36.6], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "名称由来：为什么叫“战国”？",
              paragraphs: [
                "<strong>“战国”之名，源自西汉刘向整理的史书《战国策》！</strong>“战国”一词原意是“交战之国、好战尚武的强国”，先秦文献中已零星出现；西汉末年学者<strong>刘向</strong>整理各国纵横家游说谋略与邦交史料时，见这一时期“贪戾无厌、相吞并、竞于攻战”，彻底抛弃了春秋时期的尊周礼仪，遂将书定名为<strong>《战国策》</strong>。此后史学界便以<strong>“战国”</strong>专称东周后半段（通常以公元前 475 年周元王即位，或前 453/前 403 年<strong>三家分晋</strong>为起点，直至公元前 221 年秦灭六国统一中国为止）。"
              ]
            },
            {
              heading: "七雄变法竞速：从魏国领跑到强秦独步",
              paragraphs: [
                "公元前 453 年韩、赵、魏<strong>三家分晋</strong>，紧接着田氏代齐，标志着旧贵族宗法彻底破产，进入以“灭国兼并”为目标的<strong>战国时代</strong>（齐、楚、燕、韩、赵、魏、秦七雄并立）。铁器与牛耕普及让单兵作战转向动辄数十万人的全民步骑大战：<strong>魏国</strong>最先由李悝变法、吴起练“魏武卒”称霸百年；<strong>赵国</strong>赵武灵王推行“<strong>胡服骑射</strong>”打造中原最强骑兵；<strong>秦国</strong>则凭借<strong>商鞅变法</strong>建立最彻底的耕战与军功爵机器，加上李冰修都江堰、郑国渠，国力如滚雪球般压倒六国。"
              ]
            },
            {
              heading: "合纵连横、稷下学宫与长平决战",
              paragraphs: [
                "外交场上，苏秦、张仪、范雎（远交近攻）上演令人拍案叫绝的<strong>合纵连横</strong>；思想界则在齐国<strong>稷下学宫</strong>迎来中国史上最自由璀璨的<strong>百家争鸣</strong>——孟子、荀子、庄子、墨子、韩非、屈原（《离骚》）各抒己见。军事上，孙膑围魏救赵（桂陵、马陵之战）、乐毅五国伐齐、白起长平全歼赵军四十万、李牧屡挫秦师，最终在公元前 221 年汇入秦王嬴政横扫六合的大一统结局。"
              ]
            }
          ],
          keyFacts: [
            { label: "战国七雄口诀", value: "齐楚秦燕赵魏韩，东南西北到中央" },
            { label: "四大名将", value: "白起 · 王翦 · 廉颇 · 李牧" },
            { label: "思想绝峰", value: "齐国稷下学宫 · 孟庄荀墨韩非屈原群星璀璨" }
          ],
          folklore: [
            {
              title: "历史反转：历史上“合纵连横”的苏秦和张仪，其实根本不是同一时代的对手？",
              tag: "马王堆帛书 · 考古翻案",
              story:
                "《史记》里写苏秦佩六国相印合纵抗秦，张仪连横破纵，两人斗智斗勇一辈子。",
              factCheck:
                "考古考辨：1973 年长沙马王堆汉墓出土<strong>《战国纵横家书》</strong>惊动史学界——原来<strong>苏秦实际活跃年代比张仪晚了整整二十多年</strong>！张仪在前 310 年就已去世，苏秦则是前 300—前 284 年燕昭王派去齐国的“超级死间”（促成乐毅五国伐齐差点灭齐）。司马迁当年因先秦秦火后文献散佚而误将两人排成了同期对手！"
            }
          ]
        }
      ]
    },
    {
      id: "vol_zhuzi",
      volumeNumber: "百家",
      shortTitle: "诸子百家",
      category: "theme",
      coverImage: "assets/images/zhuzi_baijia.jpg",
      volumeTitle: "诸子百家：儒道墨法兵名纵横，中华文明的思想黄金大爆炸",
      eraSpan: "公元前 6 世纪 — 公元前 3 世纪（轴心时代）",
      accentColor: "#2d7c70",
      intro:
        "乱世出思想。春秋战国三百年间，没有统一意识形态的束缚，齐国稷下学宫养士千人，儒、道、墨、法、兵、名、阴阳、纵横、农、杂“九流十家”竞相绽放，为中国之后两千五百年写下了全部精神源代码！",
      chapters: [
        {
          id: "zhuzi_baijia",
          number: "专篇",
          title: "儒道墨法兵全景对决：如果把九流十家请进同一间屋子辩论，他们各自怎么治国？",
          subtitle: "一张表读懂孔子、老子、庄子、孟子、荀子、墨子、韩非、孙武的核心主张与千年回响",
          era: "公元前 551 年 — 公元前 221 年",
          eraStart: -500,
          eraEnd: -221,
          regionLabel: "鲁国曲阜 · 齐国稷下学宫 · 楚国 · 宋国 · 秦国",
          image: "assets/images/zhuzi_baijia.jpg",
          imageCaption: "稷下学宫群贤毕至：思想的自由激荡，让先秦诸子成为中华民族取之不尽的精神宝库。",
          accentColor: "#2d7c70",
          artifact: "keju_brush",
          artifactTitle: "先秦竹简典籍与青铜编钟意象（3D 模型）",
          artifactDesc: "韦编三绝的竹简承载了《论语》《道德经》《庄子》《墨子》《韩非子》《孙子兵法》等不朽智慧。",
          mapConfig: {
            centerLonLat: [115.0, 34.6],
            zoomDist: 8.6,
            routes: [
              {
                name: "诸子游学与稷下学宫汇流轨迹（曲阜儒家 · 亳州楚地道家 · 宋鲁墨家 → 临淄稷下学宫 → 咸阳法家）",
                color: 0x3fb381,
                lonLats: [
                  [116.98, 35.59], [118.3, 36.81], [115.65, 34.41], [113.65, 34.75], [108.7, 34.33]
                ]
              }
            ],
            markers: [
              { name: "临淄稷下学宫（战国最早官办高等思想研究院）", lonLat: [118.3, 36.81], color: 0x3fb381 },
              { name: "曲阜（孔子与孟子邹鲁儒学圣地）", lonLat: [116.98, 35.59], color: 0xe8bb66 },
              { name: "商丘/蒙城（墨子与庄子故里）", lonLat: [115.65, 34.41], color: 0x4daac4 },
              { name: "咸阳（韩非与李斯法家治国试验场）", lonLat: [108.7, 34.33], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "一张全景表看懂“九流十家”核心主张与处世哲学",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>学派</th><th>代表人物</th><th>核心关键词与名句</th><th>治国与人生方案</th></tr></thead><tbody><tr><td><strong>儒家</strong></td><td><strong>孔子 · 孟子 · 荀子</strong></td><td>仁、义、礼、智、信 · “民为贵，社稷次之，君为轻”</td><td>主张德治礼教、修身齐家治国平天下；孟子倡性善，荀子倡性恶礼法兼修</td></tr><tr><td><strong>道家</strong></td><td><strong>老子 · 庄子</strong></td><td>道法自然 · 无为而治 · 逍遥游</td><td>主张顺应规律、休养生息、超越功名利禄的精神绝对自由，为中国文人失意时的精神港湾</td></tr><tr><td><strong>墨家</strong></td><td><strong>墨子</strong></td><td>兼爱 · 非攻 · 尚贤 · 节用</td><td>底层工匠与侠客组成的超前科学派：主张人人平等互爱、反对侵略，精通<strong>小孔成像光学、杠杆力学与守城黑科技</strong></td></tr><tr><td><strong>法家</strong></td><td><strong>商鞅 · 申不害 · 慎到 · 韩非</strong></td><td>法、术、势 · 赏罚分明、王子犯法与庶民同罪</td><td>最讲究效率与富国强兵的实用主义，助秦统一六国，却因缺乏仁慈弹性导致秦二世而亡</td></tr><tr><td><strong>兵家</strong></td><td><strong>孙武 · 吴起 · 孙膑</strong></td><td>知彼知己、百战不殆 · 不战而屈人之兵</td><td>把战争上升为政治、经济、心理与情报的综合系统科学</td></tr><tr><td><strong>名家 / 纵横 / 阴阳 / 杂家</strong></td><td><strong>公孙龙 · 惠施 · 苏秦张仪 · 邹衍 · 吕不韦</strong></td><td>白马非马 · 合纵连横 · 五行生克 · 《吕氏春秋》</td><td>分别开创中国古代形式逻辑辩论、外交地缘博弈学与自然宇宙观</td></tr></tbody></table></div>",
                "汉武帝采纳董仲舒“罢黜百家、独尊儒术”后，中国历代帝国实则走出了极其精妙的<strong>“外儒内法、济之以道”</strong>融合之路：台面上用儒家道德教化凝聚人心，底层官僚与刑律用商鞅韩非的法家效率运转，而读书人内心则靠老庄道家安放逍遥与豁达——诸子百家从未死去，而是共同编织进了每个中国人的性格底色。"
              ]
            }
          ],
          keyFacts: [
            { label: "思想自由圣地", value: "齐国临淄稷下学宫（孟子、荀子、邹衍皆曾讲学）" },
            { label: "古代科学奇葩", value: "《墨经》记载小孔成像、杠杆原理与几何定义" },
            { label: "两千年治国公式", value: "外儒（礼教）+ 内法（效率）+ 济道（休养与精神自由）" }
          ],
          folklore: [
            {
              title: "科学奇闻：墨子竟然比古希腊和欧洲早两千年就发现了“光线直线传播和小孔成像”？",
              tag: "《墨经》黑科技 · 绝学失传",
              story:
                "不仅如此，墨子还带着几百名会造云梯、连弩的墨家门徒专门帮弱小国家守城，曾用腰带当城墙、木片当器械与木匠祖师公输班（鲁班）连演九次攻防，不战逼退楚国！",
              factCheck:
                "正史考辨：《墨子·公输》与《墨经》均为确凿先秦典籍！《墨经》中“景倒，在午有端，与景长，说在端”精准阐释了小孔成像原理，还有关于力、惯性与圆形几何的严密定义——墨家堪称中国古代最具现代科学实验精神与侠义组织力的奇特学派，汉代以后可惜因不符合大一统专制需要而中绝，令人扼腕叹息。"
            }
          ]
        }
      ]
    },
    {
      id: "vol_cn_battles",
      volumeNumber: "战争",
      shortTitle: "著名战争",
      category: "theme",
      coverImage: "assets/images/cn_battles.jpg",
      volumeTitle: "著名战争与经典战役：改写三千年国运的铁血交锋",
      eraSpan: "公元前 1046 年 — 公元 1949 年",
      accentColor: "#a82820",
      intro:
        "从决定单次胜负的十大经典战役（牧野、长平、巨鹿、官渡、赤壁、淝水、虎牢关、鄱阳湖、萨尔浒），到横跨数年乃至数十年的历代超级战争（楚汉争霸、汉匈百年战争、安史之乱、宋金战争、靖难之役、明清鼎革、甲午与抗战）——一卷看透中国军事史大势。",
      chapters: [
        {
          id: "cn_battles",
          number: "第一章",
          title: "中国史十大经典战役复盘：长平、赤壁、淝水与萨尔浒的战术密码",
          subtitle: "每一场经典战役背后，都是决定数百年王朝更替的命运拐点",
          era: "公元前 1046 年 — 公元 1619 年",
          eraStart: -260,
          eraEnd: 1619,
          regionLabel: "长平 · 巨鹿 · 漠北 · 官渡 · 赤壁 · 淝水 · 虎牢关 · 鄱阳湖 · 萨尔浒",
          image: "assets/images/cn_battles.jpg",
          imageCaption: "关山烽火照古今：每一场惊心动魄的大决战，都在真实地形与人心向背之间改写了中国历史的流向。",
          accentColor: "#a82820",
          artifact: "sanguo_blade",
          artifactTitle: "历代决战兵刃与兵法竹简（3D 模型）",
          artifactDesc: "上兵伐谋，以正合、以奇胜——最顶级的战役往往胜在战前大势与关键一瞬的果敢决断。",
          mapConfig: {
            centerLonLat: [114.5, 34.5],
            zoomDist: 9.6,
            routes: [
              {
                name: "中国经典古战场纵贯线（萨尔浒→虎牢关/官渡/长平→淝水→赤壁→鄱阳湖）",
                color: 0xd95343,
                lonLats: [
                  [124.4, 41.9], [113.25, 34.82], [112.92, 35.8], [116.78, 32.57], [113.9, 29.87], [116.3, 29.2]
                ]
              }
            ],
            markers: [
              { name: "牧野（今河南新乡卫辉市 · 前1046周武王灭商）", lonLat: [114.06, 35.4], color: 0xe8bb66 },
              { name: "长平（今山西晋城高平市 · 前260白起合围歼灭40万赵军）", lonLat: [112.92, 35.8], color: 0xe8bb66 },
              { name: "巨鹿（今河北邢台平乡县 · 前207项羽破釜沉舟破秦）", lonLat: [115.03, 37.07], color: 0xd95343 },
              { name: "官渡（今河南郑州中牟县东北 · 200曹操夜袭乌巢破袁绍）", lonLat: [114.0, 34.72], color: 0x3fb381 },
              { name: "赤壁（今湖北咸宁赤壁市西北 · 208孙刘火攻定三国鼎立）", lonLat: [113.9, 29.87], color: 0xd95343 },
              { name: "淝水（今安徽淮南寿县东南 · 383东晋以8万破前秦80万）", lonLat: [116.78, 32.57], color: 0x4daac4 },
              { name: "虎牢关（今河南郑州荥阳市汜水镇 · 621李世民一战擒二王）", lonLat: [113.25, 34.82], color: 0x3fb381 },
              { name: "鄱阳湖（今江西九江都昌/康山一带 · 1363朱元璋火攻决胜陈友谅）", lonLat: [116.3, 29.2], color: 0xe8bb66 },
              { name: "萨尔浒（今辽宁抚顺大伙房水库东 · 1619努尔哈赤各个击破明军）", lonLat: [124.4, 41.9], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "中国史十大经典决战一览表（含现代精确地理位置）",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>战役与年代</th><th>对应今日地理位置</th><th>交战双方与统帅</th><th>战术绝杀密码</th><th>改写国运的结果</th></tr></thead><tbody><tr><td><strong>牧野之战</strong><br/>前1046</td><td><strong>河南省新乡市卫辉市</strong>（原汲县南郊牧野）</td><td>周联军（周武王·姜尚）vs 商朝</td><td>趁商主力东征奇袭朝歌，瓦解奴隶军心阵前倒戈</td><td>商亡周兴，开启800年礼乐时代</td></tr><tr><td><strong>长平之战</strong><br/>前260</td><td><strong>山西省晋城市高平市</strong>（长平关谷口）</td><td>秦国（白起）vs 赵国（廉颇/赵括）</td><td>反间换将 + 佯败诱敌 + 穿插分割绝粮46天合围</td><td>全歼赵军40余万，六国再无力抗秦</td></tr><tr><td><strong>巨鹿之战</strong><br/>前207</td><td><strong>河北省邢台市平乡县</strong>（古巨鹿城西南）</td><td>楚义军（项羽）vs 秦主力（章邯/王离）</td><td>破釜沉舟、绝境死战、九战击溃秦军主力</td><td>粉碎秦军脊梁，确立西楚霸权</td></tr><tr><td><strong>漠北之战</strong><br/>前119</td><td><strong>今蒙古国中部鄂尔浑河至肯特山</strong>（狼居胥山一带）</td><td>西汉（卫青·霍去病）vs 匈奴单于庭</td><td>远程大兵团奔袭 + 武刚车阵 + 封狼居胥</td><td>打通丝路，“漠南无王庭”</td></tr><tr><td><strong>官渡之战</strong><br/>200</td><td><strong>河南省郑州市中牟县东北</strong>（乌巢在今河南延津）</td><td>曹操（2万）vs 袁绍（10万）</td><td>以正合牵制正面，奇兵夜袭乌巢烧毁袁军粮仓</td><td>奠定曹操统一中国北方大局</td></tr><tr><td><strong>赤壁之战</strong><br/>208</td><td><strong>湖北省咸宁市赤壁市西北</strong>（长江南岸）</td><td>孙刘联军（周瑜·黄盖·诸葛亮）vs 曹操</td><td>利用瘟疫与铁索连舟弱点，诈降火攻顺风焚营</td><td>阻止北方速统，确立三国鼎立</td></tr><tr><td><strong>淝水之战</strong><br/>383</td><td><strong>安徽省淮南市寿县东南</strong>（八公山与淝水畔）</td><td>东晋（谢安·谢玄）vs 前秦（苻坚）</td><td>要求秦军后撤半渡，趁其多民族杂牌军失控崩盘</td><td>保住江南衣冠，开启南北朝对峙</td></tr><tr><td><strong>虎牢关之战</strong><br/>621</td><td><strong>河南省郑州市荥阳市汜水镇</strong></td><td>唐朝（李世民玄甲军）vs 窦建德/王世充</td><td>围城打援、凭险疲敌、玄甲精骑正午决战一战擒二王</td><td>彻底锁定大唐统一天下大势</td></tr><tr><td><strong>鄱阳湖之战</strong><br/>1363</td><td><strong>江西省九江市都昌县 / 上饶余干康山</strong>（鄱阳湖水域）</td><td>朱元璋（徐达·常遇春）vs 陈友谅</td><td>小船灵活火攻巨舰 + 扼守湖口绝敌粮道</td><td>朱元璋平定江南，奠定大明基业</td></tr><tr><td><strong>萨尔浒之战</strong><br/>1619</td><td><strong>辽宁省抚顺市东洲区大伙房水库一带</strong>（浑河与苏子河汇流处）</td><td>后金（努尔哈赤）vs 明朝四路大军（杨镐）</td><td>“凭尔几路来，我只一路去”集中优势兵力各个击破</td><td>明清辽东攻守彻底逆转</td></tr></tbody></table></div>",
                "复盘这十场经典战役，你会发现一条跨越三千年的铁律：<strong>几乎每一场以少胜多，核心都是“以正合，以奇胜”</strong>——正面顶住压力，把致命一击精准砸在对手最脆弱的粮草、渡口、联军缝隙或心理防线上！"
              ]
            }
          ],
          keyFacts: [
            { label: "以少胜多三巅峰", value: "官渡之战 · 赤壁之战 · 淝水之战" },
            { label: "战略歼灭双绝", value: "白起长平合围 · 努尔哈赤萨尔浒各个击破" },
            { label: "水战火攻经典", value: "赤壁之战（三国）· 鄱阳湖之战（明初）" }
          ],
          folklore: [
            {
              title: "战史冷知识：为什么历史上从官渡到萨尔浒，分兵多路合击往往反而被对手各个击破？",
              tag: "兵法规律 · 通讯瓶颈",
              story:
                "明朝万历四十七年（1619 年），杨镐把十余万大军分成四路同时进攻赫图阿拉，纸面上四面合围天衣无缝，结果五天之内被努尔哈赤逐一吃掉三路！",
              factCheck:
                "军事史剖析：在没有无线电的冷兵器时代，“分进合击”极易因地形风雪导致行军时间错位。当明军西路杜松贪功冒进率先抵达萨尔浒时，努尔哈赤精准抓住时间差，集中八旗全部六万主力先吃掉杜松，再转身全歼北路马林、南路刘綎——这是战争史上最经典的<strong>内线集中优势兵力各个击破</strong>教科书战例。"
            }
          ]
        },
        {
          id: "cn_major_wars",
          number: "第二章",
          title: "改变中华格局的十二场著名大战争：从楚汉争霸、汉匈百年战到明清鼎革与近代国战",
          subtitle: "超越单场战役的全局视角：看懂跨度数年至数十年的战略战争如何重塑中国版图与命运",
          era: "公元前 206 年 — 公元 1949 年",
          eraStart: -206,
          eraEnd: 1949,
          regionLabel: "关中 · 河西漠北 · 两京洛阳 · 淮河长江 · 辽东 · 沿海与全中国",
          image: "assets/images/cn_battles.jpg",
          imageCaption: "战争不只是刀剑碰撞，更是国力、财政、制度、地形与民心的终极总清算。",
          accentColor: "#8c241c",
          artifact: "tiger_tally",
          artifactTitle: "秦汉调兵青铜杜虎符",
          artifactDesc: "“甲兵之符，右在皇帝，左在阳陵”——历代大战背后皆是国家总动员能力与财政制度的终极考验。",
          mapConfig: {
            centerLonLat: [112.5, 35.0],
            zoomDist: 9.8,
            routes: [
              {
                name: "历代决定性大战争战略走廊（关中—中原—江南 / 漠北—燕云—辽东）",
                color: 0xd95343,
                lonLats: [
                  [108.94, 34.27], [112.45, 34.62], [114.35, 34.8], [118.8, 32.06], [116.4, 39.9], [123.43, 41.8]
                ]
              }
            ],
            markers: [
              { name: "鸿沟/垓下（前206—前202 楚汉战争）", lonLat: [117.32, 33.31], color: 0xe8bb66 },
              { name: "河西走廊/漠北（前133—前60 汉匈百年战争）", lonLat: [100.45, 38.93], color: 0x4daac4 },
              { name: "范阳→长安/睢阳（755—763 安史之乱）", lonLat: [115.65, 34.41], color: 0xd95343 },
              { name: "开封/襄阳/崖山（1125—1279 宋金与宋元战争）", lonLat: [112.14, 32.01], color: 0x3fb381 },
              { name: "山海关/扬州（1618—1662 明清鼎革战争）", lonLat: [119.75, 40.0], color: 0x7e5a8c },
              { name: "卢沟桥/台儿庄/武汉（1931—1945 抗日战争）", lonLat: [116.22, 39.85], color: 0xb82d24 }
            ]
          },
          sections: [
            {
              heading: "中国历史上最具深远影响的十二场著名大战争总览（含主要战区现代位置）",
              paragraphs: [
                "单场“战役”决定一次胜负，而持续数年乃至百年的“战争”则直接决定一个时代的兴亡与文明走向：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>著名战争与年代</th><th>主要战区（今日位置）</th><th>交战双方</th><th>决定性进程与关键转折</th><th>对中国历史的深远改变</th></tr></thead><tbody><tr><td><strong>秦灭六国统一战争</strong><br/>前230—前221</td><td><strong>河南·河北·湖北·山东·辽宁</strong>全境</td><td>秦国 vs 韩赵魏楚燕齐</td><td>十年连灭六国（王翦60万灭楚定乾坤）</td><td>终结五百年诸侯割据，缔造中国首个大一统中央集权帝国</td></tr><tr><td><strong>楚汉战争</strong><br/>前206—前202</td><td><strong>陕西宝鸡→河南荥阳→安徽蚌埠固镇</strong>（垓下）</td><td>刘邦（汉）vs 项羽（楚）</td><td>暗度陈仓、萧何关中供粮、韩信背水灭赵齐、垓下十面埋伏</td><td>确立四百年大汉帝国，“汉族、汉字、汉语”由此定型</td></tr><tr><td><strong>汉匈百年战争</strong><br/>前133—公元91</td><td><strong>甘肃河西走廊 · 内蒙古 · 蒙古国漠北</strong></td><td>两汉帝国 vs 匈奴单于庭</td><td>马邑之谋启幕 → 河西/漠北决战 → 窦宪燕然勒功</td><td>打通丝绸之路、西域纳入版图，北匈奴西迁间接撼动欧洲罗马</td></tr><tr><td><strong>八王之乱与五胡十六国混战</strong><br/>291—439</td><td><strong>河南洛阳 · 陕西西安 · 山西临汾 · 河北临漳</strong>（邺城）</td><td>西晋宗室 → 五胡 vs 东晋</td><td>永嘉之乱、衣冠南渡、淝水之战、北魏统一北方</td><td>推动江南第一次大开发与北方胡汉深度大融合</td></tr><tr><td><strong>安史之乱</strong><br/>755—763</td><td><strong>北京（范阳）→河南洛阳/商丘（睢阳）→陕西西安</strong></td><td>大唐 vs 安禄山/史思明叛军</td><td>渔阳鼙鼓、马嵬坡、睢阳死守、郭子仪李光弼收复两京</td><td>大唐由盛转衰、藩镇割据百五十年，经济重心加速南移</td></tr><tr><td><strong>宋辽、宋金与宋元战争</strong><br/>979—1279</td><td><strong>河北·河南开封·湖北襄阳·重庆合川·广东江门新会</strong>（崖山）</td><td>两宋 vs 辽 · 金 · 蒙古/元</td><td>雍熙北伐/澶渊之盟 → 靖康之变/岳飞北伐 → 襄阳血战38年与崖山海战</td><td>持续三百年的东亚陆海拉锯，最终由元朝结束三百多年南北分裂</td></tr><tr><td><strong>靖难之役</strong><br/>1399—1402</td><td><strong>北京（北平）→河北沧州/山东济南→江苏南京</strong></td><td>燕王朱棣 vs 建文帝朱允炆</td><td>朱棣以“清君侧”起兵北京，奇袭渡江攻克南京</td><td>明成祖迁都北京、派郑和下西洋、修《永乐大典》</td></tr><tr><td><strong>明清鼎革战争</strong><br/>1618—1662</td><td><strong>辽宁抚顺/锦州→河北秦皇岛（山海关）→江苏扬州/江南</strong></td><td>明朝/李自成/南明 vs 后金/大清</td><td>萨尔浒 → 松锦决战 → 甲申国变与山海关大战 → 南明抗清</td><td>满洲入主中原，清朝完成蒙藏疆台大整合，奠定现代中国版图轮廓</td></tr><tr><td><strong>鸦片战争与甲午战争</strong><br/>1840—1895</td><td><strong>广东虎门/浙江定海/南京 · 黄海大东沟/山东威海卫</strong></td><td>清朝 vs 英国 / 明治日本</td><td>《南京条约》五口通商；甲午黄海海战北洋水师覆没与《马关条约》</td><td>中国彻底卷入近代半殖民地危机，激起维新变法与辛亥革命救亡浪潮</td></tr><tr><td><strong>太平天国战争</strong><br/>1851—1864</td><td><strong>广西桂平（金田）→湖南湖北→江苏南京（天京）</strong></td><td>太平天国 vs 清廷（湘军/淮军）</td><td>金田起义、定都天京、天京事变、曾国藩湘军破南京</td><td>沉重动摇清廷八旗绿营根基，促成汉族督抚崛起与洋务运动</td></tr><tr><td><strong>中国人民抗日战争</strong><br/>1931—1945</td><td><strong>东北·北京卢沟桥·上海·山东台儿庄·武汉·湖南·敌后根据地</strong></td><td>全民族统一战线 vs 日本侵略者</td><td>九一八、七七事变、淞沪/台儿庄/武汉/百团大战/敌后抗战直至胜利</td><td>近代以来中国首次取得完全胜利的反侵略民族解放战争，光复台湾并确立联合国安理会常任理事国地位</td></tr><tr><td><strong>解放战争</strong><br/>1946—1949</td><td><strong>辽宁锦州沈阳（辽沈）·徐州宿州（淮海）·京津（平津）·长江</strong></td><td>中国共产党 vs 国民党当局</td><td>孟良崮扭转局势 → 辽沈、淮海、平津三大战役 → 渡江战役</td><td>结束百年战乱与割据，1949年中华人民共和国成立，开启现代中国新纪元</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "古代大一统三战", value: "秦灭六国 · 楚汉战争 · 明清鼎革" },
            { label: "文明转折两战", value: "汉匈百年战（开丝路）· 安史之乱（重心南移）" },
            { label: "近代涅槃国战", value: "十四年抗日战争（1931—1945）与解放战争" }
          ],
          folklore: [
            {
              title: "战史冷知识：为什么南宋在军事上常被说“弱”，却硬生生顶住了横扫欧亚的蒙古铁骑长达 45 年？",
              tag: "襄阳攻防 · 世界战史奇迹",
              story:
                "蒙古铁骑几年便灭金、横扫中亚与东欧，可打南宋竟然耗了整整四十五年（1234—1279），连蒙古大汗蒙哥都亲自战死在重庆合川钓鱼城下！",
              factCheck:
                "军事史剖析：南宋绝非软柿子！依托长江天堑与四川山城防御体系（余玠建钓鱼城等八柱山城）、世界最先进的水师战船与突火枪/震天雷早期火药兵器，加上孟珙、王坚、吕文焕与军民死守，单是一座<strong>襄阳樊城</strong>就顶了整整六年——直到忽必烈专门从波斯请来回回炮（配重投石机）并打造庞大水师，才最终攻克长江防线。"
            }
          ]
        }
      ]
    },
    {
      id: "vol_tang_poetry",
      volumeNumber: "唐诗",
      shortTitle: "唐诗气象",
      category: "theme",
      coverImage: "assets/images/tang_poetry.jpg",
      volumeTitle: "唐诗气象：初盛中晚四大时代与李杜王白的万里江山",
      eraSpan: "公元 618 年 — 公元 907 年（传世近五万首）",
      accentColor: "#c87a24",
      intro:
        "“大唐最伟大的遗产不是宫殿，而是刻在每个中国人骨血里的五万首唐诗。”从初唐四杰、盛唐山水边塞双峰、李白杜甫双子星，到中晚唐白居易与小李杜，一卷重温中华诗歌的绝顶高峰。",
      chapters: [
        {
          id: "tang_poetry",
          number: "专篇",
          title: "初盛中晚唐诗全景图：为什么只有大唐能诞生李白与杜甫？",
          subtitle: "从王勃“海内存知己”到李商隐“沧海月明珠有泪”，读懂三百年诗国兴衰",
          era: "公元 618 年 — 公元 907 年",
          eraStart: 712,
          eraEnd: 858,
          regionLabel: "长安 · 洛阳 · 武汉黄鹤楼 · 扬州 · 成都草堂",
          image: "assets/images/tang_poetry.jpg",
          imageCaption: "明月三峡与黄鹤孤帆：盛唐的胸襟、科举诗赋与驿道漫游，共同孕育了人类古典诗歌的巅峰。",
          accentColor: "#c87a24",
          artifact: "keju_brush",
          artifactTitle: "盛唐诗笺与文房紫毫笔（3D 模型）",
          artifactDesc: "唐代实行“以诗赋取士”，边塞将士、长安酒肆与江南歌女皆能传唱名篇，成就全民写诗的奇迹时代。",
          mapConfig: {
            centerLonLat: [112.0, 32.5],
            zoomDist: 9.0,
            routes: [
              { name: "唐诗黄金漫游线（成都→三峡→黄鹤楼→扬州→洛阳→长安）", color: 0xe8bb66, lonLats: [[104.06, 30.67], [111.3, 30.7], [114.3, 30.54], [119.4, 32.4], [112.45, 34.62], [108.95, 34.27]] }
            ],
            markers: [
              { name: "长安（盛唐诗坛心脏·大雁塔与曲江）", lonLat: [108.95, 34.27], color: 0xd95343 },
              { name: "洛阳（744年李白与杜甫世纪相遇）", lonLat: [112.45, 34.62], color: 0xe8bb66 },
              { name: "武汉黄鹤楼（崔颢压倒李白千古名楼）", lonLat: [114.3, 30.54], color: 0x4daac4 },
              { name: "成都杜甫草堂（诗圣安史乱后寓所）", lonLat: [104.03, 30.66], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "初唐 · 盛唐 · 中唐 · 晚唐：四大阶段与代表诗派全景表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>分期</th><th>时代风貌</th><th>核心诗人</th><th>不朽名句与艺术地位</th></tr></thead><tbody><tr><td><strong>初唐</strong><br/>618—712</td><td>扫清六朝靡丽，确立近体律诗格律</td><td><strong>初唐四杰（王杨卢骆）· 陈子昂 · 张若虚</strong></td><td>“海内存知己，天涯若比邻”；《春江花月夜》“孤篇压全唐”</td></tr><tr><td><strong>盛唐</strong><br/>713—765</td><td>国力极盛，豪情壮志与山水浪漫双峰并峙</td><td><strong>李白（诗仙）· 杜甫（诗圣）· 王维（诗佛）· 孟浩然 · 高适 · 岑参 · 王昌龄</strong></td><td>山水田园派 + 边塞诗派 + 李白飘逸浪漫、杜甫沉郁顿挫“诗史”</td></tr><tr><td><strong>中唐</strong><br/>766—835</td><td>安史之乱后转向社会关怀与奇险创新</td><td><strong>白居易 · 元稹 · 韩愈 · 柳宗元 · 刘禹锡 · 李贺（诗鬼）</strong></td><td>新乐府“文章合为时而著”；“沉舟侧畔千帆过，病树前头万木春”</td></tr><tr><td><strong>晚唐</strong><br/>836—907</td><td>帝国斜阳，深邃凄美、咏史怀古绝唱</td><td><strong>李商隐 · 杜牧（小李杜）· 温庭筠</strong></td><td>“身无彩凤双飞翼，心有灵犀一点通”；“一骑红尘妃子笑”</td></tr></tbody></table></div>",
                "唐诗之所以不可复制，是因为它集齐了三股神力：<strong>格律刚好成熟（五七言绝句律诗如交响乐般铿锵）+ 盛唐自信开放的胡汉大熔炉胸襟 + 科举以诗赋取士的制度激励</strong>。天宝三载（744 年）李白与杜甫在洛阳相遇同游，闻一多先生称之为“中国文学史上太阳与月亮的会面”。"
              ]
            }
          ],
          keyFacts: [
            { label: "诗国双绝", value: "李白（浪漫主义巅峰）· 杜甫（现实主义巅峰）" },
            { label: "传世总量", value: "《全唐诗》收录 2200 余位诗人近 49000 首诗" },
            { label: "盛唐两大诗派", value: "王孟山水田园派 · 高岑边塞雄浑派" }
          ],
          folklore: [
            {
              title: "文坛趣话：高傲如李白，登上黄鹤楼竟然真被崔颢一首诗震得摔笔不敢写？",
              tag: "唐诗佳话 · 真实文坛典故",
              story:
                "李白游武昌黄鹤楼诗兴大发，抬头看见墙上崔颢题写的“昔人已乘黄鹤去……日暮乡关何处是，烟波江上使人愁”，叹服道：“眼前有景道不得，崔颢题诗在上头！”遂搁笔离去，后来到南京凤凰台才写了首《登金陵凤凰台》暗中较劲！",
              factCheck:
                "正史考辨：这段佳话载于《唐才子传》等唐宋诗话，且对比《黄鹤楼》与《登金陵凤凰台》的句式格律，确实存在明显的呼应仿作关系——大诗人对绝妙好诗的坦荡钦佩，正是盛唐风雅的迷人写照。"
            }
          ]
        }
      ]
    },
    {
      id: "vol_song_ci",
      volumeNumber: "宋词",
      shortTitle: "宋词雅韵",
      category: "theme",
      coverImage: "assets/images/song_ci.jpg",
      volumeTitle: "宋词雅韵：婉约风流、豪放铁骑与两宋士大夫的深情世界",
      eraSpan: "公元 960 年 — 公元 1279 年（传世两万余首）",
      accentColor: "#2d7c70",
      intro:
        "如果唐诗是少年纵马的青春高歌，宋词便是中年凭栏的千回百转。从柳永“凡有井水处皆歌柳词”，到苏轼大江东去、李清照凄凄惨惨、辛弃疾醉里挑灯看剑——一卷读透宋词的音乐灵魂。",
      chapters: [
        {
          id: "song_ci",
          number: "专篇",
          title: "婉约派与豪放派双绝：苏轼、辛弃疾、李清照如何把流行歌词写成千古经典？",
          subtitle: "为什么说宋词就是大宋的“排行榜流行音乐”，而苏轼彻底打破了词的边界？",
          era: "公元 960 年 — 公元 1279 年",
          eraStart: 1030,
          eraEnd: 1207,
          regionLabel: "开封 · 杭州西湖 · 黄州赤壁 · 济南 · 镇江北固亭",
          image: "assets/images/song_ci.jpg",
          imageCaption: "杨柳岸晓风残月，大江东去浪淘尽：长短错落的词牌，盛下了宋人最细腻的儿女情长与最悲壮的家国肝胆。",
          accentColor: "#2d7c70",
          artifact: "tang_lute",
          artifactTitle: "宋代丝竹琵琶与酒盏意象（3D 模型）",
          artifactDesc: "宋词原本全部配乐歌唱（称“倚声填词”），《水调歌头》《念奴娇》《满江红》最初都是流行曲牌名。",
          mapConfig: {
            centerLonLat: [116.5, 31.8],
            zoomDist: 8.6,
            routes: [
              { name: "宋词大师行迹（开封汴京→黄州苏轼赤壁→镇江辛弃疾北固亭→杭州西湖）", color: 0x3fb381, lonLats: [[114.35, 34.8], [114.87, 30.45], [119.45, 32.2], [120.15, 30.28]] }
            ],
            markers: [
              { name: "黄州（1082苏轼写就《念奴娇·赤壁怀古》）", lonLat: [114.87, 30.45], color: 0xe8bb66 },
              { name: "镇江北固亭（辛弃疾登临叹“千古江山”）", lonLat: [119.45, 32.2], color: 0xd95343 },
              { name: "杭州西湖（柳永·苏轼·李清照晚年词韵之地）", lonLat: [120.15, 30.28], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "婉约与豪放双璧：两宋词坛群星全谱",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>流派</th><th>核心词人</th><th>代表绝唱</th><th>词史突破贡献</th></tr></thead><tbody><tr><td><strong>北宋婉约派</strong></td><td><strong>晏殊 · 欧阳修 · 柳永 · 秦观 · 周邦彦</strong></td><td>“无可奈何花落去”·“今宵酒醒何处？杨柳岸，晓风残月”</td><td>柳永把小令拓展为慢词长调，写尽市民都市繁华与羁旅离愁</td></tr><tr><td><strong>千古第一才女</strong></td><td><strong>李清照</strong></td><td>“知否，知否？应是绿肥红瘦”·“寻寻觅觅，冷冷清清”</td><td>提出词“别是一家”，以靖康南渡为界前后词风由明丽化为沉痛绝唱</td></tr><tr><td><strong>豪放派开山</strong></td><td><strong>苏轼（苏东坡）</strong></td><td>“大江东去，浪淘尽”·“但愿人长久，千里共婵娟”</td><td><strong>“以诗为词”</strong>，打破词只能写儿女柔情的禁忌，万事万物皆可入词</td></tr><tr><td><strong>南宋爱国豪放</strong></td><td><strong>辛弃疾 · 陆游 · 岳飞</strong></td><td>“醉里挑灯看剑”·“怒发冲冠”·“众里寻他千百度”</td><td>辛弃疾“词中之龙”，把抗金收复失地的铁血孤愤推至宋词最高潮</td></tr></tbody></table></div>",
                "唐诗讲究整齐对称，宋词则因配合燕乐歌唱而长短参差（如《水调歌头》《青玉案》《声声慢》）。正因为<strong>苏轼</strong>在被贬黄州时用一支豪笔打破“词为艳科”的枷锁，再经南宋<strong>辛弃疾</strong>以沙场战将身份横刀赋词，宋词才真正成长为与唐诗并肩的中华文学双峰。"
              ]
            }
          ],
          keyFacts: [
            { label: "四大顶峰词人", value: "苏轼 · 辛弃疾（苏辛豪放）· 柳永 · 李清照（婉约）" },
            { label: "传世规模", value: "《全宋词》收录 1330 余家约 20000 首词" },
            { label: "绝妙比喻", value: "柳永词如“十七八女郎执红牙板”，苏轼词如“关西大汉执铜琵琶铁绰板”" }
          ],
          folklore: [
            {
              title: "词坛毒舌：才女李清照写《词论》点评整个北宋词坛，竟然连苏轼、欧阳修都被她“怼”了一遍？",
              tag: "真实文论 · 词坛第一毒舌",
              story:
                "李清照在《词论》里犀利开炮：嫌柳永“词语尘下”，笑苏轼不懂音律写的词“皆句读不葺之诗尔”（就是长短不齐的诗），连王安石、曾巩也被她调侃“读之令人绝倒”！",
              factCheck:
                "正史考辨：《词论》确为李清照传世名篇！她的批评其实代表了极其专业的“音律派”立场——宋词本是用来唱的，苏轼只顾抒情豪放却常常不顾曲调平仄是否好唱。这场“重音律婉约”还是“重思想豪放”的争鸣，恰恰证明了宋代文坛极高的审美自觉。"
            }
          ]
        }
      ]
    },
    {
      id: "vol_yuan_qu",
      volumeNumber: "元曲",
      shortTitle: "元曲传奇",
      category: "theme",
      coverImage: "assets/images/yuan_qu.jpg",
      volumeTitle: "元曲传奇：关汉卿、窦娥冤与勾栏瓦舍里的中国戏曲黄金时代",
      eraSpan: "公元 1271 年 — 公元 1368 年",
      accentColor: "#9c4b2c",
      intro:
        "当元朝一度停办科举，怀才不遇的文人跌落市井勾栏瓦舍，却与民间艺人碰撞出惊世骇俗的艺术核爆——关汉卿、王实甫、马致远联手把中国戏曲推向比肩莎士比亚的世界高度！",
      chapters: [
        {
          id: "yuan_qu",
          number: "专篇",
          title: "元曲四大家与《西厢记》：中国戏曲如何在大都勾栏瓦舍里迎来巅峰？",
          subtitle: "从“六月飞雪”窦娥冤、“枯藤老树昏鸦”到“愿天下有情人终成眷属”",
          era: "公元 1271 年 — 公元 1368 年",
          eraStart: 1271,
          eraEnd: 1368,
          regionLabel: "元大都（北京）· 平阳（山西临汾）· 杭州",
          image: "assets/images/yuan_qu.jpg",
          imageCaption: "勾栏灯火映戏台：元杂剧融唱念做打于一体，让底层百姓的悲欢与反抗响彻古今舞台。",
          accentColor: "#9c4b2c",
          artifact: "paiza_tablet",
          artifactTitle: "元代戏曲醒木与大都牌符意象（3D 模型）",
          artifactDesc: "元曲包含“散曲”（清唱小令）与“杂剧”（四折一楔子的成熟歌剧剧本），奠定后世京剧昆曲之源。",
          mapConfig: {
            centerLonLat: [115.5, 35.5],
            zoomDist: 8.8,
            routes: [
              { name: "元杂剧南北传播轴（元大都北京→山西平阳戏台中心→杭州南方戏曲重镇）", color: 0xd95343, lonLats: [[116.4, 39.9], [111.51, 36.08], [114.35, 34.8], [120.15, 30.28]] }
            ],
            markers: [
              { name: "元大都（北京·关汉卿与元曲创作心脏）", lonLat: [116.4, 39.9], color: 0xd95343 },
              { name: "平阳/临汾（元代最大戏曲刻书与古戏台之乡）", lonLat: [111.51, 36.08], color: 0xe8bb66 },
              { name: "杭州（元末南戏《琵琶记》兴盛中心）", lonLat: [120.15, 30.28], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "元曲四大家与《西厢记》：比肩莎士比亚的东方戏剧高峰",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>名家</th><th>称号与地位</th><th>传世巅峰名作</th><th>艺术魅力与名句</th></tr></thead><tbody><tr><td><strong>关汉卿</strong></td><td>“曲圣” · 中国戏剧之父</td><td><strong>《窦娥冤》《救风尘》《单刀会》</strong></td><td>一生写剧 60 余部，专写底层女性反抗压迫；“地也，你不分好歹何为地！天也，你错勘贤愚枉做天！”</td></tr><tr><td><strong>王实甫</strong></td><td>古典爱情剧绝顶大师</td><td><strong>《西厢记》</strong></td><td>“愿普天下有情的都成了眷属”，打破礼教枷锁，红娘形象家喻户晓</td></tr><tr><td><strong>马致远</strong></td><td>“曲状元” · 散曲之祖</td><td><strong>《汉宫秋》《天净沙·秋思》</strong></td><td>仅 28 字“枯藤老树昏鸦，小桥流水人家……断肠人在天涯”被誉为“秋思之祖”</td></tr><tr><td><strong>白朴 / 郑光祖</strong></td><td>元曲四大家并列双星</td><td><strong>《梧桐雨》《倩女离魂》</strong></td><td>白朴写唐明皇杨贵妃悲剧幽怨动人，郑光祖写灵魂出窍追爱浪漫奇绝</td></tr><tr><td><strong>纪君祥</strong></td><td>最早走向欧洲的中国悲剧家</td><td><strong>《赵氏孤儿》</strong></td><td>18 世纪被译介到法国，大文豪伏尔泰惊叹不已并亲手改编为《中国孤儿》轰动巴黎！</td></tr></tbody></table></div>",
                "为什么元朝短短九十八年，戏曲却突然爆发？因为元初停办科举数十年，大批满腹才华的汉族知识分子断了仕途，转而一头扎进大都与平阳热闹的商业娱乐场“<strong>勾栏瓦舍</strong>”写剧本谋生——顶级文人的文字功力与底层市民鲜活泼辣的口语一碰撞，就诞生了通俗辛辣、荡气回肠的元曲传奇！"
              ]
            }
          ],
          keyFacts: [
            { label: "元曲四大家", value: "关汉卿 · 白朴 · 马致远 · 郑光祖（另加王实甫）" },
            { label: "世界影响力", value: "纪君祥《赵氏孤儿》18世纪轰动欧洲并被伏尔泰改编" },
            { label: "艺术双体", value: "元杂剧（四折一楔子剧本）+ 散曲（小令/套数）" }
          ],
          folklore: [
            {
              title: "硬核人设：关汉卿自称是“蒸不烂、煮不熟、捶不匾、炒不爆、响珰珰一粒铜豌豆”？",
              tag: "《不伏老》 · 绝世文人骨气",
              story:
                "关汉卿不仅自己写剧本，还经常亲自涂脂抹粉登台演戏，在散曲《一枝花·不伏老》里傲气宣言：就算权贵把我的腿打折、牙敲落，只要老天不收我，我就照样唱曲写戏针砭时弊！",
              factCheck:
                "正史考辨：这首《南吕·一枝花·不伏老》确为关汉卿亲笔传世名篇！正是这种不向强权弯腰、深入民间与贩夫走卒和戏子为伍的“铜豌豆”精神，才让《窦娥冤》穿越七百年依然掷地有声、直击人心。"
            }
          ]
        }
      ]
    },

    // === 中国古今地名对照 ===
    {
      id: "vol_placenames",
      volumeNumber: "地名",
      shortTitle: "古今地名对照",
      category: "theme",
      coverImage: "assets/images/cn_placenames.jpg",
      volumeTitle: "古今地名对照：千年古都、地理大区与诗词关隘全解",
      eraSpan: "先秦两汉 — 现当代中国",
      accentColor: "#2f746c",
      intro:
        "读史读诗最怕“不知身在何处”——长安、金陵、汴梁、临安、晋阳、邺城、陈仓、江东、关中、河西走廊、龟兹、碎叶今天究竟是哪座城市？一卷打通中国五千年古今地名与地理方位密码。",
      chapters: [
        {
          id: "cn_placenames_cities",
          number: "第一章",
          title: "历代古都名城与地理大区：读懂中国史必须认清的古今地名",
          subtitle: "从长安、金陵、幽州到“山南水北为阳”——一表对照中国核心名城与地理板块",
          era: "先秦 — 现代",
          eraStart: -1046,
          eraEnd: 2026,
          regionLabel: "长安（西安）· 洛阳 · 金陵（南京）· 幽州（北京）· 汴梁（开封）· 临安（杭州）",
          image: "assets/images/cn_placenames.jpg",
          imageCaption: "山河依旧，城名几度变迁：对照古今地名，历史书与古诗词里的山川格局瞬间在现代地图上鲜活起来。",
          accentColor: "#2f746c",
          artifact: "official_jade",
          artifactTitle: "古代舆图与地理印信意象（3D 交互模型）",
          artifactDesc: "“山南水北为阳，山北水南为阴”——中国地名藏着最精准的山水方位密码。",
          mapConfig: {
            centerLonLat: [113.5, 34.2],
            zoomDist: 9.2,
            routes: [
              {
                name: "中国核心古都地理走廊（长安—洛阳—开封—北京 / 南京—杭州）",
                color: 0x3fb381,
                lonLats: [
                  [108.94, 34.27], [112.45, 34.62], [114.35, 34.8], [116.4, 39.9]
                ]
              }
            ],
            markers: [
              { name: "长安 / 镐京 / 京兆 → 今陕西西安", lonLat: [108.94, 34.27], color: 0xd95343 },
              { name: "洛邑 / 东都 / 神都 → 今河南洛阳", lonLat: [112.45, 34.62], color: 0xe8bb66 },
              { name: "汴梁 / 东京 / 大梁 → 今河南开封", lonLat: [114.35, 34.8], color: 0x3d8575 },
              { name: "幽州 / 燕京 / 大都 / 顺天 → 今北京", lonLat: [116.4, 39.9], color: 0xb82d24 },
              { name: "金陵 / 建康 / 应天 / 江宁 → 今江苏南京", lonLat: [118.8, 32.06], color: 0x4daac4 },
              { name: "临安 / 钱塘 / 钱唐 → 今浙江杭州", lonLat: [120.15, 30.28], color: 0x3fb381 },
              { name: "晋阳 / 并州 → 今山西太原", lonLat: [112.55, 37.87], color: 0x9c7244 },
              { name: "益州 / 锦官城 → 今四川成都", lonLat: [104.06, 30.67], color: 0xd48828 }
            ]
          },
          sections: [
            {
              heading: "历代古都与高频历史名城古今对照总表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>古代常见地名</th><th>现代对应城市 / 地区</th><th>历史地位与典故提示</th></tr></thead><tbody><tr><td><strong>镐京 / 长安 / 大兴 / 京兆 / 奉元</strong></td><td><strong>陕西 · 西安</strong></td><td>西周、西汉、隋、唐等十三朝古都（秦都<strong>咸阳</strong>在今西安西北渭河北岸）</td></tr><tr><td><strong>洛邑 / 雒阳 / 东都 / 神都 / 西京</strong></td><td><strong>河南 · 洛阳</strong></td><td>东周、东汉、曹魏、西晋、北魏、武周都城，“天下之中”</td></tr><tr><td><strong>大梁 / 汴州 / 汴梁 / 东京</strong></td><td><strong>河南 · 开封</strong></td><td>战国魏都、五代后梁晋汉周及<strong>北宋</strong>国都（《清明上河图》）</td></tr><tr><td><strong>蓟 / 幽州 / 燕京 / 南京(辽) / 中都(金) / 大都(元) / 顺天</strong></td><td><strong>北京</strong></td><td>战国燕都，辽金元明清八百余年北方核心都城</td></tr><tr><td><strong>金陵 / 秣陵 / 建业 / 建康 / 江宁 / 应天</strong></td><td><strong>江苏 · 南京</strong></td><td>东吴、东晋、南朝宋齐梁陈、南唐与明初<strong>六朝十代古都</strong></td></tr><tr><td><strong>钱塘 / 余杭 / 临安</strong></td><td><strong>浙江 · 杭州</strong></td><td>吴越国与<strong>南宋</strong>行在都城，“暖风熏得游人醉，直把杭州作汴州”</td></tr><tr><td><strong>姑苏 / 吴郡 / 平江</strong></td><td><strong>江苏 · 苏州</strong></td><td>春秋吴国都城，“姑苏城外寒山寺”</td></tr><tr><td><strong>广陵 / 维扬 / 江都</strong></td><td><strong>江苏 · 扬州</strong></td><td>汉代吴国、隋炀帝离宫、唐宋大运河首富都市，“烟花三月下扬州”</td></tr><tr><td><strong>晋阳 / 并州 / 龙城</strong></td><td><strong>山西 · 太原</strong></td><td>战国赵起家地、李渊父子起兵太原、北汉国都</td></tr><tr><td><strong>邺城</strong></td><td><strong>河北邯郸临漳县 / 河南安阳北</strong></td><td>曹操魏王都城、后赵/冉魏/前燕/东魏/北齐<strong>六朝古都</strong>，建安文学摇篮</td></tr><tr><td><strong>益州 / 蜀郡 / 锦官城</strong></td><td><strong>四川 · 成都</strong></td><td>古蜀、蜀汉、前蜀后蜀都城，“晓看红湿处，花重锦官城”</td></tr><tr><td><strong>江夏 / 鄂州 / 武昌(古)</strong></td><td><strong>湖北 · 武汉</strong></td><td>长江中游枢纽，黄鹤楼所在地（注：古武昌最早指今湖北鄂州，元明以后移指今武汉武昌）</td></tr><tr><td><strong>番禺 / 广州</strong></td><td><strong>广东 · 广州</strong></td><td>秦代南海郡治、南越国都城、唐宋海上丝绸之路第一大港</td></tr><tr><td><strong>刺桐 / 温陵</strong></td><td><strong>福建 · 泉州</strong></td><td>宋元世界第一大东方贸易港，马可·波罗笔下的 Zaytun</td></tr><tr><td><strong>盛京 / 奉天</strong></td><td><strong>辽宁 · 沈阳</strong></td><td>后金与清入关前国都，清初留都</td></tr><tr><td><strong>会稽 / 越州</strong></td><td><strong>浙江 · 绍兴</strong></td><td>越王勾践卧薪尝胆、王羲之《兰亭集序》曲水流觞之地</td></tr><tr><td><strong>洪都 / 豫章</strong></td><td><strong>江西 · 南昌</strong></td><td>“豫章故郡，洪都新府”（王勃《滕王阁序》）</td></tr><tr><td><strong>潭州 / 长沙国</strong></td><td><strong>湖南 · 长沙</strong></td><td>汉初长沙国、马王堆汉墓、岳麓书院所在地</td></tr><tr><td><strong>陈仓</strong></td><td><strong>陕西 · 宝鸡</strong></td><td>韩信“明修栈道，暗度陈仓”所在，关中通往汉中的咽喉</td></tr><tr><td><strong>庐州</strong></td><td><strong>安徽 · 合肥</strong></td><td>三国逍遥津古战场、包拯故里（“合肥”之名其实汉代就有，隋唐以后常称庐州）</td></tr><tr><td><strong>徽州 / 歙州 / 新安</strong></td><td><strong>安徽 · 黄山市及江西婺源</strong></td><td>徽商、徽菜、徽剧与新安理学发源地</td></tr><tr><td><strong>琅琊 / 兰陵</strong></td><td><strong>山东 · 临沂（兰陵今属临沂兰陵县）</strong></td><td>诸葛亮与王羲之祖籍（琅琊临沂）、荀子与兰陵王封地</td></tr><tr><td><strong>谯郡 / 亳州</strong></td><td><strong>安徽 · 亳州</strong></td><td>曹操与神医华佗故里，建安风骨源头</td></tr><tr><td><strong>汝南 / 蔡州</strong></td><td><strong>河南 · 驻马店（汝南/上蔡一带）</strong></td><td>东汉名门袁绍故里、唐代李愬雪夜入蔡州之地</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "读史必懂的地理大区与“阴阳”命名密码",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>历史地理大区</th><th>现代地理范围</th><th>历史含义与常见误区</th></tr></thead><tbody><tr><td><strong>关中 / 关内</strong></td><td>陕西中部渭河平原（西安、咸阳、宝鸡、渭南）</td><td>东有函谷关/潼关、南有武关、西有散关、北有萧关，故称“四塞之地”，周秦汉唐龙兴根基</td></tr><tr><td><strong>山东（古代）</strong></td><td><strong>崤山（函谷关）以东的广大中原地区</strong>（今河南、山东、河北、山西等）</td><td>⚠️ 秦汉说“山东六国”“山东豪俊”<strong>不是今天的山东省</strong>，而是指崤山/华山以东！</td></tr><tr><td><strong>河西 / 河西走廊</strong></td><td>甘肃黄河以西（武威凉州、张掖甘州、酒泉肃州、敦煌沙州）</td><td>丝绸之路唯一陆上咽喉，汉武帝霍去病置“河西四郡”</td></tr><tr><td><strong>河套</strong></td><td>内蒙古与宁夏黄河“几”字形大拐弯（含前套呼包、后套巴彦淖尔、西套银川）</td><td>“黄河百害，唯富一套”，农牧必争的黄金粮仓</td></tr><tr><td><strong>河东 / 山西</strong></td><td>黄河东岸的今<strong>山西省南部</strong>（运城、临汾一带）</td><td>晋文公、关羽、卫青霍去病、柳宗元皆出身“河东”</td></tr><tr><td><strong>江东 / 江左 / 江南</strong></td><td>长江下游芜湖—南京以下<strong>南岸及太湖流域</strong>（苏南、皖南、上海、浙北）</td><td>长江在九江至南京段呈西南向东北流，故称南岸为“江东”；古人坐北朝南看地图，东在左，故江东又称<strong>江左</strong>（东晋/南朝称江左）</td></tr><tr><td><strong>江表 / 淮右</strong></td><td>江表=长江以南（同江南）；淮右=淮河以西（今安徽北部与豫东）</td><td>北方政权称江南为“江表”（长江之外）</td></tr><tr><td><strong>中原 / 河洛 / 中州</strong></td><td>以今<strong>河南</strong>为核心，辐射晋南、冀南、鲁西、皖北、关中</td><td>“得中原者得天下”的核心农耕平原</td></tr><tr><td><strong>巴蜀 / 天府</strong></td><td>今<strong>四川盆地与重庆</strong>（西为蜀/成都，东为巴/重庆）</td><td>四面环山易守难攻，屡成乱世战略大后方</td></tr><tr><td><strong>关东 / 关外（明清）</strong></td><td><strong>山海关以东</strong>的东北三省（辽宁、吉林、黑龙江）</td><td>⚠️ 秦汉“关东”指函谷关以东；<strong>明清以后“关东/关外”指山海关以东的东北</strong>（如“闯关东”）</td></tr><tr><td><strong>岭南 / 百越</strong></td><td>五岭（南岭）以南的今<strong>广东、广西、海南</strong></td><td>秦始皇开灵渠平定岭南，置南海、桂林、象郡</td></tr><tr><td><strong>西域 / 漠北 / 漠南</strong></td><td>西域=玉门关阳关以西（今<strong>新疆及中亚</strong>）；漠南=内蒙古；漠北=蒙古国</td><td>“漠”指横亘蒙古高原中部的戈壁大沙漠</td></tr></tbody></table></div>",
                "<strong>顺口溜记牢“阴阳”地名：</strong>中国古代以阳光照射方向命名城市——<strong>“山南水北为阳，山北水南为阴”</strong>！例如：<strong>洛阳</strong>在洛水之北，<strong>咸阳</strong>在九嵕山之南、渭水之北（山水俱阳，故名“咸阳”），<strong>衡阳</strong>在衡山之南，<strong>江阴</strong>在长江之南，<strong>淮阴</strong>在淮河之南，<strong>华阴</strong>在华山之北。掌握这一条，看地名就能直接判断城池与山水的位置！"
              ]
            }
          ],
          keyFacts: [
            { label: "最大易混坑", value: "秦汉“山东”=崤山以东中原；明清“关东”=山海关外东北" },
            { label: "山水方位密码", value: "山南水北为阳（洛阳/衡阳）· 山北水南为阴（江阴/华阴）" },
            { label: "江东与江左", value: "同一概念：长江芜湖—南京段下游南岸（古人面南东为左）" }
          ],
          folklore: [
            {
              title: "趣味热议：哪些历史名城“改名之后”让现代人最觉惋惜？",
              tag: "地名演变 · 文化趣谈",
              story:
                "网上常流传一张“改名最让人意难平的城市榜”：长安变西安、徽州变黄山、兰陵变苍山（后已于2014年复名兰陵县！）、庐州变合肥、汝南变驻马店、陈仓变宝鸡、大都变北京、夷陵变宜昌。",
              factCheck:
                "历史考辨：其实很多“现代名”同样极具古意！比如<strong>西安</strong>定名于明太祖洪武二年（1369年，寓意“安定西北”），已有 650 多年历史；<strong>合肥</strong>早在西汉就已设县（因东淝河与南淝河在此汇合），历史甚至比“庐州”更古老；而<strong>兰陵</strong>确实在 2014 年正式恢复了千年古县名，<strong>荆州、襄阳</strong>也先后恢复了响当当的历史大名。"
            }
          ]
        },
        {
          id: "cn_placenames_passes",
          number: "第二章",
          title: "边关要隘、古战场与西域丝路：诗词兵法里的古今坐标",
          subtitle: "玉门关、雁门关、函谷关、长平、赤壁、淝水、龟兹、碎叶城今天都在哪？",
          era: "战国 — 明清",
          eraStart: -475,
          eraEnd: 1912,
          regionLabel: "函谷关 · 雁门关 · 阳关玉门关 · 龟兹（库车）· 碎叶（吉尔吉斯斯坦）",
          image: "assets/images/cn_placenames.jpg",
          imageCaption: "“羌笛何须怨杨柳，春风不度玉门关”——把诗词名句和经典战场的古地名精准钉在今天的高德行政区划地图上。",
          accentColor: "#9c5624",
          artifact: "tiger_tally",
          artifactTitle: "古代边关兵符（3D 交互模型）",
          artifactDesc: "调动天下兵马守御雄关险隘的青铜虎符，见证了千年关山铁马。",
          mapConfig: {
            centerLonLat: [105.0, 36.8],
            zoomDist: 9.8,
            routes: [
              {
                name: "丝路雄关线（函谷关—潼关—嘉峪关—玉门关—高昌—龟兹—疏勒）",
                color: 0xe8bb66,
                lonLats: [
                  [110.92, 34.64], [110.24, 34.61], [98.21, 39.8], [93.86, 40.35], [89.53, 42.85], [82.96, 41.72], [75.99, 39.47]
                ]
              }
            ],
            markers: [
              { name: "函谷关 → 今河南灵宝市", lonLat: [110.92, 34.64], color: 0xd95343 },
              { name: "潼关 → 今陕西渭南潼关县", lonLat: [110.24, 34.61], color: 0xe8bb66 },
              { name: "雁门关 → 今山西忻州代县", lonLat: [112.87, 39.19], color: 0xb82d24 },
              { name: "玉门关 / 阳关 → 今甘肃敦煌市西北/西南", lonLat: [93.86, 40.35], color: 0x3fb381 },
              { name: "龟兹（安西都护府）→ 今新疆阿克苏库车市", lonLat: [82.96, 41.72], color: 0x4daac4 },
              { name: "疏勒 → 今新疆喀什市", lonLat: [75.99, 39.47], color: 0x7e5a8c },
              { name: "碎叶城（李白出生地）→ 今吉尔吉斯斯坦托克马克附近", lonLat: [75.2, 42.8], color: 0xd48828 }
            ]
          },
          sections: [
            {
              heading: "天下雄关与著名古战场古今对照表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>古代雄关 / 战场</th><th>现代准确位置</th><th>关联历史名战与千古名句</th></tr></thead><tbody><tr><td><strong>函谷关</strong></td><td><strong>河南三门峡 · 灵宝市</strong>（汉新关在洛阳新安）</td><td>“一夫当关，万夫莫开”，秦国阻挡六国合纵东出的铁闸、老子出关著《道德经》</td></tr><tr><td><strong>潼关</strong></td><td><strong>陕西渭南 · 潼关县</strong>（陕晋豫三省交界）</td><td>东汉末年起取代函谷关成为关中东大门；安史之乱哥舒翰兵败潼关</td></tr><tr><td><strong>剑门关</strong></td><td><strong>四川广元 · 剑阁县</strong></td><td>诸葛亮修栈道设关、姜维拒钟会，“剑阁峥嵘而崔嵬”</td></tr><tr><td><strong>虎牢关（汜水关）</strong></td><td><strong>河南郑州 · 荥阳市汜水镇</strong></td><td>李世民大破窦建德定中原；《三国演义》三英战吕布舞台</td></tr><tr><td><strong>雁门关 / 偏头关 / 宁武关</strong></td><td><strong>山西忻州（代县/偏关/宁武）</strong></td><td>“外三关”，战国李牧、汉李广、宋杨业死守的山西北大门，“黑云压城城欲摧”</td></tr><tr><td><strong>居庸关 / 紫荆关 / 倒马关</strong></td><td><strong>北京昌平 / 河北保定（易县/唐县）</strong></td><td>拱卫京师的“内三关”，燕云十六州南下中原必经之路</td></tr><tr><td><strong>山海关</strong></td><td><strong>河北秦皇岛 · 山海关区</strong></td><td>明长城东端“天下第一关”，1644年吴三桂引清兵入关处</td></tr><tr><td><strong>嘉峪关 / 阳关 / 玉门关</strong></td><td><strong>甘肃嘉峪关市 / 甘肃敦煌市</strong></td><td>嘉峪关为明长城西端；阳关与玉门关为汉唐通往西域的南北两道门户</td></tr><tr><td><strong>长平 / 牧野 / 巨鹿 / 垓下</strong></td><td><strong>山西高平 / 河南新乡卫辉 / 河北邢台平乡 / 安徽蚌埠固镇</strong></td><td>先秦秦汉四大决定国运的旷世大决战</td></tr><tr><td><strong>官渡 / 赤壁 / 街亭 / 五丈原</strong></td><td><strong>河南郑州中牟 / 湖北咸宁赤壁 / 甘肃天水秦安 / 陕西宝鸡岐山</strong></td><td>三国从曹操统一北方到诸葛亮秋风陨落的四大坐标</td></tr><tr><td><strong>淝水 / 澶渊 / 郾城 / 崖山</strong></td><td><strong>安徽淮南寿县 / 河南濮阳 / 河南漯河郾城 / 广东江门新会</strong></td><td>东晋保江南、宋辽百年和约、岳飞大破铁浮屠、南宋最后海战</td></tr><tr><td><strong>土木堡 / 萨尔浒</strong></td><td><strong>河北张家口怀来县 / 辽宁抚顺浑河东</strong></td><td>明朝由盛转衰（1449）与明清辽东易势（1619）的转折战场</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "西域丝路与边疆古地名古今对照表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>古代西域 / 边疆地名</th><th>现代准确位置</th><th>历史亮点与记忆点</th></tr></thead><tbody><tr><td><strong>龟兹（qiū cí）</strong></td><td><strong>新疆阿克苏 · 库车市</strong></td><td>西域乐舞圣地、鸠摩罗什故乡、唐代<strong>安西大都护府</strong>长期治所</td></tr><tr><td><strong>高昌 / 西州 / 交河</strong></td><td><strong>新疆 · 吐鲁番市</strong></td><td>唐太宗平高昌置西州，火焰山畔千年土城遗址至今犹存</td></tr><tr><td><strong>疏勒</strong></td><td><strong>新疆 · 喀什市</strong></td><td>帕米尔高原东麓重镇，班超经营西域大本营、安西四镇之一</td></tr><tr><td><strong>于阗（yú tián）</strong></td><td><strong>新疆 · 和田地区</strong></td><td>和田美玉原产地，古代丝路南道佛教王国、安西四镇之一</td></tr><tr><td><strong>楼兰 / 鄯善</strong></td><td><strong>新疆巴音郭楞 · 若羌县罗布泊西岸</strong></td><td>“不破楼兰终不还”，汉代扼守丝路咽喉的神秘绿洲古国</td></tr><tr><td><strong>北庭 / 庭州</strong></td><td><strong>新疆昌吉 · 吉木萨尔县</strong></td><td>武则天设立的<strong>北庭大都护府</strong>，统管天山以北至巴尔喀什湖广大草原</td></tr><tr><td><strong>碎叶城</strong></td><td><strong>今吉尔吉斯斯坦 · 托克马克附近</strong></td><td>唐代安西四镇最西端重镇，诗仙<strong>李白</strong>的出生地！</td></tr><tr><td><strong>逻些（luó xiē）</strong></td><td><strong>西藏 · 拉萨</strong></td><td>吐蕃赞普松赞干布定都之地，文成公主入藏终点</td></tr><tr><td><strong>兴庆府 / 中兴府</strong></td><td><strong>宁夏 · 银川市</strong></td><td>党项西夏王朝都城，“塞上江南”核心</td></tr><tr><td><strong>上京临潢府 / 会宁府</strong></td><td><strong>内蒙古赤峰巴林左旗 / 黑龙江哈尔滨阿城区</strong></td><td>分别为契丹大辽与女真大金的龙兴开国都城</td></tr><tr><td><strong>和林（哈拉和林）</strong></td><td><strong>今蒙古国 · 前杭爱省鄂尔浑河谷</strong></td><td>蒙古帝国早期都城，窝阔台建城，元朝岭北行省治所</td></tr><tr><td><strong>夷洲 / 琉求(隋) / 大员</strong></td><td><strong>中国 · 台湾省</strong></td><td>三国孙权派卫温赴夷洲、元设澎湖巡检司、郑成功收复台湾（热兰遮城在大员，今台南安平）</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "关中四塞", value: "东函谷/潼关 · 南武关 · 西散关 · 北萧关" },
            { label: "安西四镇", value: "龟兹（库车）· 疏勒（喀什）· 于阗（和田）· 碎叶/焉耆" },
            { label: "边关双线", value: "外三关（雁门/宁武/偏头）+ 内三关（居庸/紫荆/倒马）" }
          ],
          folklore: [
            {
              title: "最容易读错的四大古代地名：为什么“龟兹”读 qiū cí，“大宛”读 dà yuān？",
              tag: "古音留存 · 读史避坑",
              story:
                "很多人第一次读汉唐西域史，总把“龟兹”念成 guī zī、“大宛”念成 dà wǎn、“番禺”念成 fān yú、“六安”念成 liù ān。",
              factCheck:
                "语言学真相：这些地名保留了<strong>古代译音或古汉语语音化石</strong>！<strong>龟兹（qiū cí）</strong>是对古印欧语地名 Kuči 的音译；<strong>大宛（dà yuān，今中亚费尔干纳盆地，产汗血宝马）</strong>源自古波斯语对希腊人（Ionia）的音译；<strong>番禺（pān yú，今广州）</strong>与<strong>六安（lù ān，今安徽）</strong>则完整保留了上古汉语读音。"
            }
          ]
        }
      ]
    },

    // === 中国历代首都变迁 ===
    {
      id: "vol_capitals",
      volumeNumber: "古都",
      shortTitle: "历代首都",
      category: "theme",
      coverImage: "assets/images/cn_capitals.jpg",
      volumeTitle: "历代首都与八大古都：从长安、洛阳、开封、南京到北京的四千年都城大迁徙",
      eraSpan: "夏商周 — 秦汉 — 隋唐 — 两宋 — 元明清 — 现代中国",
      accentColor: "#b82d24",
      intro:
        "为什么前两千年中国首都几乎锁死在“长安—洛阳”东西轴线，北宋突然东移平原开封，而元明清又一致北上定都北京？一卷看尽全部朝代的首都沿革、对应现代城市、八大古都格局与背后的地缘政治密码。",
      chapters: [
        {
          id: "cn_capitals_all",
          number: "第一章",
          title: "历代王朝首都全景总表：四千年都城为何走过“西→东→北”大迁徙？",
          subtitle: "从二里头、殷墟、镐京、长安、洛阳、开封、临安到北京——每一座首都都是经济与国防的平衡点",
          era: "约公元前 2070 年 — 今日",
          eraStart: -2070,
          eraEnd: 2026,
          regionLabel: "西安（长安）· 洛阳 · 开封 · 南京 · 杭州 · 北京",
          image: "assets/images/cn_capitals.jpg",
          imageCaption: "四千年国都中轴：从关中四塞到运河枢纽，再到“天子守国门”的燕京北京，首都选址写满帝国地缘智慧。",
          accentColor: "#b82d24",
          artifact: "ming_seal",
          artifactTitle: "历代皇都玉玺与都城砖铭意象",
          artifactDesc: "“王者必居天下之中”——一座首都的兴衰，往往同步折射出运河、气候、农耕与边疆防线的变迁。",
          mapConfig: {
            centerLonLat: [114.2, 35.0],
            zoomDist: 9.2,
            routes: [
              {
                name: "中国四千年大一统首都“西→东→北”迁徙轨迹（西安→洛阳→开封→南京→北京）",
                color: 0xd95343,
                lonLats: [
                  [108.94, 34.27], [112.45, 34.62], [114.35, 34.8], [118.8, 32.06], [116.4, 39.9]
                ]
              }
            ],
            markers: [
              { name: "西安（周秦汉隋唐 · 十三朝古都）", lonLat: [108.94, 34.27], color: 0xd95343 },
              { name: "洛阳（夏商周汉魏晋北魏隋唐 · 十三朝古都）", lonLat: [112.45, 34.62], color: 0xe8bb66 },
              { name: "安阳（商后期殷墟）", lonLat: [114.35, 36.1], color: 0x9c7244 },
              { name: "开封（魏·五代·北宋东京）", lonLat: [114.35, 34.8], color: 0x3d8575 },
              { name: "南京（六朝·南唐·明初应天）", lonLat: [118.8, 32.06], color: 0x4daac4 },
              { name: "杭州（吴越·南宋临安）", lonLat: [120.15, 30.28], color: 0x3fb381 },
              { name: "北京（辽金元明清至现代中国首都）", lonLat: [116.4, 39.9], color: 0xb82d24 }
            ]
          },
          sections: [
            {
              heading: "中国历代王朝首都全景对照表（含今日城市与选址逻辑）",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>朝代 / 政权</th><th>首都（古称）</th><th>对应今日城市</th><th>为什么定都于此？</th></tr></thead><tbody><tr><td><strong>夏朝</strong></td><td>阳城 · 斟鄩（二里头）等</td><td><strong>河南登封 / 洛阳偃师</strong></td><td>河洛伊洛平原肥沃且居早期华夏诸部落中心</td></tr><tr><td><strong>商朝</strong></td><td>亳 → 嚣 → <strong>殷</strong>（盘庚定都）</td><td><strong>河南郑州/商丘 → 河南安阳</strong></td><td>避黄河水患与贵族内耗，安阳殷墟背靠太行、耕牧俱佳</td></tr><tr><td><strong>西周 / 东周</strong></td><td>西周：<strong>镐京</strong> · 东周：<strong>洛邑</strong></td><td><strong>陕西西安 → 河南洛阳</strong></td><td>西周据关中控天下；前770年犬戎破镐京后平王东迁洛阳避祸</td></tr><tr><td><strong>秦朝</strong></td><td><strong>咸阳</strong></td><td><strong>陕西咸阳市</strong>（西安西北）</td><td>关中“四塞之地”易守难攻、俯瞰东方六国</td></tr><tr><td><strong>西汉 / 东汉</strong></td><td>西汉：<strong>长安</strong> · 东汉：<strong>雒阳</strong></td><td><strong>陕西西安 → 河南洛阳</strong></td><td>西汉凭关中控西北丝路；东汉刘秀靠河北南阳豪强起家、且关中已残破故定洛阳</td></tr><tr><td><strong>三国</strong></td><td>曹魏：洛阳 · 蜀汉：成都 · 东吴：建业</td><td><strong>洛阳 / 四川成都 / 江苏南京</strong></td><td>三足鼎立各自依托中原、巴蜀天府与长江天险</td></tr><tr><td><strong>西晋 / 东晋</strong></td><td>西晋：洛阳 · 东晋：<strong>建康</strong></td><td><strong>洛阳 → 江苏南京</strong></td><td>永嘉之乱衣冠南渡，南京“龙蟠虎踞”成为江南正统中枢</td></tr><tr><td><strong>南朝 / 北朝</strong></td><td>南朝：建康 · 北朝：平城→洛阳 / 邺城 / 长安</td><td><strong>南京 / 山西大同→洛阳·邯郸临漳·西安</strong></td><td>北魏孝文帝为推进汉化由大同迁洛阳；西魏北周据关中长安锻造关陇集团</td></tr><tr><td><strong>隋朝 / 唐朝</strong></td><td><strong>大兴 / 长安</strong>（陪都东都洛阳）</td><td><strong>陕西西安</strong>（副都洛阳）</td><td>继承关陇集团老巢并扼守丝路；因关中粮荒，隋唐皇帝常率百官东赴洛阳“就食”</td></tr><tr><td><strong>五代十国</strong></td><td>后梁/晋/汉/周：<strong>开封</strong>（后唐洛阳）</td><td><strong>河南开封</strong>（十国分据南京/杭州/成都等）</td><td>长安经黄巢与朱温焚毁彻底衰落，紧贴大运河的开封靠漕运崛起</td></tr><tr><td><strong>北宋 / 南宋</strong></td><td>北宋：<strong>东京汴梁</strong> · 南宋：<strong>临安</strong></td><td><strong>河南开封 → 浙江杭州</strong></td><td>北宋因失燕云十六州且百万禁军需大运河供粮而留开封；靖康后南宋偏安富庶杭州</td></tr><tr><td><strong>辽 · 西夏 · 金</strong></td><td>辽：上京/南京 · 西夏：兴庆府 · 金：会宁→<strong>中都</strong></td><td><strong>内蒙巴林左旗/北京 · 银川 · 哈尔滨→北京</strong></td><td>辽设南京、1153年金海陵王迁都中都，正式开启<strong>北京八百余年国都史</strong></td></tr><tr><td><strong>元朝</strong></td><td><strong>大都</strong>（夏都上都）</td><td><strong>北京</strong>（夏都内蒙古正蓝旗）</td><td>背靠蒙古草原龙兴地、南控大运河直通江南粮仓</td></tr><tr><td><strong>明朝</strong></td><td>洪武建文：<strong>应天</strong> → 永乐起：<strong>顺天</strong></td><td><strong>江苏南京 → 北京</strong></td><td>朱元璋从江南起家定南京；1421年明成祖朱棣迁都北京实行“<strong>天子守国门</strong>”</td></tr><tr><td><strong>清朝</strong></td><td>入关前：<strong>盛京</strong> → 1644年起：<strong>北京</strong></td><td><strong>辽宁沈阳 → 北京</strong></td><td>紧邻满洲故土与蒙古盟友，借京杭大运河统御南北全国</td></tr><tr><td><strong>近现代中国</strong></td><td>民国多迁（南京/武汉/重庆）→ 1949年起：<strong>北京</strong></td><td><strong>北京（中华人民共和国首都）</strong></td><td>承八百年古都文脉、兼顾东北华北工业与海陆战略纵深</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "核心规律：为什么首都一步步从长安东移、再北上北京？",
              paragraphs: [
                "历史地理大师谭其骧与冀朝鼎揭示了背后两大铁律：<ul><li><strong>第一阶段（西周—唐）：为什么离不开“长安—洛阳”？</strong> 前两千年中国经济重心在黄河中下游，最大外患来自西北匈奴、突厥、吐蕃；长安有函谷/潼关“四塞之险”，关中平原又是肥沃粮仓，洛阳居中便于转运，故形成“<strong>长安为主、洛阳为辅</strong>”的两千年东西轴线。</li><li><strong>第二阶段（宋）：为什么彻底告别长安、迁到平原开封？</strong> 唐末战乱毁掉长安，关中生态退化无法养活百万人口，而全国经济重心已彻底南移到<strong>江南</strong>！开封虽无山险，却正卡在汴河大运河咽喉上，江南粮船可以直抵皇城脚下。</li><li><strong>第三阶段（金元明清—现代）：为什么一致锁定北京？</strong> 宋代以后，决定帝国生死的头号战略重心从西北转向<strong>东北（契丹、女真、蒙古、满洲与近代东北亚）</strong>；同时元代取直重修<strong>京杭大运河</strong>并开辟海运，彻底解决了江南粮食直供北京的难题——北京于是成为同时满足<strong>“前线国防控东北 + 大运河连江南财赋”</strong>的终极最优解！</li></ul>"
              ]
            }
          ],
          keyFacts: [
            { label: "迁徙总轨迹", value: "关中长安 → 河洛洛阳 → 运河开封 → 幽燕北京" },
            { label: "两大驱动力", value: "经济重心持续南移（需运河供粮）+ 边患重心转向东北" },
            { label: "最久双古都", value: "西安与洛阳各为十三朝古都 · 北京连续建都逾870年" }
          ],
          folklore: [
            {
              title: "史学名辩：1421 年明成祖朱棣坚持把首都从富庶的南京迁到风沙漫天的北京，究竟是对是错？",
              tag: "天子守国门 · 战略大辩论",
              story:
                "当时满朝文官几乎一边倒反对迁都北京，认为南京富甲天下、远离战火，去北京既要重修紫禁城花光国库，还得每年劳民伤财从江南运几百万石漕粮北上。",
              factCheck:
                "地缘战略剖析：朱棣高瞻远瞩！①南京偏安江南，历史上定都南京的政权（东吴、东晋、南朝、南唐、太平天国）大多难逃南北分裂、最终被北方政权统一；②北京既是朱棣靖难老巢，更紧扼居庸关、古北口等燕云防线，“<strong>天子守国门</strong>”迫使整个帝国将最精锐军力顶在北部边疆，保住了明朝 276 年大一统并顺带促成清代与现代中国继续定都北京。"
            }
          ]
        },
        {
          id: "cn_capitals_eight",
          number: "第二章",
          title: "中国八大古都巡礼：每一座城市独一无二的帝王气质与城市格局",
          subtitle: "西安、洛阳、南京、北京、开封、杭州、安阳、郑州——读懂中华文明的八张立体名片",
          era: "商周 — 明清",
          eraStart: -1600,
          eraEnd: 1912,
          regionLabel: "西安 · 洛阳 · 南京 · 北京 · 开封 · 杭州 · 安阳 · 郑州",
          image: "assets/images/cn_capitals.jpg",
          imageCaption: "八大古都如八颗明珠串联起中国五千年历史：从安阳甲骨、长安棋盘坊市到北京中轴线，皆是世界城市史奇观。",
          accentColor: "#9c5624",
          artifact: "official_jade",
          artifactTitle: "都城中轴礼玉与宫殿规制意象",
          artifactDesc: "从《周礼·考工记》“左祖右社、面朝后市”到北京 7.8 公里世界遗产中轴线，中国古都建筑本身就是一部礼乐史书。",
          mapConfig: {
            centerLonLat: [114.8, 34.6],
            zoomDist: 9.0,
            routes: [
              {
                name: "中国八大古都空间联动带（西安—洛阳—郑州—安阳—开封—南京—杭州—北京）",
                color: 0xe8bb66,
                lonLats: [
                  [108.94, 34.27], [112.45, 34.62], [113.65, 34.75], [114.35, 36.1], [114.35, 34.8], [118.8, 32.06], [120.15, 30.28]
                ]
              }
            ],
            markers: [
              { name: "郑州（商都商城遗址 · 八大古都之一）", lonLat: [113.65, 34.75], color: 0x9c7244 },
              { name: "安阳（殷墟甲骨文发源地 · 曹魏北朝邺城近邻）", lonLat: [114.35, 36.1], color: 0xe8bb66 },
              { name: "南京（六朝十代古都 · 虎踞龙盘）", lonLat: [118.8, 32.06], color: 0x4daac4 },
              { name: "杭州（吴越与南宋临安 · 山水都城）", lonLat: [120.15, 30.28], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "中国八大古都（含四大古都）核心档案总览",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>古都名</th><th>建都朝代与时长</th><th>城市规划奇观与精神标签</th></tr></thead><tbody><tr><td><strong>西安（长安）</strong><br/>四大古都之首</td><td>西周、秦(咸阳)、西汉、新、西晋(末)、前赵、前秦、后秦、西魏、北周、隋、唐等<strong>13朝</strong>（逾1100年）</td><td>唐长安城面积达 84 平方公里、人口百万，是当时世界第一大都会；方格网状“<strong>里坊制</strong>”（108坊+东西两市）直接被日本奈良与京都照搬。</td></tr><tr><td><strong>洛阳</strong><br/>四大古都</td><td>夏(二里头)、商(西亳)、东周、东汉、曹魏、西晋、北魏、隋(东都)、唐(东都)/武周、后梁/后唐等<strong>13朝</strong>（逾1500年）</td><td>“若问古今兴废事，请君只看洛阳城”——拥有龙门石窟、白马寺（中国第一古刹）与隋唐大运河中心节点，最久远的“天下之中”。</td></tr><tr><td><strong>南京（金陵）</strong><br/>四大古都</td><td>东吴、东晋、南朝宋/齐/梁/陈（合称<strong>六朝</strong>）、南唐、明初、太平天国、中华民国等<strong>十朝</strong></td><td>钟山龙蟠、石头虎踞，唯一融合江南水乡与雄浑帝王气的古都，拥有世界现存最长古代城墙（明城墙）与“秦淮十里风华”。</td></tr><tr><td><strong>北京（燕京）</strong><br/>四大古都</td><td>战国燕、辽(南京)、金(中都)、元(大都)、明、清、中华人民共和国（连续作大一统/区域主都逾 <strong>870年</strong>）</td><td>元大都规划奠定 <strong>7.8 公里北京中轴线</strong>（2024 年入选世界文化遗产），紫禁城、天坛与胡同四合院代表中国古代都城建筑最高成就。</td></tr><tr><td><strong>开封（汴梁）</strong></td><td>战国魏、五代后梁/晋/汉/周、<strong>北宋</strong>、金末等 <strong>8朝</strong></td><td>打破唐代封闭坊墙与宵禁，开创现代开放式<strong>街市与夜市</strong>（《清明上河图》），因黄河屡次淹没形成奇特的“城摞城”（地下叠压六座古城）。</td></tr><tr><td><strong>杭州（临安）</strong></td><td>五代吴越国、<strong>南宋</strong>（150余年）</td><td>“上有天堂，下有苏杭”——打破方正对称礼制，将西湖山水、运河与繁华街市融为一体的中国最诗意都城，马可·波罗赞为“世界最华贵天城”。</td></tr><tr><td><strong>安阳</strong></td><td><strong>商朝后期（殷墟）</strong>（另近邻曹魏至北齐六朝古都邺城）</td><td>盘庚迁殷后 255 年商都，出土十余万片<strong>甲骨文</strong>与后母戊鼎，中国最早有明确文献与考古双重证实的都城。</td></tr><tr><td><strong>郑州</strong></td><td><strong>夏代与商朝早期（郑州商城）</strong></td><td>3600 年前商汤亳都夯土城墙至今矗立在郑州市中心繁华街头，堪称全球罕见的“古今原地重叠都城”。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "传统四大古都", value: "西安 · 洛阳 · 南京 · 北京" },
            { label: "中国八大古都", value: "四大古都 + 开封 · 杭州 · 安阳 · 郑州（近年亦常并称大同/成都）" },
            { label: "规划两大范式", value: "唐长安封闭108坊宵禁 → 北宋开封彻底开放夜市街巷" }
          ],
          folklore: [
            {
              title: "考古奇观：开封地下真的像千层饼一样，叠着整整六座古代城市（“城摞城”）？",
              tag: "真实考古 · 黄河泥沙奇观",
              story:
                "走在今天开封中山路上，脚底下十几米深的地层里竟然一层一层埋着清朝、明朝、金朝、北宋、唐朝一直到战国魏国大梁城！",
              factCheck:
                "正史考辨：千真万确！因为开封紧贴黄河下游“地上悬河”，历史上黄河屡次决口灌城（包括明末 1642 年洪水），每次淤泥淹没旧城后，百姓就在原址泥沙之上重建新城——如今开封城中轴线位置竟然两千多年几乎原地未动，地下 3 米至 12 米完整叠压着六座古都，成为世界城市考古史绝无仅有的奇观！"
            }
          ]
        }
      ]
    },

    // === 中国四大古典名著 ===
    {
      id: "vol_four_classics",
      volumeNumber: "名著",
      shortTitle: "四大古典名著",
      category: "theme",
      coverImage: "assets/images/cn_four_classics.jpg",
      volumeTitle: "中国四大古典名著：《三国》《水浒》《西游》《红楼》的文学绝峰与历史密码",
      eraSpan: "元末明初 — 清乾隆年间（四百年章回小说巅峰）",
      accentColor: "#a82820",
      intro: "如果说唐诗、宋词、元曲代表了古代韵文的巅峰，那么诞生于明清市民社会与白话浪潮中的《三国演义》《水浒传》《西游记》《红楼梦》，则是中国人精神世界最宏大、最深邃的四座史诗丰碑！",
      chapters: [
        {
          id: "cn_four_classics",
          number: "专篇",
          title: "四座不朽的文学高峰：为何明清四百年能写出跨越全世界的中国四大名著？",
          subtitle: "从忠义权谋、草莽抗争、神魔心性到大观园千红一哭——一卷读懂四大名著的作者身世、思想内核与时代密码",
          era: "约公元 1368 年 — 公元 1791 年",
          eraStart: 1368,
          eraEnd: 1791,
          regionLabel: "太原/杭州（罗贯中）· 淮安（吴承恩）· 南京/北京（曹雪芹）",
          image: "assets/images/cn_four_classics.jpg",
          imageCaption: "金陵旧梦、梁山忠义、赤壁烽烟与西天取经：四部长篇白话巨著，浓缩了中国人全部的家国情怀、叛逆血性与人生大悲喜。",
          accentColor: "#a82820",
          artifact: "keju_brush",
          artifactTitle: "明清刻本典籍与文房印信",
          artifactDesc: "明清雕版印刷普及与市民说书评书繁荣，让长篇白话章回小说走进千家万户，深刻塑造了中国人六百年的集体文化记忆。",
          mapConfig: {
            centerLonLat: [115.5, 33.8],
            zoomDist: 9.0,
            routes: [
              {
                name: "四大名著创作与文化发源走廊（北京西山曹雪芹→山东梁山→江苏淮安吴承恩→南京江宁织造→杭州）",
                color: 0xd95343,
                lonLats: [
                  [116.18, 39.98], [116.09, 35.8], [119.02, 33.55], [118.8, 32.06], [120.15, 30.28]
                ]
              }
            ],
            markers: [
              { name: "北京西山 / 南京（曹雪芹历经家道巨变，披阅十载写《红楼梦》）", lonLat: [116.18, 39.98], color: 0xd95343 },
              { name: "江苏淮安（吴承恩故里 · 《西游记》成书）", lonLat: [119.02, 33.55], color: 0xe8bb66 },
              { name: "山东水泊梁山（《水浒传》一百单八将聚义舞台）", lonLat: [116.09, 35.8], color: 0x3fb381 },
              { name: "山西太原 / 杭州（元末明初罗贯中与施耐庵创作源头）", lonLat: [120.15, 30.28], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "四大古典名著全景深度对比表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>名著</th><th>作者与成书时代</th><th>体裁地位与艺术突破</th><th>核心主题与人物群像</th><th>历史渊源与文化密码</th></tr></thead><tbody><tr><td><strong>《三国演义》</strong><br/>120回</td><td><strong>罗贯中</strong><br/>元末明初（约14世纪末）</td><td>中国第一部长篇<strong>历史章回小说</strong>，开创战争谋略叙事巅峰</td><td>“拥刘反曹”下的忠义、智谋与英雄悲歌：诸葛亮（智绝）、关羽（义绝）、曹操（奸绝/雄主）</td><td>以陈寿《三国志》正史为骨架、民间千年说书评话为血肉（“七分实、三分虚”），毛宗岗清初修订定型，深刻影响了整个东亚的商业与军事谋略观。</td></tr><tr><td><strong>《水浒传》</strong><br/>100/120回</td><td><strong>施耐庵</strong>（罗贯中参与整理）<br/>元末明初</td><td>中国第一部以<strong>农民起义与江湖侠义</strong>为核心的白话英雄史诗</td><td>“官逼民反”与忠义两难：宋江、武松、鲁智深、林冲、李逵等108将性格鲜明、绝不雷同</td><td>原型源自《宋史》中仅三十六人的北宋末年宋江起义；金圣叹腰斩为70回推崇至极，写尽底层草莽反抗腐败官僚的血性与招安悲剧。</td></tr><tr><td><strong>《西游记》</strong><br/>100回</td><td><strong>吴承恩</strong><br/>明代中后期（约16世纪中叶）</td><td>中国古代最伟大的<strong>浪漫主义神魔奇幻小说</strong></td><td>打破天庭规矩的叛逆与修心历练：孙悟空（自由与反叛）、唐僧（执着）、猪八戒（世俗欲望）、沙僧（坚守）</td><td>以唐代高僧<strong>玄奘</strong>西行取经真实经历为原点，经宋元《大唐三藏取经诗话》与杂剧演化，借“大闹天宫”与“九九八十一难”辛辣讽刺明代官场昏庸并探讨人心修行。</td></tr><tr><td><strong>《红楼梦》</strong><br/>前80回+后40回续书</td><td><strong>曹雪芹</strong>（高鹗/程伟元整理后40回）<br/>清代乾隆年间（18世纪中叶）</td><td>中国古典小说<strong>绝对最高峰</strong>，百科全书式现实主义悲剧杰作</td><td>封建大家族由盛转衰的挽歌与人性觉醒：贾宝玉、林黛玉、薛宝钗、王熙凤及金陵十二钗四百余位鲜活人物</td><td>曹雪芹出身康熙朝显赫的“江宁织造”曹家，雍正抄家后举家落魄北京西山，“披阅十载，增删五次”写尽清代盛世背后的制度腐朽、青春毁灭与女性悲剧，催生一门世界级学科“<strong>红学</strong>”。</td></tr></tbody></table></div>",
                "<strong>一个鲜为人知的文化史演变：</strong>明代文坛最初推崇的其实是<strong>“明代四大奇书”</strong>——《三国演义》《水浒传》《西游记》与<strong>《金瓶梅》</strong>（中国第一部文人独立创作的世情长篇小说，直接启发了《红楼梦》的写实笔法）；直到清代乾隆年间横空出世的<strong>《红楼梦》</strong>在思想深度与文学造诣上全面超越前人，后世才正式以《红楼梦》取代《金瓶梅》，定格为今日家喻户晓的<strong>“中国四大古典名著”</strong>！"
              ]
            },
            {
              heading: "四部巨著为何跨越六百年依然让人常读常新？",
              paragraphs: [
                "有人精辟地把四大名著总结为中国人一生的四重境界：少年读<strong>《西游记》</strong>，向往孙悟空无畏规则的少年意气与奇幻远方；青年读<strong>《水浒传》</strong>，激赏大碗喝酒、快意恩仇的江湖血性；中年读<strong>《三国演义》</strong>，看懂大势权衡、识人用人与成败兴衰；阅尽千帆再读<strong>《红楼梦》</strong>，方叹“满纸荒唐言，一把辛酸泪”的世事无常与慈悲深情。四部书合起来，就是一部写透中国社会结构与灵魂深处的立体百科全书。"
              ]
            }
          ],
          keyFacts: [
            { label: "明代四大奇书", value: "原含《金瓶梅》，清代由《红楼梦》取代定型为“四大名著”" },
            { label: "两部英雄两部世情", value: "《三国》《水浒》写乱世家国江湖 · 《西游》《红楼》写心性神魔与世情悲剧" },
            { label: "世界文坛地位", value: "《红楼梦》与莎士比亚、托尔斯泰并立世界文学巅峰" }
          ],
          folklore: [
            {
              title: "红学百年悬案：曹雪芹写的《红楼梦》后四十回原稿，到底去了哪里？",
              tag: "红学之谜 · 脂砚斋评本",
              story:
                "曹雪芹明明把全书写完了（甚至在脂砚斋批语里剧透了不少八十回后的情节），为什么流传至今的抄本只到第八十回，后四十回要靠程伟元、高鹗续补？",
              factCheck:
                "学术考辨：根据乾隆时期<strong>脂砚斋</strong>的批语记载，曹雪芹当年确实已经写完八十回后的大部分草稿，但因家境赤贫、爱子夭折悲痛病逝，部分手稿在亲友借阅传抄中遗失（“迷失”五六稿）。目前通行的程高本后四十回虽保存了黛玉焚稿、宝玉出家等感人悲剧结局，却把原本“白茫茫大地真干净”的彻底衰败改成了“兰桂齐芳、贾府复起”的温和收尾，成了中国文学史上最让人意难平的遗憾。"
            }
          ]
        }
      ]
    }
  );

  // === 将所有卷汇总入 window.BOOK_VOLUMES（不强制排数字卷号，按“历代王朝 + 文明专题 + 近现代”清晰分类检索）===
  const cur = window.BOOK_VOLUMES || [];
  const extD = window.EXTENDED_VOLUMES_D || [];

  // 标注既有卷的 category 便于清晰分组索引（不按编号强排）
  const tagCategory = (vol) => {
    if (!vol) return;
    if (["vol_sanxingdui", "vol_fengshen", "vol_chunqiu", "vol_zhanguo", "vol_sanguo", "vol_suitang", "vol2_tang", "vol_wudai", "vol_nansong", "vol3_ming", "vol_qing", "vol_xiazhou", "vol_qin", "vol_han", "vol_jin", "vol_nanbeichao", "vol_beisong", "vol_liaojinxia", "vol_yuan"].includes(vol.id)) {
      vol.category = "dynasty";
    } else if (["vol_kangzhan", "vol_gaige"].includes(vol.id)) {
      vol.category = "modern";
    } else {
      vol.category = "theme";
    }
    // 去掉强制的“卷一/卷二/卷三”序号，改为简洁主题徽章
    if (vol.id === "vol1_steppe") vol.volumeNumber = "边疆";
    if (vol.id === "vol2_tang") vol.volumeNumber = "唐朝";
    if (vol.id === "vol3_ming") vol.volumeNumber = "明朝";
    if (vol.id === "vol_sanxingdui") vol.volumeNumber = "古蜀";
    if (vol.id === "vol_fengshen") vol.volumeNumber = "商周";
    if (vol.id === "vol_chunqiu") vol.volumeNumber = "春秋";
    if (vol.id === "vol_zhanguo") vol.volumeNumber = "战国";
    if (vol.id === "vol_zhuzi") vol.volumeNumber = "百家";
    if (vol.id === "vol_cn_battles") vol.volumeNumber = "战争";
    if (vol.id === "vol_tang_poetry") vol.volumeNumber = "唐诗";
    if (vol.id === "vol_song_ci") vol.volumeNumber = "宋词";
    if (vol.id === "vol_yuan_qu") vol.volumeNumber = "元曲";
    if (vol.id === "vol_placenames") vol.volumeNumber = "地名";
    if (vol.id === "vol_capitals") vol.volumeNumber = "古都";
    if (vol.id === "vol_four_classics") vol.volumeNumber = "名著";
    if (vol.id === "vol_sanguo") vol.volumeNumber = "三国";
    if (vol.id === "vol_suitang") vol.volumeNumber = "隋唐";
    if (vol.id === "vol_wudai") vol.volumeNumber = "五代";
    if (vol.id === "vol_yangjia") vol.volumeNumber = "忠烈";
    if (vol.id === "vol_nansong") vol.volumeNumber = "南宋";
    if (vol.id === "vol_qing") vol.volumeNumber = "清朝";
    if (vol.id === "vol_reform") vol.volumeNumber = "变法";
    if (vol.id === "vol_keju") vol.volumeNumber = "科举";
    if (vol.id === "vol_officials") vol.volumeNumber = "职官";
    if (vol.id === "vol_generals") vol.volumeNumber = "名将";
    if (vol.id === "vol_kangzhan") vol.volumeNumber = "抗战";
    if (vol.id === "vol_gaige") vol.volumeNumber = "开放";
  };

  const merged = [...cur, ...extD].filter(Boolean);
  merged.forEach(tagCategory);

  // 历代王朝卷严格按历史时间先后排序（古蜀/夏商周 → 春秋 → 战国 → 秦 → 两汉 → 三国 → 两晋 → 南北朝 → 隋唐 → 五代 → 辽夏金/北宋 → 南宋 → 元 → 明 → 清）
  const DYNASTY_CHRONO_ORDER = [
    "vol_sanxingdui",
    "vol_xiazhou",
    "vol_fengshen",
    "vol_chunqiu",
    "vol_zhanguo",
    "vol_qin",
    "vol_han",
    "vol_sanguo",
    "vol_jin",
    "vol_nanbeichao",
    "vol_suitang",
    "vol2_tang",
    "vol_wudai",
    "vol_liaojinxia",
    "vol_beisong",
    "vol_nansong",
    "vol_yuan",
    "vol3_ming",
    "vol_qing"
  ];

  const dynastyVols = merged
    .filter((v) => v.category === "dynasty")
    .sort((a, b) => {
      const ia = DYNASTY_CHRONO_ORDER.indexOf(a.id);
      const ib = DYNASTY_CHRONO_ORDER.indexOf(b.id);
      if (ia !== -1 && ib !== -1) return ia - ib;
      const ya = (a.chapters && a.chapters[0] && a.chapters[0].eraStart) || 0;
      const yb = (b.chapters && b.chapters[0] && b.chapters[0].eraStart) || 0;
      return ya - yb;
    });
  const themeVols = merged.filter((v) => v.category === "theme");
  const modernVols = merged.filter((v) => v.category === "modern");

  window.BOOK_VOLUMES = [...themeVols, ...dynastyVols, ...modernVols];

  // 追加新卷的时空锚点
  if (window.SPACETIME_DATA && window.SPACETIME_DATA.moments) {
    window.SPACETIME_DATA.moments.push(
      {
        id: "m_xia_erlitou",
        year: -1800,
        title: "夏朝河洛二里头：家天下与青铜礼器开端",
        chapterId: "dyn_xiazhou",
        lonLat: [112.7, 34.7],
        summary: "夏禹治水、夏启确立世袭制，中原河洛成为早期华夏王权核心区。"
      },
      {
        id: "m_shang_yinxu",
        year: -1300,
        title: "盘庚迁殷：甲骨文信史与青铜巅峰",
        chapterId: "dyn_xiazhou",
        lonLat: [114.35, 36.1],
        summary: "商朝定都安阳殷墟，后母戊鼎与十余万片甲骨文定格中华早期信史。"
      },
      {
        id: "m_zhou_fenfeng",
        year: -770,
        title: "周朝礼乐分封与春秋战国百家争鸣",
        chapterId: "dyn_xiazhou",
        lonLat: [112.45, 34.62],
        summary: "西周定都镐京、东周迁都洛邑，孕育儒道墨法等中华轴心时代思想。"
      },
      {
        id: "m_chunqiu_ba",
        year: -651,
        title: "齐桓公葵丘会盟，春秋五霸与孔老思想觉醒",
        chapterId: "dyn_chunqiu",
        lonLat: [118.3, 36.81],
        summary: "齐桓公九合诸侯、晋文公退避三舍、越王勾践卧薪尝胆，孔子与老子点亮中华思想明灯。"
      },
      {
        id: "m_zhanguo_changping",
        year: -260,
        title: "战国七雄变法与长平决战，加速大一统进程",
        chapterId: "dyn_zhanguo",
        lonLat: [112.92, 35.8],
        summary: "三家分晋开启战国铁血兼并，商鞅变法与白起长平之战令山东六国无力单独抗秦。"
      },
      {
        id: "m_qin_unify",
        year: -221,
        title: "秦始皇灭六国统一中国，确立郡县制与书同文",
        chapterId: "dyn_qin",
        lonLat: [108.7, 34.33],
        summary: "终结春秋战国五百年分裂，建立首个中央集权大一统帝国。"
      },
      {
        id: "m_han_silk",
        year: -138,
        title: "张骞出使西域凿空丝绸之路",
        chapterId: "dyn_han",
        lonLat: [94.66, 40.14],
        summary: "打通长安经河西走廊通往中亚欧洲的文明大动脉，前60年设西域都护府。"
      },
      {
        id: "m_bawang_wuhu",
        year: 291,
        title: "西晋八王之乱（291—306）：司马宗室十六年内耗摧毁帝国",
        chapterId: "dyn_jin_bawang",
        lonLat: [112.45, 34.62],
        summary: "贾南风乱政引爆司马八王十六年混战，并招引胡族骑兵入关助战，西晋由此彻底崩塌。"
      },
      {
        id: "m_yongjia_wuhu",
        year: 311,
        title: "永嘉之乱与五胡乱华（304—439）：匈奴鲜卑羯氐羌入主北方",
        chapterId: "dyn_jin_bawang",
        lonLat: [111.51, 36.08],
        summary: "匈奴刘聪攻破洛阳，西晋覆灭并引发大规模衣冠南渡，北方进入百余年五胡十六国大动荡与大融合期。"
      },
      {
        id: "m_feishui",
        year: 383,
        title: "东晋淝水之战：谢安谢玄以少胜多大破前秦",
        chapterId: "dyn_jin",
        lonLat: [116.78, 32.57],
        summary: "稳固衣冠南渡后的江南防线，留下风声鹤唳、草木皆兵千古名战。"
      },
      {
        id: "m_nanbeichao_merge",
        year: 577,
        title: "北周武帝宇文邕灭北齐统一北方",
        chapterId: "dyn_nanbeichao",
        lonLat: [108.95, 34.27],
        summary: "南朝宋齐梁陈与北朝五代双线演进终局，关陇融合体系即将迎来隋唐大一统。"
      },
      {
        id: "m_beisong_kaifeng",
        year: 1004,
        title: "宋辽澶渊之盟：汴京繁华与燕云十六州百年对峙",
        chapterId: "dyn_beisong",
        lonLat: [115.03, 35.76],
        summary: "开启百廿年和平与商业科技爆发，但失去燕云十六州始终是北宋心腹之患。"
      },
      {
        id: "m_yanyun_story",
        year: 1122,
        title: "燕云十六州百年角逐（辽南京→金中都→元大都→明收复）",
        chapterId: "dyn_liaojinxia",
        lonLat: [116.4, 39.9],
        summary: "燕云十六州手握长城关隘，牵动六个王朝 432 年国运，并催生北京八百年古都史。"
      },
      {
        id: "m_yuan_dadu",
        year: 1271,
        title: "忽必烈定国号大元，建大都推行行省制",
        chapterId: "dyn_yuan",
        lonLat: [116.4, 39.9],
        summary: "创立行省制度、宣政院与澎湖巡检司，规划北京中轴线，开启元青花与元曲盛世。"
      }
    );
  }
})();
