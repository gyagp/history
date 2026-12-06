// 《史海浮沉录》新增专题专卷：
// - 卷二《长安十二时辰：大唐盛世的辉煌与骤变》（公元 618—907 年）
// - 卷三《紫禁城与大航海：大明王朝的铁血、奇帝与全球白银时代》（公元 1368—1644 年）
// 同时扩展各章专属水墨矿彩动态矢量插画与时空坐标锚点

(function () {
  // 1. 扩展动态水墨插画库
  Object.assign(window.CHAPTER_ARTWORKS, {
    tang_changan: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-tc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1c1528"/>
            <stop offset="48%" stop-color="#6b3446"/>
            <stop offset="82%" stop-color="#df974d"/>
            <stop offset="100%" stop-color="#f7dfb0"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-tc)"/>
        <circle cx="480" cy="180" r="78" fill="#ffe7a8" opacity="0.88"/>
        <!-- 大明宫含元殿飞檐重楼 -->
        <path d="M0,330 L960,330 L960,440 L0,440 Z" fill="#21171a"/>
        <g transform="translate(480, 265)" fill="#361c1d" stroke="#f2c464" stroke-width="1.8">
          <path d="M-240,65 L-170,12 L170,12 L240,65 Z"/>
          <path d="M-160,12 L-106,-38 L106,-38 L160,12 Z"/>
          <rect x="-152" y="65" width="304" height="58"/>
          <!-- 殿门灯火 -->
          <rect x="-26" y="84" width="52" height="39" fill="#f7c868" stroke="none"/>
        </g>
        <!-- 朱雀大街坊市灯笼 -->
        <g class="svg-float" fill="#ffbe55">
          <circle cx="150" cy="300" r="8"/><circle cx="240" cy="306" r="7"/>
          <circle cx="720" cy="306" r="7"/><circle cx="810" cy="300" r="8"/>
        </g>
        <!-- 丝路驼队剪影 -->
        <path d="M90,382 Q480,350 870,382" fill="none" stroke="#f0c86d" stroke-width="2" stroke-dasharray="7 6" opacity="0.72"/>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#b52820" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">贞观</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">大唐</text>
        </g>
      </svg>
    `,
    tang_wuzhou: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-wz" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2a1632"/>
            <stop offset="52%" stop-color="#7c2f4b"/>
            <stop offset="86%" stop-color="#d8964c"/>
            <stop offset="100%" stop-color="#f6e3be"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-wz)"/>
        <!-- 日月当空（曌字意象） -->
        <g transform="translate(480, 145)"><g class="svg-float">
          <circle cx="-54" cy="0" r="36" fill="#ffdf8e" opacity="0.92"/>
          <path d="M46,-34 A36,36 0 1,0 46,34 A26,26 0 1,1 46,-34 Z" fill="#fff3cf" opacity="0.92"/>
        </g></g>
        <!-- 神都洛阳明堂天堂轮廓 -->
        <g transform="translate(480, 315)" fill="#2d1a24" stroke="#f0c368" stroke-width="1.6">
          <polygon points="0,-102 -84,-42 84,-42"/>
          <rect x="-66" y="-42" width="132" height="34"/>
          <polygon points="-112,-8 112,-8 92,28 -92,28"/>
          <rect x="-86" y="28" width="172" height="58"/>
        </g>
        <!-- 牡丹祥云 -->
        <g class="svg-drift-slow" opacity="0.38" fill="#f7d5aa">
          <ellipse cx="210" cy="242" rx="140" ry="16"/>
          <ellipse cx="755" cy="232" rx="150" ry="18"/>
        </g>
        <path d="M0,382 L960,382 L960,440 L0,440 Z" fill="#1d1218"/>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#9a2542" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">日月</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">当空</text>
        </g>
      </svg>
    `,
    tang_kaiyuan: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-ky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#172c42"/>
            <stop offset="52%" stop-color="#3a6b85"/>
            <stop offset="86%" stop-color="#dfb169"/>
            <stop offset="100%" stop-color="#f7ead0"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-ky)"/>
        <!-- 大雁塔 -->
        <g transform="translate(260, 128)" fill="#523726" stroke="#f0d394" stroke-width="1.4">
          <polygon points="0,-16 -24,18 24,18"/>
          <rect x="-20" y="18" width="40" height="32"/>
          <rect x="-26" y="50" width="52" height="36"/>
          <rect x="-32" y="86" width="64" height="40"/>
          <rect x="-38" y="126" width="76" height="44"/>
          <rect x="-46" y="170" width="92" height="62"/>
        </g>
        <!-- 曲江诗月与孤舟 -->
        <circle cx="678" cy="128" r="44" fill="#fff1c4" opacity="0.92"/>
        <path d="M0,338 Q260,312 520,336 T960,320 L960,440 L0,440 Z" fill="#1e3547"/>
        <g transform="translate(650, 355)"><g class="svg-float">
          <path d="M-76,0 Q0,24 76,0 L56,16 L-56,16 Z" fill="#2b1e16" stroke="#f0c86d" stroke-width="1.5"/>
          <line x1="-10" y1="0" x2="-10" y2="-48" stroke="#f0c86d" stroke-width="2"/>
        </g></g>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#c27a24" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">开元</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">诗魂</text>
        </g>
      </svg>
    `,
    tang_anshi: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-as" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1d1314"/>
            <stop offset="50%" stop-color="#6b2820"/>
            <stop offset="85%" stop-color="#c46635"/>
            <stop offset="100%" stop-color="#e3b784"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-as)"/>
        <!-- 渔阳鼙鼓与烽烟 -->
        <g class="svg-drift-slow" fill="#2c1c1a" opacity="0.52">
          <ellipse cx="260" cy="175" rx="165" ry="38"/>
          <ellipse cx="640" cy="148" rx="190" ry="44"/>
        </g>
        <path d="M0,305 L180,220 L340,268 L510,192 L690,255 L860,206 L960,245 L960,440 L0,440 Z" fill="#2b1714"/>
        <!-- 蜀道马嵬坡残月 -->
        <circle cx="760" cy="108" r="28" fill="#f6d59c" opacity="0.8"/>
        <!-- 潼关城楼剪影 -->
        <g transform="translate(480, 295)" fill="#170e0d" stroke="#e39c54" stroke-width="1.5">
          <rect x="-110" y="12" width="220" height="75"/>
          <path d="M-128,12 L-82,-24 L82,-24 L128,12 Z"/>
        </g>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#8c231c" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">渔阳</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">鼙鼓</text>
        </g>
      </svg>
    `,
    ming_hongwu: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-hw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#291412"/>
            <stop offset="50%" stop-color="#8c2d22"/>
            <stop offset="86%" stop-color="#df9a49"/>
            <stop offset="100%" stop-color="#f7dfaf"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-hw)"/>
        <!-- 日月大明太阳意象 -->
        <circle cx="480" cy="165" r="68" fill="#ffe18c" opacity="0.9"/>
        <!-- 南京明城墙与中华门 -->
        <path d="M0,320 L960,320 L960,440 L0,440 Z" fill="#2c2420"/>
        <g fill="#3a2f28" stroke="#e4c278" stroke-width="1.5">
          <rect x="110" y="260" width="740" height="82"/>
          <path d="M350,260 L404,212 L556,212 L610,260 Z"/>
          <path d="M446,342 L446,294 Q480,266 514,294 L514,342 Z" fill="#1a1310"/>
        </g>
        <!-- 龙旗猎猎 -->
        <g transform="translate(210, 170)"><g class="svg-wave">
          <line x1="0" y1="90" x2="0" y2="0" stroke="#f0c86d" stroke-width="3.5"/>
          <polygon points="2,6 92,28 2,52" fill="#c93226" stroke="#f2c967" stroke-width="2"/>
        </g></g>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#b82820" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">日月</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">大明</text>
        </g>
      </svg>
    `,
    ming_yongle: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-yl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#112438"/>
            <stop offset="52%" stop-color="#2c5c7a"/>
            <stop offset="86%" stop-color="#d5a65e"/>
            <stop offset="100%" stop-color="#f2dfb8"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-yl)"/>
        <!-- 紫禁城太和殿远景（左） -->
        <g transform="translate(220, 278)" fill="#6e231e" stroke="#f3c962" stroke-width="1.6">
          <path d="M-150,30 L-100,-12 L100,-12 L150,30 Z" fill="#c98e2b"/>
          <rect x="-112" y="30" width="224" height="54"/>
        </g>
        <!-- 郑和下西洋巨型宝船（右） -->
        <g transform="translate(650, 275)"><g class="svg-float">
          <path d="M-148,40 L152,32 L118,86 L-124,86 Z" fill="#4a2b1a" stroke="#f2c967" stroke-width="2"/>
          <!-- 三重硬帆 -->
          <line x1="-64" y1="36" x2="-64" y2="-112" stroke="#e4c278" stroke-width="4"/>
          <path d="M-62,-104 Q-16,-78 -14,-18 L-62,6 Z" fill="#f5ead4" stroke="#9e6d3b" stroke-width="1.6"/>
          <line x1="12" y1="34" x2="12" y2="-142" stroke="#e4c278" stroke-width="4.5"/>
          <path d="M14,-134 Q76,-102 80,-22 L14,12 Z" fill="#fbf2df" stroke="#9e6d3b" stroke-width="1.8"/>
          <line x1="88" y1="34" x2="88" y2="-96" stroke="#e4c278" stroke-width="3.5"/>
          <path d="M90,-88 Q128,-66 130,-16 L90,6 Z" fill="#f0e2c6" stroke="#9e6d3b" stroke-width="1.5"/>
        </g></g>
        <!-- 碧海金浪 -->
        <path d="M0,356 Q160,336 320,358 T640,352 T960,356 L960,440 L0,440 Z" fill="#17384d"/>
        <path d="M0,382 Q240,362 480,384 T960,374 L960,440 L0,440 Z" fill="#102838"/>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#23577a" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">永乐</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">宝船</text>
        </g>
      </svg>
    `,
    ming_middle: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-mm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e2a38"/>
            <stop offset="52%" stop-color="#536878"/>
            <stop offset="86%" stop-color="#d5b682"/>
            <stop offset="100%" stop-color="#f2e6cf"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-mm)"/>
        <!-- 九边长城与京师城楼 -->
        <path d="M0,295 Q240,210 480,256 T960,232 L960,440 L0,440 Z" fill="#3a444d"/>
        <!-- 内阁丹墀与奏折意象 -->
        <g transform="translate(480, 232)"><g class="svg-float">
          <rect x="-125" y="-56" width="250" height="118" rx="8" fill="#f6ebd3" stroke="#9e2a22" stroke-width="2.5"/>
          <line x1="-88" y1="-26" x2="88" y2="-26" stroke="#b82d24" stroke-width="2.5"/>
          <line x1="-88" y1="0" x2="72" y2="0" stroke="#5c4b3a" stroke-width="2"/>
          <line x1="-88" y1="24" x2="54" y2="24" stroke="#5c4b3a" stroke-width="2"/>
          <circle cx="84" cy="28" r="18" fill="none" stroke="#c23b2b" stroke-width="2.2"/>
          <text x="84" y="33" text-anchor="middle" fill="#c23b2b" font-size="12" font-family="serif">票拟</text>
        </g></g>
        <path d="M0,382 L960,382 L960,440 L0,440 Z" fill="#1d2228"/>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#465e73" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">内阁</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">奇帝</text>
        </g>
      </svg>
    `,
    ming_late: `
      <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
        <defs>
          <linearGradient id="sky-ml" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#191b22"/>
            <stop offset="52%" stop-color="#4e4648"/>
            <stop offset="86%" stop-color="#b87654"/>
            <stop offset="100%" stop-color="#e3c6a3"/>
          </linearGradient>
        </defs>
        <rect width="960" height="440" fill="url(#sky-ml)"/>
        <!-- 落日残阳照景山 -->
        <circle cx="480" cy="245" r="88" fill="#d96b43" opacity="0.72"/>
        <!-- 景山古树与山海关城垛 -->
        <path d="M0,320 Q240,256 480,295 T960,262 L960,440 L0,440 Z" fill="#211d1d"/>
        <!-- 全球白银贸易银锭微光 -->
        <g transform="translate(215, 225)"><g class="svg-float" fill="#e4eaf0" stroke="#7d8a96" stroke-width="2">
          <path d="M-42,10 Q0,32 42,10 L32,-12 Q0,2 -32,-12 Z"/>
          <ellipse cx="0" cy="-6" rx="18" ry="8" fill="#ffffff"/>
        </g></g>
        <!-- 飘雪小冰期 -->
        <g class="svg-drift-slow" fill="#ffffff" opacity="0.72">
          <circle cx="160" cy="110" r="2"/><circle cx="340" cy="85" r="2.5"/><circle cx="580" cy="128" r="2.2"/>
          <circle cx="720" cy="96" r="2.6"/><circle cx="835" cy="165" r="2"/><circle cx="465" cy="155" r="2"/>
        </g>
        <g transform="translate(888, 36)">
          <rect x="0" y="0" width="38" height="38" rx="4" fill="#7a2c24" opacity="0.92"/>
          <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
          <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">晚明</text>
          <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">余晖</text>
        </g>
      </svg>
    `
  });

  // 2. 扩展全局时空节点（供唐朝与明朝章节锚点联动右侧 3D 沙盘）
  if (window.SPACETIME_DATA && window.SPACETIME_DATA.moments) {
    window.SPACETIME_DATA.moments.push(
      {
        id: "m_tang_found",
        year: 618,
        title: "李渊建唐定都长安，贞观蓄势",
        chapterId: "tang_zhenguan",
        pos: [-0.4, 1.3],
        cameraPos: [0.4, 10.6, 11.4],
        summary: "关陇集团缔造大唐，长安成为人口逾百万的国际超级大都会。"
      },
      {
        id: "m_tang_wuzhou",
        year: 690,
        title: "武则天登基改国号周，定都神都洛阳",
        chapterId: "tang_wuzhou",
        pos: [0.4, 0.9],
        cameraPos: [1.0, 10.4, 11.0],
        summary: "中国唯一正统女皇打破门阀世家垄断，大兴科举武举与殿试。"
      },
      {
        id: "m_tang_kaiyuan",
        year: 742,
        title: "开元盛世巅峰，丝路与唐诗黄金时代",
        chapterId: "tang_kaiyuan",
        pos: [-3.6, -0.5],
        cameraPos: [-1.4, 11.4, 12.2],
        summary: "安西四镇直抵葱岭，李白杜甫并世争辉，“稻米流脂粟米白”。"
      },
      {
        id: "m_tang_anshi",
        year: 755,
        title: "范阳安史之乱爆发，大唐由盛转衰",
        chapterId: "tang_anshi",
        pos: [2.1, -1.0],
        cameraPos: [1.5, 10.8, 11.4],
        summary: "渔阳鼙鼓动地来，八年战火摧毁均田与府兵制，开启藩镇与宦官时代。"
      },
      {
        id: "m_ming_hongwu",
        year: 1368,
        title: "朱元璋南京称帝，北伐收复燕云",
        chapterId: "ming_hongwu",
        pos: [2.3, 1.9],
        cameraPos: [2.1, 10.8, 11.6],
        summary: "驱逐蒙元结束近百年异族统治，废丞相设锦衣卫，重塑帝国根基。"
      },
      {
        id: "m_ming_yongle",
        year: 1421,
        title: "朱棣迁都北京紫禁城，郑和下西洋",
        chapterId: "ming_yongle",
        pos: [2.1, -1.0],
        cameraPos: [2.4, 11.6, 12.6],
        summary: "天子守国门，七下西洋远航东非，编纂《永乐大典》，威震四海。"
      },
      {
        id: "m_ming_tumu",
        year: 1449,
        title: "土木堡之变与于谦北京保卫战",
        chapterId: "ming_middle",
        pos: [1.4, -1.2],
        cameraPos: [1.6, 10.5, 11.2],
        summary: "明英宗被俘，于谦力排南迁之议保卫北京，大明转向守势内政时代。"
      },
      {
        id: "m_ming_longqing",
        year: 1567,
        title: "隆庆开关与张居正一条鞭法改革",
        chapterId: "ming_late",
        pos: [2.6, 3.3],
        cameraPos: [2.2, 11.8, 12.6],
        summary: "大明丝绸瓷器换回全球大半白银，江南资本主义萌芽与四大名著井喷。"
      },
      {
        id: "m_ming_1644",
        year: 1644,
        title: "小冰期与甲申之变，崇祯煤山殉国",
        chapterId: "ming_late",
        pos: [2.1, -1.0],
        cameraPos: [2.3, 10.6, 11.5],
        summary: "内有民变瘟疫、外有清军扣关，延续 276 年的大明王朝悲壮落幕。"
      }
    );
  }

  // 3. 定义完整的多卷书架数据结构
  const VOL2_TANG = {
    id: "vol2_tang",
    volumeNumber: "卷二",
    shortTitle: "大唐盛世",
    volumeTitle: "长安十二时辰：大唐的开放巅峰与骤变",
    eraSpan: "公元 618 年 — 公元 907 年",
    accentColor: "#c23b2b",
    intro:
      "从玄武门之变到天可汗万国来朝，从中国唯一女皇武则天到李白杜甫的开元绝唱，再到渔阳鼙鼓惊破霓裳羽衣——带你走进中国最自信、最浪漫、也最具戏剧张力的 289 年大唐风云。",
    chapters: [
      {
        id: "tang_zhenguan",
        number: "第一章",
        title: "贞观气象：玄武门鲜血与“天可汗”的盛世蓝图",
        subtitle: "李世民如何用“以史为镜”和开明胸襟，把焦土中原变成世界中心？",
        era: "公元 618 年 — 公元 649 年",
        eraStart: 618,
        eraEnd: 649,
        regionLabel: "太原 · 长安 · 漠北 · 西域",
        imageCaption: "万国衣冠拜冕旒：长安一百零八坊灯火通明，胡商与使节沿着丝路云集朱雀大街。",
        accentColor: "#c23b2b",
        artifact: "tang_horse",
        artifactTitle: "唐三彩载乐骆驼/昭陵骏马（3D 交互模型）",
        artifactDesc: "盛唐厚釉三彩瓷塑与昭陵六骏浮雕，定格了大唐兼具农耕华美与草原英武的独特审美。",
        mapConfig: {
          cameraPos: [0.2, 11.4, 12.2],
          lookAt: [-0.8, 0, 0.2],
          routes: [
            {
              name: "晋阳起兵入长安之路",
              color: 0xc23b2b,
              points: [
                [0.9, 0.5, -0.4],
                [0.3, 0.48, 0.5],
                [-0.4, 0.45, 1.3]
              ]
            },
            {
              name: "贞观丝路西出葱岭",
              color: 0xd4a44a,
              points: [
                [-0.4, 0.45, 1.3],
                [-3.2, 0.56, -0.5],
                [-6.4, 0.68, -1.8]
              ]
            }
          ],
          markers: [
            { name: "长安（大明宫/东西市）", pos: [-0.4, 0.5, 1.3], color: 0xc23b2b },
            { name: "晋阳（太原龙兴之地）", pos: [0.9, 0.55, -0.4], color: 0xd4a44a },
            { name: "高昌 / 安西都护府", pos: [-5.6, 0.7, -1.9], color: 0x3b7a9e }
          ]
        },
        keyFacts: [
          { label: "制度基石", value: "三省六部制 · 均田制 · 府兵制" },
          { label: "名相良将", value: "房谋杜断 · 魏徵 · 李靖 · 尉迟恭" },
          { label: "国际地位", value: "天可汗 · 遣唐使 · 百万人口长安" }
        ],
        sections: [
          {
            heading: "从晋阳起兵到玄武门：天才政治家的双重面孔",
            paragraphs: [
              "公元 618 年，隋末天下大乱，太原留守<strong>李渊</strong>与次子<strong>李世民</strong>起兵入关建立大唐。年轻的秦王李世民几乎包揽了统一全国的所有硬仗——虎牢关一战俘窦建德、迫降王世充，军功威震天下，却也引发与太子李建成的殊死猜忌。626 年<strong>玄武门之变</strong>爆发，李世民手刃兄弟，登上皇位。",
              "令人惊叹的是，这位以铁血政变上台的皇帝，却展现出中国帝王中罕见的克制与胸怀。他不但未诛杀太子旧部，反而重用曾劝李建成杀自己的<strong>魏徵</strong>，留下“以铜为镜、以史为镜、以人为镜”的千古佳话。他完善三省六部制（中书草拟、门下审核、尚书执行），让宰相甚至可以“封驳”皇帝不合理的圣旨。"
            ]
          },
          {
            heading: "长安：七世纪的“世界纽约”",
            paragraphs: [
              "贞观年间，李靖灭东突厥，唐太宗被各族尊为<strong>“天可汗”</strong>；文成公主入藏，玄奘西行取经归来在长安译经。大唐首都长安面积达 84 平方公里（远超同时期的罗马与君士坦丁堡），城内棋盘式分布着一百零八坊与东、西两大市场。波斯珠宝商、粟特胡姬酒肆、日本遣唐使（如阿倍仲麻吕）与新罗留学生摩肩接踵，胡饼、葡萄酒与胡旋舞风靡全城——大唐之所以伟大，恰在于它从未害怕外来文化，而是自信地将世界熔于一炉。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史秘闻：唐太宗真的“吓死”了魏徵，又亲手砸了魏徵墓碑吗？",
            tag: "正史边缘 · 君臣博弈趣谈",
            story:
              "民间评书常说魏徵嘴太毒，有一次把李世民气得回后宫大喊“早晚我要杀了这个乡巴佬！”全靠长孙皇后穿礼服道贺才拦住。后来魏徵去世，李世民哭得昏天黑地，还把衡山公主许配给魏徵儿子——结果听说魏徵生前居然偷偷把怼自己的奏折抄了一份给史官看，李世民当场气炸，亲手退了婚，还派人砸碎了亲笔写给魏徵的墓碑！",
            factCheck:
              "正史考辨：前两件事（骂“田舍翁”与砸墓碑）竟然<strong>基本都是《资治通鉴》记载的真实历史</strong>！魏徵死后确实查出他推荐的杜正伦、侯君集卷入谋反，加上“私录谏草示史官”触犯忌讳，李世民确实盛怒仆碑退婚。但两年后高句丽远征受挫，李世民又悔恨不已地叹道“魏徵若在，不使我有是行也”，命人重新把墓碑立了起来——这恰恰还原了一个有血有肉、既爱面子又懂自省的真实李世民。"
          },
          {
            title: "野史奇谈：李世民真的自己改过《起居注》，把玄武门洗白了吗？",
            tag: "史学公案 · 《资治通鉴》载录",
            story:
              "坊间一直流传：按规矩皇帝不能看史官记录自己言行的《起居注》，但李世民为了掩盖玄武门之变“弑兄逼父”的污点，硬逼着史官褚遂良、房玄龄把草稿拿给他审阅，把李建成写成了庸碌奸诈的小人，把自己写成被迫自卫的圣人。",
            factCheck:
              "正史考辨：李世民确实打破惯例索看了《国史》中关于“六月四日事（玄武门）”的记载（见《贞观政要》），嫌史官写得太隐晦，反而要求“直书其事，削去浮词”——但现代史学家（如陈寅恪）分析，即便如此，现存史书对李建成才能的贬低，仍明显带有胜利者修史的滤镜，真实的李建成其实是一位颇具军政才干的合格太子。"
          }
        ]
      },
      {
        id: "tang_wuzhou",
        number: "第二章",
        title: "日月当空：武则天如何打破两千年男权皇位垄断？",
        subtitle: "从感业寺尼姑到圣神皇帝，神都洛阳的酷吏铁腕与科举革新",
        era: "公元 655 年 — 公元 705 年",
        eraStart: 655,
        eraEnd: 705,
        regionLabel: "洛阳（神都）· 长安 · 河西",
        imageCaption: "日月悬空，牡丹倾城：武则天自造“曌”字为名，在神都洛阳书写了中国帝制史上绝无仅有的十五年武周时代。",
        accentColor: "#9a2542",
        artifact: "wuzhou_mirror",
        artifactTitle: "唐代瑞兽葡萄铜镜与无字碑（3D 交互模型）",
        artifactDesc: "盛唐铜镜纹饰华丽奔放，乾陵无字碑则留给后世千年评说：是非功过，任由历史丈量。",
        mapConfig: {
          cameraPos: [0.8, 10.6, 11.2],
          lookAt: [0.3, 0, 0.8],
          routes: [
            {
              name: "两京大道（长安 ↔ 神都洛阳）",
              color: 0x9a2542,
              points: [
                [-0.4, 0.45, 1.3],
                [0.0, 0.45, 1.1],
                [0.4, 0.46, 0.9]
              ]
            },
            {
              name: "王孝杰收复安西四镇",
              color: 0xd4a44a,
              points: [
                [0.4, 0.46, 0.9],
                [-2.8, 0.55, -0.4],
                [-5.8, 0.7, -1.8]
              ]
            }
          ],
          markers: [
            { name: "神都洛阳（明堂/天堂）", pos: [0.4, 0.52, 0.9], color: 0x9a2542 },
            { name: "乾陵（长安西北）", pos: [-0.7, 0.52, 1.1], color: 0xd4a44a }
          ]
        },
        keyFacts: [
          { label: "历史地位", value: "中国唯一正统女皇帝（武周）" },
          { label: "制度突破", value: "首创殿试 · 糊名考卷 · 武举" },
          { label: "名臣辈出", value: "狄仁杰 · 姚崇 · 宋璟 · 张柬之" }
        ],
        sections: [
          {
            heading: "从才人到女皇：一场跨越四十年的权力长跑",
            paragraphs: [
              "公元 690 年，67 岁的<strong>武则天</strong>改唐为周，自号“圣神皇帝”，定都神都洛阳。这并非一场侥幸的宫斗胜利，而是一次深层的社会阶层洗牌：唐初政坛长期被关陇贵族门阀把持，武则天则借助<strong>唐高宗李治</strong>的信任，步步瓦解长孙无忌等老牌勋贵，大力提拔山东、江南寒门进士，建立起忠于自己的新官僚体系。",
              "为了选拔真才实学，她首创<strong>殿试</strong>（皇帝亲自主考）、开创<strong>武举</strong>、允许官员毛遂自荐，并放手重用狄仁杰、姚崇、宋璟等绝世贤才——日后辅佐唐玄宗缔造“开元盛世”的核心班底，几乎全是武则天亲手发掘留下的！"
            ]
          },
          {
            heading: "酷吏与无字碑：功过参半的铁腕治国",
            paragraphs: [
              "为了震慑反对她的李唐宗室与旧贵族，武则天一度重用来俊臣、周兴等酷吏，设立铜匦鼓励告密，制造了不少冤狱；待政权稳固后，她又果断将酷吏一网打尽以平民愤。705 年神龙政变后，82 岁的武则天平静还政于李唐，并在遗诏中去掉帝号、自称“则天大圣皇后”与李治合葬乾陵，在陵前立下一座气势恢宏的<strong>无字碑</strong>。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史传说：武则天醉酒下旨“明朝游上苑，火速报春知”，牡丹不听话被贬洛阳？",
            tag: "民间花神传说 · 《镜花缘》等演义",
            story:
              "洛阳牡丹甲天下，民间盛传这是因为武则天！据说某个寒冬大雪夜，武则天饮酒兴起，写诗命御花园百花次日清晨必须全部盛开。百花仙子吓得连夜催花，第二天冰天雪地里百花齐放，唯独牡丹傲骨铮铮不开一朵。武则天大怒，下令火烧牡丹并把它们全部贬出长安发配洛阳——谁知牡丹到了洛阳竟越烧越艳，成了“焦骨牡丹”与洛阳国花。",
            factCheck:
              "正史考辨：纯属优美的文人传奇！该故事最早见于唐宋笔记并经清代小说《镜花缘》发扬光大。洛阳牡丹兴盛的真正原因，是武则天与盛唐皇室长期驻跸东都洛阳，王公贵族酷爱赏花，加上洛阳气候土壤极适宜培育，才催生出“唯有牡丹真国色，花开时节动京城”的盛景。"
          },
          {
            title: "野史悬案：武则天真的为了争皇后，亲手掐死了自己的亲生女儿吗？",
            tag: "宫廷千古疑案 · 史学大争论",
            story:
              "影视剧和《资治通鉴》里最骇人听闻的一幕：王皇后逗完武昭仪刚出生的小公主离开后，武则天趁没人亲手用被子闷死了亲生女儿，等唐高宗一来便哭诉是王皇后嫉妒行凶，借此彻底扳倒王皇后登上后位！",
            factCheck:
              "正史考辨：这是历史学界至今激辩不休的著名公案！最早写武则天“亲手扼杀”的史料出自晚唐与北宋（《新唐书》《资治通鉴》），而距当时最近的《旧唐书》和《唐会要》只说“公主暴卒，王皇后恰巧刚来过，高宗怀疑王皇后”。不少现代学者（如蒙曼、李必忠等）指出：婴儿猝死在古代极常见，武则天更可能是趁女儿意外夭折顺势嫁祸王皇后，未必真下得去手杀亲女。"
          }
        ]
      },
      {
        id: "tang_kaiyuan",
        number: "第三章",
        title: "开元盛世与诗酒风流：当帝国的浪漫达到巅峰",
        subtitle: "李隆基的黄金三十年、李白与杜甫的世纪相遇，以及看不见的暗礁",
        era: "公元 712 年 — 公元 755 年",
        eraStart: 712,
        eraEnd: 755,
        regionLabel: "长安 · 洛阳 · 扬州 · 河西陇右",
        imageCaption: "春风得意马蹄疾：大雁塔题名、曲江流饮，盛唐人把酒与诗写进了整个华夏民族的基因里。",
        accentColor: "#c27a24",
        artifact: "tang_lute",
        artifactTitle: "盛唐五弦螺钿紫檀琵琶（3D 交互模型）",
        artifactDesc: "原型现藏日本正仓院，集波斯曲项、印度五弦与中原螺钿工艺于一体，是开元盛世文化交融的巅峰证物。",
        mapConfig: {
          cameraPos: [-0.8, 11.8, 12.6],
          lookAt: [-1.0, 0, 0.4],
          routes: [
            {
              name: "李白漫游路线（蜀中→长江→长安→梁宋）",
              color: 0xe3b857,
              points: [
                [-1.4, 0.55, 2.3],
                [1.4, 0.42, 2.2],
                [2.2, 0.38, 1.9],
                [-0.4, 0.45, 1.3],
                [1.4, 0.45, 0.9]
              ]
            },
            {
              name: "大运河江南粮赋北运长安",
              color: 0x3b7a9e,
              points: [
                [2.4, 0.38, 1.8],
                [1.8, 0.42, 1.2],
                [0.4, 0.46, 0.9],
                [-0.4, 0.45, 1.3]
              ]
            }
          ],
          markers: [
            { name: "长安（曲江/大雁塔）", pos: [-0.4, 0.5, 1.3], color: 0xc27a24 },
            { name: "扬州（益一扬二商都）", pos: [2.3, 0.42, 1.8], color: 0x3b7a9e },
            { name: "洛阳（李白杜甫初遇）", pos: [0.4, 0.5, 0.9], color: 0xc23b2b }
          ]
        },
        keyFacts: [
          { label: "人口财富", value: "全国超 5000 万人 · 斗米十三文" },
          { label: "诗坛双星", value: "诗仙李白 · 诗圣杜甫（744年洛阳相遇）" },
          { label: "潜伏危机", value: "府兵瓦解 → 边疆十大节度使坐大" }
        ],
        sections: [
          {
            heading: "“忆昔开元全盛日”：盛唐到底有多富足自信？",
            paragraphs: [
              "公元 712 年，年轻锐气的<strong>唐玄宗李隆基</strong>即位，先后起用姚崇、宋璟、张说、张九龄等名相，革除武周后期冗官积弊，焚毁宫廷珠玉锦绣以示节俭。短短二十年间，中国迎来了古代社会物质与精神的最高峰——<strong>开元盛世</strong>。杜甫回忆说：“忆昔开元全盛日，小邑犹藏万家室。稻米流脂粟米白，公私仓廪俱丰实。九州道路无豺虎，远行不劳吉日出。”",
              "更令人心潮澎湃的是盛唐的文学与艺术：全唐诗收录近五万首，王维、孟浩然、高适、岑参、李白、杜甫、颜真卿、吴道子几乎扎堆出现在同一个世纪！公元 744 年，43 岁的“谪仙人”李白与 32 岁的杜甫在洛阳相遇，结伴同游齐鲁，“醉眠秋共被，携手日同行”，成就了中国文学史上最璀璨的双向奔赴。"
            ]
          },
          {
            heading: "繁华背后的隐雷：当节度使手握重兵",
            paragraphs: [
              "然而，盛世极盛之时，结构性危机已悄然埋下。随着土地兼并加剧，唐初自耕农兵役制（府兵制）崩溃，玄宗改行募兵制，并在边境设立<strong>十大节度使</strong>，把军、政、财大权集于边将一身。天宝年间，边境兵力近五十万，而长安中央禁军却不足十万——“外重内轻”的火药桶已经架好，只差一根火柴。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史佳话：李白真的让高力士脱靴、杨贵妃磨墨，气得贵妃暗中吹枕边风？",
            tag: "唐人笔记 · 浪漫文人传说",
            story:
              "民间最解气的唐代段子：唐玄宗在沉香亭赏牡丹，急召李白写《清平调》。李白喝得烂醉，被泼冷水醒酒后提笔挥就“云想衣裳花想容”。乘着酒兴，他把脚往权倾朝野的太监高力士面前一伸：“给我脱靴！”还让杨贵妃捧砚磨墨！高力士颜面扫地，事后故意曲解诗中“可怜飞燕倚新妆”是在讽刺杨贵妃像红颜祸水赵飞燕，导致杨贵妃三次阻挠李白升官。",
            factCheck:
              "正史考辨：“力士脱靴”最早见于晚唐段成式《酉阳杂俎》及《新唐书》本传，虽有夸大色彩，但反映了李白傲岸不羁的真性情；不过史学界认为李白离京真正原因是他毫无从政经验，唐玄宗原本就只把他当御用词臣（翰林供奉）而非宰相之才，且李白性格直率得罪了朝中权贵，最终被“赐金放还”。"
          },
          {
            title: "野史风味：杨贵妃吃的荔枝，真的是八百里加急从岭南跑死无数驿马送来的吗？",
            tag: "盛唐逸闻 · 杜牧名句背后",
            story:
              "杜牧一句“一骑红尘妃子笑，无人知是荔枝来”，让无数人深信唐玄宗为了博杨贵妃一笑，从两千多公里外的广东岭南用驿马日夜狂奔送荔枝到长安，一路累死无数驿卒与战马。",
            factCheck:
              "正史与地理考辨：运荔枝确有其事，但产地大概率不是广东岭南！荔枝离枝“三日味变”，靠古代马匹绝无可能三日从广东跑到西安。现代历史地理学家考证，当年送往华清宫的鲜荔枝其实主要来自<strong>四川涪陵（今重庆涪陵）</strong>，沿专门开辟的“荔枝道”翻越大巴山与秦岭，快马接力三四天即可直抵长安——既解释了保鲜奇迹，也是马伯庸小说《长安的荔枝》的灵感来源之一。"
          }
        ]
      },
      {
        id: "tang_anshi",
        number: "第四章",
        title: "渔阳鼙鼓与晚唐余晖：一场内战如何重塑中国千年格局",
        subtitle: "安史之乱、藩镇与宦官的百年挣扎，以及经济重心南移的历史大拐点",
        era: "公元 755 年 — 公元 907 年",
        eraStart: 755,
        eraEnd: 907,
        regionLabel: "范阳（北京）· 洛阳 · 长安 · 蜀地 · 江南",
        imageCaption: "长恨歌起，星河暗淡：安史之乱不仅折断了大唐双翼，更彻底改写了此后千年的中国经济与文化版图。",
        accentColor: "#8c231c",
        artifact: "tang_seal",
        artifactTitle: "唐代鱼符兵契（3D 交互模型）",
        artifactDesc: "唐代调兵与官员身份的铜鱼符，在安史之乱后藩镇割据、宦官掌神策军的乱局中渐渐失去中央威严。",
        mapConfig: {
          cameraPos: [0.6, 11.4, 12.2],
          lookAt: [0.4, 0, 0.5],
          routes: [
            {
              name: "安禄山范阳南下破洛阳长安",
              color: 0xc23b2b,
              points: [
                [2.1, 0.5, -1.0],
                [1.2, 0.45, 0.2],
                [0.4, 0.46, 0.9],
                [-0.4, 0.45, 1.3]
              ]
            },
            {
              name: "唐玄宗仓皇入蜀（马嵬坡之变）",
              color: 0xd4a44a,
              points: [
                [-0.4, 0.45, 1.3],
                [-0.9, 0.52, 1.6],
                [-1.4, 0.55, 2.3]
              ]
            }
          ],
          markers: [
            { name: "范阳（安禄山起兵处）", pos: [2.1, 0.55, -1.0], color: 0xc23b2b },
            { name: "潼关 / 马嵬坡", pos: [-0.2, 0.5, 1.2], color: 0xd4a44a },
            { name: "成都（玄宗幸蜀）", pos: [-1.4, 0.6, 2.3], color: 0x3b7a9e }
          ]
        },
        keyFacts: [
          { label: "历史拐点", value: "安史之乱（755—763年，历时八年）" },
          { label: "中晚唐顽疾", value: "藩镇割据 · 宦官专权 · 牛李党争" },
          { label: "深远转型", value: "两税法诞生 · 经济重心全面南移" }
        ],
        sections: [
          {
            heading: "八年血火：大唐为何突然从云端坠落？",
            paragraphs: [
              "公元 755 年十一月，身兼范阳、平卢、河东三镇节度使、手握十五万精兵的粟特与突厥混血将领<strong>安禄山</strong>在范阳（今北京）起兵反唐。中原承平百年，郡县武备松弛，叛军势如破竹攻克洛阳、潼关，唐玄宗携杨贵妃仓皇奔蜀，在马嵬坡发生兵变，赐死杨贵妃，太子李亨在灵武即位（唐肃宗）。",
              "尽管郭子仪、李光弼与张巡、颜真卿浴血苦战，历经八年终于平定叛乱，但大唐的元气已不可逆转地耗尽：西域与河西失守，北方大片膏腴之地沦为不纳赋税、节度使父死子继的“河朔藩镇”；朝廷内部则因依赖太监统领神策军，陷入长达百年的宦官废立皇帝困局。"
            ]
          },
          {
            heading: "不只是衰落：晚唐孕育出的近代中国雏形",
            paragraphs: [
              "但若把安史之乱后的一百五十年仅仅看作垃圾时间，就错过了历史最精彩的一页！正是在困境中，唐德宗推行<strong>两税法</strong>（按财产而非按人头征税，开启后世千年税制先河）；唐宪宗与唐宣宗分别打出了“元和中兴”与“大中之治”；北方衣冠大规模南迁，让江南的丝绸、瓷器与茶业爆发式增长，中国经济重心从此正式南移。白居易、韩愈、柳宗元、李商隐、杜牧更在夕阳余晖中写下了深邃动人的晚唐绝唱。直到 907 年朱温篡唐，大唐才真正谢幕，而它的气度却成了中华民族永恒的骄傲。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史奇案：杨贵妃在马嵬坡其实没死，而是被偷偷送去日本了？",
            tag: "中日跨国传说 · 民间悬案",
            story:
              "日本山口县至今有一座“杨贵妃之墓”，当地传说当年马嵬坡上高力士实在不忍心勒死杨贵妃，便找了替身侍女蒙混过关，偷偷将真贵妃送上出海商船，漂流到日本向津具半岛安度晚年。甚至日本著名影星山口百惠也曾笑着自称“家族族谱里传说是杨贵妃后裔”。",
            factCheck:
              "正史考辨：纯属浪漫的跨海传说！《旧唐书》《资治通鉴》明确记载，马嵬坡兵变时禁军统帅陈玄礼亲自查验了杨贵妃的遗体，众军这才平息怒火继续护驾。不过，日本民间对杨贵妃长达千年的怀念与“救美情结”，恰恰证明了盛唐文化与白居易《长恨歌》在东亚世界无与伦比的影响力。"
          }
        ]
      }
    ]
  };

  const VOL3_MING = {
    id: "vol3_ming",
    volumeNumber: "卷三",
    shortTitle: "大明风华",
    volumeTitle: "紫禁城与大航海：大明的铁血、奇帝与全球白银时代",
    eraSpan: "公元 1368 年 — 公元 1644 年",
    accentColor: "#b82d24",
    intro:
      "从草根逆袭的朱元璋到七下西洋的永乐大帝，从“一夫一妻”弘治帝、顽童正德、修道嘉靖到三十年不上朝的万历，再到晚明卷入全球白银大贸易与小冰期浩劫——大明 276 年，是中国历史上最具个性、最具现代前夜气息的传奇王朝。",
    chapters: [
      {
        id: "ming_hongwu",
        number: "第一章",
        title: "日月重开：草根皇帝朱元璋的铁血建国与废相革命",
        subtitle: "从放牛娃、化缘僧到洪武大帝，他如何亲手改写了中国后五百年的政治制度？",
        era: "公元 1368 年 — 公元 1398 年",
        eraStart: 1368,
        eraEnd: 1398,
        regionLabel: "凤阳 · 鄱阳湖 · 应天府（南京）· 北平",
        imageCaption: "驱除胡虏，恢复中华：南京明城墙绵延三十五公里，见证了一位底层草根重构帝国的惊天伟业。",
        accentColor: "#b82d24",
        artifact: "ming_seal",
        artifactTitle: "大明金册玉玺与明城墙铭文砖（3D 交互模型）",
        artifactDesc: "南京明城墙每块砖都刻有造砖工匠与官员姓名，体现了朱元璋深入骨髓的“责任倒查”与铁腕治理风格。",
        mapConfig: {
          cameraPos: [1.8, 11.4, 12.2],
          lookAt: [1.5, 0, 0.8],
          routes: [
            {
              name: "徐达、常遇春北伐收复大都",
              color: 0xc23b2b,
              points: [
                [2.3, 0.4, 1.9],
                [1.8, 0.42, 0.9],
                [1.9, 0.46, -0.1],
                [2.1, 0.5, -1.0]
              ]
            },
            {
              name: "鄱阳湖水战决胜陈友谅",
              color: 0xd4a44a,
              points: [
                [2.3, 0.4, 1.9],
                [1.7, 0.4, 2.3],
                [1.4, 0.42, 2.5]
              ]
            }
          ],
          markers: [
            { name: "应天府（南京·明初都城）", pos: [2.3, 0.46, 1.9], color: 0xc23b2b },
            { name: "鄱阳湖（水战决胜）", pos: [1.6, 0.44, 2.4], color: 0xd4a44a },
            { name: "北平（收复燕云十六州）", pos: [2.1, 0.52, -1.0], color: 0x3b7a9e }
          ]
        },
        keyFacts: [
          { label: "制度剧变", value: "1380年废除延续 1600 年的丞相制" },
          { label: "民生恢复", value: "洪武之治 · 鱼鳞图册 · 严惩贪官" },
          { label: "收复故土", value: "自石敬瑭割地 430 年后收复燕云" }
        ],
        sections: [
          {
            heading: "大明如何取得政权：放牛娃投军、“九字策”称雄与北伐驱元",
            paragraphs: [
              "<strong>朱元璋（原名朱重八）</strong>是中国历史上起点最低的开国皇帝：公元 1344 年淮北饥荒瘟疫，17 岁的贫农少年半个月内痛失父母与长兄，连买棺材的钱都没有，被迫剃度入皇觉寺、沿街化缘三年。1352 年元末<strong>红巾军</strong>大起义席卷天下，朱元璋投奔濠州郭子兴起兵，凭过人胆识与治军严明迅速独当一面，1356 年攻克战略重镇<strong>集庆（今南京）</strong>作为龙兴基地。",
              "随后朱元璋采纳谋士朱升提出的经典九字战略——<strong>“高筑墙、广积粮、缓称王”</strong>：在北方元军与各路义军互相消耗时闷声发展江南经济与水师，先于 1363 年在<strong>鄱阳湖大水战</strong>历时 36 天以少胜多击毙头号劲敌陈友谅，再于 1367 年东灭富甲江南的张士诚、南平浙闽方国珍，彻底统一富庶南方；最后于 <strong>1368 年</strong>正月在应天府（南京）称帝建国号<strong>大明</strong>，并命大将<strong>徐达、常遇春</strong>发布《谕中原檄》（“驱逐胡虏，恢复中华”）率 25 万大军北伐，仅用十个月便攻克元大都（北京），将元顺帝逐回漠北，自石敬瑭割地 432 年后首次收复燕云十六州！"
            ]
          },
          {
            heading: "铁血治国与废相革命：改写后五百年中国政治格局",
            paragraphs: [
              "出身底层的惨痛经历，塑造了朱元璋极为复杂的治国性格：一方面他对百姓极力宽仁，大规模兴修水利、奖励垦荒、编制鱼鳞图册，对贪污六十两以上银子的官员施以极刑（甚至剥皮实草）；另一方面他对功臣权贵极度猜忌，接连掀起胡惟庸案、蓝玉案，并在 1380 年<strong>彻底废除延续一千六百年的丞相制度</strong>，由皇帝直接统领六部，开创了明清五百年高度集权的新格局。"
            ]
          },
          {
            heading: "为了省心留下的“定时炸弹”：分封藩王",
            paragraphs: [
              "杀掉大批开国武将后，朱元璋放心把边防交给自己的二十多个儿子，将他们分封到全国各地掌兵守边（尤其是驻守北平的燕王<strong>朱棣</strong>）。然而 1398 年朱元璋去世，皇太孙朱允炆（建文帝）仓促削藩，直接引爆了大明第一场皇室内战——<strong>靖难之役</strong>。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史悬案：朱元璋到底长什么样？真是满脸麻子的“鞋拔子脸”吗？",
            tag: "明清画像之谜 · 视觉八卦",
            story:
              "教科书和民间流传着两张判若两人的朱元璋画像：一张是慈眉善目、圆润富态的标准帝王像（清宫南薰殿藏本）；另一张却是下巴奇长、颧骨凸出、满脸黑痣的“鞋拔子脸（猪腰子脸）”。民间传说朱元璋长相奇丑，把画得太写实的画师全杀了，只留了一个会美颜的画师才保住命！",
            factCheck:
              "正史与艺术史考辨：恰恰相反！真实版是那张<strong>端庄圆润的官像</strong>！古代讲究“帝王异相”（如龙颜、七十二黑子象征北斗与丰收），明代中后期民间与士人为了神化朱元璋“天生圣人相”，故意把他的下巴和黑痣夸张放大成“五岳朝天”的怪相；后来清代与现代人不懂古代相术寓意，反而误以为那是“写实丑照”了！"
          },
          {
            title: "野史名菜：“珍珠翡翠白玉汤”，朱元璋当皇帝后天天念叨的残羹？",
            tag: "民间相声与美食掌故",
            story:
              "相传朱元璋早年讨饭晕倒在街角，两位好心老婆婆把剩饭、烂菠菜叶、发酸豆腐渣混在一锅里煮给他喝，救了他一命。他当上皇帝吃腻山珍海味，偏偏想喝当年的“珍珠翡翠白玉汤”，御厨照着重金做出来却不对味，直到请来当年老婆婆用剩菜原样煮了一锅，朱元璋喝了一口差点吐出来——这才彻底治好了嘴馋，顺便警醒皇子们不忘饥苦。",
            factCheck:
              "正史考辨：这是明清民间艺人（后来成为相声大师刘宝瑞的经典名段）借朱元璋出身贫寒创作的讽喻喜剧，并非正史实录；但朱元璋登基后确实崇尚节俭，常在宫中吃素菜豆腐以示“居安思危”，这正是段子流传百年的现实土壤。"
          }
        ]
      },
      {
        id: "ming_yongle",
        number: "第二章",
        title: "天子守国门与七下西洋：永乐大帝的雄心与极限",
        subtitle: "紫禁城拔地而起、郑和宝船远抵东非，以及《永乐大典》的文明壮举",
        era: "公元 1402 年 — 公元 1435 年",
        eraStart: 1402,
        eraEnd: 1435,
        regionLabel: "南京 · 北京紫禁城 · 漠北 · 南海与印度洋",
        imageCaption: "左揽紫禁金殿，右驾西洋宝船：永乐朝将中华陆权防御与海权远航同时推向古典帝国的巅峰。",
        accentColor: "#23577a",
        artifact: "ming_ship",
        artifactTitle: "郑和西洋宝船（3D 交互模型）",
        artifactDesc: "永乐年间巨型远洋帆船编队，配备水密隔舱与牵星过洋导航术，比哥伦布横渡大西洋早了整整八十七年。",
        mapConfig: {
          cameraPos: [2.2, 12.2, 13.0],
          lookAt: [1.6, 0, 0.2],
          routes: [
            {
              name: "朱棣迁都北京与五征漠北",
              color: 0xc23b2b,
              points: [
                [2.3, 0.4, 1.9],
                [2.1, 0.5, -1.0],
                [0.8, 0.65, -2.8],
                [-0.4, 0.72, -3.7]
              ]
            },
            {
              name: "郑和七下西洋（南京→泉州→南海→印度洋）",
              color: 0x3b8ea5,
              points: [
                [2.3, 0.4, 1.9],
                [3.0, 0.2, 2.7],
                [2.7, 0.1, 3.8],
                [1.8, 0.05, 4.8]
              ]
            }
          ],
          markers: [
            { name: "北京（1421年紫禁城迁都）", pos: [2.1, 0.54, -1.0], color: 0xc23b2b },
            { name: "龙江宝船厂（南京）", pos: [2.3, 0.46, 1.9], color: 0x3b8ea5 },
            { name: "太仓刘家港 / 泉州出海口", pos: [2.8, 0.35, 3.4], color: 0xd4a44a }
          ]
        },
        keyFacts: [
          { label: "四大工程", value: "迁都北京 · 紫禁城 · 大运河 · 永乐大典" },
          { label: "大航海史诗", value: "郑和七下西洋（1405—1433，抵东非）" },
          { label: "治世延续", value: "仁宣之治 · 内阁票拟制度成熟" }
        ],
        sections: [
          {
            heading: "为何冒天下之大不韪，也要把首都搬到边疆北京？",
            paragraphs: [
              "1402 年，燕王<strong>朱棣</strong>历时四年打赢靖难之役，从侄子手中夺得皇位（永乐帝）。为了证明自己“得位虽不正，但功业冠古今”，朱棣爆发出惊人的战略能量。他做出的最大胆决定，便是于 1421 年<strong>正式迁都北京</strong>，兴建举世闻名的<strong>紫禁城（故宫）</strong>与天坛，并彻底疏通京杭大运河以保证江南漕粮北运。",
              "北京距离长城近在咫尺，看似冒险，却构筑起大明<strong>“天子守国门”</strong>的铁血国防线：此后两百余年，即便北方蒙古骑兵多次兵临城下，皇帝也从未轻易迁都逃跑，硬生生撑起了整个东亚的稳定屏障。"
            ]
          },
          {
            heading: "郑和七下西洋：世界大航海时代的东方先声",
            paragraphs: [
              "1405 至 1433 年间，朱棣（及后来的明宣宗）七次派遣三宝太监<strong>郑和</strong>率两万七千余名官兵、两百余艘海船远航西洋，足迹遍及东南亚、印度、波斯湾、红海麦加乃至东非肯尼亚与索马里（还带回了轰动京师的“麒麟”——长颈鹿！）。",
              "与半个世纪后西方殖民航海追求掠夺金银不同，郑和舰队秉持“宣德化而柔远人”的朝贡厚往薄来模式。但也正因财政耗费过于惊人，在宣德以后被务实的文官集团叫停，成为无数历史爱好者津津乐道的“如果大明继续航海会怎样”的千古遗憾。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史悬案：建文帝朱允炆在南京大火中真的死了吗？郑和下西洋是去抓他的？",
            tag: "明初第一谜案 · 《明史》亦存疑",
            story:
              "1402 年朱棣攻破南京，皇宫突发大火，烧出几具无法辨认的焦尸。野史盛传：朱允炆早有准备，打开朱元璋临终留下的神秘红箱子，里面竟然藏着三张度牒、袈裟和剃刀！建文帝剃光头扮成和尚从地道逃走，流亡西南甚至出海躲到南洋——而朱棣派郑和浩浩荡荡下西洋，暗中肩负着“寻访建文帝下落”的绝密特务任务！",
            factCheck:
              "正史考辨：有趣的是，《明史·郑和传》真的白纸黑字写着“成祖疑惠帝亡海外，欲踪迹之”，说明明朝官方与史家也认为这至少是下西洋的附带目的之一！不过现代明史学家（如孟森、樊树志）普遍认为，建文帝大概率已在南京宫变大火中自焚身亡，朱棣派胡濙寻访二十年无果，郑和下西洋的真正核心仍是打通因帖木儿帝国阻断的陆上贸易、宣扬大明国威。"
          }
        ]
      },
      {
        id: "ming_middle",
        number: "第三章",
        title: "内阁博弈与“大明奇帝天团”：皇帝不上朝，帝国为何还能运转？",
        subtitle: "从于谦北京保卫战，到弘治、正德、嘉靖的极致反差人生",
        era: "公元 1449 年 — 公元 1566 年",
        eraStart: 1449,
        eraEnd: 1566,
        regionLabel: "土木堡 · 北京 · 东南沿海（抗倭）",
        imageCaption: "票拟与批红的精密天平：当皇帝越来越“放飞自我”，大明竟然靠文官内阁与司礼监的制衡运转了百余年。",
        accentColor: "#465e73",
        artifact: "ming_vase",
        artifactTitle: "明代成化斗彩鸡缸杯 / 宣德炉（3D 交互模型）",
        artifactDesc: "明代中叶瓷器与青铜铸造工艺达到登峰造极的雅致高度，也折射出江南手工业与市民文化的蓬勃兴盛。",
        mapConfig: {
          cameraPos: [1.8, 11.2, 11.8],
          lookAt: [1.8, 0, 0.4],
          routes: [
            {
              name: "土木堡之变与于谦北京保卫战",
              color: 0xc23b2b,
              points: [
                [0.9, 0.52, -1.2],
                [1.5, 0.5, -1.1],
                [2.1, 0.52, -1.0]
              ]
            },
            {
              name: "戚继光浙闽粤沿海抗倭（鸳鸯阵）",
              color: 0x3b7a9e,
              points: [
                [2.9, 0.38, 2.3],
                [2.7, 0.36, 3.1],
                [2.2, 0.34, 3.8]
              ]
            }
          ],
          markers: [
            { name: "土木堡 / 北京德胜门", pos: [1.8, 0.54, -1.1], color: 0xc23b2b },
            { name: "台州 / 泉州（戚家军抗倭）", pos: [2.8, 0.4, 2.9], color: 0x3b7a9e }
          ]
        },
        keyFacts: [
          { label: "权力机制", value: "内阁票拟 ↔ 司礼监批红（相互制衡）" },
          { label: "民族脊梁", value: "于谦（北京保卫战）· 戚继光（抗倭）" },
          { label: "思想突破", value: "王阳明龙场悟道 · 心学“知行合一”" }
        ],
        sections: [
          {
            heading: "土木堡危机与大明的自我修复奇迹",
            paragraphs: [
              "1449 年，年轻的明英宗朱祁镇听信太监王振怂恿御驾亲征瓦剌，竟在<strong>土木堡</strong>全军覆没、皇帝本人被蒙古也先活捉！消息传回京师，朝野一片惊恐，有人主张立刻迁都南京重演“南宋悲剧”。危急关头，兵部侍郎<strong>于谦</strong>拍案怒喝：“言南迁者，可斩也！”他拥立朱祁钰（景泰帝）即位，调集二十二万大军在德胜门痛击瓦剌，硬生生保住了大明江山。",
              "然而八年后，被放回的明英宗发动“夺门之变”复辟，竟以莫须有罪名处死救国功臣于谦，留下“粉身碎骨浑不怕，要留清白在人间”的千古悲歌——唯独值得称道的是，明英宗临终前下旨<strong>废除了延续数百年的活人殉葬酷制</strong>。"
            ]
          },
          {
            heading: "史上性格最鲜明的皇帝群像：为什么不上朝国还不乱？",
            paragraphs: [
              "明朝中叶堪称中国皇室的“性格展览馆”：有中国五千年唯一坚持<strong>一夫一妻</strong>的贤君<strong>弘治帝（朱祐樘）</strong>；有爱建豹房、自封“威武大将军”亲自上阵打赢蒙古小王子（应州大捷）的叛逆顽童<strong>正德帝（朱厚照）</strong>；更有在位 45 年、二十多年沉迷炼丹修道不上朝却把严嵩、徐阶玩弄于股掌的权谋大师<strong>嘉靖帝（朱厚熜）</strong>。",
              "秘密在于大明独创的<strong>“内阁票拟 + 司礼监批红”</strong>体制：国家日常事务由饱读诗书的内阁大学士起草处理意见，再经司礼监呈报皇帝盖章。这套近似近代文官内阁的精密行政机器，使得即便皇帝隐居西苑修道，依然有王阳明平叛讲学、戚继光创“鸳鸯阵”肃清倭寇、海瑞直言敢谏，帝国依然稳稳向前运转！"
            ]
          }
        ],
        folklore: [
          {
            title: "野史奇案：嘉靖“壬寅宫变”，十几个宫女竟然差点在半夜勒死皇帝？",
            tag: "明代宫廷奇案 · 正史实录",
            story:
              "民间传言嘉靖皇帝炼丹走火入魔，为了采“无根水”和处女经血炼长生不老药，把上百名宫女饿得半死，还动辄鞭打致死。1542 年深秋某夜，以杨金英为首的十六名宫女实在忍无可忍，趁嘉靖在端妃宫熟睡时，冲上去用黄丝绳套住皇帝脖子使劲勒！结果宫女们太紧张，竟然把活扣打成了死结，怎么拉也勒不紧，被闻声赶来的太监救下，嘉靖吓得从此搬出紫禁城躲进西苑二十多年不敢回去！",
            factCheck:
              "正史考辨：这件听起来比武侠小说还离奇的<strong>“壬寅宫变”是千真万确的正史事件</strong>（《明世宗实录》有详细记录）！嘉靖皇帝因此颈部重伤昏迷数日，全靠御医许绅下猛药救回一命；事后十六名宫女及牵连的曹端妃、王宁嫔皆遭凌迟处死。这也是中国历史上唯一一次由基层宫女联手发动的弑君事件。"
          },
          {
            title: "野史风流：江南才子唐伯虎真有“点秋香”和八个老婆吗？",
            tag: "明代市民演义 · 《三笑姻缘》",
            story:
              "周星驰电影与明末评书里，大明江南第一才子唐伯虎（唐寅）家里妻妾成群，为了追华太师府丫鬟秋香，不惜卖身为奴混进华府当书童，最后风流抱得美人归。",
            factCheck:
              "正史考辨：完全是明末小说家冯梦龙的艺术拼接！真实的唐伯虎一生坎坷：早年因科场舞弊案遭牵连终身断绝仕途，贫病交加，靠卖画为生，先后娶过三位妻子（并非同时八妻），晚年相当凄凉；而且历史上“秋香”确有其人，但比唐伯虎整整大了二十岁！不过这个故事生动折射出明代中后期江南市民文化的狂欢与对礼教的反叛。"
          }
        ]
      },
      {
        id: "ming_late",
        number: "第四章",
        title: "全球白银、小冰期与煤山残阳：晚明的繁华与悲壮终局",
        subtitle: "隆庆开关、张居正改革、四大名著井喷，以及 1644 年的系统性崩塌",
        era: "公元 1567 年 — 公元 1644 年",
        eraStart: 1567,
        eraEnd: 1644,
        regionLabel: "漳州月港 · 江南 · 辽东宁远 · 北京景山",
        imageCaption: "一边是白银滚滚、名著争辉的商业黄金夜，一边是冰封千里、双线告急的帝国黄昏。",
        accentColor: "#7a2c24",
        artifact: "ming_silver",
        artifactTitle: "明代松江官银锭与红夷大炮（3D 交互模型）",
        artifactDesc: "隆庆开关后美洲与日本白银源源涌入大明；宁远城头引进欧洲技术的红夷大炮，则见证了晚明中西科技的惊鸿交汇。",
        mapConfig: {
          cameraPos: [2.0, 12.0, 12.8],
          lookAt: [1.8, 0, 0.4],
          routes: [
            {
              name: "马尼拉大帆船白银贸易（漳州月港→江南）",
              color: 0xe3b857,
              points: [
                [3.4, 0.1, 4.1],
                [2.6, 0.34, 3.3],
                [2.6, 0.36, 2.2]
              ]
            },
            {
              name: "李自成入京与山海关清军入关（1644）",
              color: 0xc23b2b,
              points: [
                [-0.4, 0.48, 1.3],
                [0.9, 0.5, -0.3],
                [2.1, 0.52, -1.0],
                [3.1, 0.5, -1.3]
              ]
            }
          ],
          markers: [
            { name: "福建漳州月港（隆庆开关）", pos: [2.5, 0.38, 3.5], color: 0xe3b857 },
            { name: "山海关 / 宁远城（明清决战）", pos: [3.2, 0.52, -1.3], color: 0xc23b2b },
            { name: "北京景山（1644年甲申之变）", pos: [2.1, 0.54, -1.0], color: 0x3b7a9e }
          ]
        },
        keyFacts: [
          { label: "全球化红利", value: "隆庆开关 · 美洲约 1/3 白银流入大明" },
          { label: "文化巅峰", value: "《西游记》《水浒》《三国》《本草纲目》" },
          { label: "亡国诱因", value: "明末小冰期 · 辽东与民变双线崩盘" }
        ],
        sections: [
          {
            heading: "万历十五年与“白银帝国”的晚明奇迹",
            paragraphs: [
              "1567 年明穆宗推行<strong>隆庆开关</strong>，开放福建漳州月港允许民间出海贸易。恰逢西班牙在美洲波托西发现巨型银矿，大明凭借无可匹敌的丝绸、瓷器与茶叶制造能力，通过“马尼拉大帆船”虹吸了当时全球近三分之一的白银！紧接着，铁腕首辅<strong>张居正</strong>推行“一条鞭法”把所有赋役折算成白银征收，国库充盈，<strong>万历三大征</strong>（宁夏、援朝抗倭、播州）全战全胜。",
              "商业狂潮催生了惊人的思想与文化解放：李时珍写出《本草纲目》，宋应星著《天工开物》，徐光启与利玛窦合译《几何原本》，《三国演义》《水浒传》《西游记》《牡丹亭》等传世巨著全部在明代定型或问世。晚明的江南，几乎已经触碰到了近代商业文明的门槛。"
            ]
          },
          {
            heading: "1644：并非一人之过，而是“小冰期”与多重风暴的共振",
            paragraphs: [
              "然而好景不长，万历后期因“国本之争”近三十年不上朝，党争（东林党 vs 阉党）撕裂朝堂。更致命的是，17 世纪上半叶地球进入罕见的<strong>“明清小冰期”</strong>：陕西连年特大旱灾与蝗灾，饥民揭竿而起形成李自成、张献忠大军；辽东建州女真（后金/清）强势崛起；偏偏此时全球白银输入突然萎缩引发通缩，加上京津爆发致命鼠疫。",
              "1644 年三月十九日，勤政十七年却无力回天的末代皇帝<strong>崇祯（朱由检）</strong>在煤山（今北京景山）歪脖槐树下自缢殉国，留下“任贼分裂朕尸，勿伤百姓一人”的悲怆血书。延续 276 年、始终“不和亲、不赔款、不割地、不纳贡”的大明王朝，至此画上了震撼人心的句号。"
            ]
          }
        ],
        folklore: [
          {
            title: "野史三大奇案：梃击、红丸、移宫，晚明皇宫比悬疑剧还刺激？",
            tag: "明末三大案 · 宫廷悬疑",
            story:
              "万历到天启短短五年间，紫禁城接连爆发三大悬案：先是有人拿着木棍（梃击）大白天闯进太子寝宫行刺；太子朱常洛好不容易熬了二十年当上泰昌帝，才干了 29 天，吃了一颗神秘“红丸”仙丹竟当晚暴毙；紧接着宠妃李选侍霸占皇宫挟持新登基的木匠皇帝朱由校，逼得东林党大臣强行冲宫把她赶走（移宫）。民间盛传背后全是郑贵妃与阉党操控的惊天暗杀！",
            factCheck:
              "正史考辨：明末三大案均是确凿载入《明史》的真实政治风波，不过其本质未必都是惊天密谋，而是晚明<strong>东林党与浙/齐/楚党及太监集团</strong>借宫廷突发事件展开的你死我活的路线与权力洗牌——正是这场毫无底线的党争，把大明最后一点团结救国的元气消耗殆尽。"
          },
          {
            title: "野史叹息：崇祯如果听话“迁都南京”，大明真能像南宋一样再续命一百年吗？",
            tag: "历史架空推演 · 晚明热议",
            story:
              "民间常为崇祯叫屈：1644 年初李自成逼近北京时，左中允李明睿早就苦劝崇祯立刻南迁南京，江南赋税富庶、长江天险犹在，大明完全可以像东晋、南宋一样划江而治、徐图北伐，偏偏崇祯死要面子怕背骂名，错失最后生机！",
            factCheck:
              "正史考辨：崇祯其实暗中动心过，甚至让皇亲试探过南迁风向，但一方面文官集团在“天子守国门”的政治正确下谁都不敢担“误国南逃”的第一责任，另一方面当时大明国库空虚到连禁军军饷都发不出，即便南迁，后来弘光南明朝廷不到一年就因内部党争与军阀内讧迅速崩盘，也证明单靠迁都很难逆转系统性崩溃。"
          }
        ]
      }
    ]
  };

  // 将卷一、卷二、卷三统一注册到多卷书架
  const VOL1_STEPPE = {
    id: "vol1_steppe",
    volumeNumber: "卷一",
    shortTitle: "长城之外",
    volumeTitle: window.BOOK_DATA.volumeTitle,
    eraSpan: "公元前 209 年 — 公元 1912 年",
    accentColor: "#b8862d",
    intro: window.BOOK_DATA.volumeIntro,
    chapters: window.BOOK_DATA.chapters
  };

  window.BOOK_VOLUMES = [VOL1_STEPPE, VOL2_TANG, VOL3_MING];
})();
