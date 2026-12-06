// 《史海浮沉录 · 世界史》人类主要学科发展史全景系列（8 卷）
// 涵盖：数学史 · 物理学史 · 化学史 · 生物学史 · 经济学史 · 心理学史 · 医学史 · 天文学与法学社会学史
// 规范约定：外国人名内部用“·”，不同人名之间统一用顿号“、”。

(function () {
  const DISCIPLINE_VOLUMES = [
    // === 1. 数学史 ===
    {
      id: "wvol_math",
      volumeNumber: "数学",
      shortTitle: "世界数学史",
      category: "culture",
      coverImage: "assets/images/world_math.jpg",
      volumeTitle: "宇宙的语言：从欧几里得、数字“0”、微积分到非欧几何与现代数学",
      eraSpan: "公元前 3000 年 — 公元 2026 年",
      accentColor: "#2c5f8a",
      intro: "伽利略说“宇宙是用数学语言写成的”。从两河60进制、欧几里得《几何原本》、印度“0”与阿拉伯代数、牛顿与莱布尼茨微积分大论战，到高斯、欧拉、黎曼、希尔伯特与佩雷尔曼——一卷纵览五千年数学群星。",
      chapters: [
        {
          id: "world_math",
          number: "专篇",
          title: "五千年数学史诗：四次数学飞跃与三次“数学危机”的破局之路",
          subtitle: "为什么古希腊的公理几何、印度的“0”和17世纪微积分，彻底改变了人类认知世界的上限？",
          era: "公元前 3000 年 — 今日",
          eraStart: -300,
          eraEnd: 2026,
          regionLabel: "亚历山大港 · 巴格达 · 哥廷根 · 巴黎 · 普林斯顿",
          image: "assets/images/world_math.jpg",
          imageCaption: "从黄金分割与圆规直尺到高维流形：数学是唯一超越时代、一经证明便永恒为真的知识殿堂。",
          accentColor: "#2c5f8a",
          artifact: "world_astrolabe",
          artifactTitle: "古典几何圆规与星盘意象",
          artifactDesc: "从公元前300年《几何原本》到现代密码学与人工智能线性代数，抽象数学总在数百年后成为最强生产力。",
          mapConfig: {
            centerLonLat: [18.0, 44.0],
            zoomDist: 9.6,
            routes: [
              { name: "世界数学中心迁徙线（亚历山大港→巴格达→巴黎→德国哥廷根→普林斯顿）", color: 0x4daac4, lonLats: [[29.92, 31.2], [44.36, 33.31], [2.35, 48.85], [9.93, 51.53], [-74.66, 40.35]] }
            ],
            markers: [
              { name: "亚历山大港（欧几里得、阿基米德古典数学巅峰）", lonLat: [29.92, 31.2], color: 0xe8bb66 },
              { name: "巴格达（花拉子密确立代数学与算法 Algorithm）", lonLat: [44.36, 33.31], color: 0x3fb381 },
              { name: "哥廷根（高斯、黎曼、希尔伯特“数学圣地”）", lonLat: [9.93, 51.53], color: 0x4daac4 },
              { name: "普林斯顿高等研究院（哥德尔、冯·诺依曼、怀尔斯）", lonLat: [-74.66, 40.35], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "世界数学五大演进阶段与殿堂级巨擘",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>数学阶段</th><th>代表数学家</th><th>核心突破与代表作</th><th>对人类文明的深远影响</th></tr></thead><tbody><tr><td><strong>一、实用算术与古典公理化</strong><br/>前3000—公元500</td><td><strong>毕达哥拉斯、欧几里得、阿基米德、刘徽、祖冲之</strong></td><td>《几何原本》公理演绎体系、微积分萌芽“穷竭法”、中国《九章算术》与祖冲之圆周率（3.1415926—7）</td><td>欧几里得首创“定义→公理→定理”严密逻辑范式，影响西方科学两千三百年。</td></tr><tr><td><strong>二、十进制与代数学诞生</strong><br/>公元500—1500</td><td><strong>婆罗摩笈多、花拉子密、斐波那契、秦九韶</strong></td><td>印度发明含“0”的十进制位值制、花拉子密《代数学》（Algebra 与算法 Algorithm 词源）、中国剩余定理</td><td>解放人类计算能力，将数学从具体几何图形解放为普适符号运算。</td></tr><tr><td><strong>三、解析几何与微积分革命</strong><br/>17世纪—18世纪</td><td><strong>笛卡尔、费马、帕斯卡、牛顿、莱布尼茨、欧拉</strong></td><td>坐标系联通代数与几何、概率论、<strong>微积分</strong>、欧拉恒等式（e^(iπ)+1=0）与图论起源</td><td>人类首次拥有描述“运动与连续变化”的数学武器，直接引爆近代物理与工程革命！</td></tr><tr><td><strong>四、非欧几何与抽象严谨化</strong><br/>19世纪</td><td><strong>高斯、伽罗瓦、罗巴切夫斯基、黎曼、康托尔</strong></td><td>“数学王子”高斯数论、伽罗瓦群论、<strong>黎曼几何</strong>（弯曲空间）、康托尔集合论与无穷大层级</td><td>打破欧氏几何绝对唯一性；黎曼几何五十年后直接成为爱因斯坦<strong>广义相对论</strong>的现成数学工具！</td></tr><tr><td><strong>五、公理重构、计算与当代前沿</strong><br/>20世纪—今日</td><td><strong>希尔伯特、哥德尔、图灵、冯·诺依曼、陈省身、格罗滕迪克、怀尔斯、佩雷尔曼、陶哲轩</strong></td><td>希尔伯特23问、<strong>哥德尔不完备定理</strong>、计算理论、陈省身示性类、证明费马大定理与庞加莱猜想</td><td>奠定计算机、密码学、信息论与 AI 深度学习的终极数学底座。</td></tr></tbody></table></div>",
                "<strong>三次历史“数学危机”反而成就了三次大飞跃：</strong>① 第一次危机（前5世纪发现 √2 无理数）→ 诞生严谨实数几何比例论；② 第二次危机（18世纪微积分无穷小“幽灵量”悖论）→ 柯西、魏尔斯特拉斯建立严密极限理论；③ 第三次危机（1901罗素悖论动摇集合论）→ 催生公理集合论、哥德尔不完备定理与图灵计算科学！"
              ]
            }
          ],
          keyFacts: [
            { label: "数学最高荣誉", value: "菲尔兹奖（40岁以下每4年颁）· 阿贝尔奖（终身成就）" },
            { label: "千禧年七大难题", value: "仅庞加莱猜想被佩雷尔曼破解，黎曼猜想、P vs NP 仍待攻克" },
            { label: "最美数学公式", value: "欧拉恒等式 e^(iπ) + 1 = 0（串联数学五大基本常数）" }
          ],
          folklore: [
            {
              title: "数学史奇闻：20 岁的天才少年伽罗瓦在决斗前夜通宵写下的草稿，竟开创了整个现代“群论”？",
              tag: "群论之父 · 燃尽青春的流星",
              story:
                "1832 年 5 月 29 日夜，年仅 20 岁的法国数学天才埃瓦里斯特·伽罗瓦因情场政治纠纷被迫在次日清晨决斗，明知必死，他在烛光下发疯般奋笔疾书一整夜，页边反复写下“我没有时间了”，次日中弹身亡！",
              factCheck:
                "正史考辨：千真万确！这份在生命最后十二小时留下的手稿彻底解决了困扰数学界三百年的“五次及以上方程为何无一般根式解”难题，并创立了贯穿现代物理粒子对称性与现代密码学的<strong>“群论（Group Theory）”</strong>。"
            }
          ]
        }
      ]
    },

    // === 2. 物理学史 ===
    {
      id: "wvol_physics",
      volumeNumber: "物理",
      shortTitle: "世界物理学史",
      category: "culture",
      coverImage: "assets/images/world_physics.jpg",
      volumeTitle: "追问万物之理：从伽利略斜面、经典力学、热电磁统一到相对论与量子风暴",
      eraSpan: "公元前 3 世纪 — 公元 2026 年",
      accentColor: "#1f5a8c",
      intro: "物理学是所有自然科学最底层的地基：它四百年间完成了四次惊天大统一——牛顿统一天地力学、麦克斯韦统一电与磁和光、爱因斯坦统一时间空间与引力、量子场论统一微观粒子与三种基本力。",
      chapters: [
        {
          id: "world_physics",
          number: "专篇",
          title: "物理学四次大统一：从亚里士多德、牛顿经典大厦到爱因斯坦与标准模型",
          subtitle: "从宏观星系到夸克微粒，人类如何用寥寥几行优美方程掌控光、电、核能与时空？",
          era: "公元前 300 年 — 今日",
          eraStart: 1609,
          eraEnd: 2026,
          regionLabel: "比萨 · 剑桥 · 伦敦 · 柏林 · 哥本哈根 · 日内瓦 CERN",
          image: "assets/images/world_physics.jpg",
          imageCaption: "光束穿过三棱镜、时空因质量弯曲：物理学家用实验与对称性，一次次揭开宇宙最底层的运行密码。",
          accentColor: "#1f5a8c",
          artifact: "world_gear",
          artifactTitle: "精密物理实验仪与光学棱镜意象",
          artifactDesc: "从伽利略斜面计时到周长 27 公里的日内瓦大型强子对撞机，实验永远是检验物理学真理的最高法庭。",
          mapConfig: {
            centerLonLat: [8.0, 48.5],
            zoomDist: 8.8,
            routes: [
              { name: "物理学百年核心走廊（意大利比萨→英国剑桥伦敦→德国柏林→丹麦哥本哈根→瑞士CERN）", color: 0x4daac4, lonLats: [[10.4, 43.72], [0.12, 52.2], [13.4, 52.52], [12.56, 55.67], [6.05, 46.23]] }
            ],
            markers: [
              { name: "剑桥（牛顿经典力学 · 卡文迪许发现电子与原子核）", lonLat: [0.12, 52.2], color: 0xe8bb66 },
              { name: "柏林/伯尔尼（普朗克量子论 · 爱因斯坦相对论）", lonLat: [13.4, 52.52], color: 0xd95343 },
              { name: "哥本哈根（玻尔与海森堡建立量子力学诠释）", lonLat: [12.56, 55.67], color: 0x4daac4 },
              { name: "日内瓦 CERN（2012年发现希格斯玻色子“上帝粒子”）", lonLat: [6.05, 46.23], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "物理学五大支柱演进全景表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>物理学支柱</th><th>代表人物</th><th>核心定律与突破</th><th>改变世界的技术果实</th></tr></thead><tbody><tr><td><strong>经典力学（第一次大统一）</strong><br/>17世纪</td><td><strong>伽利略、开普勒、牛顿、拉格朗日、哈密顿</strong></td><td>惯性定律、牛顿三定律与万有引力定律，统一天体轨道与地面落体</td><td>现代机械工程、桥梁建筑、火炮弹道与航天轨道计算</td></tr><tr><td><strong>热力学与统计物理</strong><br/>19世纪</td><td><strong>卡诺、焦耳、克劳修斯、玻尔兹曼</strong></td><td>能量守恒定律（热力学第一定律）、<strong>熵增定律</strong>（热力学第二定律揭示时间之箭）</td><td>蒸汽机效率极限、内燃机、空调制冷与现代能源工业</td></tr><tr><td><strong>电磁学与光学（第二次大统一）</strong><br/>19世纪</td><td><strong>库仑、安培、法拉第、麦克斯韦、赫兹</strong></td><td>电磁感应、<strong>麦克斯韦四方程</strong>统一电、磁与光，赫兹实验证实电磁波</td><td>发电机、交流电网、无线电广播、雷达、手机与光纤通信</td></tr><tr><td><strong>相对论（宏观时空革命）</strong><br/>1905—1915</td><td><strong>阿尔伯特·爱因斯坦、史瓦西、彭罗斯、霍金</strong></td><td>光速不变、质能方程 <strong>E=mc²</strong>、广义相对论（引力即物质弯曲时空）</td><td>核能核电、GPS/北斗高精度时间校正、引力波与黑洞天体物理</td></tr><tr><td><strong>量子力学与标准模型（微观革命）</strong><br/>1900—今日</td><td><strong>普朗克、玻尔、海森堡、薛定谔、狄拉克、费曼、杨振宁、希格斯</strong></td><td>量子化、波粒二象性、杨-米尔斯规范场论统一电磁/弱/强三种基本力</td><td><strong>半导体晶体管、芯片、激光、核磁共振（MRI）、超导与量子计算机</strong></td></tr></tbody></table></div>",
                "<strong>今日物理学的终极圣杯：</strong>广义相对论完美描绘了宇宙尺度的引力，量子标准模型以小数点后十二位精度描绘了微观世界，但两者在黑洞中心与宇宙大爆炸奇点却彼此冲突！再加上占宇宙能量 95% 却看不见的<strong>暗物质与暗能量</strong>，统一引力与量子的“万物理论”仍是留给未来物理学家最激动人心的挑战。"
              ]
            }
          ],
          keyFacts: [
            { label: "自然界四大基本力", value: "引力 · 电磁力 · 强核力 · 弱核力（后三者已被规范场论统一）" },
            { label: "1900“两朵乌云”", value: "迈克耳孙-莫雷实验（催生相对论）+ 黑体辐射（催生量子力学）" },
            { label: "宇宙未解之谜", value: "暗物质（27%）+ 暗能量（68%），可见普通物质仅占约 5%" }
          ],
          folklore: [
            {
              title: "物理史名场面：1900 年开尔文勋爵自信宣称“物理学大厦已经建成，只剩两朵小乌云”？",
              tag: "历史神反转 · 经典物理黄昏",
              story:
                "19 世纪末物理学界一度以为牛顿力学和麦克斯韦电磁学已经解释了一切，甚至有教授劝年轻的普朗克别学物理了，“只剩下往小数点后面多测几位的工作”！",
              factCheck:
                "正史考辨：开尔文勋爵 1900 年的演讲确实指出了经典物理天空上飘着“两朵乌云”（以太漂移零结果与紫外灾难）。结果短短五年后，这两朵“小乌云”竟然演变成掀翻整座经典大厦的超级风暴——直接催生了<strong>相对论</strong>与<strong>量子力学</strong>！"
            }
          ]
        }
      ]
    },

    // === 3. 化学史 ===
    {
      id: "wvol_chemistry",
      volumeNumber: "化学",
      shortTitle: "世界化学史",
      category: "culture",
      coverImage: "assets/images/world_chemistry.jpg",
      volumeTitle: "造物的魔法：从炼丹术、拉瓦锡氧气革命、元素周期表到合成氨与现代材料",
      eraSpan: "古代冶金炼丹 — 公元 2026 年",
      accentColor: "#2d8a68",
      intro: "一门被称为“中心科学”的魔法学科：它如何走出古代求仙炼金的迷雾，在拉瓦锡、道尔顿与门捷列夫手中建立起元素与分子秩序，更用“哈伯合成氨”养活了地球上超过一半的人口？",
      chapters: [
        {
          id: "world_chemistry",
          number: "专篇",
          title: "从点石成金到元素周期律：化学如何养活八十亿人类并重塑物质世界？",
          subtitle: "告别“燃素说”、发现原子分子、合成化肥塑料与锂电池的百年造物史",
          era: "公元前 2000 年 — 今日",
          eraStart: 1661,
          eraEnd: 2026,
          regionLabel: "伦敦 · 巴黎 · 圣彼得堡 · 海德堡 · 全球实验室",
          image: "assets/images/world_chemistry.jpg",
          imageCaption: "从炼金蒸馏曲颈甑到璀璨分子晶格：化学家不再只是发现自然物质，更是创造自然界从未存在过的新材料。",
          accentColor: "#2d8a68",
          artifact: "ming_vase",
          artifactTitle: "古代窑变陶瓷与化学器皿意象",
          artifactDesc: "中国古代陶瓷烧制、青铜冶炼与火药配制，是人类最早大规模实践高温化学反应的伟大宝库。",
          mapConfig: {
            centerLonLat: [14.0, 50.0],
            zoomDist: 9.0,
            routes: [
              { name: "近代化学革命走廊（牛津波义耳→巴黎拉瓦锡→德国莱比锡有机化学→圣彼得堡门捷列夫）", color: 0x3fb381, lonLats: [[-1.25, 51.75], [2.35, 48.85], [12.37, 51.34], [30.33, 59.93]] }
            ],
            markers: [
              { name: "巴黎（拉瓦锡氧气燃烧理论与质量守恒）", lonLat: [2.35, 48.85], color: 0xd95343 },
              { name: "圣彼得堡（1869门捷列夫发现元素周期表）", lonLat: [30.33, 59.93], color: 0xe8bb66 },
              { name: "卡尔斯鲁厄（哈伯-博施合成氨养活半个地球）", lonLat: [8.4, 49.0], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "世界化学史六大里程碑：从“炼金术”蜕变为“造物科学”",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>时代里程碑</th><th>关键科学家</th><th>核心理论与发现</th><th>改写人类生活的贡献</th></tr></thead><tbody><tr><td><strong>1. 古代工艺与炼金术</strong><br/>至16世纪</td><td>中国炼丹家、阿拉伯<strong>贾比尔</strong>、帕拉塞尔苏斯</td><td>发明火药、造纸、瓷釉、蒸馏法与强酸（硫酸/硝酸/王水）</td><td>虽未炼出黄金或长生药，却意外积累了海量化学仪器与实验技术。</td></tr><tr><td><strong>2. 近代化学革命</strong><br/>1661—1789</td><td><strong>波义耳、舍勒、普利斯特里、拉瓦锡</strong></td><td>波义耳《怀疑派化学家》确立元素定义；<strong>拉瓦锡</strong>以精密天平推翻“燃素说”，揭示燃烧本质是氧化并确立质量守恒定律</td><td>化学正式告别玄学，步入定量精密科学时代。</td></tr><tr><td><strong>3. 原子论与元素周期表</strong><br/>1808—1869</td><td><strong>道尔顿、阿伏伽德罗、门捷列夫</strong></td><td>近代原子-分子学说；1869年<strong>门捷列夫</strong>按原子量排布周期表并精准预测镓、钪、锗等未知元素</td><td>为宇宙 118 种元素绘制出终极“化学地图”。</td></tr><tr><td><strong>4. 有机化学大爆发</strong><br/>1828—19世纪末</td><td><strong>维勒、凯库勒、侯德榜</strong></td><td>维勒人工合成尿素打破“生命力论”；凯库勒发现苯环结构；中国侯德榜创“侯氏制碱法”</td><td>催生人工染料、阿司匹林等现代医药与石油化工产业。</td></tr><tr><td><strong>5. 合成氨与高分子时代</strong><br/>20世纪</td><td><strong>哈伯、博施、施陶丁格、鲍林</strong></td><td><strong>哈伯-博施法</strong>从空气中固定氮气制造化肥；量子化学键理论；尼龙、塑料、合成橡胶</td><td>合成氨化肥支撑起全球 <strong>50% 以上粮食产量</strong>，养活数十亿人类！</td></tr><tr><td><strong>6. 现代绿色与新能源化学</strong><br/>21世纪</td><td><strong>古迪纳夫、吉野彰、巴里·夏普莱斯</strong>等</td><td><strong>锂离子电池</strong>、OLED 有机发光、点击化学、光刻胶、碳捕集与人工智能分子设计</td><td>赋能智能手机、电动汽车、芯片制造与碳中和未来。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "养活半个地球的反应", value: "N₂ + 3H₂ ⇌ 2NH₃（哈伯-博施合成氨法，现代农业命脉）" },
            { label: "元素周期表", value: "1869年门捷列夫创立，现已发现并命名至第 118 号元素" },
            { label: "中国化工骄傲", value: "侯德榜发明“侯氏联合制碱法”，打破西方纯碱百年垄断" }
          ],
          folklore: [
            {
              title: "化学史上最著名的“两个梦”：门捷列夫梦见周期表、凯库勒梦见蛇咬自己尾巴发现苯环？",
              tag: "科学灵感 · 著名轶事",
              story:
                "德国化学家凯库勒苦思苯（C₆H₆）的分子结构无解，在壁炉前打盹时竟梦见一条蛇一口咬住自己的尾巴旋转成环，醒来顿悟苯是六元碳环！门捷列夫也据说在连熬三天夜后睡梦中看清了周期表排列。",
              factCheck:
                "正史考辨：两位大师晚年确实亲口讲过类似的“梦中顿悟”！不过这绝非躺平做梦得来的运气——门捷列夫之前早已手写了 63 张元素纸牌反复玩“接龙”推演数年，凯库勒也已对碳四价结构钻研极深，所谓灵感不过是大脑潜意识对长期极致思考的瓜熟蒂落。"
            }
          ]
        }
      ]
    },

    // === 4. 生物学史 ===
    {
      id: "wvol_biology",
      volumeNumber: "生物",
      shortTitle: "世界生物学史",
      category: "culture",
      coverImage: "assets/images/world_biology.jpg",
      volumeTitle: "破译生命之书：从显微镜细胞、达尔文进化论到 DNA 双螺旋与基因编辑",
      eraSpan: "公元 17 世纪 — 公元 2026 年",
      accentColor: "#2e7a4d",
      intro: "人类是如何发现自己并非孤立被造、而是与地球上每一棵树、每一只鸟共享同一套四字母（A/T/C/G）基因密码的？一卷追踪生物学从肉眼博物学迈向分子合成生命的壮阔历程。",
      chapters: [
        {
          id: "world_biology",
          number: "专篇",
          title: "从虎克显微镜到 CRISPR 基因剪刀：人类破译生命密码的四百年",
          subtitle: "细胞学说、自然选择进化论、孟德尔豌豆与 DNA 双螺旋如何拼出生命全图？",
          era: "公元 1665 年 — 今日",
          eraStart: 1665,
          eraEnd: 2026,
          regionLabel: "代尔夫特 · 加拉帕戈斯群岛 · 布尔诺 · 剑桥 · 全球基因中心",
          image: "assets/images/world_biology.jpg",
          imageCaption: "枝繁叶茂的生命之树与螺旋上升的 DNA：地球上所有生命跨越 38 亿年同出一源。",
          accentColor: "#2e7a4d",
          artifact: "world_astrolabe",
          artifactTitle: "古典黄铜显微镜与生命双螺旋意象",
          artifactDesc: "从 1674 年列文虎克首次在一滴雨水中看见“微型动物”，人类推开了肉眼之外的宏大生命宇宙。",
          mapConfig: {
            centerLonLat: [-20.0, 22.0],
            zoomDist: 11.4,
            routes: [
              { name: "达尔文“小猎犬号”五年环球科考核心航线（英国普利茅斯→南美→加拉帕戈斯群岛→大洋洲）", color: 0x3fb381, lonLats: [[-4.14, 50.37], [-43.17, -22.9], [-90.3, -0.7], [151.2, -33.86]] }
            ],
            markers: [
              { name: "加拉帕戈斯群岛（达尔文雀启发自然选择进化论）", lonLat: [-90.3, -0.7], color: 0x3fb381 },
              { name: "布尔诺修道院（孟德尔8年种2.8万株豌豆发现遗传定律）", lonLat: [16.6, 49.19], color: 0xe8bb66 },
              { name: "剑桥（1953沃森、克里克与富兰克林揭开DNA双螺旋）", lonLat: [0.12, 52.2], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "生物学五大划时代跨越全景表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>生物学革命</th><th>代表科学家</th><th>里程碑成果</th><th>核心思想与深远意义</th></tr></thead><tbody><tr><td><strong>1. 分类学与细胞学说</strong><br/>17—19世纪</td><td><strong>罗伯特·虎克、列文虎克、林奈、施莱登、施旺</strong></td><td>显微镜发现细胞与微生物、林奈双名法、<strong>细胞学说</strong></td><td>证明从参天大树到人类自身，一切生物皆由细胞这一统一基本单元构成。</td></tr><tr><td><strong>2. 进化论革命</strong><br/>1859年</td><td><strong>查尔斯·达尔文、华莱士</strong></td><td>《物种起源》提出<strong>自然选择学说</strong>（物竞天择、共同祖先）</td><td>彻底颠覆“物种不变论与神创论”，被公认为人类思想史上最具震撼力的科学革命之一。</td></tr><tr><td><strong>3. 经典遗传学诞生</strong><br/>1865—1910s</td><td><strong>格雷戈尔·孟德尔、摩尔根</strong></td><td>豌豆杂交实验揭示基因分离与自由组合定律；果蝇实验证明<strong>基因位于染色体上</strong></td><td>解开了达尔文生前未能回答的“变异如何稳定遗传”关键难题。</td></tr><tr><td><strong>4. 分子生物学黄金时代</strong><br/>1953—2003</td><td><strong>富兰克林、沃森、克里克、袁隆平</strong>等</td><td>1953 <strong>DNA 双螺旋结构</strong>与中心法则（DNA→RNA→蛋白质）、PCR 技术、2003 <strong>人类基因组计划</strong>完工；中国袁隆平杂交水稻</td><td>人类彻底读懂生命由 A/T/C/G 四个碱基写成的通用化学密码，开启生物医药新时代。</td></tr><tr><td><strong>5. 基因编辑与合成生物学</strong><br/>2012—今日</td><td><strong>珍妮弗·杜德纳、埃玛纽埃勒·卡彭蒂耶、张锋、哈萨比斯</strong></td><td><strong>CRISPR-Cas9 基因魔剪</strong>、mRNA 疫苗技术、<strong>AlphaFold</strong> 破解蛋白质结构预测</td><td>生物学从“只读模式”迈向“可编辑模式”，直击遗传病、癌症、衰老与绿色合成制造。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "生命共同密码", value: "地球上从细菌到鲸鱼和人类，全部共用同一套 DNA 四碱基密码" },
            { label: "孤独的先驱", value: "孟德尔豌豆论文被埋没 35 年，直到 1900 年才被三位学者同时重新发现" },
            { label: "人类基因组", value: "约 30 亿个碱基对、约 2 万个编码基因，如今测序成本已降至数百美元" }
          ],
          folklore: [
            {
              title: "科学史上的意难平：揭开 DNA 双螺旋结构最关键的“51号 X 光照片”，其实是女科学家富兰克林拍的？",
              tag: "科学公义 · 被迟来的正名",
              story:
                "1962 年沃森、克里克与威尔金斯因 DNA 双螺旋获得诺贝尔奖，而拍出清晰“X 形双螺旋衍射图”的关键功臣<strong>罗莎琳德·富兰克林</strong>却在 1958 年因长期接触 X 射线患卵巢癌英年早逝（年仅 37 岁）！",
              factCheck:
                "正史考辨：千真万确！富兰克林的“照片 51 号”与精确测量数据未经她本人知情就被同事转交给了沃森与克里克，成为敲定双螺旋模型的临门一脚。因为诺贝尔奖不追授已故者，她终生无缘领奖，但今天的科学史已把她列为 DNA 发现的四位核心缔造者之一。"
            }
          ]
        }
      ]
    },

    // === 5. 经济学史 ===
    {
      id: "wvol_economics",
      volumeNumber: "经济",
      shortTitle: "世界经济学史",
      category: "culture",
      coverImage: "assets/images/world_economics.jpg",
      volumeTitle: "财富与选择的科学：从亚当·斯密、马克思、凯恩斯、哈耶克到行为经济学",
      eraSpan: "16 世纪重商主义 — 公元 2026 年",
      accentColor: "#b87a24",
      intro: "市场“看不见的手”与政府“看得见的手”究竟该怎么配合？为什么会出现通货膨胀、金融危机与贫富分化？一卷梳理四百年经济学十大流派的世纪大辩论。",
      chapters: [
        {
          id: "world_economics",
          number: "专篇",
          title: "市场的呼吸与周期的密码：经济学四百年流派大辩论",
          subtitle: "从亚当·斯密、李嘉图、马克思到凯恩斯大战哈耶克、弗里德曼与博弈论",
          era: "公元 1776 年 — 今日",
          eraStart: 1776,
          eraEnd: 2026,
          regionLabel: "爱丁堡 · 伦敦 · 维也纳 · 剑桥 · 芝加哥",
          image: "assets/images/world_economics.jpg",
          imageCaption: "从港口商船到现代交易所：经济学研究的是在资源有限的世界里，亿万人如何合作创造并分配财富。",
          accentColor: "#b87a24",
          artifact: "ming_silver",
          artifactTitle: "古代商贸货币与金融天平意象",
          artifactDesc: "1776 年与美国《独立宣言》同年问世的《国富论》，正式宣告现代经济学成为一门独立科学。",
          mapConfig: {
            centerLonLat: [-20.0, 46.0],
            zoomDist: 10.6,
            routes: [
              { name: "经济学思想重镇（爱丁堡斯密→伦敦李嘉图/马克思→剑桥凯恩斯→维也纳哈耶克→芝加哥学派）", color: 0xe8bb66, lonLats: [[-3.18, 55.95], [-0.12, 51.5], [16.37, 48.2], [-87.62, 41.88]] }
            ],
            markers: [
              { name: "爱丁堡（1776亚当·斯密《国富论》诞生）", lonLat: [-3.18, 55.95], color: 0xe8bb66 },
              { name: "伦敦/剑桥（大卫·李嘉图、马克思、凯恩斯）", lonLat: [-0.12, 51.5], color: 0x4daac4 },
              { name: "芝加哥大学（弗里德曼货币主义与现代金融学派）", lonLat: [-87.62, 41.88], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "世界经济学七大核心学派全景对照表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>经济学流派</th><th>核心代表</th><th>代表作与关键词</th><th>核心主张与历史回响</th></tr></thead><tbody><tr><td><strong>古典经济学</strong><br/>1776—1870</td><td><strong>亚当·斯密、大卫·李嘉图、马尔萨斯</strong></td><td>《国富论》、劳动分工、“看不见的手”、<strong>比较优势理论</strong></td><td>主张自由市场、自由贸易与分工增值；李嘉图“比较优势”至今仍是国际贸易理论基石。</td></tr><tr><td><strong>马克思主义政治经济学</strong><br/>1867</td><td><strong>卡尔·马克思、恩格斯</strong></td><td>《资本论》、剩余价值论、周期性经济危机</td><td>深刻剖析资本主义生产过剩、劳资分配矛盾与资本集中规律，深刻重塑20世纪世界格局。</td></tr><tr><td><strong>新古典与边际革命</strong><br/>1870s—1920s</td><td><strong>门格尔、瓦尔拉斯、马歇尔</strong></td><td>边际效用、供需曲线均衡、理性经济人</td><td>解释了“为什么钻石比救命的水贵”（边际效用递减），将微观经济学高度数学化。</td></tr><tr><td><strong>凯恩斯主义（宏观经济学诞生）</strong><br/>1936</td><td><strong>约翰·梅纳德·凯恩斯</strong></td><td>《就业、利息和货币通论》、有效需求不足、逆周期财政刺激</td><td>应对1929大萧条提出“市场不会自动出清”，政府须在衰退期借债投资修基建拉动就业（罗斯福新政理论核心）。</td></tr><tr><td><strong>奥地利学派与货币主义</strong><br/>1940s—1980s</td><td><strong>哈耶克、米尔顿·弗里德曼</strong></td><td>《通往奴役之路》、市场价格信号、“通胀归根结底是货币现象”</td><td>警示政府过度干预与滥发货币的“滞胀”恶果，深刻影响1980年代里根、撒切尔减税与市场化改革。</td></tr><tr><td><strong>博弈论与新制度经济学</strong><br/>1950s—1990s</td><td><strong>冯·诺依曼、约翰·纳什、科斯、道格拉斯·诺斯</strong></td><td><strong>纳什均衡</strong>、交易成本、产权制度决定长期国运</td><td>将战略互动（囚徒困境）与法治产权纳入经济分析，解释“为何同样资源在不同制度下贫富悬殊”。</td></tr><tr><td><strong>行为经济学与当代前沿</strong><br/>1990s—今日</td><td><strong>丹尼尔·卡尼曼、理查德·塞勒、阿西莫格鲁</strong></td><td>《思考，快与慢》、前景理论、助推（Nudge）、包容性制度</td><td>打破“人是绝对理性机器”假设，揭示损失厌恶、羊群效应与制度创新对现代经济与AI时代的深刻影响。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "经济学之父", value: "亚当·斯密（1776《国富论》提出分工与“看不见的手”）" },
            { label: "百年世纪大辩论", value: "凯恩斯（政府逆周期调控）⇄ 哈耶克/弗里德曼（市场自发秩序）" },
            { label: "跨界奇迹", value: "心理学家丹尼尔·卡尼曼凭借行为研究斩获 2002 年诺贝尔经济学奖" }
          ],
          folklore: [
            {
              title: "经济学名言溯源：凯恩斯怼古典经济学的那句“长期来看，我们都死了”，真是他说的？",
              tag: "大师金句 · 百年争鸣",
              story:
                "古典经济学家坚信，发生经济危机时政府啥都别干，“从长期来看”市场自己会自动恢复平衡。凯恩斯听完不耐烦地回敬了一句：“从长期来看，我们都已经死了！”",
              factCheck:
                "正史考辨：千真万确！出自凯恩斯 1923 年著作《货币改革论》（In the long run we are all dead）。他并非主张短视挥霍，而是抨击那种面对暴风雪失业潮却只坐等市场“长期自动修复”的冷漠教条——今天各国央行与财政部的逆周期调节，依然在凯恩斯与哈耶克的动态平衡之间行走。"
            }
          ]
        }
      ]
    },

    // === 6. 心理学史 ===
    {
      id: "wvol_psychology",
      volumeNumber: "心理",
      shortTitle: "世界心理学史",
      category: "culture",
      coverImage: "assets/images/world_psychology.jpg",
      volumeTitle: "向内探索宇宙：从冯特实验室、弗洛伊德潜意识、行为主义到认知神经科学",
      eraSpan: "公元 1879 年 — 公元 2026 年",
      accentColor: "#7a4b9e",
      intro: "艾宾浩斯说：“心理学有一个漫长的过去，却只有一个短暂的历史。”从 1879 年德国莱比锡首个心理学实验室算起，短短一百五十年，人类如何揭开潜意识、记忆曲线、依恋关系、认知偏差与大脑神经网络的奥秘？",
      chapters: [
        {
          id: "world_psychology",
          number: "专篇",
          title: "心灵的七重奏：从弗洛伊德、巴甫洛夫、马斯洛到现代认知神经科学",
          subtitle: "精神分析、行为主义、人本主义与认知革命——读懂人为什么会遗忘、盲从、焦虑与自我实现",
          era: "公元 1879 年 — 今日",
          eraStart: 1879,
          eraEnd: 2026,
          regionLabel: "莱比锡 · 维也纳 · 圣彼得堡 · 苏黎世 · 哈佛/斯坦福",
          image: "assets/images/world_psychology.jpg",
          imageCaption: "大脑是已知宇宙中最复杂的结构：一千亿个神经元编织出记忆、梦境、共情与自我意识。",
          accentColor: "#7a4b9e",
          artifact: "world_column",
          artifactTitle: "心灵之镜与古典书斋意象",
          artifactDesc: "从弗洛伊德著名的维也纳躺椅到现代功能磁共振（fMRI）脑成像，心理学完成了从哲思向实证脑科学的跃迁。",
          mapConfig: {
            centerLonLat: [10.0, 49.0],
            zoomDist: 9.2,
            routes: [
              { name: "现代心理学诞生与扩散轴线（莱比锡冯特→维也纳弗洛伊德→瑞士皮亚杰→美国哈佛/斯坦福）", color: 0x9b6bc4, lonLats: [[12.37, 51.34], [16.37, 48.2], [6.14, 46.2], [-71.11, 42.37]] }
            ],
            markers: [
              { name: "莱比锡大学（1879威廉·冯特建立世界首个心理学实验室）", lonLat: [12.37, 51.34], color: 0xe8bb66 },
              { name: "维也纳（弗洛伊德精神分析 · 阿德勒个体心理学）", lonLat: [16.37, 48.2], color: 0xd95343 },
              { name: "日内瓦/瑞士（荣格集体潜意识 · 皮亚杰儿童发展心理学）", lonLat: [6.14, 46.2], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "心理学六大核心流派与殿堂大师全景图",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>心理学流派</th><th>核心代表</th><th>核心概念与经典实验</th><th>对生活、教育与社会的深远影响</th></tr></thead><tbody><tr><td><strong>1. 实验心理学诞生</strong><br/>1879—1900</td><td><strong>威廉·冯特、艾宾浩斯、威廉·詹姆斯</strong></td><td>世界首个心理学实验室、<strong>艾宾浩斯遗忘曲线</strong>、机能主义《心理学原理》</td><td>心理学正式从哲学独立为实证科学；遗忘曲线至今指导全球高效学习与记忆。</td></tr><tr><td><strong>2. 精神分析学派（第一势力）</strong><br/>1900起</td><td><strong>弗洛伊德、荣格、阿德勒</strong></td><td><strong>潜意识</strong>、本我/自我/超我、《梦的解析》、心理防御机制、荣格原型与<strong>内向/外向人格</strong>、阿德勒自卑与超越</td><td>揭示童年经历与潜意识动机对人格的深层塑造，催生现代心理咨询与心理治疗。</td></tr><tr><td><strong>3. 行为主义（第二势力）</strong><br/>1913—1960s</td><td><strong>巴甫洛夫、华生、斯金纳</strong></td><td><strong>经典条件反射</strong>（狗听铃流口水）、操作性条件反射与“斯金纳箱”奖惩强化</td><td>深刻影响现代教育激励、习惯养成、动物训练乃至互联网产品激励机制。</td></tr><tr><td><strong>4. 人本主义（第三势力）</strong><br/>1950s—1970s</td><td><strong>马斯洛、卡尔·罗杰斯</strong></td><td><strong>马斯洛需求层次金字塔</strong>（生理→安全→归属→尊重→自我实现）、来访者中心“无条件积极关注”</td><td>反对把人简化为动物或病患，强调尊严、潜能与现代企业管理激励。</td></tr><tr><td><strong>5. 发展与社会心理学</strong><br/>20世纪中后期</td><td><strong>皮亚杰、鲍尔比、米尔格拉姆、津巴多、班杜拉</strong></td><td>儿童认知四阶段、<strong>依恋理论</strong>、服从权威电击实验、斯坦福监狱实验、社会观察学习</td><td>彻底革新现代幼儿养育与中小学教育，并警示群体盲从与制度环境对人性的巨大左右力。</td></tr><tr><td><strong>6. 认知革命与脑神经科学</strong><br/>1960s—今日</td><td><strong>乔姆斯基、丹尼尔·卡尼曼、阿莫斯·特沃斯基、贝克</strong></td><td><strong>系统1（直觉快思考）与系统2（理性慢思考）</strong>、认知行为疗法（CBT）、fMRI 脑成像与人工智能认知建模</td><td>CBT 成为全球循证最强的抑郁焦虑疗法；认知科学更直接与现代 AI 深度学习相互启发！</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "学科诞生日", value: "1879年威廉·冯特在德国莱比锡大学创立首个心理学实验室" },
            { label: "三大传统势力", value: "精神分析（弗洛伊德）· 行为主义（斯金纳）· 人本主义（马斯洛）" },
            { label: "当代两大支柱", value: "认知行为疗法（CBT）+ 认知神经科学（脑成像与AI互鉴）" }
          ],
          folklore: [
            {
              title: "你每天都在用的“MBTI 16 型人格”，源头竟然是瑞士心理学大师荣格 1921 年写的书？",
              tag: "荣格心理类型 · 百年演变",
              story:
                "如今年轻人见面常问“你是 E 人还是 I 人？”——这套风靡全球的性格分类，原型正来自卡尔·荣格 1921 年名著《心理类型》！",
              factCheck:
                "学术考辨：二战期间美国一对热爱心理学的母女（迈尔斯与布里格斯）根据荣格的内倾/外倾、感觉/直觉、思考/情感理论，补充判断/感知维度编成了 MBTI 量表。现代学院派心理学虽更推崇信效度更高的“<strong>大五人格（Big Five）</strong>”，但荣格关于人类性格光谱差异的洞见依然闪耀百年。"
            }
          ]
        }
      ]
    },

    // === 7. 医学史 ===
    {
      id: "wvol_medicine",
      volumeNumber: "医学",
      shortTitle: "世界医学史",
      category: "culture",
      coverImage: "assets/images/world_medicine.jpg",
      volumeTitle: "与死神赛跑三千年：从希波克拉底、中医经典、疫苗麻醉抗生素到基因与免疫疗法",
      eraSpan: "公元前 5 世纪 — 公元 2026 年",
      accentColor: "#267a6e",
      intro: "两百年前人类平均预期寿命还不足 35 岁，一次伤口感染、一次分娩或一场天花就可能致命。医学如何用公共卫生、疫苗、麻醉、无菌术、抗生素与现代循证医学，把人类寿命翻了一倍还多？",
      chapters: [
        {
          id: "world_medicine",
          number: "专篇",
          title: "人类平均寿命翻倍的奇迹：现代医学五大救命发明与东西方传统医学智慧",
          subtitle: "从《黄帝内经》、希波克拉底、詹纳牛痘、巴斯德细菌论、青霉素到青蒿素与癌症免疫治疗",
          era: "公元前 5 世纪 — 今日",
          eraStart: -400,
          eraEnd: 2026,
          regionLabel: "古希腊科斯岛 · 中国中原 · 巴格达 · 伦敦 · 巴黎",
          image: "assets/images/world_medicine.jpg",
          imageCaption: "仁心仁术越千年：每一次对抗瘟疫与病痛的胜利，背后都是无数医者以身试险的勇气与智慧。",
          accentColor: "#267a6e",
          artifact: "keju_brush",
          artifactTitle: "古典医书与本草药钵意象",
          artifactDesc: "从中国宋代人痘接种术到英国詹纳牛痘疫苗，最终在 1980 年让肆虐人类三千年的天花彻底灭绝。",
          mapConfig: {
            centerLonLat: [45.0, 36.0],
            zoomDist: 10.6,
            routes: [
              { name: "东西方医学智慧与现代医学突破节点（中原中医→巴格达阿维森纳→古希腊→巴黎巴斯德→伦敦弗莱明）", color: 0x3fb381, lonLats: [[113.5, 34.5], [44.36, 33.31], [27.0, 36.8], [2.35, 48.85], [-0.12, 51.5]] }
            ],
            markers: [
              { name: "中国（《黄帝内经》、张仲景、李时珍《本草纲目》、屠呦呦青蒿素）", lonLat: [114.3, 30.58], color: 0xd95343 },
              { name: "古希腊科斯岛（希波克拉底脱离巫术、立医德誓言）", lonLat: [27.0, 36.8], color: 0x4daac4 },
              { name: "巴黎/伦敦（巴斯德疫苗、李斯特无菌术、弗莱明青霉素）", lonLat: [-0.12, 51.5], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "医学史七大救命转折：人类如何把死神一步步逼退？",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>历史阶段</th><th>代表人物</th><th>里程碑突破</th><th>拯救了多少人类生命？</th></tr></thead><tbody><tr><td><strong>1. 古代医学脱离巫术</strong><br/>前5世纪—公元11世纪</td><td><strong>希波克拉底、扁鹊、张仲景、华佗、阿维森纳、李时珍</strong></td><td>《希波克拉底誓言》；中医《黄帝内经》《伤寒杂病论》《本草纲目》；阿拉伯《医典》</td><td>告别鬼神巫术，建立系统临床观察、辨证施治与庞大草药宝库（明代中国发明“人痘接种术”防天花！）。</td></tr><tr><td><strong>2. 解剖与循环革命</strong><br/>1543—1628</td><td><strong>维萨里、威廉·哈维</strong></td><td>实证人体解剖学、《心血运动论》发现血液循环</td><td>第一次看清人体器官真实构造与循环机制。</td></tr><tr><td><strong>3. 疫苗与公共卫生</strong><br/>1796—1880s</td><td><strong>爱德华·詹纳、约翰·斯诺、路易·巴斯德、科赫</strong></td><td><strong>牛痘疫苗</strong>、清洁饮水与排污工程、<strong>细菌致病学说</strong>与狂犬疫苗</td><td><strong>疫苗 + 洁净水源</strong>是人类历史上延长预期寿命功劳最大的两项奇迹，1980年彻底根除天花！</td></tr><tr><td><strong>4. 麻醉、无菌与影像</strong><br/>1846—1895</td><td><strong>莫顿、塞麦尔维斯、李斯特、伦琴</strong></td><td>乙醚全身麻醉、医生洗手消毒与石炭酸无菌手术、<strong>X 射线</strong>透视人体</td><td>让外科手术告别“按住病人活锯”的血腥噩梦，术后感染死亡率断崖式暴跌。</td></tr><tr><td><strong>5. 抗生素与抗疟革命</strong><br/>1928—1970s</td><td><strong>亚历山大·弗莱明、弗洛里、钱恩、屠呦呦</strong></td><td><strong>青霉素（盘尼西林）</strong>量产；中国<strong>屠呦呦</strong>受晋代葛洪《肘后备急方》启发提纯<strong>青蒿素</strong></td><td>终结小伤口化脓致命的时代，青蒿素更挽救全球数百万疟疾患者生命（2015诺贝尔医学奖）。</td></tr><tr><td><strong>6. 循证医学、移植与靶向免疫</strong><br/>1950s—今日</td><td><strong>随机双盲对照试验（RCT）、本庶佑、艾利森、卡里科</strong></td><td>严格双盲验证疗效、器官移植、<strong>PD-1 癌症免疫治疗、CAR-T 细胞疗法、mRNA 疫苗</strong>与 AI 制药</td><td>医学进入精准靶向与个体化时代，越来越多绝症正向慢性病可控化转化。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "寿命奇迹", value: "1800年全球预期寿命不足32岁 → 今日超 73 岁（中国已达 78.6 岁）" },
            { label: "三大护命基石", value: "清洁饮水卫生 · 疫苗接种 · 抗生素/麻醉无菌手术" },
            { label: "中西合璧典范", value: "屠呦呦从东晋《肘后备急方》冷浸法灵感提纯青蒿素，造福全人类" }
          ],
          folklore: [
            {
              title: "令人唏嘘的医学英雄：第一个发现“医生接生前洗手就能救活产妇”的医生，当年竟然被同行排挤疯了？",
              tag: "塞麦尔维斯 · 真理的代价",
              story:
                "1847 年维也纳医院产科里，医生接生病房的产妇死亡率竟然比助产士病房高出五倍！年轻医生<strong>塞麦尔维斯</strong>发现原因竟是医生刚解剖完尸体不洗手就去接生，于是强制大家用漂白粉洗手，死亡率瞬间从 18% 降到 1%！",
              factCheck:
                "正史考辨：真实悲剧！当时细菌学说尚未诞生，维也纳医学权威觉得“绅士医生的手怎么可能是脏的”，竟群起攻之将塞麦尔维斯解雇并送进精神病院惨死。直到十几年后巴斯德证实微生物存在，世人才追尊他为“<strong>母亲们的救世主</strong>”。"
            }
          ]
        }
      ]
    },

    // === 8. 其它主要基础学科：天文学史 + 法学与社会学史 ===
    {
      id: "wvol_astronomy_law",
      volumeNumber: "诸学科",
      shortTitle: "天文·法学·社会学史",
      category: "culture",
      coverImage: "assets/images/world_astronomy_law.jpg",
      volumeTitle: "仰望星空与构建秩序：天文学史 × 法学与社会学史双璧",
      eraSpan: "公元前 2000 年 — 公元 2026 年",
      accentColor: "#3b528a",
      intro: "康德说：“世界上有两件东西最能震撼心灵——头顶的灿烂星空，和心中的道德律。”本卷上篇仰望宇宙，纵览人类天文学四千年；下篇俯察人间，梳理解读法学、政治学与社会学如何构筑现代文明秩序。",
      chapters: [
        {
          id: "world_astronomy",
          number: "第一章",
          title: "天文学史：从巴比伦星表、日心说、哈勃深空到韦伯望远镜与黑洞照片",
          subtitle: "人类如何一步步量出地球并非宇宙中心、太阳只是银河系两千亿颗普通恒星之一？",
          era: "公元前 2000 年 — 今日",
          eraStart: -2000,
          eraEnd: 2026,
          regionLabel: "巴比伦 · 河南登封观星台 · 托伦 · 帕洛玛山 · 太空轨道",
          image: "assets/images/world_astronomy_law.jpg",
          imageCaption: "从肉眼观星历法到捕捉 135 亿年前宇宙第一缕微光：天文学不断刷新人类的宇宙尺度与谦卑。",
          accentColor: "#26467a",
          artifact: "world_astrolabe",
          artifactTitle: "古典天文浑天仪与星盘",
          artifactDesc: "从中国张衡浑天仪、郭守敬简仪到詹姆斯·韦伯红外太空望远镜，观测工具的跃升决定了宇宙边界。",
          mapConfig: {
            centerLonLat: [-40.0, 35.0],
            zoomDist: 11.2,
            routes: [
              { name: "人类望远镜观测升级轨迹（中原观星台→欧洲波兰/意大利→美国威尔逊山哈勃→智利阿塔卡马高地）", color: 0xe8bb66, lonLats: [[113.1, 34.4], [18.6, 53.01], [-118.06, 34.22], [-67.75, -23.02]] }
            ],
            markers: [
              { name: "河南登封观星台（元代郭守敬《授时历》误差仅26秒）", lonLat: [113.1, 34.4], color: 0xe8bb66 },
              { name: "美国威尔逊山天文台（1929哈勃发现河外星系与宇宙膨胀）", lonLat: [-118.06, 34.22], color: 0x4daac4 },
              { name: "智利阿塔卡马高原 / 中国贵州 FAST 天眼（全球射电与光学观测巅峰）", lonLat: [-67.75, -23.02], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "人类宇宙观的五次惊天扩容",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>宇宙观跃迁</th><th>代表天文学家</th><th>颠覆性发现</th><th>人类视野的尺度飞跃</th></tr></thead><tbody><tr><td><strong>1. 古代星历与地心说</strong></td><td>巴比伦星官、<strong>张衡、托勒密、郭守敬</strong></td><td>编制精准农耕太阳历、记录最早超新星（北宋1054蟹状星云“天关客星”）、托勒密地心体系</td><td>建立系统天球坐标与精准日食月食推算。</td></tr><tr><td><strong>2. 日心说与望远镜革命</strong><br/>1543—1610</td><td><strong>哥白尼、第谷、开普勒、伽利略</strong></td><td>确立太阳系行星椭圆轨道，伽利略望远镜看见月球环形山与木星四卫星</td><td>打破“地球居宇宙中心”千年教条，迈入实证天体力学时代。</td></tr><tr><td><strong>3. 星系与宇宙大爆炸</strong><br/>1920s—1965</td><td><strong>埃德温·哈勃、勒梅特、彭齐亚斯、威尔逊</strong></td><td>证实仙女座是银河系之外的独立星系、发现<strong>宇宙正在加速膨胀</strong>与宇宙微波背景辐射</td><td>确立 <strong>138 亿年大爆炸宇宙学</strong>，可观测宇宙包含逾两万亿个星系！</td></tr><tr><td><strong>4. 多信使与深空时代</strong><br/>1990—今日</td><td><strong>哈勃/韦伯望远镜、LIGO、事件视界望远镜、中国 FAST 天眼</strong></td><td>发现逾 5500 颗系外行星、2015 首次探测到<strong>引力波</strong>、2019 拍下人类首张<strong>黑洞照片</strong>、嫦娥月背采样与火星车</td><td>从单一光学迈向引力波、射电、红外多信使观测，开启探索地外生命新纪元。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "中国古代天文奇功", value: "北宋 1054 年精确记录超新星爆发，造就今日著名“蟹状星云”" },
            { label: "宇宙年龄与规模", value: "约 138 亿年 · 可观测宇宙直径约 930 亿光年" },
            { label: "大国重器", value: "中国 500 米口径“天眼 FAST”射电望远镜已发现逾千颗新脉冲星" }
          ],
          folklore: [
            {
              title: "天文趣闻：1964 年两位美国工程师清理天线上的“鸽子粪”时，竟然意外捡到了宇宙大爆炸的诺贝尔奖？",
              tag: "宇宙微波背景 · 最美意外",
              story:
                "贝尔实验室的彭齐亚斯和威尔逊调试卫星天线时，总听到挥之不去的背景噪声，以为是天线里的鸽子窝干扰，辛苦爬进去扫完鸽粪噪声居然还在！",
              factCheck:
                "正史考辨：千真万确！他们排除了一切地面和仪器干扰后，普林斯顿物理学家激动地告诉他们：你们听到的不是杂音，而是<strong>138 亿年前宇宙大爆炸残留在整个宇宙空间的“余温回声”（2.7K 宇宙微波背景辐射）</strong>！两人因此斩获 1978 年诺贝尔物理学奖。"
            }
          ]
        },
        {
          id: "world_law_sociology",
          number: "第二章",
          title: "法学、社会学与现代学科体系：从汉谟拉比法典、罗马法到韦伯与全球治理",
          subtitle: "人类如何用成文法、程序正义与社会科学，把亿万陌生人组织成合作共赢的现代社会？",
          era: "公元前 1754 年 — 今日",
          eraStart: -1754,
          eraEnd: 2026,
          regionLabel: "巴比伦 · 罗马 · 伦敦 · 巴黎 · 柏林 · 纽约联合国",
          image: "assets/images/world_astronomy_law.jpg",
          imageCaption: "法律划定自由的边界，社会学透视制度的脉络：人文社科与自然科学共同支撑起现代文明的穹顶。",
          accentColor: "#6e4b8a",
          artifact: "official_jade",
          artifactTitle: "古典法典石碑与正义天平意象",
          artifactDesc: "从两河法典、唐律疏议、罗马民法大全到现代国际法，法治让社会告别弱肉强食的丛林法则。",
          mapConfig: {
            centerLonLat: [10.0, 46.0],
            zoomDist: 9.2,
            routes: [
              { name: "世界两大法系与社会学摇篮（罗马大陆法→巴黎拿破仑法典 / 伦敦普通法→柏林韦伯社会学）", color: 0x9b6bc4, lonLats: [[12.49, 41.9], [2.35, 48.85], [-0.12, 51.5], [13.4, 52.52]] }
            ],
            markers: [
              { name: "罗马/巴黎（大陆法系：罗马法→《拿破仑法典》）", lonLat: [12.49, 41.9], color: 0xd95343 },
              { name: "伦敦（英美普通法系：判例法、陪审团、大宪章）", lonLat: [-0.12, 51.5], color: 0x4daac4 },
              { name: "巴黎/海德堡（孔德、涂尔干、马克思、马克斯·韦伯社会学奠基）", lonLat: [8.69, 49.4], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "法学、社会学与现代人文社科核心谱系",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>学科领域</th><th>核心奠基人物 / 典籍</th><th>核心思想与制度支柱</th><th>如何支撑今天的现代生活？</th></tr></thead><tbody><tr><td><strong>世界法学两大法系与中华法系</strong></td><td>《汉谟拉比法典》、<strong>《十二铜表法》与《民法大全》</strong>、《唐律疏议》、<strong>孟德斯鸠、贝卡利亚</strong>、《拿破仑法典》</td><td>① <strong>大陆法系</strong>（重成文法典：欧陆、中国、日韩等）；<br/>② <strong>英美普通法系</strong>（重判例法、陪审团与程序正义）；<br/>③ 现代法治核心：罪刑法定、无罪推定、契约自由与知识产权保护。</td><td>让你买房签合同、网购维权、保护发明专利与人身安全都有可预期的公平底线。</td></tr><tr><td><strong>社会学（现代性透视镜）</strong></td><td><strong>奥古斯特·孔德、卡尔·马克思、埃米尔·涂尔干、马克斯·韦伯</strong>（三大奠基人）</td><td>孔德首创“社会学”；涂尔干揭示社会分工与“失范（Anomie）”；<strong>韦伯</strong>《新教伦理与资本主义精神》剖析现代科层制理性化与“铁笼”隐忧。</td><td>帮助人类理解城市化、阶层流动、组织科层制与信息时代社群孤立等深层社会问题。</td></tr><tr><td><strong>人类学与历史学</strong></td><td><strong>希罗多德、司马迁、博厄斯、马林诺夫斯基、费孝通</strong></td><td>打破“文化中心主义”提倡文化相对论与田野调查；中国社会学大家<strong>费孝通</strong>《乡土中国》精辟提出“差序格局”。</td><td>让不同民族学会平等理解多元文化，读懂人类社会从部落到全球化的演进密码。</td></tr><tr><td><strong>语言学与信息传播学</strong></td><td><strong>索绪尔、乔姆斯基、香农</strong></td><td>索绪尔结构主义语言学；乔姆斯基生成语法；<strong>香农信息论</strong>（发明比特 Bit 与信息熵）。</td><td>香农信息论与语言学直接构成了互联网通信压缩与当代大语言模型（LLM）的底层基石！</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "社会学三巨头", value: "卡尔·马克思、埃米尔·涂尔干、马克斯·韦伯" },
            { label: "世界主要法系", value: "大陆法系（成文法）· 英美法系（判例法）· 中华法系（礼法合一）" },
            { label: "中国社科经典", value: "费孝通《乡土中国》（以“差序格局”一语道破中国传统社会结构）" }
          ],
          folklore: [
            {
              title: "法学冷知识：意大利贵族青年贝卡利亚 26 岁写的一本小册子，怎么就让整个欧洲废除了酷刑？",
              tag: "现代刑法之父 · 《论犯罪与刑罚》",
              story:
                "1764 年，26 岁的切萨雷·贝卡利亚匿名出版了薄薄一本《论犯罪与刑罚》，痛斥中世纪刑讯逼供与残酷死刑毫无威慑力，结果瞬间风靡全欧洲，连俄国叶卡捷琳娜大帝和美国开国元勋都拿来当枕边书！",
              factCheck:
                "正史考辨：千真万确！贝卡利亚首次系统提出“<strong>罪刑法定、罪刑相适应、刑罚的确定性比残酷性更有效、废除刑讯逼供</strong>”四大现代刑法原则，直接推动 18—19 世纪欧洲各国陆续废止酷刑与野蛮肉刑，被尊为“现代刑法之父”。"
            }
          ]
        }
      ]
    },

    // === 9. 人类传染病史 ===
    {
      id: "wvol_epidemics",
      volumeNumber: "瘟疫史",
      shortTitle: "世界传染病史",
      category: "culture",
      coverImage: "assets/images/world_epidemics.jpg",
      volumeTitle: "看不见的帝国塑造者：人类传染病史与九次改变世界走向的大瘟疫",
      eraSpan: "公元前 430 年 — 公元 2026 年",
      accentColor: "#7a3b42",
      intro: "比起刀剑与炮火，看不见的病毒与细菌曾更深刻地改写过人类历史：雅典瘟疫终结黄金时代、黑死病意外瓦解欧洲农奴制并催生文艺复兴、天花重塑整个美洲大陆、1918 大流感加速一战落幕，而现代疫苗与公共卫生最终教会人类如何战胜瘟疫！",
      chapters: [
        {
          id: "world_epidemics",
          number: "专篇",
          title: "从查士丁尼瘟疫、黑死病、1918 大流感至现代防疫：瘟疫如何改写世界史？",
          subtitle: "九次大规模传染病全景复盘：病原真相、历史冲击与人类科学防疫的伟大觉醒",
          era: "公元前 430 年 — 今日",
          eraStart: 1347,
          eraEnd: 2026,
          regionLabel: "雅典 · 君士坦丁堡 · 威尼斯 · 美洲 · 伦敦 · 哈尔滨 · 全球",
          image: "assets/images/world_epidemics.jpg",
          imageCaption: "从威尼斯“四十天检疫（Quarantine）”到现代基因测序与疫苗：每一次大瘟疫的痛楚，都倒逼出人类公共卫生与医学的新防线。",
          accentColor: "#7a3b42",
          artifact: "world_astrolabe",
          artifactTitle: "显微镜与现代疫苗瓶意象",
          artifactDesc: "英文“隔离（Quarantine）”一词正源自 14 世纪威尼斯面对黑死病时强制商船停泊检疫 40 天（quaranta giorni）的创举。",
          mapConfig: {
            centerLonLat: [25.0, 36.0],
            zoomDist: 11.0,
            routes: [
              { name: "1347—1351黑死病沿商路传播路线（中亚→克里米亚卡法→西西里→威尼斯→巴黎→伦敦）", color: 0xd95343, lonLats: [[66.96, 39.65], [35.38, 45.03], [15.55, 38.19], [12.31, 45.44], [2.35, 48.85], [-0.12, 51.5]] }
            ],
            markers: [
              { name: "雅典 / 君士坦丁堡（前430雅典瘟疫 · 541查士丁尼瘟疫）", lonLat: [28.98, 41.01], color: 0xe8bb66 },
              { name: "威尼斯（黑死病期间发明人类最早海港隔离检疫 Quarantine）", lonLat: [12.31, 45.44], color: 0xd95343 },
              { name: "伦敦宽街（1854约翰·斯诺绘制霍乱地图开创现代流行病学）", lonLat: [-0.13, 51.51], color: 0x4daac4 },
              { name: "中国哈尔滨（1910伍连德首创“伍氏口罩”与隔离法4个月扑灭东北大鼠疫）", lonLat: [126.64, 45.75], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "改写人类文明走向的九次大规模传染病全景表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>大瘟疫与年代</th><th>病原与死亡规模</th><th>历史进程与深远影响（政治 · 经济 · 社会）</th></tr></thead><tbody><tr><td><strong>1. 雅典大瘟疫</strong><br/>前430—前426</td><td>疑似伤寒/斑疹伤寒 · 雅典人口锐减 1/3</td><td>爆发于伯罗奔尼撒战争期间，夺走伟大领袖<strong>伯里克利</strong>生命，动摇雅典民主自信与霸权，最终败于斯巴达。</td></tr><tr><td><strong>2. 安东尼瘟疫 & 查士丁尼瘟疫</strong><br/>165—180 / 541—542</td><td>天花/麻疹；首轮鼠疫 · 合计致死数千万人</td><td>安东尼瘟疫终结两百年“罗马和平”（同时期东汉建安大疫促成张仲景著《伤寒杂病论》）；<strong>查士丁尼瘟疫</strong>让拜占庭帝国元气大伤，直接断送重建统一罗马帝国的最后机会，加速中世纪到来。</td></tr><tr><td><strong>3. 黑死病（中世纪大鼠疫）</strong><br/>1347—1353</td><td><strong>鼠疫杆菌</strong>（跳蚤传播）· 夺走欧洲 <strong>30%—50% 人口</strong>（约2500万—5000万）</td><td>人类史上最震撼的社会大重构：① 动摇天主教廷“绝对权威”，催生质疑与<strong>文艺复兴人文主义</strong>；② 劳动力极度短缺令幸存农民工资暴涨、<strong>加速西欧农奴制瓦解</strong>；③ 威尼斯首创 40 天海港隔离（Quarantine），近代公共卫生由此萌芽。</td></tr><tr><td><strong>4. 美洲天花“哥伦布大交换”</strong><br/>16世纪起</td><td><strong>天花、麻疹、流感</strong>（旧大陆带入）· 美洲原住民骤减 <strong>80%—90%</strong></td><td>因美洲数万年与欧亚隔离毫无免疫力，病毒比西班牙火枪更具毁灭力——阿兹特克与印加两大帝国迅速崩塌，欧洲全面殖民美洲，间接催生残酷的跨大西洋黑奴贸易。</td></tr><tr><td><strong>5. 明末华北鼠疫大流行</strong><br/>1633—1644</td><td>肺鼠疫/腺鼠疫（叠加小冰期旱蝗）· 华北京师死亡枕藉</td><td>1644 年李自成兵临北京城下时，守城明军已因大疫倒下过半，“十室九空”，成为压垮大明帝国的最后一根稻草。</td></tr><tr><td><strong>6. 19 世纪全球霍乱大流行</strong><br/>1817—1923（六次）</td><td><strong>霍乱弧菌</strong>（污染水源传播）· 全球数百万人丧生</td><td><strong>倒逼出现代城市地下排污系统与自来水革命！</strong>1854 年英国医生<strong>约翰·斯诺</strong>在伦敦宽街用“地图打点法”锁定受污染水泵，亲手开创<strong>现代流行病学</strong>。</td></tr><tr><td><strong>7. 1910 中国东北肺鼠疫与“伍氏口罩”</strong><br/>1910—1911</td><td>肺鼠疫（飞沫传播）· 死亡约 6 万人</td><td>剑桥医学博士<strong>伍连德</strong>临危受命赴哈尔滨，首次发现鼠疫可经空气飞沫人传人，发明双层纱布<strong>“伍氏口罩”</strong>、隔离病患与火化遗体，仅用 <strong>4 个月</strong>彻底扑灭大疫，赢得世界医学界最高赞誉（“中国现代检疫之父”）。</td></tr><tr><td><strong>8. 1918 年大流感（俗称西班牙流感）</strong><br/>1918—1920</td><td><strong>H1N1 甲型流感病毒</strong> · 全球感染约 5 亿，致死 <strong>5000 万—1 亿人</strong>（远超一战战死人数）</td><td>借一战运兵船迅速席卷全球、专攻免疫过激的青壮年；直接加速 1918 年第一次世界大战停战，并推动欧美各国正式建立国家公共卫生部与全民医疗监测网。</td></tr><tr><td><strong>9. 天花根除、艾滋病、SARS 与新冠疫情</strong><br/>1980—2023</td><td>天花（已灭绝）· HIV · 冠状病毒（SARS / COVID-19）</td><td>① <strong>1980 年世界卫生组织宣布天花在全球彻底根除</strong>——人类首次靠全球协作消灭一种致命传染病；② 2003 SARS 完善疾控直报体系；③ 2020 新冠大流行重塑全球供应链与远程办公，并加速 <strong>mRNA 疫苗技术</strong>与基因测序跨越式成熟。</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "历史的镜子：人类战胜瘟疫的“四件终极武器”",
              paragraphs: [
                "从束手无策祈求神明，到彻底灭绝天花、半年研发 mRNA 疫苗，人类在三千年传染病史中锻造出四件最锋利的武器：①<strong>清洁饮水、排污与城市卫生基建</strong>（消灭霍乱、伤寒的根本）；②<strong>科学隔离与流行病学溯源</strong>（威尼斯 Quarantine、斯诺地图、伍连德口罩）；③<strong>疫苗、抗生素与抗病毒药物</strong>（詹纳牛痘、巴斯德、青霉素、现代靶向药与 mRNA）；④<strong>信息透明与全球科研协作</strong>（病毒基因序列全球共享）。历史一再证明：病毒没有国界，唯有科学与理性协作，才是人类穿越每一次危机最可靠的方舟。"
              ]
            }
          ],
          keyFacts: [
            { label: "人类最伟大防疫胜利", value: "1980 年天花在全球彻底灭绝（唯一被人类根除的烈性传染病）" },
            { label: "中国近代防疫丰碑", value: "1910 年伍连德发明“伍氏口罩”4 个月扑灭东北大鼠疫" },
            { label: "意外历史推手", value: "黑死病瓦解西欧农奴制 · 霍乱倒逼现代自来水与下水道革命" }
          ],
          folklore: [
            {
              title: "名字冤案：1918 年夺走数千万人生命的“西班牙大流感”，源头其实根本不在西班牙？",
              tag: "战时新闻审查 · 历史冷知识",
              story:
                "历史上最惨烈的 1918 年大流感为什么背上了“西班牙”的名字？难道病毒最早爆发在马德里吗？",
              factCheck:
                "正史考辨：西班牙其实是替交战国背了黑锅！1918 年正值一战最后关头，最早爆发严重疫情的美国军营、英国、法国与德国为了不打击士气，全部实施了严格的<strong>战时新闻审查</strong>严禁报道瘟疫；唯独保持中立的<strong>西班牙</strong>没有新闻管制，如实报道了本国疫情（连国王阿方索十三世都染病），于是全世界报纸都以为只有西班牙闹瘟疫，阴差阳错叫成了“西班牙大流感”！"
            }
          ]
        }
      ]
    }
  ];

  window.WORLD_VOLUMES = [...(window.WORLD_VOLUMES || []), ...DISCIPLINE_VOLUMES];

  if (window.WORLD_SPACETIME_DATA && window.WORLD_SPACETIME_DATA.moments) {
    window.WORLD_SPACETIME_DATA.moments.push(
      { id: "wm_math_euclid", year: -300, title: "欧几里得《几何原本》与五千年数学演绎大厦", chapterId: "world_math", lonLat: [29.92, 31.2], summary: "从公理几何、印度“0”、微积分到黎曼几何与图灵计算，数学构筑了人类理性最坚固的灯塔。" },
      { id: "wm_phys_maxwell", year: 1865, title: "麦克斯韦方程组统一光电与磁，现代物理风暴前夜", chapterId: "world_physics", lonLat: [-0.12, 51.5], summary: "从牛顿力学、电磁统一到相对论与量子标准模型，物理学四次大统一重塑人类科技上限。" },
      { id: "wm_chem_mendeleev", year: 1869, title: "门捷列夫发现元素周期表，化学迈入精准造物时代", chapterId: "world_chemistry", lonLat: [30.33, 59.93], summary: "从拉瓦锡氧气革命到周期律、哈伯合成氨养活半个地球与现代新能源材料。" },
      { id: "wm_bio_dna", year: 1953, title: "DNA 双螺旋结构破译，生命科学进入分子与基因编辑纪元", chapterId: "world_biology", lonLat: [0.12, 52.2], summary: "从达尔文进化论、孟德尔遗传到 DNA 密码与 CRISPR 基因魔剪。" },
      { id: "wm_econ_smith", year: 1776, title: "亚当·斯密发表《国富论》，现代经济学四百年流派激荡", chapterId: "world_economics", lonLat: [-3.18, 55.95], summary: "从看不见的手、资本论、凯恩斯调控、哈耶克市场秩序到博弈论与行为经济学。" },
      { id: "wm_psych_wundt", year: 1879, title: "冯特创立世界首个心理学实验室，开启人类心智科学探索", chapterId: "world_psychology", lonLat: [12.37, 51.34], summary: "从精神分析、行为主义、马斯洛人本主义到认知神经科学。" },
      { id: "wm_med_penicillin", year: 1928, title: "弗莱明发现青霉素，疫苗、无菌与抗生素令人类寿命翻倍", chapterId: "world_medicine", lonLat: [-0.12, 51.5], summary: "从希波克拉底与中医经典到现代循证医学、青蒿素与癌症免疫治疗。" },
      { id: "wm_astro_hubble", year: 1929, title: "哈勃发现宇宙膨胀，天文学与法学社会学共筑现代文明双翼", chapterId: "world_astronomy", lonLat: [-118.06, 34.22], summary: "头顶 138 亿年浩瀚星空与人间法治秩序、社会科学交相辉映。" },
      { id: "wm_epidemic_1347", year: 1347, title: "黑死病、美洲天花、1918大流感与人类彻底消灭天花的防疫史诗", chapterId: "world_epidemics", lonLat: [12.31, 45.44], summary: "看不见的病毒细菌多次重塑帝国兴亡与社会结构，也倒逼出隔离检疫、自来水排污与现代疫苗科学。" }
    );
  }
})();
