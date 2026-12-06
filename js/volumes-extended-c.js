// 《史海浮沉录》扩展历史长卷（专题三卷：科举制 · 历代官衔部门对比 · 历代武将排行）
// 同时完成全部 15 卷的书架汇总与时空锚点注册

(function () {
  window.EXTENDED_VOLUMES_C = [
    // === 科举制 ===
    {
      id: "vol_keju",
      volumeNumber: "科举卷",
      shortTitle: "科举制度",
      category: "theme",
      coverImage: "assets/images/keju_exam.jpg",
      volumeTitle: "科举制：改变中国一千三百年的公平阶梯与功过沉浮",
      eraSpan: "公元 605 年 — 公元 1905 年（整整一千三百年）",
      accentColor: "#b87a24",
      intro:
        "“朝为田舍郎，暮登天子堂。”从隋炀帝设进士科、武则天创殿试糊名、宋代彻底锁院誊录，到明清八股取士与 1905 年废除科举——这项被西方誉为“中国第五大发明”的制度，塑造了中华文官帝国与世界现代公务员体系。",
      chapters: [
        {
          id: "keju_exam",
          number: "第一章",
          title: "打破门阀垄断：从九品中正制到隋唐开科、宋代绝对公平实验",
          subtitle: "为什么说科举制之前“上品无寒门，下品无势族”，而宋代把考试防作弊做到了极致？",
          era: "公元 605 年 — 公元 1279 年",
          eraStart: 605,
          eraEnd: 1279,
          regionLabel: "洛阳 · 长安大雁塔 · 开封贡院 · 临安",
          image: "assets/images/keju_exam.jpg",
          imageCaption: "青灯黄卷映贡院：一场面向天下读书人的公开笔试，将血缘世袭社会改写为尚贤文官社会。",
          accentColor: "#b87a24",
          artifact: "keju_brush",
          artifactTitle: "文房紫毫笔、砚台与金榜玉轴（3D 交互模型）",
          artifactDesc: "一支毛笔写尽千年功名路：自隋唐至明清，科举成为底层寒门实现阶层跃升的核心通道。",
          mapConfig: {
            centerLonLat: [113.5, 34.0],
            zoomDist: 8.6,
            routes: [
              {
                name: "唐宋全国举子赴京赶考主干道（江南/蜀中→洛阳/长安/开封）",
                color: 0xe8bb66,
                lonLats: [
                  [120.15, 30.28], [119.4, 32.4], [114.35, 34.8], [112.45, 34.62], [108.95, 34.27]
                ]
              }
            ],
            markers: [
              { name: "洛阳（605年隋炀帝设进士科）", lonLat: [112.45, 34.62], color: 0xe8bb66 },
              { name: "长安大雁塔（唐代进士雁塔题名）", lonLat: [108.95, 34.22], color: 0xd95343 },
              { name: "开封（宋代创锁院、糊名、誊录制）", lonLat: [114.35, 34.8], color: 0x3d8575 }
            ]
          },
          sections: [
            {
              heading: "隋唐破冰：从拼爹的“九品中正”到凭卷的“进士科”",
              paragraphs: [
                "魏晋南北朝长达三百余年实行<strong>九品中正制</strong>，高官席位几乎被王、谢、崔、卢等门阀大族世袭瓜分，寒门才俊永无出头之日。公元 605 年，<strong>隋炀帝</strong>正式设立<strong>进士科</strong>，标志着以分科笔试选拔官员的科举制正式诞生。",
                "唐代将科举发扬光大：<strong>武则天</strong>首创皇帝亲自主持的<strong>殿试</strong>并开启“武举”；唐玄宗将诗赋纳入进士科考试，直接催生了灿若星河的唐诗黄金时代。不过唐代仍允许考生考前向名公巨卿递送诗文“行卷”（拉印象分），直到宋代才实现真正意义上的程序铁面无私。"
              ]
            },
            {
              heading: "宋代防作弊天花板：糊名、誊录、锁院与别头试",
              paragraphs: [
                "宋朝把科举公平推向了古代世界极限：①<strong>糊名（弥封）</strong>：把考生姓名籍贯封死编号；②<strong>誊录</strong>：怕考官认出笔迹，竟专门雇佣数千抄手用红笔把所有考卷重新抄一遍再送去阅卷！③<strong>锁院</strong>：考官一经任命立刻关进贡院隔离五十天，连皇帝派人都不准私见；④<strong>别头试</strong>：考官亲属一律另设考场回避。正因如此，欧阳修、范仲淹、苏轼、王安石、文天祥等大批寒门奇才得以脱颖而出，支撑起宋代璀璨的士大夫文明。"
              ]
            }
          ],
          keyFacts: [
            { label: "制度起源", value: "605年隋炀帝设进士科（延续至1905年）" },
            { label: "宋代四大公平锁", value: "糊名 · 誊录 · 锁院 · 别头试" },
            { label: "世界影响", value: "19世纪启发英国与西方建立现代文官考试制度" }
          ],
          folklore: [
            {
              title: "野史趣谈：唐太宗看见新科进士排着队走出宫门，真的得意地说“天下英雄入吾彀中矣”？",
              tag: "《唐摭言》真实掌故 · 统治心理学",
              story:
                "据五代王定保《唐摭言》记载，唐太宗私下走到端门城楼上，远远看见新考中的进士们意气风发鱼贯而出，忍不住喜笑颜开：“天下英雄，入吾彀（gòu，箭射程/圈套）中矣！”",
              factCheck:
                "正史考辨：这句话极可能是唐初真实流传的经典名言，一针见血地道破了科举制的政治魔力——它用一张试卷把最聪明、最具野心的天下精英全部吸引到朝廷轨道里，大幅减少了底层造反，实现了统治者与寒门士子的“双向奔赴”。"
            }
          ]
        },
        {
          id: "keju_palace",
          number: "第二章",
          title: "四级晋级阶梯、明清八股僵化与 1905 废科举",
          subtitle: "秀才、举人、贡士、进士究竟怎么考？“连中三元”到底有多难？",
          era: "公元 1368 年 — 公元 1905 年",
          eraStart: 1368,
          eraEnd: 1905,
          regionLabel: "南京江南贡院 · 北京顺天贡院 · 紫禁城保和殿",
          image: "assets/images/keju_palace.jpg",
          imageCaption: "金榜题名，跨马游街：明清科举将四级晋级与功名特权制度化，也因八股桎梏在近代走向谢幕。",
          accentColor: "#c23b2b",
          artifact: "keju_brush",
          artifactTitle: "状元金榜与殿试卷轴（3D 交互模型）",
          artifactDesc: "明清全国每隔三年方举行一次会试殿试，一榜进士仅两三百人，中状元概率不足十万分之一。",
          mapConfig: {
            centerLonLat: [117.5, 35.5],
            zoomDist: 8.8,
            routes: [
              {
                name: "明清乡试（省城贡院）→ 会试/殿试（北京紫禁城）晋升之路",
                color: 0xd95343,
                lonLats: [
                  [118.78, 32.06], [117.2, 34.26], [117.0, 36.65], [116.4, 39.9]
                ]
              }
            ],
            markers: [
              { name: "江南贡院（南京·全国最大考场，2万间号舍）", lonLat: [118.79, 32.02], color: 0xe8bb66 },
              { name: "北京顺天贡院 & 紫禁城保和殿（殿试）", lonLat: [116.4, 39.91], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "一张表看懂明清科举“四级通关路线”",
              paragraphs: [
                "明清科举形成了极其严密的四级阶梯，每一步都伴随着身份特权跃升：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>考试层级</th><th>主持地点 / 周期</th><th>考中称谓</th><th>第一名雅称</th><th>实际待遇与特权</th></tr></thead><tbody><tr><td><strong>童试（院试）</strong></td><td>州县府 · 三年两次</td><td><strong>秀才（生员）</strong></td><td>案首</td><td>免除徭役、见县官可不跪、可入官学领补贴</td></tr><tr><td><strong>乡试（秋闱）</strong></td><td>各省城贡院 · 三年一次</td><td><strong>举人</strong></td><td><strong>解元</strong></td><td>具备做官资格（可任知县/教谕），免田赋，如《范进中举》一步登天</td></tr><tr><td><strong>会试（春闱）</strong></td><td>京师礼部贡院 · 乡试次年</td><td><strong>贡士</strong></td><td><strong>会元</strong></td><td>全国精英选拔，通过即稳获进士身份</td></tr><tr><td><strong>殿试</strong></td><td>紫禁城保和殿 · 皇帝亲策</td><td><strong>进士</strong>（三甲）</td><td><strong>状元</strong>（榜眼/探花）</td><td>一甲直授翰林院，高官摇篮；连夺解元+会元+状元称“<strong>连中三元</strong>”</td></tr></tbody></table></div>",
                "从隋唐到清末整整一千三百年，全中国连中三元的超级学霸累计不足二十人（明清仅商辂、钱棨、陈继昌等寥寥数人），可见其惨烈程度！南京<strong>江南贡院</strong>鼎盛时拥有 20644 间单人小格子“号舍”，考生要在狭小空间里连考三天两夜吃住全在里面，考场本身就是体能与意志的极限测试。"
              ]
            },
            {
              heading: "八股文的僵化与 1905 年千年落幕",
              paragraphs: [
                "明太祖朱元璋与明成祖规定科举只能从《四书》《五经》出题，答案必须遵循朱熹注释并写成严格对仗的<strong>八股文</strong>。起初八股文是为了让阅卷更标准化、防止考官夹带私货，但数百年后却彻底束缚了知识分子的科学探索与现实思考——当欧洲步入蒸汽与电力时代，中国精英却仍在雕琢破题、承题。1905 年 9 月 2 日，清廷在袁世凯、张之洞等奏请下颁布上谕：<strong>“自丙午科为始，所有乡会试一律停止”</strong>。延续 1300 年的科举制落下帷幕，现代学堂与新式教育由此全面开启。"
              ]
            }
          ],
          keyFacts: [
            { label: "四级功名", value: "秀才 → 举人 → 贡士 → 进士（状元/榜眼/探花）" },
            { label: "最大考场", value: "南京江南贡院（20644间号舍）" },
            { label: "废除时间", value: "1905年9月2日（清光绪三十一年）" }
          ],
          folklore: [
            {
              title: "野史趣谈：清朝唯一一位因为“名字好听”被慈禧点为状元的倒霉学霸是谁？",
              tag: "晚清科场 · 真实逸闻",
              story:
                "清光绪三十年（1904 年，中国历史上最后一次科举），慈禧太后审阅前十名殿试卷，原本排第一的广东考生名叫<strong>朱汝珍</strong>，慈禧一看“朱”姓（明朝国姓）、又想到“珍妃”和广东人（康有为、孙中山老家），顿时心头不悦；往下翻看到直隶人<strong>刘春霖</strong>，心想当年正值大旱，“春霖”寓意春雨甘霖，当场提笔把刘春霖点为<strong>中国最后一位状元</strong>！",
              factCheck:
                "正史考辨：确有其事！1904 年甲辰恩科，刘春霖确以“肃宁春霖”吉名深受慈禧青睐荣膺末代状元，朱汝珍屈居榜眼。值得一提的是，刘春霖晚年极具气节，日寇占领北平后多次威逼利诱请他出任伪职，他闭门谢客严词拒绝，守住了中国最后一位状元的读书人风骨。"
            }
          ]
        }
      ]
    },

    // === 历代主要官衔、部门设置及对比 ===
    {
      id: "vol_officials",
      volumeNumber: "职官卷",
      shortTitle: "历代官制",
      category: "theme",
      coverImage: "assets/images/official_central.jpg",
      volumeTitle: "历代主要官衔、部门设置及对比：读懂两千年帝国权力说明书",
      eraSpan: "秦汉 — 隋唐 — 两宋 — 元 — 明清（全景制度对照）",
      accentColor: "#2c5f7c",
      intro:
        "看历史剧总被太尉、尚书令、同平章事、枢密使、内阁首辅、布政使、总督巡抚绕晕？本卷用两张高信息密度全景对照表，彻底理清秦汉至明清中央部门演化与地方官衔的真实含金量！",
      chapters: [
        {
          id: "official_central",
          number: "第一章",
          title: "中央中枢大对比：三公九卿 → 三省六部 → 二府三司 → 内阁军机处",
          subtitle: "一条主线看透两千年官制底层逻辑：皇权如何一步步拆解并终结相权？",
          era: "公元前 221 年 — 公元 1912 年",
          eraStart: -221,
          eraEnd: 1912,
          regionLabel: "咸阳 · 长安 · 开封 · 元大都 · 南京 · 北京",
          image: "assets/images/official_central.jpg",
          imageCaption: "金殿朝班与中枢演化：从位极人臣的百官之长丞相，到跪受笔录的军机大臣，皇权集中走向顶峰。",
          accentColor: "#2c5f7c",
          artifact: "official_jade",
          artifactTitle: "朝堂象牙笏板、虎符与官印（3D 交互模型）",
          artifactDesc: "笏板记奏章，虎符调三军，官印定品秩——浓缩两千年中华帝国文武分职的制度精髓。",
          mapConfig: {
            centerLonLat: [113.0, 35.8],
            zoomDist: 9.0,
            routes: [
              {
                name: "中华帝国中央政治中枢千年东移北上轨迹（咸阳长安→洛阳→开封→北京）",
                color: 0xe8bb66,
                lonLats: [
                  [108.95, 34.27], [112.45, 34.62], [114.35, 34.8], [118.8, 32.06], [116.4, 39.9]
                ]
              }
            ],
            markers: [
              { name: "长安（秦汉三公九卿 · 隋唐三省六部）", lonLat: [108.95, 34.27], color: 0x4daac4 },
              { name: "开封（北宋二府三司分权制衡）", lonLat: [114.35, 34.8], color: 0x3fb381 },
              { name: "北京（元中书省 · 明内阁 · 清军机处）", lonLat: [116.4, 39.9], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "全景横向对比表：历代中央核心机构与最高官衔",
              paragraphs: [
                "中国古代两千年中央官制看似名目繁多，其实核心围绕<strong>行政权、军事权、财政权、监察权</strong>四条主线演进。对照下表，历代中枢一眼清晰：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>朝代</th><th>中枢体系</th><th>行政首脑（相权）</th><th>最高军事机构</th><th>最高监察机构</th><th>制度核心特点</th></tr></thead><tbody><tr><td><strong>秦汉</strong></td><td>三公九卿制</td><td><strong>丞相</strong>（东汉实权归尚书台）</td><td><strong>太尉</strong> / 大司马</td><td><strong>御史大夫</strong></td><td>丞相开府治事、权力极大；汉武帝设“中朝（内朝）”开始分相权</td></tr><tr><td><strong>隋唐</strong></td><td>三省六部制</td><td><strong>中书令 · 侍中 · 尚书令</strong>（后多为同平章事）</td><td>兵部 + 十六卫（后期节度使/神策军）</td><td><strong>御史台</strong>（御史大夫）</td><td><strong>中书起草、门下封驳审核、尚书六部执行</strong>——古代最优雅的决策制衡机制</td></tr><tr><td><strong>两宋</strong></td><td>二府三司制</td><td><strong>同平章事</strong> + 参知政事（副相）</td><td><strong>枢密院</strong>（枢密使，调兵不统兵）</td><td>御史台 + 谏院（台谏合一）</td><td>财政独立归<strong>三司（盐铁/度支/户部）</strong>，相权被彻底拆分为政、军、财三块</td></tr><tr><td><strong>元朝</strong></td><td>一省二院制</td><td><strong>中书省</strong>左右丞相</td><td><strong>枢密院</strong></td><td><strong>御史台</strong></td><td>废尚书门下二省，行政高度集中于中书省；另设<strong>宣政院</strong>统管吐蕃与佛教</td></tr><tr><td><strong>明朝</strong></td><td>废丞相 · 内阁 + 六部</td><td><strong>内阁首辅</strong>（票拟权）与司礼监太监（批红权）制衡</td><td><strong>五军都督府</strong>（统兵）+ 兵部（调兵）</td><td><strong>都察院</strong>（左都御史）+ 六科给事中</td><td>1380年朱元璋彻底废除延续1600年的丞相制，六部直接对皇帝负责</td></tr><tr><td><strong>清朝</strong></td><td>内阁 + 军机处</td><td><strong>军机大臣</strong>（实权核心）· 大学士（名誉崇高）</td><td>军机处统筹 + 八旗都统/绿营提督</td><td><strong>都察院</strong></td><td>雍正设军机处“跪受笔录、密折直达”，皇权专制达到古典顶峰</td></tr></tbody></table></div>",
                "而自隋唐确立并沿用一千三百年的<strong>“六部”</strong>，恰好可以无缝对应现代政府部委：<strong>吏部</strong>（组织部+人社部，官员任免考核，居六部之首）、<strong>户部</strong>（财政部+民政部，管户口赋税国库）、<strong>礼部</strong>（教育部+外交部+文旅部，管科举礼仪外交）、<strong>兵部</strong>（国防部，管军政武官调遣）、<strong>刑部</strong>（司法部+最高法院审核）、<strong>工部</strong>（住建部+水利部+工信部，管工程河道军械）。"
              ]
            }
          ],
          keyFacts: [
            { label: "中枢演进主线", value: "相权由独尊→分割→废除→皇帝绝对集权" },
            { label: "六部常青树", value: "吏 · 户 · 礼 · 兵 · 刑 · 工（延续1300年）" },
            { label: "相权终结点", value: "1380年明太祖朱元璋废中书省与丞相" }
          ],
          folklore: [
            {
              title: "职场冷知识：唐朝的“尚书令”官有多大？为什么整个唐朝几乎没人敢当？",
              tag: "职官趣闻 · 避讳奇观",
              story:
                "看唐代官职表会发现，尚书省最高长官“尚书令”长期空缺，实际掌权的是副手“左右仆射”！这是为啥？",
              factCheck:
                "正史考辨：因为唐太宗<strong>李世民</strong>在当秦王时曾经兼任过“尚书令”！他登基之后，满朝文武谁也不敢坐皇帝曾经坐过的办公椅，于是尚书令从此成为荣誉空衔（三百年里仅郭子仪因再造大唐奇功被破格封过一次，还吓得再三辞让）。"
            }
          ]
        },
        {
          id: "official_compare",
          number: "第二章",
          title: "地方官制演进与高频官衔解码：刺史、节度使、知府、总督巡抚谁更大？",
          subtitle: "一张表秒懂古代地方“三级区划”变迁，以及影视剧里最容易搞混的官职品级",
          era: "秦汉郡县 → 唐道藩镇 → 宋路 → 元明清行省",
          eraStart: -221,
          eraEnd: 1912,
          regionLabel: "全国州郡 · 行省 · 督抚辖区",
          image: "assets/images/official_compare.jpg",
          imageCaption: "从郡县到行省：地方区划与监察官“由临时钦差变为常设封疆大吏”的循环，塑造了今日中国省界。",
          accentColor: "#3b7a9e",
          artifact: "official_jade",
          artifactTitle: "封疆印信与虎符（3D 交互模型）",
          artifactDesc: "从汉代六百石刺史演变为割据州牧，到明清总督巡抚并立，地方官制始终在效率与防割据间寻找平衡。",
          mapConfig: {
            centerLonLat: [112.5, 33.0],
            zoomDist: 9.4,
            routes: [
              {
                name: "元明清行省与清代直隶/两江/两广/陕甘总督核心防区轴线",
                color: 0x3fb381,
                lonLats: [
                  [116.4, 39.9], [118.8, 32.06], [114.3, 30.58], [113.26, 23.13]
                ]
              }
            ],
            markers: [
              { name: "保定/天津（直隶总督·首席封疆大吏）", lonLat: [115.47, 38.87], color: 0xd95343 },
              { name: "江宁/南京（两江总督·财赋重地）", lonLat: [118.8, 32.06], color: 0xe8bb66 },
              { name: "广州（两广总督·对外通商门户）", lonLat: [113.26, 23.13], color: 0x4daac4 },
              { name: "兰州（陕甘总督·西北门户）", lonLat: [103.82, 36.06], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "历代地方行政层级与“常见官衔含金量”对照表",
              paragraphs: [
                "中国地方官制藏着一条神奇的<strong>“钦差升级定律”</strong>：皇帝总怕地方官做大，就派品级低的中央监察官去巡视（汉代刺史、唐代节度使、明清总督巡抚），结果时间一长，这些临时钦差全变成了凌驾其上的最高地方长官！对照下表，瞬间读懂所有古装剧官衔：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>朝代</th><th>行政层级</th><th>最高地方长官</th><th>中层 / 基层长官</th><th>品级与现代职能类比</th></tr></thead><tbody><tr><td><strong>秦汉</strong></td><td>郡 → 县（东汉增“州”）</td><td><strong>州牧 / 刺史</strong>（初为600石监察官，东汉末拥兵割据）</td><td><strong>太守</strong>（郡）→ <strong>县令/县长</strong></td><td>州牧≈大区军政长官；太守≈地级市长；县令≈县长</td></tr><tr><td><strong>隋唐</strong></td><td>道 → 州/府 → 县</td><td><strong>节度使</strong>（中晚唐集军、民、财大权于一身）</td><td><strong>刺史/府尹</strong> → 县令</td><td>唐刺史品级虽高达从三/正四品，实权仅管一州（≈市长）；节度使≈战区司令兼省长</td></tr><tr><td><strong>两宋</strong></td><td>路 → 州/府 → 县</td><td><strong>四监司</strong>（转运使/提点刑狱等分权，无单一省长）</td><td><strong>知州 / 知府</strong>（派京官兼任）+ 通判监督 → 知县</td><td>知府≈市长，通判≈纪委书记兼副市长，彻底杜绝割据</td></tr><tr><td><strong>元朝</strong></td><td><strong>行省</strong> → 路 → 府/州 → 县</td><td><strong>行中书省平章政事</strong>（奠定今日中国省制雏形）</td><td>总管 / 达鲁花赤 → 县尹</td><td>行省制度沿用至今已逾七百年</td></tr><tr><td><strong>明朝</strong></td><td>省（三司）→ 府 → 县</td><td><strong>布政使</strong>（行政）、<strong>按察使</strong>（司法）、<strong>都指挥使</strong>（军事）分立；后期增<strong>巡抚/总督</strong></td><td><strong>知府</strong>（正四品）→ <strong>知县</strong>（正七品）</td><td>布政使≈省长（从二品）；巡抚≈省委书记兼省长；总督≈跨省大区军政长官</td></tr><tr><td><strong>清朝</strong></td><td>省 → 道 → 府 → 县</td><td><strong>总督</strong>（正二品，管1-3省军政）与<strong>巡抚</strong>（从二品，管一省民政）并立</td><td>布政使（藩台）· 按察使（臬台）→ 道台 → 知府 → 知县</td><td>总督略高于巡抚但互不统属，彼此牵制（如曾国藩两江总督、李鸿章直隶总督）</td></tr></tbody></table></div>",
                "特别提醒一个最容易踩的坑：<strong>“品级高 ≠ 实权大”</strong>！例如唐代“中书舍人”、明代“翰林院修撰”虽只是五品至七品小官，却紧挨皇帝草拟诏书，人称“储相”，前途远胜外放三品大员；而清代“三公（太师/太傅/太保）”虽为正一品，却纯属荣誉虚衔，远不如一个兼任军机大臣的二品尚书权力大。"
              ]
            }
          ],
          keyFacts: [
            { label: "钦差定律", value: "刺史→州牧 · 观察使→节度使 · 巡抚总督常设化" },
            { label: "清代督抚", value: "总督偏军政跨省（正二品）· 巡抚偏一省民政（从二品）" },
            { label: "基层不变", value: "“县”制自秦始皇沿用两千二百年几乎未改" }
          ],
          folklore: [
            {
              title: "历史冷知识：“七品芝麻官”明清知县工资很低，为什么人人抢着当“肥缺”？",
              tag: "官场生态 · 财政真相",
              story:
                "明清正七品知县的官方年薪只有区区四十五两白银，连养活师爷和全府衙役都不够，却常常上演“三年清知府，十万雪花银”的荒诞剧。",
              factCheck:
                "正史考辨：明清实行极端低薪制（朱元璋起便大砍官俸），导致官员普遍借征收税粮时的“火耗”（熔银损耗加征）与各类“陋规”自筹办公费并大肆中饱私囊。直到清代<strong>雍正皇帝</strong>推行“火耗归公、发放高额养廉银”（知县养廉银可达六百至两千两，总督高达两万两），才算正视并阶段性缓解了制度性低薪腐败问题。"
            }
          ]
        }
      ]
    },

    // === 历代武将排行 ===
    {
      id: "vol_generals",
      volumeNumber: "名将卷",
      shortTitle: "历代武将排行",
      category: "theme",
      coverImage: "assets/images/generals_ancient.jpg",
      volumeTitle: "历代武将排行：武庙十哲、十大统帅与冲阵战神的真实战力榜",
      eraSpan: "春秋战国 — 秦汉 — 隋唐 — 两宋 — 明清（全史军事群星）",
      accentColor: "#b82d24",
      intro:
        "从“兵圣”孙武、“人屠”白起、“兵仙”韩信、“帝国双璧”卫青霍去病，到“大唐军神”李靖、“撼山易”岳飞、明清徐达、戚继光与左宗棠——区分“战略统帅”与“冲阵猛将”，还原正史里中国最顶级的战争艺术大师！",
      chapters: [
        {
          id: "generals_ancient",
          number: "第一章",
          title: "中华历代十大统帅综合排行榜：战略格局与一生战绩硬核评点",
          subtitle: "参考唐宋官方“武庙十哲/七十二将”与现代军事史视角，谁配坐上中华兵家头把交椅？",
          era: "公元前 512 年 — 公元 1881 年",
          eraStart: -512,
          eraEnd: 1881,
          regionLabel: "长平 · 井陉 · 漠北 · 阴山 · 郾城 · 东南海疆 · 天山南北",
          image: "assets/images/generals_ancient.jpg",
          imageCaption: "金戈铁马气吞万里：纵览两千五百年中华战史，十大顶级统帅用谋略与胆魄改写了历史走向。",
          accentColor: "#b82d24",
          artifact: "sanguo_blade",
          artifactTitle: "历代名将兵刃与兵法竹简（3D 交互模型）",
          artifactDesc: "上兵伐谋，其次伐交，其次伐兵——真正顶级的统帅，往往在开战前便已锁死胜局。",
          mapConfig: {
            centerLonLat: [106.5, 37.5],
            zoomDist: 10.4,
            routes: [
              {
                name: "中华名将开疆卫国传奇战迹（卫霍漠北 · 李靖阴山 · 岳飞郾城 · 左宗棠抬棺收新疆）",
                color: 0xd95343,
                lonLats: [
                  [108.5, 48.3], [110.2, 41.0], [114.0, 33.58], [103.82, 36.06], [87.6, 43.8]
                ]
              }
            ],
            markers: [
              { name: "长平（前260白起合围歼灭战）", lonLat: [112.92, 35.8], color: 0xe8bb66 },
              { name: "狼居胥山（前119霍去病封狼居胥）", lonLat: [108.5, 48.3], color: 0x4daac4 },
              { name: "阴山（630李靖雪夜破东突厥）", lonLat: [110.2, 41.0], color: 0xd95343 },
              { name: "迪化/乌鲁木齐（1876左宗棠收复新疆）", lonLat: [87.6, 43.8], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "中华历代十大统帅综合总榜（武庙地位 × 战绩含金量 × 兵法贡献）",
              paragraphs: [
                "评点古代武将，切忌拿评书里的单挑武力混同于统兵打仗。真正决定国运的，是统帅的<strong>大战略眼光、兵种革新、逆境破局力与生涯胜率</strong>。综合唐代《武庙十哲》、宋代《武庙七十二将》与现代军事史公论，先列总榜，下文逐一细述诸位军神的盖世伟业：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>位次</th><th>名将</th><th>朝代</th><th>巅峰代表战役</th><th>核心定位</th></tr></thead><tbody><tr><td><strong>TOP 1</strong></td><td><strong>孙武</strong></td><td>春秋吴</td><td>柏举之战（3万破楚20万）</td><td><strong>兵圣</strong> · 《孙子兵法》祖师</td></tr><tr><td><strong>TOP 2</strong></td><td><strong>韩信</strong></td><td>秦末汉初</td><td>暗度陈仓 · 井陉背水 · 潍水 · 垓下</td><td><strong>兵仙</strong> · 运动战合围天花板</td></tr><tr><td><strong>TOP 3</strong></td><td><strong>白起</strong></td><td>战国秦</td><td>伊阙 · 鄢郢 · 华阳 · 长平之战</td><td><strong>战神武安君</strong> · 歼灭战不败大师</td></tr><tr><td><strong>TOP 4</strong></td><td><strong>卫青 &amp; 霍去病</strong></td><td>西汉</td><td>龙城 · 漠南 · 河西 · 漠北封狼居胥</td><td><strong>帝国双璧</strong> · 草原大兵团闪电战鼻祖</td></tr><tr><td><strong>TOP 5</strong></td><td><strong>李靖</strong></td><td>唐朝</td><td>平萧铣 · 阴山破东突厥 · 平吐谷浑</td><td><strong>大唐军神</strong> · 水陆漠高原全能统帅</td></tr><tr><td><strong>TOP 6</strong></td><td><strong>吴起</strong></td><td>战国魏/楚</td><td>阴晋之战（5万破50万）· 楚国变法</td><td><strong>亚圣名将</strong> · 职业精锐“魏武卒”缔造者</td></tr><tr><td><strong>TOP 7</strong></td><td><strong>岳飞</strong></td><td>南宋</td><td>收复襄阳六郡 · 郾城大捷 · 颍昌大捷</td><td><strong>中兴战神</strong> · 步兵反杀重骑巅峰</td></tr><tr><td><strong>TOP 8</strong></td><td><strong>徐达</strong></td><td>明朝</td><td>鄱阳湖决战 · 北伐灭元收复燕云十六州</td><td><strong>开明第一功臣</strong> · 稳重无双大战略家</td></tr><tr><td><strong>TOP 9</strong></td><td><strong>戚继光</strong></td><td>明朝</td><td>台州九战九捷 · 福建破倭 · 蓟州镇边</td><td><strong>合成战术宗师</strong> · 鸳鸯阵与冷热兵器协同</td></tr><tr><td><strong>TOP 10</strong></td><td><strong>左宗棠</strong></td><td>晚清</td><td>抬棺出征 · 缓进急战收复新疆</td><td><strong>晚清柱石</strong> · 绝境保住166万平方公里国土</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "TOP 1 — TOP 5：兵圣、兵仙与开疆定鼎的千古军神",
              paragraphs: [
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 1</span><h4>孙武 ——“兵圣”</h4><span class=\"gp-side\">🚩 代表：春秋 · 吴国（今苏南江浙）</span><span class=\"gp-tag\">柏举之战 · 《孙子兵法》</span></div><p><strong>【时代背景】</strong>春秋晚期（前6世纪末），周室衰微、中原晋楚长期争霸，东南新兴的吴国急欲摆脱大国楚国的战略压迫。原籍齐国的孙武南下辅佐吴王阖闾，将吴国带入霸主行列。</p><p><strong>【丰功伟绩】</strong>公元前 512 年，孙武携十三篇兵法见吴王阖闾，以“吴宫教战”斩王宠姬立威，一举将松散的江南吴军锻造成纪律严明的劲旅。他首先提出“<strong>三分吴师、疲楚扰敌</strong>”的消耗大战略，用六年轮番骚扰令超级大国楚国疲于奔命；公元前 506 年<strong>柏举之战</strong>，孙武与伍子胥率仅三万吴军长途奇袭汉水，五战五捷大破楚国二十万大军，十一天内攻破楚都郢城，创造了中国战争史上首次以弱国千里奔袭灭亡大国都城的奇迹！</p><p><strong>【千古地位】</strong>他留下的《孙子兵法》仅六千余字，却提炼出“知彼知己、不战而屈人之兵、兵者诡道、<strong>以正合，以奇胜</strong>（用正面主力堂堂之阵咬住牵制敌军，再以出其不意的侧翼奇兵一击制胜）”等永恒战争哲学，两千五百年来不仅被历代兵家奉为圣经，更影响全球现代军事学与商业战略，稳居武庙兵法第一人。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 2</span><h4>韩信 ——“兵仙 · 国士无双”</h4><span class=\"gp-side\">🚩 代表：西汉 · 刘邦汉军集团（淮阴人）</span><span class=\"gp-tag\">还定三秦 · 井陉 · 潍水 · 垓下</span></div><p><strong>【时代背景】</strong>秦末暴政崩溃后进入楚汉争霸（前206—前202），西楚霸王项羽分封十八路诸侯、将刘邦压入巴蜀汉中绝地。淮阴布衣韩信由萧何月下追回拜为汉军大将军，肩负起反出汉中、一统天下的绝地反击重任。</p><p><strong>【丰功伟绩】</strong>韩信用短短四年为刘邦打下半壁江山，几乎每一仗都是写入教科书的经典绝杀：①<strong>明修栈道，暗度陈仓</strong>（前 206）：佯装修复褒斜栈道麻痹章邯，奇兵突袭陈仓一战还定三秦；②<strong>木罂渡军灭魏</strong>（前 205）：声东击西偷渡黄河生擒魏王豹；③<strong>井陉背水一战</strong>（前 204）：率三万新兵背靠绵蔓水迎战赵国二十万大军，另派两千轻骑绕后“拔赵帜、立汉赤帜”，令赵军瞬间崩盘；④<strong>潍水囊沙决水</strong>（前 203）：截流诱敌半渡而击，全歼齐楚二十万联军并斩楚名将龙且；⑤<strong>垓下十面埋伏</strong>（前 202）：亲率中军先退后压，以绝对大兵团指挥艺术围死战神项羽，一举定鼎四百年大汉！</p><p><strong>【千古地位】</strong>“多多益善”的兵团调度天才，集运动战、心理战、地形水攻与大战略于一身，后世尊为“兵仙”。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 3</span><h4>白起 ——“武安君 · 歼灭战之神”</h4><span class=\"gp-side\">🚩 代表：战国 · 秦国（今陕西眉县人）</span><span class=\"gp-tag\">伊阙 · 鄢郢 · 华阳 · 长平</span></div><p><strong>【时代背景】</strong>战国中后期（前3世纪），经过商鞅变法的秦国急欲东出函谷关打破山东六国合纵封锁，战争正从夺地争城全面升级为消灭敌国有生力量的总体歼灭战。白起作为秦昭襄王首席大将应运而生。</p><p><strong>【丰功伟绩】</strong>白起统军三十七年，攻城七十余座、大小七十余战<strong>无一败绩</strong>，彻底改写了战国从“夺城战”转向“歼灭敌国主力”的战争形态：①<strong>伊阙之战</strong>（前 293）：针对韩魏二十四万联军互相推诿的弱点，以弱于敌军一半的兵力穿插分割、各个击破，斩首二十四万；②<strong>鄢郢之战</strong>（前 279）：孤军深入楚国腹地，决水灌鄢城、长驱直入攻克楚国国都郢城并火烧夷陵，从此楚国一蹶不振；③<strong>华阳之战</strong>（前 273）：八日急行军数百里奇袭赵魏联军，斩首十五万；④<strong>长平之战</strong>（前 260）：秘密挂帅接替王龁，佯败诱赵括四十万大军深入山谷，随后派两万五千奇兵截断赵军退路、五千骑兵楔入敌阵一分为二，绝粮四十六日后全歼赵国四十余万主力，从此山东六国再无力单独抗秦！</p><p><strong>【千古地位】</strong>司马迁评价其“料敌合变，出奇无穷”，论纯军事歼灭效率，中国古代无出其右。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 4</span><h4>卫青 &amp; 霍去病 ——“帝国双璧”</h4><span class=\"gp-side\">🚩 代表：西汉 · 汉武帝中央朝廷（河东平阳人）</span><span class=\"gp-tag\">七战七捷 · 河西走廊 · 封狼居胥</span></div><p><strong>【时代背景】</strong>西汉建国初期因白登之围被迫对蒙古高原匈奴隐忍和亲六十余年；经过文景之治国力充盈后，汉武帝决意发起跨世纪战略大反攻。出身山西平阳的卫青、霍去病舅甥由此扛起汉帝国北伐大旗。</p><p><strong>【丰功伟绩】</strong>面对称雄漠北近百年的匈奴超级骑兵，舅甥二人用两套截然不同的绝学彻底扭转汉匈国运：<strong>卫青</strong>沉稳如山，七出塞外七战七捷——公元前 129 年首战奇袭匈奴圣地龙城，打破“汉军不能胜匈奴”魔咒；前 127 年以迂回包抄收复水草丰美的河套河南地；前 119 年漠北决战遭遇伊稚斜单于主力，临危用“武刚车”结环阵硬扛匈奴铁骑，借大风沙尘两翼反包抄杀得单于遁逃。而年仅十七岁即出征的<strong>霍去病</strong>则是天纵奇才：初战仅率八百轻骑深入大漠数百里斩杀单于祖父，封冠军侯；前 121 年两次<strong>河西之战</strong>如旋风般穿插祁连山与焉支山，斩俘匈奴数万并迫降浑邪王四万余众，直接为中华打通<strong>河西走廊</strong>与丝绸之路！前 119 年漠北之战更率五万精骑长驱两千余里，破左贤王七万众，在<strong>狼居胥山封土祭天、禅于姑衍、临瀚海（贝加尔湖一带）</strong>，创下“封狼居胥”千古武将最高荣耀。</p><p><strong>【千古地位】</strong>两人彻底解决汉朝北方心腹大患，打通西域门户，留给中华民族“犯强汉者虽远必诛”的昂扬脊梁。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 5</span><h4>李靖 ——“大唐军神 · 卫国公”</h4><span class=\"gp-side\">🚩 代表：唐朝 · 贞观大唐帝国（京兆三原人）</span><span class=\"gp-tag\">江陵水战 · 雪夜破突厥 · 平吐谷浑</span></div><p><strong>【时代背景】</strong>隋末大乱刚平、初唐立国未稳，南方萧铣割据长江、北方东突厥屡次兵临长安渭水便桥，西面吐谷浑阻断丝绸之路。陕西三原名门出身的李靖临危受命，成为大唐扫清宇内、威震四夷的定鼎统帅。</p><p><strong>【丰功伟绩】</strong>李靖是古代极为罕见的<strong>全地形、全兵种不败统帅</strong>：武德四年（621 年），他率水师趁长江秋汛水涨、敌人松懈之际顺流突袭，仅用数月便平定割据长江中游拥有四十万大军的萧铣，再顺势招抚岭南九十六州，兵不血刃将整个江南华南收入大唐版图；贞观四年（630 年），面对曾兵临长安渭水便桥的东突厥汗国，六十岁的李靖仅率<strong>三千轻骑冒着大雪夜袭定襄</strong>，吓得颉利可汗魂飞魄散北逃阴山，随后李靖又与李勣协同万里奔袭阴山，一战生擒颉利可汗、灭亡东突厥汗国，直接成就唐太宗“<strong>天可汗</strong>”的无上威望！贞观九年（635 年），六十五岁高龄的李靖再度挂帅西征青海<strong>吐谷浑</strong>，率军跨越两千里高原荒漠、直捣星宿海，全歼吐谷浑主力，保障盛唐西域丝路畅通。</p><p><strong>【千古地位】</strong>上马能打江河、草原、雪域高原，下马入朝为尚书仆射并留兵书《唐太宗李卫公问对》，堪称文武全才的军神典范。</p></div>"
              ]
            },
            {
              heading: "TOP 6 — TOP 10：职业军团缔造者、逆境忠魂与护国收疆脊梁",
              paragraphs: [
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 6</span><h4>吴起 ——“孙吴并称 · 魏武卒之父”</h4><span class=\"gp-side\">🚩 代表：战国 · 先后效力鲁、魏、楚三国</span><span class=\"gp-tag\">阴晋以五万破五十万 · 楚国变法</span></div><p><strong>【时代背景】</strong>战国初期（前4世纪），三家分晋后魏文侯率先变法图强，步兵开始取代贵族战车成为战场主角。卫国人吴起游历列国，先后代表鲁、魏、楚掀起军事与政治革新风暴。</p><p><strong>【丰功伟绩】</strong>吴起不仅是与孙武齐名的兵法大师（著《吴子兵法》），更是中国最早建立<strong>职业化精锐特种步兵</strong>的军事改革家！他在魏国严苛选拔“<strong>魏武卒</strong>”（能披三层重甲、拉十二石强弩、背五十支箭与三日干粮、半日急行百里者方可入选，全家免赋税），并与士卒同吃同住、亲自为士兵吮脓疗伤，赢得全军死效。公元前 389 年<strong>阴晋之战</strong>，吴起率五万魏武卒迎战十倍于己的五十万秦军，竟以少胜多大破强秦，夺取河西五百里，打得秦国数十年不敢东出函谷关！后入楚任令尹主持变法，裁撤冗官、强兵富国，率楚军南平百越、北破三晋，使楚国重回战国霸主之列。</p><p><strong>【千古地位】</strong>一生大战七十六次，全胜六十四、其余十二未尝一败，集练兵、指挥、治国变法于一身的绝代奇才。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 7</span><h4>岳飞 ——“精忠武穆 · 步兵破重骑巅峰”</h4><span class=\"gp-side\">🚩 代表：南宋 · 临安抗金主战派（相州汤阴人）</span><span class=\"gp-tag\">收复襄阳六郡 · 郾城大捷 · 颍昌大捷</span></div><p><strong>【时代背景】</strong>1127 年靖康之变后北宋覆亡、中原沦陷，南宋偏安江南面临女真金军“铁浮屠”重骑兵的毁灭性压迫。河南汤阴农家子弟岳飞挺身而出，撑起南宋最惨烈也最壮阔的北伐大旗。</p><p><strong>【丰功伟绩】</strong>二十余岁的岳飞以底层军校起家，亲手练出纪律严明到“<strong>冻死不拆屋，饿死不掳掠</strong>”的<strong>岳家军</strong>。1134 年，三十一岁的岳飞挥师首战北伐，仅用三个月便一举收复战略重镇<strong>襄阳六郡</strong>，成为南宋建国后首次大规模收复失地的大捷，受封清远军节度使（中国史上最年轻的建节统帅之一）；1140 年第四次北伐更是神来之笔——在金兀术亲率一万五千最精锐“铁浮屠”与“拐子马”反扑<strong>郾城</strong>时，岳飞遣长子岳云率背嵬军精骑迎头痛击，并令步兵手持麻扎刀、大斧“上砍敌军马首、下砍马足”，打得不可一世的金国重骑全线崩溃！随后又在<strong>颍昌大捷</strong>歼敌主力、兵临距开封仅四十五里的<strong>朱仙镇</strong>，连金军都哀叹“撼山易，撼岳家军难”。</p><p><strong>【千古地位】</strong>逆境抗金、以步克骑的军事巅峰，更以“还我河山”的赤胆忠魂成为中华民族永不熄灭的精神图腾。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 8</span><h4>徐达 ——“万里长城 · 收复燕云十六州”</h4><span class=\"gp-side\">🚩 代表：明朝 · 朱元璋开国淮西集团（凤阳人）</span><span class=\"gp-tag\">鄱阳湖 · 平张士诚 · 北伐克大都</span></div><p><strong>【时代背景】</strong>元朝末年（14世纪中叶）天灾人祸叠加引发全国红巾军大起义，江南陈友谅、张士诚与北方蒙元三方角力。安徽凤阳布衣徐达追随朱元璋起兵，代表新生大明王朝完成扫平群雄与驱元北伐的历史使命。</p><p><strong>【丰功伟绩】</strong>如果说朱元璋是明朝的战略大脑，那“破虏平蛮，功贯古今人第一”的<strong>徐达</strong>便是横扫天下的定海神针！1363 年<strong>鄱阳湖大水战</strong>，徐达在生死存亡关头击退陈友谅前锋并扼守湖口绝敌粮道，助朱元璋彻底消灭南方最大劲敌；1366 年又围攻平江十月生擒张士诚，完整接收富庶江南。1367 年，徐达任征虏大将军统帅二十五万大军北伐，贯彻“<strong>先取山东、撤其屏蔽，旋师河南、断其羽翼，拔潼关而守之，然后直捣元大都</strong>”的绝妙大迂回战略——仅用十个月便势如破竹攻克北京，<strong>一举收复自公元 936 年石敬瑭割地以来汉家王朝整整失落 432 年的燕云十六州</strong>！随后又西破王保保、平定陕西甘肃，更军纪严明、不抢妇女财宝，获朱元璋盛赞“受命而出，成功而旋，不矜不伐”。</p><p><strong>【千古地位】</strong>大明开国第一武将，兼具战略定力、兵团指挥与超高政治智慧的完美大帅。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 9</span><h4>戚继光 ——“民族英雄 · 特种合成战术宗师”</h4><span class=\"gp-side\">🚩 代表：明朝 · 嘉靖至万历国防军（山东蓬莱人）</span><span class=\"gp-tag\">台州九战九捷 · 鸳鸯阵 · 蓟州镇边</span></div><p><strong>【时代背景】</strong>明代嘉靖至万历年间（16世纪），卫所兵制彻底腐化，东南沿海惨遭“南倭”烧杀劫掠、北方京畿则面临“北虏”蒙古骑兵频频叩关。山东将门之后戚继光在内外双线危局中扛起大明国防重任。</p><p><strong>【丰功伟绩】</strong>戚继光深入浙江义乌招募淳朴矿工与农民，组建严明的<strong>戚家军</strong>，并针对江南水网地形与倭刀单兵凶猛的特点，发明了古代冷兵器合成战术天花板——<strong>“鸳鸯阵”</strong>（12 人一队，盾牌手护前、狼筅手挡刀、长枪手穿刺、短刀手补杀，攻防无缝协同）。1561 年<strong>台州之战</strong>，戚家军创下惊世骇俗的<strong>九战九捷</strong>，己方仅阵亡数十人却斩杀倭寇数千！随后驰援福建连破横屿、牛田、林墩、平海卫四大倭巢，彻底荡平困扰东南百年的倭患。隆庆年间调任蓟州总兵镇守北方长城十六年，他重修北京至山海关空心敌台一千余座（今日所见雄伟八达岭、金山岭长城多为其杰作），并创制火器战车协同的“<strong>车营</strong>”，威慑蒙古骑兵十六年不敢轻犯！</p><p><strong>【千古地位】</strong>所著《纪效新书》《练兵实纪》成为明清乃至近现代军事练兵范本，南平倭寇、北固长城的双料传奇。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">TOP 10</span><h4>左宗棠 ——“抬棺出征 · 再造西北山河”</h4><span class=\"gp-side\">🚩 代表：晚清 · 清廷陕甘总督与湘军塞防派（湖南湘阴人）</span><span class=\"gp-tag\">先北后南 · 缓进急战 · 收复新疆</span></div><p><strong>【时代背景】</strong>1870 年代晚清内忧外患、国库空虚，中亚浩罕阿古柏趁机侵占新疆、沙俄强占伊犁、英俄虎视眈眈，清廷内部甚至出现“弃新疆保海防”的悲观声音。六十五岁的湖南籍重臣左宗棠逆流而上，扛起保疆卫国大旗。</p><p><strong>【丰功伟绩】</strong>花甲之年的<strong>左宗棠</strong>拍案怒斥：“<strong>重新疆者，所以保蒙古，保蒙古者，所以卫京师！</strong>”毅然以六十五岁高龄督办新疆军务。为克服万里戈壁缺粮绝境，他用整整一年时间在河西走廊屯田修路、广植“左公柳”、跨国借贷购置最新德制克虏伯后膛炮与步枪，制定“<strong>先北后南、缓进急战</strong>”绝佳方略——1876 年大军出关，三个月光复乌鲁木齐与北疆；1877 年趁春雪融化翻越天山奇袭吐鲁番，秋风扫落叶般收复南疆八城！1880 年为逼沙俄归还伊犁，六十九岁的左宗棠<strong>亲自抬着棺材进驻哈密</strong>誓死决战，迫使沙俄在谈判桌前退让吐出伊犁核心区，随后力促 1884 年新疆正式建省。</p><p><strong>【千古地位】</strong>在近代中国最积贫积弱的绝境里，硬生生为中华民族守住了占全国六分之一面积的 <strong>166 万平方公里</strong>辽阔西北疆土！</p></div>"
              ]
            },
            {
              heading: "青史并耀：同样堪称超一流的五位战略名将",
              paragraphs: [
                "受限于十席名额，以下五位同样功勋彪炳、不容遗忘：①<strong>李牧（战国赵）</strong>：先以坚壁清野、诱敌深入一战全歼匈奴十万骑兵（打得匈奴十余年不敢近赵边），后在秦灭赵绝境下屡破秦军，堪称“李牧不死、强秦难灭”；②<strong>王翦（战国秦）</strong>：与子王贲先后攻灭赵、燕、魏、楚、齐五国，六十万大军平楚一战稳重老辣，是秦始皇统一六国的最大实际功臣；③<strong>曹操（东汉末）</strong>：官渡以少胜多破袁绍、白狼山万里奇袭斩乌桓蹋顿，且亲注《孙子兵法》传世；④<strong>郭子仪（唐朝）</strong>：安史之乱后收复长安洛阳，晚年更以“单骑退回纥”化解吐蕃回纥数十万联军兵临城下之危，“权倾天下而朝不忌，功盖一代而主不疑”；⑤<strong>陈庆之（南朝梁）</strong>：儒将出身，竟率仅七千白袍军北伐洛阳，历时四个月转战四十七阵、连克三十二城，写下“名师大将莫自牢，千兵万马避白袍”的神话。"
              ]
            }
          ],
          keyFacts: [
            { label: "官方最高荣誉", value: "唐开元武庙（主祀姜尚，配享孙武、白起、韩信、李靖等十哲）" },
            { label: "生涯不败传奇", value: "白起 · 韩信 · 卫青 · 霍去病 · 李靖 · 岳飞" },
            { label: "开疆收土双峰", value: "徐达收复燕云十六州 · 左宗棠收复新疆" }
          ],
          folklore: [
            {
              title: "史学趣谈：为什么历代皇帝既敬重“武庙十哲”，后来又把白起和吴起请出了武庙？",
              tag: "武庙兴废 · 帝王心思",
              story:
                "唐玄宗建武庙时，白起、吴起、韩信都在核心十哲之列；可到了宋朝，宋太祖赵匡胤去武庙参观，用玉杖指着白起画像冷笑：“杀已降，不武之甚，何为受享于此！”当场把白起赶出了武庙。",
              factCheck:
                "正史考辨：确为《宋史》实载！历代帝王不断调整武庙名单，本质是在用国家祭祀导向重塑军人价值观：不仅要能打胜仗，更要讲<strong>仁义、忠君与节制</strong>。于是到了明清，忠义无双的<strong>关羽（武圣关帝）</strong>与精忠报国的<strong>岳飞</strong>逐渐取代先秦杀伐型将领，成为全民顶礼膜拜的武圣双尊。"
            }
          ]
        },
        {
          id: "generals_strategy",
          number: "第二章",
          title: "冲阵猛将榜与“演义 vs 正史”战力大还原",
          subtitle: "项羽、吕布、关羽、张飞、薛仁贵、常遇春：真实战场上的万夫不当之勇",
          era: "秦末 — 三国 — 南北朝 — 隋唐 — 明初",
          eraStart: -207,
          eraEnd: 1369,
          regionLabel: "巨鹿 · 虎牢 · 樊城 · 白袍洛阳 · 天山 · 应天",
          image: "assets/images/generals_strategy.jpg",
          imageCaption: "羽扇纶巾定乾坤，百战金甲破千军：剥去小说滤镜，正史名将的真实勇气反而更加震撼人心。",
          accentColor: "#c86d2d",
          artifact: "sanguo_blade",
          artifactTitle: "先登战刀与重甲虎符（3D 交互模型）",
          artifactDesc: "正史中最高等级的个人武勇评价莫过于“万人敌”与“陷阵先登”——在冷兵器肉搏里一马当先撕裂敌阵。",
          mapConfig: {
            centerLonLat: [113.5, 34.5],
            zoomDist: 9.0,
            routes: [
              {
                name: "经典破阵传奇坐标（项羽巨鹿 · 关羽襄樊 · 薛仁贵天山 · 常遇春北伐）",
                color: 0xe8bb66,
                lonLats: [
                  [114.9, 37.2], [112.15, 32.0], [116.4, 39.9], [89.0, 43.0]
                ]
              }
            ],
            markers: [
              { name: "巨鹿（前207项羽破釜沉舟）", lonLat: [114.9, 37.2], color: 0xd95343 },
              { name: "襄樊（219关羽水淹七军威震华夏）", lonLat: [112.15, 32.0], color: 0x3fb381 },
              { name: "天山（662薛仁贵“三箭定天山”）", lonLat: [89.0, 43.0], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "正史顶级冲阵猛将总榜（拒绝演义注水）",
              paragraphs: [
                "如果把评判维度聚焦在<strong>临阵冲锋、以少破多、单骑撕裂敌阵</strong>的个人武勇与战术冲击力，正史里真正公认的“绝世猛将”同样星光璀璨：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>位次</th><th>猛将</th><th>时代</th><th>正史代表神迹</th><th>核心特质</th></tr></thead><tbody><tr><td><strong>1</strong></td><td><strong>项羽</strong></td><td>秦末</td><td>巨鹿破釜沉舟 · 彭城三万骑破五十六万</td><td><strong>千古无二战术战神</strong></td></tr><tr><td><strong>2</strong></td><td><strong>关羽</strong></td><td>三国蜀</td><td>白马万众斩颜良 · 襄樊水淹七军</td><td><strong>正史第一“万人敌”兼大将</strong></td></tr><tr><td><strong>3</strong></td><td><strong>张飞</strong></td><td>三国蜀</td><td>长坂据水断桥 · 宕渠巧破张郃</td><td><strong>勇猛与奇谋兼具</strong></td></tr><tr><td><strong>4</strong></td><td><strong>薛仁贵</strong></td><td>盛唐</td><td>白衣破高句丽 · 三箭定天山</td><td><strong>盛唐第一神射破阵先锋</strong></td></tr><tr><td><strong>5</strong></td><td><strong>常遇春</strong></td><td>明初</td><td>采石矶先登 · 北伐克大都开平</td><td><strong>“常十万”无敌破阵尖刀</strong></td></tr><tr><td><strong>6</strong></td><td><strong>吕布</strong></td><td>东汉末</td><td>冲阵破黑山军 · 辕门射戟</td><td><strong>个人弓马绝伦“飞将”</strong></td></tr><tr><td><strong>7</strong></td><td><strong>杨大眼 / 冉闵</strong></td><td>南北朝</td><td>杨大眼奔走如飞 · 冉闵双兵破阵</td><td><strong>冷兵器肉搏实战天花板</strong></td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "诸位冲阵战神的真实丰功伟绩详解",
              paragraphs: [
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.1</span><h4>项羽 ——“羽之神勇，千古无二”</h4><span class=\"gp-side\">🚩 代表：秦末 · 西楚反秦起义军（下相楚国贵族）</span><span class=\"gp-tag\">巨鹿之战 · 彭城之战</span></div><p><strong>【时代背景】</strong>秦二世暴政点燃陈胜吴广起义（前209），六国旧贵族纷纷复起抗秦。楚国名将项燕之孙项羽率江东八千子弟渡江北上，在秦末反秦与楚汉争霸的烽火中闪耀登场。</p><p><strong>【丰功伟绩】</strong>二十四岁起兵江东，项羽在短短数年打出中国冷兵器史上最震撼的两场战术神迹：公元前 207 年<strong>巨鹿之战</strong>，面对围攻巨鹿的秦军主力章邯、王离四十万虎狼之师，天下十几路诸侯全缩在营垒里不敢出战；项羽斩杀怯战主帅宋义后率数万楚军渡漳河，下令<strong>破釜沉舟、仅带三日干粮</strong>，以一当十连战九场，打得秦军主将王离被俘、苏角阵亡、章邯率二十万秦军投降，楚军威震天下，“诸侯膝行而前，莫敢仰视”！公元前 205 年<strong>彭城之战</strong>更加不可思议：趁项羽主力远征齐国，刘邦联合诸侯五十六万大军抄了西楚老巢彭城；项羽仅亲自挑选<strong>三万精锐骑兵</strong>星夜驰援，拂晓从西翼突入汉军大营，半天之内杀得五十六万联军尸横睢水、河水为之不流，刘邦仅率数十骑仓皇逃命。即便最后垓下兵败、仅剩二十八骑突围乌江，项羽依然斩汉将、杀数百人，留下荡气回肠的英雄悲歌。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.2</span><h4>关羽 ——“万人敌 · 威震华夏”</h4><span class=\"gp-side\">🚩 代表：三国 · 蜀汉刘备集团（河东解良人）</span><span class=\"gp-tag\">白马斩颜良 · 襄樊水淹七军</span></div><p><strong>【时代背景】</strong>东汉末年至三国鼎立前夜（184—219），群雄割据中原、魏蜀吴展开荆州战略争夺。河东亡命豪杰关羽誓死追随刘备，成为蜀汉坐镇荆州北拒曹魏的头号柱石。</p><p><strong>【丰功伟绩】</strong>剥去《三国演义》过五关斩六将的虚构光环，正史《三国志》里的关羽反而更加硬核！公元 200 年<strong>白马之战</strong>，袁绍头号猛将颜良率重兵围城、曹军诸将束手无策；关羽“<strong>望见良麾盖，策马刺良于万众之中，斩其首还，绍诸将莫能当者</strong>”——这是中国二十四史中几乎独一份在数万严阵以待的敌军中单骑直取对方主帅首级并全身而退的实战纪录！公元 219 年<strong>襄樊之战</strong>，年近六旬的关羽亲率荆州兵北伐曹魏，抓住汉水秋汛暴涨战机<strong>水淹七军</strong>，生擒曹魏五子良将之首<strong>于禁</strong>、阵斩名将<strong>庞德</strong>，收降三万精兵，打得中原义军纷纷响应，连一代雄主曹操都震动到“议徙许都以避其锐”——这便是正史实打实的“威震华夏”！</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.3</span><h4>张飞 ——“勇冠三军 · 智破张郃”</h4><span class=\"gp-side\">🚩 代表：三国 · 蜀汉刘备集团（幽州涿郡人）</span><span class=\"gp-tag\">长坂断桥 · 义释严颜 · 瓦口关破张郃</span></div><p><strong>【时代背景】</strong>东汉末年曹操南下荆州、刘备流离失所转战入蜀（208—219），蜀汉急需猛将掩护撤退并稳固汉中巴蜀门户。涿郡豪杰张飞与关羽并肩撑起刘备创业最艰难岁月。</p><p><strong>【丰功伟绩】</strong>正史里的张飞绝非只知喝酒打人的莽汉，而是有勇有谋的顶级名将！208 年<strong>当阳长坂坡</strong>，曹操五千虎豹骑昼夜追杀三百里，刘备抛妻弃子狼狈南逃，张飞仅率<strong>二十骑</strong>断后，拆毁桥梁、横矛立马于河畔怒目大喝：“身是张益德也，可来共决死！”凭一己威名竟震慑得数千曹军虎豹骑无人敢前，掩护刘备安全脱险。214 年入蜀途中，张飞智擒巴郡老将严颜并礼遇招降，一路望风归附；215 年<strong>宕渠瓦口关之战</strong>，面对曹魏名将张郃率三万精兵入侵巴中，张飞先相持五十日麻痹对手，再亲率一万精兵从小道迂回截击，在狭窄山道中大破张郃，逼得张郃弃马爬山逃命，一战稳固了蜀汉东大门！</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.4</span><h4>薛仁贵 ——“白衣破阵 · 三箭定天山”</h4><span class=\"gp-side\">🚩 代表：唐朝 · 贞观至高宗大唐帝国（绛州龙门人）</span><span class=\"gp-tag\">安市城白衣冲阵 · 三箭定天山 · 平高句丽</span></div><p><strong>【时代背景】</strong>盛唐贞观至高宗时期（645—668），大唐国力蒸蒸日上，同时展开东征东北强权高句丽与北定漠北铁勒九姓的开疆大战。寒门猛士薛仁贵借此以一介白丁崛起为帝国名将。</p><p><strong>【丰功伟绩】</strong>出身山西绛州寒门农家的薛仁贵，竟是正史真实战绩比演义还要夸张的盛唐战神！贞观十九年（645 年）唐太宗亲征高句丽，安市城外高句丽二十五万大军压境，小兵薛仁贵为了立功特意穿一身显眼的<strong>白袍</strong>，手持方天戟、腰挎两张强弓大呼冲入敌阵，所向披靡撕开缺口，唐太宗在山顶望见惊为天人，当场破格提拔为游击将军。龙朔二年（662 年）远征漠北铁勒九姓十余万骑兵，铁勒派出数十名草原顶级勇士挑战，薛仁贵连发三箭、箭无虚发连毙三人，吓得其余十余万铁勒骑兵下马跪降，军中传唱出千古豪歌：“<strong>将军三箭定天山，壮士长歌入汉关！</strong>”此后他又在东北仅凭数千精兵连破高句丽大军，配合李勣彻底灭亡盘踞七百年的高句丽政权，任安东都护镇抚东北。</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.5</span><h4>常遇春 ——“常十万 · 大明无敌锋矢”</h4><span class=\"gp-side\">🚩 代表：明朝 · 朱元璋开国军团（安徽怀远人）</span><span class=\"gp-tag\">采石矶先登 · 鄱阳湖救主 · 北伐克大都</span></div><p><strong>【时代背景】</strong>元末乱世（1355—1369），朱元璋欲渡长江立足江南、决战陈友谅并挥师北伐收复中原，急需撕裂敌阵的铁血先锋。安徽怀远猛将常遇春毅然投奔，成为大明无敌锋矢。</p><p><strong>【丰功伟绩】</strong>明初开国名将中，徐达主谋、常遇春主冲，二人堪称古今最强“一稳一猛”搭档！1355 年渡长江攻<strong>采石矶</strong>，元军水师密布江岸、义军不敢靠岸，常遇春持长矛一跃跳上高岸冲杀撕开登陆口，助朱元璋站稳江南；1363 年<strong>鄱阳湖决战</strong>，朱元璋座舰搁浅险被陈友谅猛将张定边斩杀，千钧一发之际常遇春一箭射伤张定边、奋力拖出御船，逆转明朝国运！1368 年他任征虏副将军随徐达北伐，逢山开路、遇水搭桥，在洛阳塔儿湾大破元军、协助收复北京，次年更亲率精骑千里突袭<strong>元上都（开平）</strong>，打得元顺帝仓皇逃往漠北应昌。平生自称“愿以十万众横行天下”，人称“<strong>常十万</strong>”，一生攻城野战从未一败！</p></div>",
                "<div class=\"general-profile-card\"><div class=\"gp-head\"><span class=\"gp-rank\">NO.6 — 7</span><h4>吕布 · 杨大眼 · 冉闵</h4><span class=\"gp-side\">🚩 代表：汉末群雄（并州）/ 北魏帝国 / 十六国冉魏</span><span class=\"gp-tag\">辕门射戟 · 冷兵器肉搏奇才</span></div><p><strong>【时代背景】</strong>分别活跃于东汉末年军阀混战（190年代）、五胡十六国胡汉生死激斗（350年）与南北朝北魏南征北战（500年前后），均为冷兵器近战冲击力拉满的乱世猛将。</p><p><strong>【丰功伟绩】</strong><strong>吕布</strong>（五原九原人，先后效忠丁原、董卓后自立徐州）以“飞将”闻名史册，曾仅率数十骑冲破张燕数万黑山军大阵（“一日三四合，皆斩首而出”），又在徐州百五十步外一箭精准射中画戟小支（<strong>辕门射戟</strong>），仅凭神射威慑便令袁术大将纪灵退兵救下刘备；唯独反复无常、缺乏大战略定力，终在白门楼败于曹操。南北朝则涌现出两位极硬核的冲阵狂人：代表<strong>北魏</strong>的鲜卑/氐族名将<strong>杨大眼</strong>少时脚绑三丈长绳奔跑如飞、绳尾平直如箭，一生南征萧梁、北破柔然，每战披甲执刀一马当先，“当其前者莫不摧靡”；代表十六国<strong>冉魏</strong>的<strong>冉闵</strong>则身长八尺、骁勇绝伦，左仗双刃矛、右执钩戟，于襄国、昌黎多次以数千步卒硬撼北方游牧十余万铁骑，堪称冷兵器实战肉搏的极限样本。</p></div>",
                "纵观两千五百年军事史：<strong>猛将能赢下一场战斗，统帅能赢下一场战争，而制度与民心决定一个王朝的国运</strong>。这正是读懂历代武将排行最深层的意义。"
              ]
            }
          ],
          keyFacts: [
            { label: "武勇巅峰", value: "项羽（羽之神勇，千古无二）" },
            { label: "正史万人敌", value: "关羽（斩颜良）· 张飞（据水断桥）" },
            { label: "盛唐与明初先锋", value: "薛仁贵（三箭定天山）· 常遇春（常十万）" }
          ],
          folklore: [
            {
              title: "野史辨析：关羽用的是 82 斤青龙偃月刀吗？古代真有武将单挑决胜负？",
              tag: "古代兵器 · 实战真相",
              story:
                "《三国演义》里动辄两军阵前主将出马单挑一百回合，关羽挥舞八十二斤青龙偃月刀，吕布使方天画戟。",
              factCheck:
                "正史考辨：汉末三国时期的骑兵主战兵器是<strong>长矛（矟/马槊）、环首刀与铁戟</strong>，重型长柄偃月刀直到<strong>宋代</strong>（《武经总要》称“掩月刀”）才正式定型，而且主要用于步兵仪仗和日常练臂力！至于两军阵前单挑更是极为罕见（正史里关羽刺颜良、太史慈遇孙策属极少数特例），真实战场靠的是严整阵型、弓弩齐射、侧翼包抄与后勤补给。"
            }
          ]
        }
      ]
    }
  ];

  // === 统一组装全书 18 卷书架（卷一长城之外 · 卷二大唐 · 卷三大明 + 15 个新增专题卷，按历史脉络排序）===
  const existingVols = window.BOOK_VOLUMES || [];
  const volSteppe = existingVols.find((v) => v.id === "vol1_steppe");
  const volTang = existingVols.find((v) => v.id === "vol2_tang");
  const volMing = existingVols.find((v) => v.id === "vol3_ming");

  if (volSteppe) {
    volSteppe.category = "theme";
    volSteppe.coverImage = "assets/images/prologue.jpg";
    volSteppe.volumeNumber = "边疆卷";
  }
  if (volTang) {
    volTang.category = "ancient";
    volTang.coverImage = "assets/images/tang_zhenguan.jpg";
    volTang.volumeNumber = "大唐卷";
  }
  if (volMing) {
    volMing.category = "ancient";
    volMing.coverImage = "assets/images/ming_yongle.jpg";
    volMing.volumeNumber = "大明卷";
  }

  const extA = window.EXTENDED_VOLUMES_A || [];
  const extB = window.EXTENDED_VOLUMES_B || [];
  const extC = window.EXTENDED_VOLUMES_C || [];

  const findExt = (arr, id) => arr.find((v) => v.id === id);

  // 按清晰的历史朝代顺序 + 专题纵览编排全部 18 卷
  window.BOOK_VOLUMES = [
    volSteppe, // 边疆卷：长城之外（含匈奴、乌桓、鲜卑、突厥、契丹女真燕云十六州、蒙元、吐蕃西夏、满清）
    findExt(extA, "vol_sanxingdui"), // 上古卷：三星堆
    findExt(extA, "vol_fengshen"), // 商周卷：封神演义
    findExt(extA, "vol_sanguo"), // 三国卷：三国风云
    findExt(extA, "vol_suitang"), // 隋唐卷：隋唐演义
    volTang, // 大唐卷：大唐盛世
    findExt(extA, "vol_wudai"), // 五代卷：五代十国（含割让燕云十六州）
    findExt(extA, "vol_yangjia"), // 忠烈卷：杨家将
    findExt(extB, "vol_nansong"), // 南宋卷：南宋风云
    volMing, // 大明卷：大明风华（含徐达收复燕云十六州）
    findExt(extB, "vol_qing"), // 清代卷：大清盛衰
    findExt(extB, "vol_reform"), // 变法卷：历代变法
    findExt(extC, "vol_keju"), // 科举卷：科举制度
    findExt(extC, "vol_officials"), // 职官卷：历代主要官衔、部门设置及对比
    findExt(extC, "vol_generals"), // 名将卷：历代武将排行
    findExt(extB, "vol_kangzhan"), // 抗战卷：抗日战争
    findExt(extB, "vol_gaige") // 新纪元卷：改革开放
  ].filter(Boolean);

  // 扩展时空轴历史事件锚点（涵盖全部新卷关键节点）
  if (window.SPACETIME_DATA && window.SPACETIME_DATA.moments) {
    window.SPACETIME_DATA.moments.push(
      {
        id: "m_sanxingdui",
        year: -1300,
        title: "古蜀三星堆与金沙太阳神鸟（商代同期青铜神国）",
        chapterId: "sanxingdui_bronze",
        lonLat: [104.22, 30.99],
        summary: "长江上游古蜀文明青铜神树与纵目面具，与中原商朝交相辉映，见证中华文明多元一体格局。"
      },
      {
        id: "m_fengshen",
        year: -1046,
        title: "武王克商牧野之战（前1046年）与封神传奇",
        chapterId: "fengshen_muye",
        lonLat: [114.0, 35.4],
        summary: "青铜利簋铭文定格甲子朝克商，中国自商代神权迈向周代礼乐德政。"
      },
      {
        id: "m_shangyang",
        year: -356,
        title: "商鞅变法（前356年）与大秦强国之路",
        chapterId: "reform_ancient",
        lonLat: [108.95, 34.5],
        summary: "徙木立信、废井田、立军功爵与统一度量衡，锻造一统六国的虎狼之秦。"
      },
      {
        id: "m_chibi",
        year: 208,
        title: "赤壁之战：火烧连营奠定三国鼎立",
        chapterId: "sanguo_chibi",
        lonLat: [113.9, 29.87],
        summary: "周瑜黄盖借东南风火攻赤壁击破曹军，阻止北方速统，开启三国英雄时代。"
      },
      {
        id: "m_wuzhangyuan",
        year: 234,
        title: "诸葛亮北伐病逝五丈原，后三国归晋",
        chapterId: "sanguo_three",
        lonLat: [107.65, 34.22],
        summary: "蜀汉以攻为守五出祁山；280年西晋灭吴终结百年战乱。"
      },
      {
        id: "m_sui_canal",
        year: 605,
        title: "隋炀帝设进士科（科举诞生）并贯通大运河",
        chapterId: "suitang_canal",
        lonLat: [112.45, 34.62],
        summary: "科举制与京杭大运河同年启幕，成为维系中国之后千年的文脉与经济动脉。"
      },
      {
        id: "m_keju_start",
        year: 605,
        title: "科举制正式诞生：打破门阀垄断的千年阶梯",
        chapterId: "keju_exam",
        lonLat: [112.45, 34.62],
        summary: "自605年隋设进士科至1905年废科举，整整1300年塑造中华文官社会。"
      },
      {
        id: "m_hulao",
        year: 621,
        title: "虎牢关之战：李世民率玄甲军一战擒二王",
        chapterId: "suitang_wagang",
        lonLat: [113.25, 34.82],
        summary: "瓦岗群雄归唐，李世民大破窦建德、迫降王世充，奠定大唐统一之局。"
      },
      {
        id: "m_yanyun16",
        year: 936,
        title: "石敬瑭割让燕云十六州，中原北门洞开 432 年",
        chapterId: "wudai_chaos",
        lonLat: [116.4, 39.9],
        summary: "幽、蓟、云、朔等燕云十六州落入契丹，引发北宋四百年边防困局与杨家将血战，直至1368年徐达北伐收复。"
      },
      {
        id: "m_yangye",
        year: 986,
        title: "雍熙北伐：杨业血战陈家谷绝食殉国",
        chapterId: "yangjia_yanmen",
        lonLat: [112.43, 39.33],
        summary: "北宋试图收复燕云十六州受挫，杨无敌在朔州陈家谷孤军浴血，忠魂永垂青史。"
      },
      {
        id: "m_wanganshi",
        year: 1069,
        title: "王安石熙宁变法：超前时代的国家金融实验",
        chapterId: "reform_ancient",
        lonLat: [114.35, 34.8],
        summary: "青苗法、募役法、市易法试图破解北宋积贫积弱，却因阻力引发百年党争。"
      },
      {
        id: "m_yuefei",
        year: 1140,
        title: "岳飞郾城大捷，步兵大破金兀术重骑",
        chapterId: "nansong_yuefei",
        lonLat: [114.0, 33.58],
        summary: "岳家军兵临朱仙镇直指汴京，却被十二道金牌召回，成为南宋千古遗恨。"
      },
      {
        id: "m_yashan",
        year: 1279,
        title: "崖山海战落幕：南宋抵抗蒙古四十五年终结",
        chapterId: "nansong_linan",
        lonLat: [113.06, 22.18],
        summary: "陆秀夫背帝投海，文天祥留下《正气歌》，南宋海上商贸与理学文脉长留人间。"
      },
      {
        id: "m_kangqian",
        year: 1759,
        title: "康乾盛世定疆设伊犁将军，奠定现代版图",
        chapterId: "qing_kangqian",
        lonLat: [117.9, 40.97],
        summary: "清廷整合汉满蒙藏维各族，版图达1300万平方公里，但也潜藏闭关落伍危机。"
      },
      {
        id: "m_opium",
        year: 1840,
        title: "鸦片战争爆发：中国迈入三千年未有之大变局",
        chapterId: "qing_late",
        lonLat: [113.6, 22.8],
        summary: "从虎门销烟、洋务运动、甲午海战到1911武昌起义，古老帝国在阵痛中觉醒。"
      },
      {
        id: "m_wuxu",
        year: 1898,
        title: "戊戌百日维新与1905废科举",
        chapterId: "reform_modern",
        lonLat: [116.4, 39.9],
        summary: "光绪帝与维新派开启近代制度启蒙，创办京师大学堂，思想解放不可逆转。"
      },
      {
        id: "m_lugou",
        year: 1937,
        title: "七七卢沟桥事变：全民族抗战全面爆发",
        chapterId: "kangzhan_lugou",
        lonLat: [116.22, 39.85],
        summary: "正面战场与敌后战场浴血十四年，3500万军民伤亡换来1945年伟大胜利与台湾光复。"
      },
      {
        id: "m_victory1945",
        year: 1945,
        title: "抗日战争伟大胜利与台湾光复",
        chapterId: "kangzhan_victory",
        lonLat: [118.8, 32.06],
        summary: "近代以来中国抗击外敌入侵的第一次完全胜利，奠定联合国安理会常任理事国地位。"
      },
      {
        id: "m_gaige1978",
        year: 1978,
        title: "十一届三中全会与深圳特区：改革开放启幕",
        chapterId: "gaige_shenzhen",
        lonLat: [114.05, 22.54],
        summary: "小岗村红手印与南海春潮激活亿万人创造力，中国迈向世界第二大经济体。"
      },
      {
        id: "m_wto2001",
        year: 2001,
        title: "加入 WTO 与高铁、航天、数字中国腾飞",
        chapterId: "gaige_modern",
        lonLat: [121.47, 31.23],
        summary: "超八亿人口历史性脱贫，四万里高铁成网、天宫遨游，中华长卷驶向星辰大海。"
      }
    );
  }
})();
