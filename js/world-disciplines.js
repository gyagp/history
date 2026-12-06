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
      volumeTitle: "看不见的帝国塑造者：人类传染病史与十三大改变世界的瘟疫事件",
      eraSpan: "公元前 430 年 — 公元 2026 年",
      accentColor: "#7a3b42",
      intro: "比起刀剑与炮火，看不见的病毒与细菌曾更深刻地改写过人类历史：雅典瘟疫终结黄金时代、黑死病瓦解欧洲农奴制、天花重塑美洲、1918 大流感加速一战落幕，再到现当代的艾滋病、埃博拉、SARS 与新冠——一卷看清人类与瘟疫的三千年博弈。",
      chapters: [
        {
          id: "world_epidemics",
          number: "专篇",
          title: "从黑死病、1918 大流感，到艾滋、埃博拉、SARS 与新冠：瘟疫如何改写世界史？",
          subtitle: "十三大传染病里程碑全景复盘：病原真相、致死率与传播力特征，以及人类科学防疫的伟大觉醒",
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
              heading: "改写人类文明走向的十三大传染病里程碑全景表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>大瘟疫与年代</th><th>病原与死亡规模</th><th>历史进程与深远影响（政治 · 经济 · 社会）</th></tr></thead><tbody><tr><td><strong>1. 雅典大瘟疫</strong><br/>前430—前426</td><td>疑似伤寒/斑疹伤寒 · 雅典人口锐减 1/3</td><td>爆发于伯罗奔尼撒战争期间，夺走伟大领袖<strong>伯里克利</strong>生命，动摇雅典民主自信与霸权，最终败于斯巴达。</td></tr><tr><td><strong>2. 安东尼瘟疫 & 查士丁尼瘟疫</strong><br/>165—180 / 541—542</td><td>天花/麻疹；首轮鼠疫 · 合计致死数千万人</td><td>安东尼瘟疫终结两百年“罗马和平”（同时期东汉建安大疫促成张仲景著《伤寒杂病论》）；<strong>查士丁尼瘟疫</strong>让拜占庭帝国元气大伤，直接断送重建统一罗马帝国的最后机会，加速中世纪到来。</td></tr><tr><td><strong>3. 黑死病（中世纪大鼠疫）</strong><br/>1347—1353</td><td><strong>鼠疫杆菌</strong>（跳蚤传播）· 夺走欧洲 <strong>30%—50% 人口</strong>（约2500万—5000万）</td><td>人类史上最震撼的社会大重构：① 动摇天主教廷“绝对权威”，催生质疑与<strong>文艺复兴人文主义</strong>；② 劳动力极度短缺令幸存农民工资暴涨、<strong>加速西欧农奴制瓦解</strong>；③ 威尼斯首创 40 天海港隔离（Quarantine），近代公共卫生由此萌芽。</td></tr><tr><td><strong>4. 美洲天花“哥伦布大交换”</strong><br/>16世纪起</td><td><strong>天花、麻疹、流感</strong>（旧大陆带入）· 美洲原住民骤减 <strong>80%—90%</strong></td><td>因美洲数万年与欧亚隔离毫无免疫力，病毒比西班牙火枪更具毁灭力——阿兹特克与印加两大帝国迅速崩塌，欧洲全面殖民美洲，间接催生残酷的跨大西洋黑奴贸易。</td></tr><tr><td><strong>5. 明末华北鼠疫大流行</strong><br/>1633—1644</td><td>肺鼠疫/腺鼠疫（叠加小冰期旱蝗）· 华北京师死亡枕藉</td><td>1644 年李自成兵临北京城下时，守城明军已因大疫倒下过半，“十室九空”，成为压垮大明帝国的最后一根稻草。</td></tr><tr><td><strong>6. 19 世纪全球霍乱大流行</strong><br/>1817—1923（六次）</td><td><strong>霍乱弧菌</strong>（污染水源传播）· 全球数百万人丧生</td><td><strong>倒逼出现代城市地下排污系统与自来水革命！</strong>1854 年英国医生<strong>约翰·斯诺</strong>在伦敦宽街用“地图打点法”锁定受污染水泵，亲手开创<strong>现代流行病学</strong>。</td></tr><tr><td><strong>7. 1910 中国东北肺鼠疫与“伍氏口罩”</strong><br/>1910—1911</td><td>肺鼠疫（飞沫传播）· 死亡约 6 万人</td><td>剑桥医学博士<strong>伍连德</strong>临危受命赴哈尔滨，首次发现鼠疫可经空气飞沫人传人，发明双层纱布<strong>“伍氏口罩”</strong>、隔离病患与火化遗体，仅用 <strong>4 个月</strong>彻底扑灭大疫，赢得世界医学界最高赞誉（“中国现代检疫之父”）。</td></tr><tr><td><strong>8. 1918 年大流感（俗称西班牙流感）</strong><br/>1918—1920</td><td><strong>H1N1 甲型流感病毒</strong> · 全球感染约 5 亿，致死 <strong>5000 万—1 亿人</strong>（远超一战战死人数）</td><td>借一战运兵船迅速席卷全球、专攻免疫过激的青壮年；直接加速 1918 年第一次世界大战停战，并推动欧美各国正式建立国家公共卫生部与全民医疗监测网。</td></tr><tr><td><strong>9. 人类彻底根除天花</strong><br/>1980 年历史丰碑</td><td><strong>天花病毒</strong>（此前20世纪致死逾 3 亿人）→ <strong>全球 0 病例灭绝</strong></td><td>1980 年世界卫生组织正式宣布天花在地球上彻底根除！这是人类历史上首次、也是迄今唯一一次通过全球疫苗接种协作完全消灭的烈性人类传染病。</td></tr><tr><td><strong>10. 艾滋病大流行（AIDS）</strong><br/>1981 年发现至今</td><td><strong>人类免疫缺陷病毒（HIV）</strong>（体液/血液/母婴传播）· 累计致死逾 <strong>4000 万人</strong></td><td>专门摧毁人体免疫细胞（CD4+ T 细胞），重创撒哈拉以南非洲劳动力与预期寿命；1996 年华人科学家<strong>何大一</strong>参与开创<strong>“鸡尾酒疗法”（HAART）</strong>将艾滋病由必死绝症转化为可长期控制的慢性病，同时彻底革新了全球血站筛查与性健康伦理。</td></tr><tr><td><strong>11. 埃博拉出血热（Ebola）</strong><br/>1976 年发现 · 2014—2016 西非大爆发</td><td><strong>丝状病毒科埃博拉病毒</strong>（接触感染者血液/体液传播）· 病死率高达 <strong>50%—90%</strong>（西非疫情致死逾 1.1 万人）</td><td>已知最凶险的生物安全最高等级（BSL-4）烈性病毒之一，因刚果埃博拉河得名；虽发病迅猛致命，但因不经空气远距离传播且发病快易识别，在国际援助（含中国援非医疗队）与 <strong>rVSV-ZEBOV 疫苗</strong>问世后得以阻断，促使世卫组织建立全球突发疫情应急机制。</td></tr><tr><td><strong>12. SARS 非典型肺炎</strong><br/>2002 年底—2003 年 7 月</td><td><strong>SARS-CoV 冠状病毒</strong>（飞沫与气溶胶传播）· 全球确诊 8096 例、死亡 774 例（病死率约 <strong>9.6%</strong>）</td><td>21 世纪首场跨国呼吸道急性疫情，波及中国（含港澳台）、新加坡、加拿大等 29 国；倒逼中国建成全球领先的<strong>传染病网络直报系统</strong>与应急救治体系（小汤山医院模式），也为十七年后研究冠状病毒刺突蛋白与疫苗积累了关键科学基础。</td></tr><tr><td><strong>13. 新冠疫情（COVID-19）</strong><br/>2019 年底—2023 年</td><td><strong>SARS-CoV-2 冠状病毒</strong>（高传染性呼吸道飞沫/气溶胶）· 全球累计感染数十亿，世卫估算超额死亡逾千万</td><td>百年一遇的全球大流行：一度引发全球封控、航空停摆与供应链重构，永久加速了远程办公、在线教育与数字基础设施普及；科学界更在短短一年内实现 <strong>mRNA 疫苗</strong>首次大规模人类应用与病毒基因实时测序共享，开启现代生物防御新纪元。</td></tr></tbody></table></div>"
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
    },

    // === 10. 人类语言与文字史 ===
    {
      id: "wvol_language",
      volumeNumber: "语言",
      shortTitle: "世界语言与文字史",
      category: "culture",
      coverImage: "assets/images/world_language.jpg",
      volumeTitle: "世界语言体系与文字演进：七千种语言的血缘语系树、语法类型与书写革命",
      eraSpan: "公元前 4000 年 — 公元 2026 年",
      accentColor: "#8c5624",
      intro: "语言（口语系统）与文字（书写符号）其实是两套独立演化又彼此塑造的体系！第一章全景拆解人类**十大语系血缘树**、**四大语法形态类型（孤立/屈折/黏着/复综）**与全球八大语言的源流互鉴；第二章专讲四大古文字起源、腓尼基字母帝国与汉字三千三百年不绝之谜。",
      chapters: [
        {
          id: "world_language_families",
          number: "第一章",
          title: "人类语言体系全景图：十大语系血缘树、四大语法类型与八大语言互鉴",
          subtitle: "为什么英语与印地语是远亲、芬兰语和匈牙利语竟不属于印欧语系、汉语与日语语法天差地别？",
          era: "约公元前 4000 年 — 今日",
          eraStart: -3300,
          eraEnd: 2026,
          regionLabel: "欧亚草原（原始印欧）· 黄河流域（汉藏）· 西亚北非 · 非洲 · 太平洋",
          image: "assets/images/world_language.jpg",
          imageCaption: "巴别塔并非混沌：现代比较语言学早已用严密语音对应规律，画出了全球七千余种语言的真实家族血缘树。",
          accentColor: "#8c5624",
          artifact: "keju_brush",
          artifactTitle: "人类语言谱系与古典辞书意象",
          artifactDesc: "全球七千种语言虽千差万别，却全部归入清晰的语系谱系树与四大语法形态类型。",
          mapConfig: {
            centerLonLat: [55.0, 32.0],
            zoomDist: 10.8,
            routes: [
              { name: "印欧语系与汉藏/南岛语系上古迁徙扩散主轴", color: 0xe8bb66, lonLats: [[-0.12, 51.5], [13.4, 52.52], [38.0, 48.0], [52.89, 32.5], [77.2, 28.61]] },
              { name: "汉藏语系与南岛语系东亚/太平洋扩散线", color: 0x3fb381, lonLats: [[108.94, 34.27], [116.4, 39.9], [121.5, 25.0], [106.8, -6.2], [174.7, -41.2]] }
            ],
            markers: [
              { name: "黑海北岸草原（约前4000原始印欧语发源地）", lonLat: [38.0, 48.0], color: 0xe8bb66 },
              { name: "黄河中上游（汉藏语系发源地）", lonLat: [108.94, 34.27], color: 0xd95343 },
              { name: "中国东南沿海与台湾（南岛语系海洋扩散起点）", lonLat: [121.0, 23.8], color: 0x3fb381 },
              { name: "西亚黎凡特/北非（亚非/闪含语系核心区）", lonLat: [35.5, 33.9], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "语言 ≠ 文字：先分清人类语言分类的两把标尺（血缘语系 × 语法形态）",
              paragraphs: [
                "大众常把“语言”和“文字”混为一谈——其实<strong>同一种语言可以换文字</strong>（如土耳其语 1928 年由阿拉伯字母改用拉丁字母、蒙古语从回鹘体改西里尔字母），<strong>不同语系的语言也可以共用同一套文字</strong>（如汉藏语系的汉语与完全不同语系的日语曾共用汉字，印欧语系的波斯语与闪含语系的阿拉伯语共用阿拉伯字母）。现代语言学用两把完全不同的标尺为全球 7000 余种语言建立体系：",
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>语法形态类型（结构分类）</th><th>核心语法机制</th><th>代表语言</th><th>典型语序与思维特点</th></tr></thead><tbody><tr><td><strong>孤立语（分析语）</strong><br/>Isolating</td><td>词本身几乎<strong>没有词形变化</strong>（不因时态/人称/格改变词尾），靠<strong>语序与虚词</strong>（了、着、过、把）表达语法关系。</td><td><strong>汉语、越南语、泰语、缅甸语</strong>（英语也已高度分析化）</td><td>主-谓-宾（SVO），言简意赅、语义弹性极强，常搭配<strong>声调</strong>区分词义。</td></tr><tr><td><strong>屈折语（融合语）</strong><br/>Fusional</td><td>一个词缀同时打包多种语法信息（性、数、格、时态、语态），词干本身也常发生元音交替（如 sing/sang/sung）。</td><td><strong>拉丁语、俄语、德语、法语、西班牙语、阿拉伯语、梵语</strong></td><td>语法骨架极其严密精确，词序相对灵活（靠词尾变格即可分辨谁是主语、谁是宾语）。</td></tr><tr><td><strong>黏着语</strong><br/>Agglutinative</td><td>在固定不变的词干后面像“拼乐高积木”一样依次粘贴多个独立后缀，每个后缀只负责一个单一语法含义。</td><td><strong>土耳其语、日语、韩语、蒙古语、芬兰语、匈牙利语、维吾尔语</strong></td><td>绝大多数采用<strong>主-宾-动（SOV）</strong>语序（动词永远压在句尾，敬语与助词层层叠加）。</td></tr><tr><td><strong>复综语（多式综合语）</strong><br/>Polysynthetic</td><td>把主语、宾语、动词、时间与地点全部压缩进<strong>一个超长单词</strong>里，“一词即一句”。</td><td><strong>因纽特语（爱斯基摩语）、纳瓦特尔语（阿兹特克）、切罗基语</strong>等美洲原住民语言</td><td>人类语言信息密度与构词复杂度的极限奇观。</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "世界十大主要语系家族树（按血缘谱系全览）",
              paragraphs: [
                "1786 年英国法官威廉·琼斯在印度惊奇发现：古印度梵语竟与拉丁语、古希腊语高度同源（如“母亲”：梵语 mātar / 拉丁语 māter / 英语 mother；“兄弟”：梵语 bhrātṛ / 波斯语 barādar / 英语 brother），由此开创历史比较语言学，绘出全球<strong>十大核心语系家族树</strong>：<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>主要语系</th><th>内部核心语族 / 代表语言</th><th>全球人口占比与起源地</th><th>容易搞混的真相提示</th></tr></thead><tbody><tr><td><strong>1. 印欧语系</strong><br/>Indo-European</td><td>日耳曼（英/德/荷/北欧）、罗曼（法/西/意/葡）、斯拉夫（俄/波/乌）、印度-伊朗（印地/乌尔都/波斯/梵语）、希腊、凯尔特</td><td>约 <strong>46%</strong>（世界第一）· 约前4000黑海北岸草原</td><td>英语、俄语、波斯语和印地语竟都是远房亲戚！</td></tr><tr><td><strong>2. 汉藏语系</strong><br/>Sino-Tibetan</td><td>汉语族（官话/粤/吴/闽/湘/赣/客）、藏缅语族（藏语、缅甸语、彝语等）</td><td>约 <strong>20%</strong>（世界第二）· 黄河中上游农耕先民</td><td>⚠️ <strong>日语与韩语不属于汉藏语系！</strong>它们只是历史上借用了大量汉字与汉语借词。</td></tr><tr><td><strong>3. 亚非语系（闪含语系）</strong><br/>Afroasiatic</td><td>闪语族（阿拉伯语、希伯来语、阿姆哈拉语）、埃及语、柏柏尔语、豪萨语</td><td>约 <strong>7%</strong> · 西亚与东北非</td><td>以“三辅音词根”构词（如 k-t-b 派生书、写、作者），孕育犹太/基督/伊斯兰圣典。</td></tr><tr><td><strong>4. 尼日尔-刚果语系</strong></td><td>班图语支（斯瓦希里语、祖鲁语）、约鲁巴语、伊博语等逾 1500 种语言</td><td>约 <strong>7%</strong> · 西非（班图人大迁徙覆盖撒哈拉以南非洲）</td><td>世界上包含语言数量最多的庞大语系。</td></tr><tr><td><strong>5. 南岛语系</strong><br/>Austronesian</td><td>印尼语、马来语、菲律宾语、台湾高山族诸语、毛利语、夏威夷语、马达加斯加语</td><td>约 <strong>5%</strong> · 起源于中国东南沿海与台湾</td><td>横跨印度洋马达加斯加至太平洋复活节岛，古代独木舟航海扩散奇迹！</td></tr><tr><td><strong>6. 达罗毗荼语系</strong><br/>Dravidian</td><td>泰米尔语、泰卢固语、卡纳达语、马拉雅拉姆语</td><td>约 <strong>3%</strong> · 印度南部（早于雅利安人南下）</td><td>印度南北语言分属完全不同的两个语系（北印为印欧语系，南印为达罗毗荼语系）。</td></tr><tr><td><strong>7. 突厥 / 蒙古 / 满-通古斯语系</strong></td><td>土耳其语、维吾尔语、哈萨克语、乌兹别克语；蒙古语；满语、锡伯语</td><td>欧亚大草原与东北亚（昔日合称“阿尔泰语系”假说，现代多视作三大独立语系长期接触融合）</td><td>典型 SOV 黏着语与元音和谐律，历史上伴随草原帝国横扫欧亚。</td></tr><tr><td><strong>8. 日语系 & 朝鲜语系</strong></td><td>日语（含琉球语）；朝鲜语/韩语（含济州语）</td><td>东北亚（学术界多认定各自为独立小语系）</td><td>语法结构几乎镜像相似，且均深度融入汉字文化圈词汇。</td></tr><tr><td><strong>9. 乌拉尔语系</strong><br/>Uralic</td><td><strong>芬兰语、匈牙利语、爱沙尼亚语</strong></td><td>乌拉尔山脉西迁欧洲</td><td>⚠️ 欧洲三大“非印欧孤岛”（另有孤立语<strong>巴斯克语</strong>），芬兰语与匈牙利语反而是远亲！</td></tr><tr><td><strong>10. 南亚语系 & 壮侗语系</strong></td><td>南亚语系：越南语、高棉语（柬埔寨）；壮侗语系：泰语、老挝语、中国壮语/傣语</td><td>中国南方与中南半岛</td><td>越南语虽用拉丁字母且含大量汉借词，血缘上属南亚语系；泰语与壮语是亲兄弟！</td></tr></tbody></table></div>"
              ]
            },
            {
              heading: "全球八大主要语言的源头、演变史与“你中有我”的相互影响",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>主要语言</th><th>源头与演进脉络</th><th>与其他语言的深度相互影响（借词与文化扩散）</th></tr></thead><tbody><tr><td><strong>汉语（Chinese）</strong></td><td>源自原始汉藏语 → 上古汉语（先秦雅言/诗经）→ 中古汉语（唐宋韵书）→ 近代官话 → 现代普通话。</td><td>① <strong>对东亚影响极深</strong>：日语、韩语、越南语曾使用汉字千年，至今约 <strong>50%—60% 书面核心词</strong>源自古代汉语；<br/>② <strong>双向吸收</strong>：汉唐经佛经从梵语吸收“世界、刹那、平等、禅、塔”等词；清末民初反向经日语回流大量近代汉字新词（“科学、民主、经济、哲学、社会”），又在近现代向英语输出 tea、silk、kung fu、tofu 等词。</td></tr><tr><td><strong>英语（English）</strong></td><td>本质是一门<strong>“超级混血语言”</strong>：5世纪盎格鲁-撒克逊日耳曼方言（古英语）→ 1066诺曼征服注入海量法语（中古英语）→ 莎士比亚与印刷术定型（近代英语）→ 大英帝国与美国全球化成为世界通用语。</td><td>现代英语词汇中约 <strong>29% 来自法语、29% 来自拉丁语、26% 才是日耳曼原生词、6% 来自古希腊语</strong>！例如活牲口用日耳曼穷农民词（cow/pig/sheep），端上贵族餐桌的肉却说法语词（beef/pork/mutton），堪称活生生的社会史化石。</td></tr><tr><td><strong>拉丁语 → 法语、西班牙语、意大利语、葡萄牙语</strong></td><td>古罗马帝国官方语言<strong>拉丁语</strong>随军团传遍西欧，西罗马灭亡后各地口语（通俗拉丁语）各自演变为罗曼语族诸国语。</td><td>① 中世纪至18世纪，拉丁语一直是全欧洲教会、大学、法律与科学的共同学术语（牛顿《原理》即拉丁文写成）；<br/>② 17—19世纪<strong>法语</strong>成为欧洲宫廷与外交通用语；大航海令<strong>西班牙语、葡萄牙语</strong>覆盖整个拉丁美洲（西语母语人口居世界第二）。</td></tr><tr><td><strong>德语（German）</strong></td><td>源自西日耳曼语支，中世纪方言林立；1522 年<strong>马丁·路德</strong>以萨克森方言翻译《圣经》并借印刷术风行德意志，一举奠定现代标准高地德语。</td><td>德语以极强的复合构词力著称，19—20 世纪成为哲学、音乐、化学与物理的头号学术语言之一，向英语输出 kindergarten（幼儿园）、zeitgeist（时代精神）等名言词。</td></tr><tr><td><strong>俄语（Russian）</strong></td><td>源自东斯拉夫语与基辅罗斯古斯拉夫语；9 世纪东正教传教士改良希腊字母创制<strong>西里尔字母</strong>；18 世纪彼得大帝改革与普希金文学奠定现代俄语。</td><td>历史上吸收了大量<strong>拜占庭希腊语</strong>（宗教文化）、<strong>蒙古突厥语</strong>（金帐汗国时期，如“钱 деньга”、“海关 таможня”）以及 18—19 世纪<strong>法语/德语</strong>科技词汇；20 世纪苏联航天时代又向世界输出 sputnik（卫星）等词。</td></tr><tr><td><strong>阿拉伯语 & 波斯语</strong></td><td>阿拉伯语属闪含语系，7 世纪随《古兰经》与阿拉伯帝国扩张风靡西亚北非；波斯语属印欧语系，被征服后借用阿拉伯字母书写作诗。</td><td>阿拉伯黄金时代向欧洲输出海量科学与商贸借词：<strong>algebra（代数）、algorithm（算法）、zero（零）、alcohol（酒精）、coffee（咖啡）、sugar（糖）、admiral（海军上将）</strong>；波斯语则深刻塑造了奥斯曼土耳其语与印度乌尔都语（莫卧儿宫廷官话）。</td></tr><tr><td><strong>日语 & 韩语</strong></td><td>两门语法高度相似（主宾动、黏着敬语）的东北亚语言；古代长期借用汉字，随后各自创制表音假名（平/片假名）与<strong>训民正音（谚文）</strong>。</td><td>深度承载汉唐汉字文化圈词汇（日语分“音读”借汉音与“训读”本土读音）；明治维新时期日本学者用汉字巧译西方近代学科词并反哺整个东亚，二战后又大量吸收英语外来语（片假名）。</td></tr><tr><td><strong>梵语 → 印地语 & 东南亚诸语</strong></td><td>古印度雅利安人圣典语言<strong>梵语（Sanskrit）</strong>语法精密如数学，后演化出北印度俗语并融合波斯阿拉伯词形成现代<strong>印地语/乌尔都语</strong>。</td><td>借佛教与印度教传入中亚、中国与东南亚，深刻塑造了泰语、高棉语、缅甸语、印尼语的字母系统与大量典雅词汇，并经佛教翻译永久丰富了汉语词汇库。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "两大分类维度", value: "血缘谱系（十大语系）× 语法形态（孤立/屈折/黏着/复综）" },
            { label: "最易搞混冷知识", value: "英语与印地语同属印欧语系 · 日语韩语不属于汉藏语系 · 芬兰匈牙利不属印欧" },
            { label: "全球语言总量", value: "现存约 7100 种语言，前 23 种语言覆盖全球逾半数人口" }
          ],
          folklore: [
            {
              title: "语言学冷知识：为什么英语里活牛叫 cow、端上桌的牛肉却叫 beef？活猪叫 pig、猪肉却叫 pork？",
              tag: "1066诺曼征服 · 活着的社会史",
              story:
                "在中文里“猪→猪肉、牛→牛肉、羊→羊肉”一目了然，偏偏英语里活着的动物和餐桌上的肉用的是两套毫无关系的单词！",
              factCheck:
                "史实佐证：千真万确！1066 年讲法语的诺曼底公爵征服英格兰后，种地放牛羊的底层农民是说日耳曼古英语的盎格鲁-撒克逊人（所以活畜叫 cow、pig、sheep、deer），而坐在城堡里大口吃肉的贵族老爷全说法语（boeuf→beef、porc→pork、mouton→mutton、venaison→venison）——一场九百年前的军事征服，就这样永久刻在了英语菜谱里！"
            }
          ]
        },
        {
          id: "world_language",
          number: "第二章",
          title: "人类文字演化五千年：四大独立古文字、腓尼基字母帝国与汉字不绝之谜",
          subtitle: "从苏美尔泥板、罗塞塔石碑、安阳甲骨文到拉丁/西里尔/阿拉伯字母与古登堡印刷术",
          era: "公元前 3500 年 — 今日",
          eraStart: -3300,
          eraEnd: 2026,
          regionLabel: "美索不达米亚 · 腓尼基 · 安阳殷墟 · 雅典 · 伦敦",
          image: "assets/images/world_language.jpg",
          imageCaption: "文字让五千年前的思想穿越时空：全球除汉字外，几乎所有字母文字都流淌着三千年前腓尼基人的血脉。",
          accentColor: "#9c6228",
          artifact: "keju_brush",
          artifactTitle: "古代泥板、竹简与活字印刷意象",
          artifactDesc: "从泥板、莎草纸、甲骨竹简到蔡伦造纸术与古登堡活字印刷，书写载体的每次革命都引爆一次文明跃迁。",
          mapConfig: {
            centerLonLat: [55.0, 35.0],
            zoomDist: 10.8,
            routes: [
              { name: "腓尼基字母向东西两翼演化路线（黎巴嫩腓尼基→希腊→罗马拉丁/斯拉夫西里尔；→阿拉姆→阿拉伯/印度婆罗米）", color: 0xe8bb66, lonLats: [[12.49, 41.9], [23.72, 37.98], [35.5, 33.9], [44.36, 33.31], [77.2, 28.61]] }
            ],
            markers: [
              { name: "乌鲁克（约前3200人类最早楔形文字诞生）", lonLat: [45.63, 31.32], color: 0xe8bb66 },
              { name: "腓尼基推罗/比布鲁斯（约前1050创制人类字母表共同祖先）", lonLat: [35.5, 33.9], color: 0x4daac4 },
              { name: "安阳殷墟（前1300成熟甲骨文 · 唯一连续演化至今的表意古文字）", lonLat: [114.35, 36.1], color: 0xd95343 }
            ]
          },
          sections: [
            {
              heading: "文字演化五千年：为什么全世界只有汉字与字母两大阵营？",
              paragraphs: [
                "人类独立发明文字的次数屈指可数（仅四次：<strong>两河苏美尔楔形文字、古埃及圣书体、中国甲骨文、中美洲玛雅文字</strong>）。随着历史演进，其余三种古表意文字均已失传，唯独形成今天的两大书写世界：<ul><li><strong>表意汉字圈（唯一不绝的古文字）</strong>：从商代甲骨文、金文、秦小篆、汉隶书到魏晋楷书，三千三百年一脉相承；因其不直接绑定语音，令秦汉至当代南北千百种方言共享同一套书面语，成为维系中华大一统最坚固的文化黏合剂！</li><li><strong>腓尼基字母帝国（表音字母的共同母亲）</strong>：约前 1050 年，善于航海经商的地中海<strong>腓尼基人</strong>化繁为简，从埃及圣书体中提炼出仅 22 个辅音字母方便记账；传到古希腊后<strong>希腊人天才地补上元音字母</strong>，由此分裂出今天几乎全世界的字母表——向西演变为<strong>拉丁字母</strong>（英法德西等）与<strong>西里尔字母</strong>（俄语等）；向东经阿拉姆字母演变为<strong>希伯来、阿拉伯、波斯、印度婆罗米（梵文/藏文/泰文）以及回鹘→蒙古/满文</strong>！</li><li><strong>人工科学文字奇迹</strong>：1443 年朝鲜世宗大王专门按口腔发声部位创制<strong>《训民正音》（韩文/谚文）</strong>，被语言学家公认为人类最科学易学的文字设计之一。</li></ul>",
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>文字系统类型</th><th>运作原理</th><th>代表文字</th><th>优势与代价</th></tr></thead><tbody><tr><td><strong>语素表意文字（Logographic）</strong></td><td>一个字直接对应一个语素/意义（兼含形声表音部件）</td><td><strong>汉字</strong>（及已消逝的楔形文字、古埃及圣书体、玛雅文）</td><td>跨方言、跨两千年古籍可直接读懂；缺点是字库庞大、初学识字周期较长。</td></tr><tr><td><strong>辅音音素文字（Abjad）</strong></td><td>主要只书写辅音字母，元音靠上下文或附加符号辅助</td><td><strong>阿拉伯字母、希伯来字母、腓尼基字母</strong></td><td>极度契合闪语“三辅音词根”结构，书写极其流畅紧凑。</td></tr><tr><td><strong>元音附标文字（Abugida）</strong></td><td>以辅音字母为主体，通过上下左右加附标改变元音</td><td><strong>天城文（印地语/梵文）、藏文、泰文、缅甸文、埃塞俄比亚文</strong></td><td>兼具音节直观性与字母经济性，统治南亚与东南亚书写世界。</td></tr><tr><td><strong>全音素字母（Alphabet）</strong></td><td>辅音与元音拥有完全平等的独立字母</td><td><strong>希腊字母、拉丁字母、西里尔字母、韩文谚文</strong></td><td>仅需 20—35 个字母即可拼出任何语音，极易扫盲与打字；但口语一变、古书很快看不懂。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "人类独立文字源头", value: "仅四处：苏美尔楔形 · 埃及圣书 · 中国甲骨 · 玛雅文字" },
            { label: "字母表共同始祖", value: "公元前 11 世纪腓尼基字母（衍生拉丁、希腊、西里尔、阿拉伯与印度文）" },
            { label: "文字四大类型", value: "表意（汉字）· 辅音（阿拉伯）· 附标（梵/藏/泰）· 全音素（拉丁/西里尔/谚文）" }
          ],
          folklore: [
            {
              title: "破译奇迹：失传一千五百年的古埃及象形文字，竟然靠一块“三语对照石头”瞬间破解了？",
              tag: "罗塞塔石碑 · 语言学巅峰",
              story:
                "1799 年拿破仑远征埃及的士兵在尼罗河口罗塞塔挖出一块玄武岩石碑，上面竟然用<strong>古埃及圣书体、世俗体和古希腊文</strong>三种文字刻了同一份国王诏书！",
              factCheck:
                "史实佐证：千真万确！法国天才语言学家<strong>商博良（Jean-François Champollion）</strong>对照已知的古希腊文，抓住王名圈里的“托勒密（Ptolemy）”与“克娄巴特拉（Cleopatra）”破译出圣书体其实是“表音 + 表意”结合文字——1822 年破译成功那一刻，商博良兴奋大喊“我找到啦！”当场晕倒睡了整整五天，让沉睡三千年的古埃及史重见天日！"
            }
          ]
        }
      ]
    },

    // === 11. 世界十大超级帝国榜（与蒙古帝国对标） ===
    {
      id: "wvol_great_empires",
      volumeNumber: "大帝国",
      shortTitle: "世界十大超级帝国",
      category: "ancient",
      coverImage: "assets/images/world_great_empires.jpg",
      volumeTitle: "人类史十大超级帝国全对比：从波斯、罗马、阿拉伯、蒙古到日不落大英帝国",
      eraSpan: "公元前 550 年 — 公元 20 世纪",
      accentColor: "#a8362a",
      intro: "除了陆地面积第一的蒙古帝国（3300 万 km²），人类历史上还有哪些幅员万里、横跨多洲的超级大帝国？一卷按巅峰疆域、人口占比、统治制度与衰落原因，对比陆权帝国与海权帝国的终极兴亡规律。",
      chapters: [
        {
          id: "world_great_empires",
          number: "专篇",
          title: "横跨多洲的十个超级巨兽：为什么陆权帝国和海权帝国拥有截然不同的命运？",
          subtitle: "大英、蒙古、沙俄、大清、西班牙、阿拉伯、波斯、亚历山大、罗马与奥斯曼全景排行榜",
          era: "公元前 550 年 — 公元 1945 年",
          eraStart: -550,
          eraEnd: 1945,
          regionLabel: "欧亚大陆 · 环地中海 · 五大洲七大洋",
          image: "assets/images/world_great_empires.jpg",
          imageCaption: "从骑兵驰骋万里草原的蒙古帝国，到帆船与铁甲舰统御七海的大英帝国：疆域的极限，本质上是交通、通讯与财政的极限。",
          accentColor: "#a8362a",
          artifact: "paiza_tablet",
          artifactTitle: "跨洲帝国通行金牌与皇冠意象",
          artifactDesc: "波斯御道、罗马石砌大道、蒙古大驿站与大英海底电缆——谁掌握了当时最快的交通通讯网，谁就撑起了超级帝国。",
          mapConfig: {
            centerLonLat: [42.0, 36.0],
            zoomDist: 11.4,
            routes: [
              { name: "超级帝国核心枢纽连线（伦敦→罗马→伊斯坦布尔→巴格达→波斯波利斯→哈拉和林→北京）", color: 0xe8bb66, lonLats: [[-0.12, 51.5], [12.49, 41.9], [28.98, 41.01], [44.36, 33.31], [52.89, 29.93], [102.84, 47.2], [116.4, 39.9]] }
            ],
            markers: [
              { name: "伦敦（大英帝国 · 人类史上总面积最大：3550万km²）", lonLat: [-0.12, 51.5], color: 0x2b5f9e },
              { name: "哈拉和林（蒙古帝国 · 陆地连续面积最大：3300万km²）", lonLat: [102.84, 47.2], color: 0xd95343 },
              { name: "圣彼得堡（俄罗斯帝国 · 2280万km²）", lonLat: [30.33, 59.93], color: 0x7e5a8c },
              { name: "北京（大清与汉唐元明 · 东方超大一统帝国）", lonLat: [116.4, 39.9], color: 0xc83228 }
            ]
          },
          sections: [
            {
              heading: "人类历史上十大超级帝国全景排行榜（按巅峰疆域与影响力）",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>排名与帝国</th><th>巅峰年代与面积</th><th>类型与核心优势</th><th>历史遗产与解体原因</th></tr></thead><tbody><tr><td><strong>1. 大英帝国</strong><br/>British Empire</td><td>1920年 · <strong>约 3550 万 km²</strong>（占全球陆地近 1/4）</td><td><strong>海洋殖民帝国</strong> · 工业革命、现代金融、皇家海军与海底电缆</td><td>将英语、普通法与工业标准播撒全球；两次世界大战耗竭国力与战后非殖民化浪潮令其和平瓦解。</td></tr><tr><td><strong>2. 蒙古帝国</strong><br/>Mongol Empire</td><td>1270s · <strong>约 3300 万 km²</strong>（最大连续陆地帝国）</td><td><strong>草原陆权帝国</strong> · 复合弓铁骑、千户制、欧亚大驿站与“蒙古和平”</td><td>首次陆路打通整个欧亚大陆；因汗位继承内战分裂为元朝与四大汗国，14世纪后相继退出历史舞台。</td></tr><tr><td><strong>3. 俄罗斯帝国</strong><br/>Russian Empire</td><td>1895年 · <strong>约 2280 万 km²</strong>（含曾属俄的阿拉斯加）</td><td><strong>欧亚陆权帝国</strong> · 彼得大帝西化 + 哥萨克东扩越西伯利亚抵太平洋</td><td>塑造现代俄罗斯辽阔版图与东正教斯拉夫强权；一战惨败与农奴社会矛盾引爆1917十月革命解体。</td></tr><tr><td><strong>4. 西班牙帝国</strong><br/>Spanish Empire</td><td>18世纪末 · <strong>约 1370—1900 万 km²</strong></td><td><strong>首个“日不落”海权帝国</strong> · 大航海先发优势 + 美洲巨量白银</td><td>把西班牙语与天主教带入拉美；因沉溺白银忽视本土工业并败于英法荷，19世纪拉美独立浪潮解体。</td></tr><tr><td><strong>5. 大清帝国</strong>（及大元/大唐/大汉）</td><td>1790年 · <strong>约 1310—1470 万 km²</strong>（元朝约1370万、唐约1237万）</td><td><strong>农牧复合大一统帝国</strong> · 成熟文官科举制 + 蒙藏疆台“因俗而治”</td><td>奠定现代中国辽阔多民族版图轮廓与超三亿人口巅峰；晚清错失工业革命于1912辛亥革命落幕。</td></tr><tr><td><strong>6. 阿拉伯帝国（倭马亚 / 阿拔斯）</strong></td><td>750年 · <strong>约 1110—1340 万 km²</strong></td><td><strong>宗教与商贸跨洲帝国</strong> · 横跨西班牙、北非、中东至中亚印度河</td><td>创造巴格达智慧宫黄金学术与伊斯兰文化圈；后期地方埃米尔割据、1258年亡于蒙古旭烈兀西征。</td></tr><tr><td><strong>7. 法兰西殖民帝国</strong>（含拿破仑第一帝国）</td><td>1920年 · <strong>约 1150 万 km²</strong></td><td><strong>欧陆+非洲海洋帝国</strong> · 拿破仑法典、工业军力与北非西非殖民网</td><td>重塑欧洲法制与非洲法语圈；二战重创与阿尔及利亚、印支独立战争后终结殖民时代。</td></tr><tr><td><strong>8. 波斯第一帝国（阿契美尼德）</strong></td><td>前480年 · <strong>约 550—800 万 km²</strong>（占当时世界人口逾 40%！）</td><td><strong>人类首个跨亚非欧超级帝国</strong> · 首创行省总督制、御道驿站与宗教宽容</td><td>提供后世欧亚大帝国治理模板；前330年败于马其顿亚历山大大帝东征。</td></tr><tr><td><strong>9. 罗马帝国</strong>（及拜占庭延续）</td><td>117年 · <strong>约 500 万 km²</strong>（占当时世界人口约 25%）</td><td><strong>环地中海古典帝国</strong> · 罗马法、公民权扩张、军团与石砌大道</td><td>奠定整个西方文明法律、语言与建筑根基；395分裂、476西罗马亡于日耳曼迁徙，东罗马延至1453。</td></tr><tr><td><strong>10. 奥斯曼帝国 & 亚历山大帝国</strong></td><td>奥斯曼1683年约 <strong>520 万 km²</strong> · 亚历山大前323年约 <strong>520 万 km²</strong></td><td>奥斯曼凭火炮与耶尼切里扼守欧亚咽喉600年；亚历山大13年闪电横扫欧亚非</td><td>亚历山大英年早逝帝国立分却留下三百年希腊化世界；奥斯曼沦为“西亚病夫”于一战后1922解体。</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "面积冠亚军", value: "海权第一：大英帝国（3550万km²）· 陆权第一：蒙古帝国（3300万km²）" },
            { label: "人口占比之最", value: "前480年波斯阿契美尼德帝国一度统治全球约 44% 人口" },
            { label: "共同解体规律", value: "几乎所有超级帝国皆倒于“过度扩张 + 财政失血 + 继承内耗 + 科技/交通代差”" }
          ],
          folklore: [
            {
              title: "冷知识：除了面积，按“控制当时全世界人口比例”算，历史上哪几个帝国最惊人？",
              tag: "帝国体量 · 多维对比",
              story:
                "蒙古和大英面积最大，但西伯利亚、蒙古高原和澳大利亚大部分是无人区！如果按“占当时全世界总人口的比例”排名，谁排前几？",
              factCheck:
                "历史人口学估算：前 480 年的<strong>波斯阿契美尼德帝国</strong>（约占当时全球总人口 40%—44%）高居第一；紧随其后的是<strong>大清帝国</strong>（1820 年占全球约 35%—37%）、<strong>大汉帝国</strong>（公元 1 年约占 28%）、<strong>罗马帝国</strong>（约占 25%）以及<strong>大英帝国</strong>（1920 年占全球约 23%）。"
            }
          ]
        }
      ]
    },

    // === 12. 消逝的伟大古文明（已灭亡的巨型文明专卷） ===
    {
      id: "wvol_lost_civs",
      volumeNumber: "古文明",
      shortTitle: "消逝的伟大古文明",
      category: "ancient",
      coverImage: "assets/images/world_lost_civs.jpg",
      volumeTitle: "失落的星辰：那些曾辉煌一时却已消逝在历史长河中的伟大文明",
      eraSpan: "公元前 3500 年 — 公元 16 世纪",
      accentColor: "#2e7a68",
      intro: "并非所有辉煌的古文明都能像中华文明一样绵延至今：苏美尔、赫梯、迦太基、米诺斯、贵霜、高棉吴哥，以及美洲的玛雅、阿兹特克与印加帝国，都曾创造出令今人惊叹的建筑、文字与商业奇迹，最终却在气候剧变、生态崩溃与外族征服中归于沉寂。",
      chapters: [
        {
          id: "world_lost_eurasia",
          number: "第一章",
          title: "旧大陆消逝的六大巨擘：苏美尔、赫梯、迦太基、米诺斯、贵霜与吴哥王朝",
          subtitle: "它们早已没有了直系后继国家，却把字母、铁器、丝路佛像与热带水利奇观刻进了人类基因",
          era: "公元前 3500 年 — 公元 1431 年",
          eraStart: -3500,
          eraEnd: 1431,
          regionLabel: "两河乌鲁克 · 土耳其哈图沙 · 突尼斯迦太基 · 克里特 · 中亚贵霜 · 柬埔寨吴哥",
          image: "assets/images/world_lost_civs.jpg",
          imageCaption: "废墟无言，石塔犹存：被丛林与黄沙掩埋的伟大古国，曾是人类不同时代最闪耀的文明高地。",
          accentColor: "#2e7a68",
          artifact: "world_pyramid",
          artifactTitle: "失落古文明石刻与神殿浮雕意象",
          artifactDesc: "直到 19 世纪考古学兴起，人类才重新从泥板、海底和热带雨林里认出苏美尔、赫梯与吴哥的惊天规模。",
          mapConfig: {
            centerLonLat: [55.0, 28.0],
            zoomDist: 10.8,
            routes: [
              { name: "旧大陆六大失落文明分布弧（迦太基→克里特米诺斯→安纳托利亚赫梯→两河苏美尔→中亚贵霜→吴哥窟）", color: 0xe8bb66, lonLats: [[10.32, 36.85], [25.16, 35.3], [34.61, 40.02], [45.63, 31.32], [71.5, 34.0], [103.86, 13.41]] }
            ],
            markers: [
              { name: "乌鲁克（伊拉克 · 苏美尔人类首个城市文明）", lonLat: [45.63, 31.32], color: 0xe8bb66 },
              { name: "哈图沙（土耳其 · 赫梯最早大规模冶铁帝国）", lonLat: [34.61, 40.02], color: 0x3fb381 },
              { name: "迦太基（突尼斯 · 汉尼拔与地中海商业霸主）", lonLat: [10.32, 36.85], color: 0xd95343 },
              { name: "吴哥城（柬埔寨 · 高棉百万人口热带巨城）", lonLat: [103.86, 13.41], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "旧大陆六大已经消逝的辉煌古文明档案",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>已灭亡古文明</th><th>鼎盛年代与今所在地</th><th>人类史级成就</th><th>为何突然消逝？</th></tr></thead><tbody><tr><td><strong>苏美尔与巴比伦</strong><br/>Sumer & Babylon</td><td>前3500—前539 · 今伊拉克两河流域</td><td>发明人类最早文字（楔形文字）、轮子、犁、60进制（1小时60分）与《汉谟拉比法典》。</td><td>长期过度灌溉引发<strong>土壤盐碱化</strong>令农业崩塌，加之缺乏天然屏障屡遭外族（波斯等）征服同化，苏美尔语彻底绝迹。</td></tr><tr><td><strong>米诺斯与迈锡尼（爱琴文明）</strong><br/>Minoan & Mycenaean</td><td>前2600—前1100 · 今希腊克里特岛与伯罗奔尼撒</td><td>克诺索斯迷宫、华丽湿壁画、室内抽水管道与荷马史诗《伊利亚特》特洛伊战争原型。</td><td>前1600年<strong>圣托里尼超级火山喷发</strong>海啸重创米诺斯；前1200年神秘“海上民族”入侵引发“青铜时代大崩溃”，希腊一度倒退回四百年无文字黑暗时代！</td></tr><tr><td><strong>赫梯帝国</strong><br/>Hittite Empire</td><td>前1650—前1180 · 今土耳其安纳托利亚</td><td>人类最早掌握大规模<strong>冶铁技术</strong>与双轮重战车，与埃及拉美西斯二世签下人类首份国际和平条约。</td><td>同样在公元前 1200 年“青铜时代大崩溃”中遭遇特大干旱饥荒、内部叛乱与海上民族猛攻，都城哈图沙一夜焚毁化为废墟。</td></tr><tr><td><strong>腓尼基与迦太基帝国</strong><br/>Phoenicia & Carthage</td><td>前1200—前146 · 今黎巴嫩与突尼斯/西地中海</td><td>腓尼基人发明人类字母表始祖；其殖民地<strong>迦太基</strong>建成古代最先进环形军港与商业帝国，名将汉尼拔率战象翻越阿尔卑斯山险灭罗马！</td><td>与罗马爆发长达百年的三次<strong>布匿战争</strong>；前146年罗马攻破迦太基城后将其彻底夷为平地、残余居民全数卖为奴隶，文明连根抹去。</td></tr><tr><td><strong>贵霜帝国</strong><br/>Kushan Empire</td><td>公元30—375 · 今阿富汗、巴基斯坦、北印度与中亚</td><td>源自曾被匈奴逐出河西走廊的<strong>大月氏</strong>！与汉朝、罗马、安息并称古典世界四大强国，融合古希腊雕塑与佛教创造了惊艳世界的<strong>犍陀罗佛像艺术</strong>，直接推动大乘佛教经丝路传入中国！</td><td>遭西部萨珊波斯与东部印度笈多王朝两面夹击，4世纪后瓦解并彻底融入中亚与南亚民族海洋。</td></tr><tr><td><strong>高棉帝国（吴哥王朝）</strong><br/>Khmer Empire</td><td>802—1431 · 今柬埔寨及中南半岛大部</td><td>建成前工业时代全球面积最大城市<strong>吴哥城</strong>（人口近百万）与世界最大宗教建筑<strong>吴哥窟</strong>，拥有精密运河水库网，元代周达观《真腊风土记》记录其极盛繁华。</td><td>14—15世纪东南亚遭遇极端“超级干旱与暴雨交替”摧毁水利系统，加之邻国暹罗（泰国）1431年攻破吴哥，辉煌巨城被彻底遗弃吞没于热带雨林四百年！</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "最神秘集体消失", value: "前1200年“青铜时代大崩溃”：赫梯、迈锡尼等五十年内接连崩盘" },
            { label: "与中国隐秘关联", value: "贵霜帝国竟是河西走廊西迁的“大月氏”所建，催生丝路佛教艺术！" },
            { label: "最大雨林遗城", value: "柬埔寨吴哥城高峰期覆盖 1000 平方公里，曾被森林吞没数百年" }
          ],
          folklore: [
            {
              title: "考古奇缘：1860 年法国探险家在柬埔寨深山里“重新发现”吴哥窟时，居然以为是古罗马人造的？",
              tag: "吴哥重现 · 《真腊风土记》",
              story:
                "法国博物学家亨利·穆奥拨开参天藤蔓，惊见堪比古埃及金字塔的宏伟石塔群，震撼写道：“它比希腊和罗马留给我们的任何建筑都更宏伟！”可当地人早已忘却建城历史。",
              factCheck:
                "史学佳话：后来让欧洲考古学家真正读懂吴哥王朝日常生活、宫廷礼仪与商业繁华的，竟然是 1296 年中国元朝使节<strong>周达观</strong>留下的亲历见闻录<strong>《真腊风土记》</strong>——这部中文典籍成了吴哥历史唯一详尽的目击信史！"
            }
          ]
        },
        {
          id: "world_lost_americas",
          number: "第二章",
          title: "美洲孤悬的三座绝唱：玛雅星历、阿兹特克水上雄城与印加帝国马丘比丘",
          subtitle: "没有铁器、没有轮车、没有马匹，印第安人如何独立建起令欧洲征服者目瞪口呆的伟大帝国？",
          era: "公元前 1000 年 — 公元 1572 年",
          eraStart: 250,
          eraEnd: 1572,
          regionLabel: "墨西哥尤卡坦 · 墨西哥城（特诺奇蒂特兰）· 秘鲁库斯科与马丘比丘",
          image: "assets/images/world_lost_civs.jpg",
          imageCaption: "云端石城马丘比丘与丛林金字塔：在独立演化上万年之后，美洲三大古文明因 16 世纪枪炮与天花戛然而止。",
          accentColor: "#b87a24",
          artifact: "world_pyramid",
          artifactTitle: "美洲阶梯金字塔与太阳石历意象",
          artifactDesc: "没有使用一滴灰浆的印加巨石墙连一张纸片都插不进，历经五百年安第斯强震依然巍然不倒。",
          mapConfig: {
            centerLonLat: [-82.0, 2.0],
            zoomDist: 11.2,
            routes: [
              { name: "美洲三大失落古文明纵贯带（特诺奇蒂特兰阿兹特克→尤卡坦玛雅→秘鲁库斯科印加帝国）", color: 0x3fb381, lonLats: [[-99.13, 19.43], [-88.57, 20.68], [-71.97, -13.53]] }
            ],
            markers: [
              { name: "奇琴伊察 / 蒂卡尔（玛雅文明阶梯金字塔与超精准太阳历）", lonLat: [-88.57, 20.68], color: 0x3fb381 },
              { name: "特诺奇蒂特兰（今墨西哥城 · 阿兹特克25万人口水上雄都）", lonLat: [-99.13, 19.43], color: 0xd95343 },
              { name: "库斯科 / 马丘比丘（秘鲁 · 印加帝国四万公里高原驿道）", lonLat: [-71.97, -13.53], color: 0xe8bb66 }
            ]
          },
          sections: [
            {
              heading: "美洲三大失落文明的惊人奇迹与悲剧终局",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>美洲古文明</th><th>鼎盛时期与区域</th><th>不可思议的文明高度</th><th>消逝原因与留给今天的遗产</th></tr></thead><tbody><tr><td><strong>玛雅文明</strong><br/>Maya</td><td>公元250—900古典期 · 今墨西哥南部与危地马拉</td><td>① 美洲唯一独立发明完整<strong>象形文字</strong>与含<strong>数字“0”的二十进制</strong>；<br/>② 推算出地球公转周期为 365.2420 天（比当时欧洲历法还要精准！）；<br/>③ 建起奇琴伊察、蒂卡尔等宏伟天文金字塔。</td><td>公元900年前后古典期城邦突然集体衰退（因人口超载、热带雨林砍伐导致生态退化 + 百年大旱 + 城邦混战），16世纪再遭西班牙殖民者焚毁绝大部分典籍。</td></tr><tr><td><strong>阿兹特克帝国</strong><br/>Aztec Empire</td><td>1428—1521 · 今墨西哥中部高原</td><td>在湖心沼泽建成人口逾 25 万（比当时伦敦、巴黎都大！）的水上奇观首都<strong>特诺奇蒂特兰</strong>（今墨西哥城），以人工浮田“奇南帕”实现一年数熟高产。</td><td>1519—1521年西班牙征服者<strong>科尔特斯</strong>仅率数百人，却利用阿兹特克对附庸部落的严酷人祭统治联合数万土著盟军，加之<strong>天花大爆发</strong>摧毁守军，1521年帝国彻底灭亡。</td></tr><tr><td><strong>印加帝国</strong><br/>Inca Empire</td><td>1438—1533（残余至1572）· 今秘鲁、智利、厄瓜多尔安第斯山脉</td><td>南美最大帝国（纵贯 4000 公里！）：虽无文字与马车，却靠<strong>结绳记事（奇普 Quipu）</strong>精确管理千万人口与国库，在海拔四千米绝壁修筑 <strong>4 万公里石砌驿道</strong>、梯田与天空之城<strong>马丘比丘</strong>！</td><td>1532年印加正陷内战与天花肆虐，西班牙人<strong>皮萨罗</strong>仅带168人用阴谋绑架勒索一屋子黄金并处死印加王阿塔瓦尔帕，帝国迅速解体；但他们驯化的<strong>马铃薯、玉米、番茄、可可与辣椒</strong>经大航海养活了全世界数十亿人！</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "人类餐桌大恩人", value: "玉米、马铃薯、红薯、番茄、辣椒、花生、可可全部源自美洲古文明驯化！" },
            { label: "独立发现“0”", value: "玛雅人独立发明数字“0”与精准太阳历，比欧洲早数百年" },
            { label: "文明警示", value: "苏美尔盐碱化、玛雅雨林干旱与吴哥水利崩溃均证明生态脆弱性足以颠覆强盛文明" }
          ],
          folklore: [
            {
              title: "澄清谣言：玛雅历法真的预言过“2012 年世界末日”吗？",
              tag: "考古真相 · 辟谣经典",
              story:
                "2012 年前全世界疯狂流传“玛雅长计数历到 2012 年 12 月 21 日就戛然而止，意味着世界末日”！",
              factCheck:
                "考古真相：纯属现代商业影视误读！玛雅长计数历以 14.4 万天为一个“伯克盾（Baktun）”，2012 年 12 月 21 日只是第 13 个伯克盾结束、进入下一个大纪元循环的日子——就像你家墙上的日历翻到 <strong>12 月 31 日</strong>之后并不是世界末日，只是要换一本新一年的日历而已！"
            }
          ]
        }
      ]
    },

    // === 13. 世界古今地名对照 ===
    {
      id: "wvol_placenames",
      volumeNumber: "古地名",
      shortTitle: "世界古今地名对照",
      category: "culture",
      coverImage: "assets/images/world_placenames.jpg",
      volumeTitle: "世界古今地名对照：君士坦丁堡、美索不达米亚、大秦、大食与江户今天都是哪？",
      eraSpan: "上古文明 — 现当代世界地理",
      accentColor: "#2f746c",
      intro: "读世界史与中国古籍时，君士坦丁堡、拜占庭、美索不达米亚、高卢、迦太基、大秦、天竺、大食、暹罗、江户、列宁格勒、哥尼斯堡今天到底在哪里？两章全景表格让你彻底打通全球古今地理坐标！",
      chapters: [
        {
          id: "world_placenames_global",
          number: "第一章",
          title: "世界古名城与历史大区古今对照：君士坦丁堡、高卢、小亚细亚与哥尼斯堡在哪？",
          subtitle: "从地中海到欧亚腹地，把世界史上最高频的古代城市、帝国与地理大区精准钉在今天的世界地图上",
          era: "上古 — 现代",
          eraStart: -500,
          eraEnd: 2026,
          regionLabel: "伊斯坦布尔 · 伊拉克 · 伊朗 · 法国 · 突尼斯 · 俄罗斯 · 日本",
          image: "assets/images/world_placenames.jpg",
          imageCaption: "城名虽改，山海依旧：对照世界古今地名，历史书里的帝国疆界瞬间在现代地图上清晰起来。",
          accentColor: "#2f746c",
          artifact: "world_astrolabe",
          artifactTitle: "古典地球仪与航海星盘意象",
          artifactDesc: "一座城市往往经历数次易名——如拜占庭 → 君士坦丁堡 → 伊斯坦布尔，每一次改名都是一次帝国更迭。",
          mapConfig: {
            centerLonLat: [36.0, 36.0],
            zoomDist: 11.0,
            routes: [
              {
                name: "世界高频古名城坐标连线（巴黎卢泰西亚→伊斯坦布尔君士坦丁堡→巴格达巴比伦→圣彼得堡/加里宁格勒→东京江户）",
                color: 0x3fb381,
                lonLats: [[2.35, 48.85], [28.98, 41.01], [44.42, 32.54], [30.33, 59.93], [139.69, 35.69]]
              }
            ],
            markers: [
              { name: "君士坦丁堡 / 拜占庭 → 今土耳其伊斯坦布尔", lonLat: [28.98, 41.01], color: 0xd95343 },
              { name: "美索不达米亚 / 巴比伦 → 今伊拉克", lonLat: [44.42, 32.54], color: 0xe8bb66 },
              { name: "迦太基 → 今突尼斯首都突尼斯市郊", lonLat: [10.32, 36.85], color: 0x4daac4 },
              { name: "哥尼斯堡（康德故乡）→ 今俄罗斯加里宁格勒", lonLat: [20.51, 54.71], color: 0x7e5a8c },
              { name: "江户 → 今日本东京", lonLat: [139.69, 35.69], color: 0x3fb381 }
            ]
          },
          sections: [
            {
              heading: "世界高频古代名城与历史大区古今对照总表",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>古代地名 / 历史大区</th><th>现代对应国家 / 城市</th><th>历史渊源与记忆要点</th></tr></thead><tbody><tr><td><strong>拜占庭 / 君士坦丁堡</strong></td><td><strong>土耳其 · 伊斯坦布尔</strong></td><td>前667希腊建拜占庭 → 330罗马君士坦丁迁都改名君士坦丁堡 → 1930年土耳其正式定名伊斯坦布尔</td></tr><tr><td><strong>美索不达米亚 / 巴比伦 / 尼尼微</strong></td><td><strong>伊拉克</strong>（巴比伦在巴格达南、尼尼微在摩苏尔）</td><td>希腊语意为“两河（幼发拉底河与底格里斯河）之间的土地”</td></tr><tr><td><strong>小亚细亚 / 安纳托利亚</strong></td><td><strong>土耳其亚洲主体半岛</strong></td><td>赫梯、特洛伊、吕底亚、拜占庭与奥斯曼核心腹地</td></tr><tr><td><strong>波斯（Persia）</strong></td><td><strong>伊朗（Iran）</strong></td><td>1935 年巴列维国王正式要求国际社会改称本土自称“伊朗”（意为雅利安人之地）</td></tr><tr><td><strong>高卢（Gaul） / 卢泰西亚</strong></td><td><strong>法国</strong>（及比利时等）/ 卢泰西亚=<strong>巴黎</strong></td><td>凯撒《高卢战记》主角，后因日耳曼法兰克人入主演变为“法兰西”</td></tr><tr><td><strong>不列颠尼亚 / 伦蒂尼姆</strong></td><td><strong>英国（大不列颠）</strong> / <strong>伦敦</strong></td><td>古罗马行省名与伦敦拉丁古名</td></tr><tr><td><strong>迦太基（Carthage）</strong></td><td><strong>突尼斯</strong>首都突尼斯市东北郊</td><td>腓尼基人建的北非商业帝国，汉尼拔故国</td></tr><tr><td><strong>迦南 / 黎凡特（Levant）</strong></td><td><strong>巴勒斯坦、以色列、黎巴嫩、叙利亚沿海</strong></td><td>地中海东岸古代枢纽，犹太教与基督教诞生地</td></tr><tr><td><strong>河中地区（索格底亚那 / 粟特）</strong></td><td><strong>乌兹别克斯坦</strong>（撒马尔罕、布哈拉一带）</td><td>阿姆河与锡尔河之间的丝路核心绿洲，中亚粟特商人老家</td></tr><tr><td><strong>哥尼斯堡（Königsberg）</strong></td><td><strong>俄罗斯 · 加里宁格勒</strong>（波罗的海飞地）</td><td>原东普鲁士首府、哲学家康德与七桥问题故乡，二战后划归苏联改名</td></tr><tr><td><strong>彼得格勒 / 列宁格勒</strong></td><td><strong>俄罗斯 · 圣彼得堡</strong></td><td>1703彼得大帝建城 → 1914改彼得格勒 → 1924改列宁格勒 → 1991苏联解体复名圣彼得堡</td></tr><tr><td><strong>斯大林格勒 / 察里津</strong></td><td><strong>俄罗斯 · 伏尔加格勒</strong></td><td>1942—1943二战转折点斯大林格勒战役所在地，1961年改称伏尔加格勒</td></tr><tr><td><strong>特诺奇蒂特兰</strong></td><td><strong>墨西哥 · 墨西哥城</strong></td><td>阿兹特克帝国湖心水上雄都，西班牙人填湖在其废墟上建成墨西哥城</td></tr><tr><td><strong>江户 / 平安京 / 平城京</strong></td><td><strong>日本 · 东京 / 京都 / 奈良</strong></td><td>1868明治维新天皇从京都迁往德川幕府都城“江户”，改称“东京”</td></tr><tr><td><strong>汉城 / 开京</strong></td><td><strong>韩国 · 首尔 / 朝鲜 · 开城</strong></td><td>李氏朝鲜都城汉城于 2005 年正式将中文译名定为“首尔”</td></tr><tr><td><strong>西贡 / 巴达维亚 / 孟买 / 仰光</strong></td><td><strong>越南胡志明市 / 印尼雅加达 / 印度孟买 / 缅甸仰光</strong></td><td>近代殖民与独立运动时期的著名改名城市（印尼独立后弃荷兰殖民名“巴达维亚”）</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "改名最传奇城市", value: "拜占庭 → 君士坦丁堡 → 伊斯坦布尔（跨2600年三帝国）" },
            { label: "二战后大变迁", value: "东普鲁士哥尼斯堡 → 俄罗斯加里宁格勒 · 汉城 → 首尔" },
            { label: "国家更名案例", value: "波斯→伊朗（1935）· 暹罗→泰国（1939）· 锡兰→斯里兰卡（1972）" }
          ],
          folklore: [
            {
              title: "历史冷知识：美国第一大都市“纽约（New York）”，最早竟然是荷兰人建的、叫“新阿姆斯特丹”？",
              tag: "大航海史 · 真实交易",
              story:
                "今天繁华无比的曼哈顿华尔街，1626 年是荷兰西印度公司建的“新阿姆斯特丹（New Amsterdam）”，而华尔街（Wall Street）名字就来自当年荷兰人修的一道防土著与英国人的木头城墙！",
              factCheck:
                "史实佐证：千真万确！1664 年英国舰队兵临城下夺取新阿姆斯特丹，以英王之弟约克公爵命名改称 <strong>New York（纽约）</strong>；1667 年《布雷达条约》中，荷兰人居然欣然同意拿“纽约”跟英国交换了一座远在印尼盛产肉豆蔻香料的小岛——<strong>伦岛（Run Island）</strong>，成为人类史上最令人啼笑皆非的地产交易！"
            }
          ]
        },
        {
          id: "world_placenames_chinese_records",
          number: "第二章",
          title: "中国古籍里的外国旧称全解码：大秦、安息、天竺、大食、拂菻、暹罗与真腊",
          subtitle: "读《史记》《汉书》《大唐西域记》《明史》不再发懵——两千年汉文典籍里的世界地理词典",
          era: "西汉 — 明清",
          eraStart: -138,
          eraEnd: 1912,
          regionLabel: "罗马 · 波斯 · 印度 · 阿拉伯 · 东南亚 · 东非",
          image: "assets/images/world_placenames.jpg",
          imageCaption: "丝路两千年的汉文记忆：从张骞笔下的“安息大宛”到郑和航海图里的“忽鲁谟斯与麻林”，中国古人早已记录下大半个旧大陆。",
          accentColor: "#9c6228",
          artifact: "ming_ship",
          artifactTitle: "郑和航海图与古籍舆图意象",
          artifactDesc: "汉唐宋明四朝正史《西域传》《外国传》保存了大量连当地自身都已散佚的珍贵世界史地名坐标。",
          mapConfig: {
            centerLonLat: [75.0, 26.0],
            zoomDist: 10.8,
            routes: [
              {
                name: "中国古籍视野中的旧大陆坐标网（大秦罗马←拂菻←大食阿拉伯←安息波斯←天竺印度←真腊/暹罗←中国）",
                color: 0xe8bb66,
                lonLats: [[108.94, 34.27], [103.86, 13.41], [77.2, 28.61], [52.89, 29.93], [44.36, 33.31], [28.98, 41.01], [12.49, 41.9]]
              }
            ],
            markers: [
              { name: "大秦 / 拂菻 → 古罗马帝国 / 拜占庭东罗马", lonLat: [12.49, 41.9], color: 0xd95343 },
              { name: "大食 → 阿拉伯帝国（白衣倭马亚 / 黑衣阿拔斯）", lonLat: [44.36, 33.31], color: 0x3fb381 },
              { name: "天竺 / 身毒 → 古印度次大陆", lonLat: [77.2, 28.61], color: 0xe8bb66 },
              { name: "暹罗 / 真腊 / 满剌加 → 泰国 / 柬埔寨 / 马六甲", lonLat: [100.5, 13.75], color: 0x4daac4 }
            ]
          },
          sections: [
            {
              heading: "中国正史与古典文献中的外国古称对照辞典",
              paragraphs: [
                "<div class=\"hist-table-wrap\"><table class=\"hist-compare-table\"><thead><tr><th>中国古籍称谓</th><th>现代对应国家 / 地区</th><th>出现朝代与命名由来</th></tr></thead><tbody><tr><td><strong>大秦 / 犁靬</strong></td><td><strong>古罗马帝国</strong>（地中海东部为主）</td><td>《后汉书》记班超派甘英出使大秦，“其人民皆长大平正，有类中国，故谓之大秦”</td></tr><tr><td><strong>拂菻（fú lǐn）</strong></td><td><strong>拜占庭帝国（东罗马）</strong></td><td>隋唐宋史书对东罗马帝国音译（源自中亚语 Rum/From，即罗马）</td></tr><tr><td><strong>安息 / 波斯</strong></td><td><strong>伊朗</strong>（帕提亚帝国 / 萨珊波斯）</td><td>“安息”系西汉张骞对帕提亚开国王名 Arsaces 的音译，南北朝后直译“波斯”</td></tr><tr><td><strong>大食（dà shí）</strong></td><td><strong>阿拉伯帝国</strong></td><td>唐宋史书经波斯语 Tazi 音译称阿拉伯人；分<strong>白衣大食</strong>（倭马亚）、<strong>黑衣大食</strong>（阿拔斯）、<strong>绿衣大食</strong>（法蒂玛）</td></tr><tr><td><strong>天竺 / 身毒（yuān dú）</strong></td><td><strong>印度次大陆</strong>（含今印度、巴基斯坦等）</td><td>源自梵语 Sindhu（印度河），唐玄奘在《大唐西域记》首次统一译为“<strong>印度</strong>”</td></tr><tr><td><strong>大宛（dà yuān） / 康居</strong></td><td><strong>乌兹别克斯坦费尔干纳盆地 / 哈萨克斯坦南部</strong></td><td>汉武帝李广利两征大宛求“汗血宝马”，开启汉军威震中亚传奇</td></tr><tr><td><strong>大月氏（ròu zhī）</strong></td><td><strong>阿富汗与北印度（后建贵霜帝国）</strong></td><td>原居河西走廊，被匈奴击败西迁中亚并融合希腊文化建立贵霜帝国</td></tr><tr><td><strong>倭国 / 扶桑</strong></td><td><strong>日本</strong></td><td>汉魏称“倭”（汉光武帝赐“汉委奴国王”金印）；唐武则天长安年间（702年）正式改称“<strong>日本</strong>”</td></tr><tr><td><strong>暹罗（xiān luó）</strong></td><td><strong>泰国</strong></td><td>元明清由“暹国”与“罗斛国”合并得名，1939年泰国正式弃用暹罗</td></tr><tr><td><strong>真腊 / 扶南</strong></td><td><strong>柬埔寨</strong></td><td>元代周达观《真腊风土记》记录的正是吴哥王朝巅峰时期</td></tr><tr><td><strong>交趾 / 安南 / 占城</strong></td><td><strong>越南</strong>（交趾/安南为北部，占城为中南部）</td><td>1802年阮朝嘉隆帝遣使请清嘉庆帝赐国号，始正式定名“<strong>越南</strong>”</td></tr><tr><td><strong>满剌加 / 三佛齐 / 爪哇 / 锡兰</strong></td><td><strong>马六甲 / 印尼苏门答腊 / 爪哇岛 / 斯里兰卡</strong></td><td>郑和下西洋高频停靠的海上丝绸之路黄金节点</td></tr><tr><td><strong>佛郎机 / 红毛番 / 吕宋 / 花旗国</strong></td><td><strong>葡萄牙与西班牙 / 荷兰 / 菲律宾 / 美国</strong></td><td>明清民间俗称：因美国星条旗色彩斑斓，清代广东十三行称美国为“<strong>花旗国</strong>”（花旗银行由此得名！）</td></tr></tbody></table></div>"
              ]
            }
          ],
          keyFacts: [
            { label: "玄奘定名“印度”", value: "此前汉译身毒、天竺，公元7世纪由玄奘统一音译“印度”沿用至今" },
            { label: "三色大食", value: "白衣（倭马亚）· 黑衣（阿拔斯）· 绿衣（法蒂玛）——按旗帜颜色区分" },
            { label: "清代趣味称呼", value: "美国=“花旗国” · 葡萄牙=“佛郎机” · 俄罗斯=“罗刹国”" }
          ],
          folklore: [
            {
              title: "历史冷知识：今天的“花旗银行（Citibank）”和“花旗参”，为什么都带“花旗”两个字？",
              tag: "中外贸易史 · 广州十三行",
              story:
                "明清老百姓第一次在广州港口看见美国商船挂着红白条纹加蓝色星区的星条旗，觉得像一块五颜六色的“花旗”，从此就把美国叫作“花旗国”！",
              factCheck:
                "史实佐证：千真万确！1784 年美国独立后第一艘直航中国的商船“中国皇后号”满载西洋参抵达广州，广东商民便把产自北美的西洋参称为<strong>“花旗参”</strong>；1902 年美国城市银行（National City Bank）在上海开设分行时，也顺应国人习惯取中文名为<strong>“花旗银行”</strong>并沿用至今！"
            }
          ]
        }
      ]
    }
  ];

  // 统一重整世界史 47 卷的精简四大卷目分类（加上卷首图谱共五大类，清晰不零碎）：
  // 1) general（通史脉络，按时间顺序）  2) country（主要国家与帝国史）
  // 3) culture（人文、艺术与专题史）    4) science（科学与前沿学科史）
  const WORLD_CAT_MAP = {
    // 一、世界通史（按时间演进排列）
    wvol_egypt_meso: "general",
    wvol_lost_civs: "general",
    wvol_greece: "general",
    wvol_rome: "general",
    wvol_islam: "general",
    wvol_great_empires: "general",
    wvol_renaissance: "general",
    wvol_voyages: "general",
    wvol_industrial: "general",
    wvol_empires19: "general",
    wvol_ww12: "general",
    wvol_coldwar: "general",
    // 二、国家与帝国史
    wvol_uk: "country",
    wvol_usa: "country",
    wvol_france: "country",
    wvol_germany: "country",
    wvol_japan: "country",
    wvol_india: "country",
    wvol_persia: "country",
    wvol_korea: "country",
    wvol_turkey: "country",
    wvol_mongol: "country",
    wvol_khwarazm: "country",
    // 三、人文、经济与专题史
    wvol_religion: "culture",
    wvol_philosophy: "culture",
    wvol_language: "culture",
    wvol_music: "culture",
    wvol_art: "culture",
    wvol_silkroad: "culture",
    wvol_money: "culture",
    wvol_gdp: "culture",
    wvol_reforms: "culture",
    wvol_generals: "culture",
    wvol_flags: "culture",
    wvol_placenames: "culture",
    // 四、科学与学科史
    wvol_science: "science",
    wvol_math: "science",
    wvol_physics: "science",
    wvol_chemistry: "science",
    wvol_biology: "science",
    wvol_medicine: "science",
    wvol_epidemics: "science",
    wvol_economics: "science",
    wvol_psychology: "science",
    wvol_astronomy_law: "science",
    wvol_computing: "science",
    wvol_ai: "science"
  };

  const WORLD_ORDER = Object.keys(WORLD_CAT_MAP);
  const allWorld = [...(window.WORLD_VOLUMES || []), ...DISCIPLINE_VOLUMES];
  allWorld.forEach((v) => {
    if (WORLD_CAT_MAP[v.id]) v.category = WORLD_CAT_MAP[v.id];
  });
  allWorld.sort((a, b) => {
    const ia = WORLD_ORDER.indexOf(a.id);
    const ib = WORLD_ORDER.indexOf(b.id);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  window.WORLD_VOLUMES = allWorld;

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
      { id: "wm_epidemic_1347", year: 1347, title: "黑死病、美洲天花、1918大流感与人类彻底消灭天花的防疫史诗", chapterId: "world_epidemics", lonLat: [12.31, 45.44], summary: "看不见的病毒细菌多次重塑帝国兴亡与社会结构，也倒逼出隔离检疫、自来水排污与现代疫苗科学。" },
      { id: "wm_lang_phoenician", year: -1050, title: "腓尼基字母、安阳甲骨文与人类七千种语言演化树", chapterId: "world_language", lonLat: [35.5, 33.9], summary: "印欧与汉藏两大语系占全球人口三分之二，腓尼基字母与中华汉字构筑人类两大书写文明世界。" },
      { id: "wm_great_empires", year: 1920, title: "世界十大超级帝国全景对比：大英、蒙古、沙俄、大清、西班牙与罗马", chapterId: "world_great_empires", lonLat: [-0.12, 51.5], summary: "海权与陆权十大超级帝国的扩张极限、交通命脉与解体规律。" },
      { id: "wm_lost_civs", year: 1450, title: "失落的伟大古文明：苏美尔、赫梯、迦太基、贵霜、吴哥与玛雅印加", chapterId: "world_lost_americas", lonLat: [-71.97, -13.53], summary: "那些曾震撼时代的辉煌文明虽已消逝，却留下了字母、铁器、玉米马铃薯与马丘比丘奇迹。" },
      { id: "wm_world_placenames", year: 330, title: "世界古今地名对照：君士坦丁堡、大秦、大食、哥尼斯堡与江户", chapterId: "world_placenames_global", lonLat: [28.98, 41.01], summary: "打通世界古名城、历史大区与中国古籍里的外国旧称，一键对应今日世界地图。" }
    );
  }
})();
