// 卷一每章专属水墨矿彩风矢量插画（支持微动效、离线零依赖、高清缩放）
window.CHAPTER_ARTWORKS = {
  prologue: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-pro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1d2b3a"/>
          <stop offset="52%" stop-color="#5e6b73"/>
          <stop offset="82%" stop-color="#d7a76c"/>
          <stop offset="100%" stop-color="#efe3ca"/>
        </linearGradient>
        <radialGradient id="sun-pro" cx="72%" cy="34%" r="24%">
          <stop offset="0%" stop-color="#fff4d2" stop-opacity="0.95"/>
          <stop offset="40%" stop-color="#e5a957" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#e5a957" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="mtn-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c4f5c" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#b79f80" stop-opacity="0.25"/>
        </linearGradient>
        <linearGradient id="mtn-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c3a42"/>
          <stop offset="100%" stop-color="#52493e"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-pro)"/>
      <circle cx="690" cy="148" r="160" fill="url(#sun-pro)"/>
      <circle cx="690" cy="148" r="34" fill="#fbe9bd" opacity="0.9"/>
      <!-- 远山烟岚 -->
      <path d="M0,250 Q120,160 250,210 T520,185 T790,195 T960,165 L960,440 L0,440 Z" fill="url(#mtn-far)"/>
      <!-- 云雾漂移 -->
      <g class="svg-drift-slow" opacity="0.42" fill="#f7edd6">
        <ellipse cx="220" cy="218" rx="150" ry="18"/>
        <ellipse cx="620" cy="204" rx="190" ry="20"/>
        <ellipse cx="840" cy="235" rx="130" ry="14"/>
      </g>
      <!-- 中景苍山 -->
      <path d="M0,310 Q160,220 320,275 T640,235 T960,265 L960,440 L0,440 Z" fill="url(#mtn-mid)"/>
      <!-- 蜿蜒长城 -->
      <path d="M40,335 Q180,258 310,278 T580,248 T840,262 T960,245" fill="none" stroke="#e4cfa6" stroke-width="10" stroke-linecap="round"/>
      <path d="M40,335 Q180,258 310,278 T580,248 T840,262 T960,245" fill="none" stroke="#6c5439" stroke-width="3" stroke-dasharray="10 7"/>
      <!-- 烽火台 -->
      <g fill="#463728" stroke="#e4cfa6" stroke-width="1.5">
        <rect x="296" y="256" width="26" height="24"/>
        <rect x="292" y="251" width="34" height="6"/>
        <rect x="568" y="226" width="28" height="26"/>
        <rect x="563" y="220" width="38" height="6"/>
        <rect x="822" y="242" width="24" height="22"/>
      </g>
      <!-- 400mm 降水金线标注感曲线 -->
      <path d="M0,375 Q240,340 480,355 T960,330" fill="none" stroke="#d4a44a" stroke-width="2" stroke-dasharray="6 6" opacity="0.75"/>
      <!-- 草原骑影与孤鹰 -->
      <g fill="#1c1917" opacity="0.88">
        <path d="M135,382 c6,-8 14,-8 20,-3 l8,-6 l3,4 l-6,8 l4,12 l-5,2 l-4,-9 l-12,1 l-4,9 l-5,-2 l3,-10 l-6,-4 z"/>
        <path d="M180,388 c5,-7 12,-7 18,-2 l7,-5 l2,3 l-5,7 l3,10 l-4,2 l-3,-8 l-10,1 l-3,8 l-4,-2 l2,-8 l-5,-3 z"/>
        <path d="M225,394 c4,-6 10,-6 15,-2 l6,-4 l2,3 l-4,6 l3,8 l-4,1 l-2,-6 l-8,1 l-3,6 l-3,-1 l2,-7 l-4,-3 z"/>
      </g>
      <g class="svg-float" stroke="#1e242b" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M460,115 Q474,104 486,115 Q498,104 512,115"/>
        <path d="M525,94 Q535,86 544,94 Q553,86 563,94" stroke-width="1.6"/>
      </g>
      <!-- 近景水墨山坡 -->
      <path d="M0,385 Q280,350 540,400 T960,365 L960,440 L0,440 Z" fill="#1b1815" opacity="0.86"/>
      <!-- 印章装饰 -->
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#a82820" opacity="0.9"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">长城</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">之外</text>
      </g>
    </svg>
  `,

  xiongnu: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-xn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c1614"/>
          <stop offset="48%" stop-color="#7c3323"/>
          <stop offset="80%" stop-color="#d48948"/>
          <stop offset="100%" stop-color="#f2d6a7"/>
        </linearGradient>
        <radialGradient id="sun-xn" cx="50%" cy="54%" r="32%">
          <stop offset="0%" stop-color="#ffe7b3" stop-opacity="0.92"/>
          <stop offset="55%" stop-color="#d45d2a" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#d45d2a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-xn)"/>
      <circle cx="480" cy="238" r="190" fill="url(#sun-xn)"/>
      <circle cx="480" cy="238" r="64" fill="#fbe0a1" opacity="0.85"/>
      <!-- 漠北苍穹连山 -->
      <path d="M0,295 Q180,245 360,275 T720,255 T960,280 L960,440 L0,440 Z" fill="#44241c" opacity="0.72"/>
      <path d="M0,335 Q250,305 500,328 T960,315 L960,440 L0,440 Z" fill="#2a1712"/>
      <!-- 穹庐（毡帐）与炊烟 -->
      <g fill="#e8d4ae" stroke="#533223" stroke-width="2">
        <path d="M120,342 Q160,292 200,342 Z"/>
        <rect x="122" y="342" width="76" height="22" rx="3"/>
        <path d="M232,350 Q262,312 292,350 Z"/>
        <rect x="234" y="350" width="56" height="16" rx="2"/>
      </g>
      <g class="svg-drift-slow" stroke="#f6e5c3" stroke-width="3" fill="none" opacity="0.45">
        <path d="M160,295 C155,270 175,255 168,230"/>
        <path d="M262,315 C258,295 274,282 268,262"/>
      </g>
      <!-- 居中鹰形金冠图腾轮廓 -->
      <g transform="translate(480, 178)"><g class="svg-float">
        <path d="M-76,42 Q0,-8 76,42" fill="none" stroke="#f6c967" stroke-width="5"/>
        <path d="M-56,42 Q0,10 56,42" fill="none" stroke="#f6c967" stroke-width="2.5"/>
        <!-- 雄鹰展翅 -->
        <path d="M0,-28 L-12,-14 L-64,-34 L-32,-2 L-46,8 L-10,6 L0,22 L10,6 L46,8 L32,-2 L64,-34 L12,-14 Z" fill="#f3c158" stroke="#613615" stroke-width="2"/>
        <circle cx="0" cy="-16" r="4" fill="#613615"/>
      </g></g>
      <!-- 鸣镝响箭轨线 -->
      <g stroke="#ffe49d" stroke-width="2.2" opacity="0.88">
        <line x1="650" y1="150" x2="860" y2="96"/>
        <polygon points="866,94 851,92 855,103" fill="#ffe49d"/>
        <line x1="620" y1="184" x2="830" y2="132" opacity="0.65"/>
        <polygon points="836,130 822,128 826,139" fill="#ffe49d" opacity="0.65"/>
      </g>
      <!-- 冲锋铁骑剪影 -->
      <g fill="#160c09">
        <path d="M580,368 l18,-16 l24,-4 l14,-14 l8,4 l-8,16 l18,8 l-4,6 l-18,-4 l-10,24 l-8,-2 l6,-18 l-24,2 l-8,18 l-8,-2 l7,-20 l-14,-4 z"/>
        <path d="M688,374 l16,-14 l22,-4 l12,-12 l7,4 l-7,14 l16,7 l-3,5 l-16,-3 l-9,21 l-7,-2 l5,-16 l-21,2 l-7,16 l-7,-2 l6,-18 l-12,-3 z"/>
        <path d="M785,378 l14,-12 l19,-3 l10,-11 l6,3 l-6,12 l14,6 l-3,5 l-14,-3 l-7,18 l-6,-2 l4,-13 l-18,2 l-6,13 l-6,-2 l5,-15 l-10,-3 z"/>
      </g>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#a82820" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">单于</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">鸣镝</text>
      </g>
    </svg>
  `,

  xianbei: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-xb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#193347"/>
          <stop offset="50%" stop-color="#3c6f8a"/>
          <stop offset="85%" stop-color="#d5b689"/>
          <stop offset="100%" stop-color="#f2e6cf"/>
        </linearGradient>
        <radialGradient id="halo-xb" cx="50%" cy="46%" r="34%">
          <stop offset="0%" stop-color="#fff0bc" stop-opacity="0.95"/>
          <stop offset="50%" stop-color="#e5b357" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#e5b357" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-xb)"/>
      <!-- 砂岩崖壁 -->
      <path d="M0,120 L140,85 L280,112 L420,76 L580,90 L760,105 L960,72 L960,440 L0,440 Z" fill="#8b6241" opacity="0.86"/>
      <path d="M0,150 L180,132 L340,148 L520,120 L740,140 L960,115 L960,440 L0,440 Z" fill="#6b482e" opacity="0.82"/>
      <!-- 石窟拱龛 -->
      <path d="M350,440 L350,210 Q480,68 610,210 L610,440 Z" fill="#2d1f18"/>
      <circle cx="480" cy="215" r="145" fill="url(#halo-xb)"/>
      <!-- 莲花背光与云冈大佛剪影 -->
      <g transform="translate(480, 232)">
        <circle cx="0" cy="-18" r="76" fill="none" stroke="#f0c86d" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="0" cy="-18" r="56" fill="none" stroke="#f6dfa0" stroke-width="2"/>
        <!-- 大佛轮廓 -->
        <circle cx="0" cy="-54" r="12" fill="#d9a55b"/>
        <ellipse cx="0" cy="-22" rx="28" ry="34" fill="#d9a55b"/>
        <path d="M-76,92 C-66,22 -34,12 0,12 C34,12 66,22 76,92 Z" fill="#c79148"/>
        <path d="M-92,118 Q0,74 92,118 L106,150 L-106,150 Z" fill="#a87035"/>
      </g>
      <!-- 左右小佛龛 -->
      <path d="M135,380 L135,255 Q185,195 235,255 L235,380 Z" fill="#3a271c"/>
      <path d="M725,380 L725,255 Q775,195 825,255 L825,380 Z" fill="#3a271c"/>
      <!-- 飞天飘带 -->
      <g class="svg-float" stroke="#f7ddb0" stroke-width="2.5" fill="none" opacity="0.82">
        <path d="M220,165 Q290,125 352,158 Q300,192 246,184"/>
        <path d="M740,165 Q670,125 608,158 Q660,192 714,184"/>
      </g>
      <!-- 洛阳飞檐剪影 -->
      <path d="M0,388 L960,388 L960,440 L0,440 Z" fill="#1e1b18"/>
      <g fill="#2b3d4a" stroke="#e4cfa6" stroke-width="1.3">
        <path d="M68,388 L120,342 L225,342 L277,388 Z"/>
        <path d="M683,388 L735,342 L840,342 L892,388 Z"/>
      </g>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#2c5f7c" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">云冈</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">胡汉</text>
      </g>
    </svg>
  `,

  turkic: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-tk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111d2e"/>
          <stop offset="55%" stop-color="#283d59"/>
          <stop offset="88%" stop-color="#c97d3d"/>
          <stop offset="100%" stop-color="#f2c88b"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-tk)"/>
      <!-- 星辰 -->
      <g fill="#f9e9c4" opacity="0.75">
        <circle cx="140" cy="68" r="1.8"/><circle cx="260" cy="48" r="1.4"/><circle cx="380" cy="86" r="2"/>
        <circle cx="620" cy="54" r="1.6"/><circle cx="760" cy="78" r="2.2"/><circle cx="840" cy="46" r="1.5"/>
      </g>
      <!-- 阿尔泰雪峰（金山） -->
      <path d="M0,310 L145,145 L255,245 L395,112 L540,248 L695,134 L845,235 L960,162 L960,440 L0,440 Z" fill="#1e2d3f"/>
      <path d="M145,145 L112,188 L146,178 L175,192 Z M395,112 L352,168 L398,154 L436,172 Z M695,134 L656,184 L698,170 L735,186 Z" fill="#e8eff5" opacity="0.85"/>
      <!-- 鄂尔浑如尼文石碑 -->
      <g transform="translate(230, 178)">
        <path d="M0,210 L0,30 Q38,-14 76,30 L76,210 Z" fill="#6b6e72" stroke="#d5c7a8" stroke-width="2"/>
        <rect x="-14" y="206" width="104" height="22" rx="4" fill="#4b4d52"/>
        <!-- 模拟突厥如尼文刻痕 -->
        <g stroke="#e8dbb8" stroke-width="2" opacity="0.82" fill="none">
          <path d="M22,55 v110 M38,48 v120 M54,55 v110" stroke-dasharray="8 6"/>
          <path d="M18,72 l8,-6 l-8,-6 M50,94 l8,8 l-8,8 M34,124 l8,-8"/>
        </g>
      </g>
      <!-- 金狼头纛战旗 -->
      <g transform="translate(650, 128)">
        <line x1="0" y1="280" x2="0" y2="20" stroke="#e4c278" stroke-width="5"/>
        <!-- 狼头金饰 -->
        <path d="M-12,24 L0,0 L16,12 L24,20 L10,28 L-8,28 Z" fill="#f3c158" stroke="#472d12" stroke-width="1.5"/>
        <!-- 飘扬战旗 -->
        <path class="svg-wave" d="M2,36 Q68,20 128,46 Q168,62 208,42 L182,84 L212,116 Q142,130 78,108 Q36,96 2,106 Z" fill="#a83226" stroke="#f3c158" stroke-width="2"/>
      </g>
      <!-- 铁炉星火 -->
      <g transform="translate(465, 345)">
        <ellipse cx="0" cy="30" rx="68" ry="18" fill="#181210"/>
        <path d="M-38,26 Q0,-34 38,26 Z" fill="#eb6e24" opacity="0.85"/>
        <path d="M-20,26 Q0,-12 20,26 Z" fill="#ffe28a"/>
        <g class="svg-float" fill="#ffd978">
          <circle cx="-18" cy="-24" r="3"/><circle cx="14" cy="-38" r="2.5"/><circle cx="2" cy="-54" r="2"/><circle cx="-8" cy="-46" r="2.2"/>
        </g>
      </g>
      <path d="M0,382 Q320,356 640,386 T960,368 L960,440 L0,440 Z" fill="#14181e"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#b46a22" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">金山</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">狼纛</text>
      </g>
    </svg>
  `,

  khitan_jurchen: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-kj" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#20313d"/>
          <stop offset="54%" stop-color="#5d7888"/>
          <stop offset="86%" stop-color="#cfdbe0"/>
          <stop offset="100%" stop-color="#eef3f5"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-kj)"/>
      <!-- 寒月 -->
      <circle cx="245" cy="108" r="36" fill="#f8f4e8" opacity="0.88"/>
      <!-- 远山白雪 -->
      <path d="M0,295 Q190,210 380,262 T780,224 T960,256 L960,440 L0,440 Z" fill="#465e6d" opacity="0.72"/>
      <!-- 应县木塔（辽代八角密檐塔剪影） -->
      <g transform="translate(260, 128)" fill="#2a2420" stroke="#e4d2ae" stroke-width="1.4">
        <line x1="0" y1="-20" x2="0" y2="18" stroke-width="3"/>
        <polygon points="0,10 -34,42 34,42"/>
        <rect x="-22" y="42" width="44" height="26"/>
        <polygon points="-44,68 44,68 32,90 -32,90"/>
        <rect x="-28" y="90" width="56" height="28"/>
        <polygon points="-52,118 52,118 38,142 -38,142"/>
        <rect x="-34" y="142" width="68" height="30"/>
        <polygon points="-62,172 62,172 46,198 -46,198"/>
        <rect x="-40" y="198" width="80" height="48"/>
      </g>
      <!-- 俯冲的海东青白鹰 -->
      <g transform="translate(648, 152)"><g class="svg-float">
        <path d="M0,0 C-38,-56 -110,-66 -142,-28 C-98,-26 -62,-6 -36,16 C-62,32 -76,56 -64,74 C-32,48 -6,28 18,16 C56,42 114,46 154,14 C104,12 58,-4 26,-18 C48,-40 66,-68 50,-84 C26,-54 10,-26 0,0 Z" fill="#f7f9fa" stroke="#30414d" stroke-width="2.5"/>
        <circle cx="-12" cy="-6" r="3" fill="#c23b2b"/>
      </g></g>
      <!-- 雪林红松与飞雪 -->
      <g fill="#1c2a2e">
        <polygon points="80,410 112,300 144,410"/>
        <polygon points="750,415 790,280 830,415"/>
        <polygon points="828,420 864,308 900,420"/>
      </g>
      <g class="svg-drift-slow" fill="#ffffff" opacity="0.72">
        <circle cx="140" cy="180" r="2.2"/><circle cx="380" cy="130" r="2.6"/><circle cx="510" cy="210" r="2"/>
        <circle cx="710" cy="95" r="2.4"/><circle cx="835" cy="175" r="2.8"/><circle cx="445" cy="270" r="2"/>
      </g>
      <path d="M0,382 Q300,350 610,382 T960,362 L960,440 L0,440 Z" fill="#d9e3e8"/>
      <path d="M0,405 Q320,382 650,408 T960,392 L960,440 L0,440 Z" fill="#233038"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#3b5b6b" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">辽金</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">双雄</text>
      </g>
    </svg>
  `,

  mongol: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#12182b"/>
          <stop offset="48%" stop-color="#2d3b5e"/>
          <stop offset="82%" stop-color="#b8763e"/>
          <stop offset="100%" stop-color="#ecd2a2"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-mg)"/>
      <!-- 浩瀚星穹弧线 -->
      <g fill="none" stroke="#f2d594" stroke-width="1" opacity="0.32">
        <circle cx="480" cy="460" r="280" stroke-dasharray="4 6"/>
        <circle cx="480" cy="460" r="370" stroke-dasharray="8 8"/>
      </g>
      <g fill="#fff2cc" opacity="0.85">
        <circle cx="190" cy="74" r="2.2"/><circle cx="315" cy="52" r="1.8"/><circle cx="478" cy="44" r="2.6"/>
        <circle cx="650" cy="68" r="2"/><circle cx="792" cy="90" r="1.8"/><circle cx="112" cy="128" r="1.6"/>
      </g>
      <!-- 欧亚天际线剪影：左大都重檐，右丝路圆顶 -->
      <path d="M0,315 Q260,260 520,288 T960,268 L960,440 L0,440 Z" fill="#2d2420"/>
      <g fill="#1c181a" stroke="#d8b46d" stroke-width="1.2" opacity="0.88">
        <!-- 东亚城楼 -->
        <path d="M72,310 L110,272 L205,272 L242,310 Z"/>
        <rect x="98" y="310" width="118" height="45"/>
        <!-- 西亚圆顶 -->
        <path d="M740,295 Q778,242 816,295 Z"/>
        <rect x="730" y="295" width="96" height="50"/>
        <rect x="708" y="255" width="12" height="90"/>
        <rect x="836" y="255" width="12" height="90"/>
      </g>
      <!-- 九斿白纛（苏力德） -->
      <g transform="translate(480, 118)">
        <line x1="0" y1="245" x2="0" y2="0" stroke="#f4d48c" stroke-width="5"/>
        <!-- 三叉戟尖 -->
        <path d="M0,-22 L-8,6 L8,6 Z M-18,-6 Q-12,10 0,8 Q12,10 18,-6" fill="none" stroke="#f4d48c" stroke-width="3"/>
        <!-- 白马尾垂缨 -->
        <ellipse cx="0" cy="36" rx="34" ry="11" fill="#d4a44a"/>
        <path class="svg-wave" d="M-32,38 Q-36,110 -18,158 L18,158 Q36,110 32,38 Z" fill="#f7f1e3" stroke="#bba47c" stroke-width="1.5"/>
        <g stroke="#d5c6a8" stroke-width="1.5">
          <line x1="-18" y1="44" x2="-12" y2="152"/>
          <line x1="0" y1="44" x2="0" y2="154"/>
          <line x1="18" y1="44" x2="12" y2="152"/>
        </g>
      </g>
      <!-- 站赤驿路金光 -->
      <path d="M40,388 Q280,348 480,368 T920,345" fill="none" stroke="#f2c464" stroke-width="3" stroke-dasharray="12 7"/>
      <path d="M0,398 Q320,368 640,396 T960,378 L960,440 L0,440 Z" fill="#151210"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#8b4513" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">欧亚</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">驿道</text>
      </g>
    </svg>
  `,

  tibet_xixia: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-tx" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stop-color="#1d5b73"/>
          <stop offset="52%" stop-color="#4e8da3"/>
          <stop offset="82%" stop-color="#d8a264"/>
          <stop offset="100%" stop-color="#edd5a8"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-tx)"/>
      <!-- 左侧雪域高原与红白宫堡 -->
      <path d="M0,285 L120,170 L255,215 L410,160 L520,280 L520,440 L0,440 Z" fill="#3a4c59"/>
      <path d="M120,170 L85,212 L124,200 L158,214 Z M410,160 L376,204 L412,194 L446,208 Z" fill="#f4f8fa"/>
      <g transform="translate(150, 178)">
        <!-- 白宫基座 -->
        <polygon points="0,122 30,52 215,52 245,122" fill="#f2eadc" stroke="#7c5644" stroke-width="2"/>
        <!-- 红宫主殿 -->
        <polygon points="70,54 84,8 162,8 176,54" fill="#9a3026" stroke="#e4c278" stroke-width="2"/>
        <!-- 金顶 -->
        <path d="M80,8 L123,-8 L166,8 Z" fill="#f0c154"/>
        <g fill="#3a231c">
          <rect x="46" y="72" width="12" height="16"/><rect x="74" y="72" width="12" height="16"/>
          <rect x="102" y="72" width="12" height="16"/><rect x="132" y="72" width="12" height="16"/>
          <rect x="160" y="72" width="12" height="16"/><rect x="188" y="72" width="12" height="16"/>
        </g>
      </g>
      <!-- 右侧贺兰山与西夏王陵（东方金字塔） -->
      <path d="M460,315 Q630,220 790,260 T960,235 L960,440 L460,440 Z" fill="#7d5636"/>
      <g transform="translate(650, 224)">
        <!-- 主陵台 -->
        <path d="M0,128 C12,56 32,8 52,0 C72,8 92,56 104,128 Z" fill="#c99558" stroke="#634022" stroke-width="2"/>
        <!-- 陪葬陵台 -->
        <path d="M126,132 C134,82 146,48 160,42 C174,48 186,82 194,132 Z" fill="#b88146" stroke="#634022" stroke-width="2"/>
        <path d="M-82,132 C-74,88 -62,56 -48,50 C-34,56 -22,88 -14,132 Z" fill="#b88146" stroke="#634022" stroke-width="2"/>
      </g>
      <!-- 经幡与古道曲线 -->
      <path d="M24,358 Q260,316 490,356 T936,342" fill="none" stroke="#f0d394" stroke-width="2.5" stroke-dasharray="8 6"/>
      <path d="M0,382 Q340,352 670,386 T960,368 L960,440 L0,440 Z" fill="#221914"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#9c4635" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">雪域</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">贺兰</text>
      </g>
    </svg>
  `,

  manchu: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-mc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#17322d"/>
          <stop offset="52%" stop-color="#3c665c"/>
          <stop offset="84%" stop-color="#cfb47e"/>
          <stop offset="100%" stop-color="#f2e6cb"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-mc)"/>
      <!-- 晨曦与长白山雪顶 -->
      <circle cx="480" cy="145" r="46" fill="#fbe8b6" opacity="0.88"/>
      <path d="M0,290 Q220,165 480,192 T960,185 L960,440 L0,440 Z" fill="#2b453e"/>
      <path d="M365,186 Q480,152 595,186 L552,212 L480,196 L408,212 Z" fill="#eff5f2" opacity="0.82"/>
      <!-- 盛京宫殿金檐轮廓 -->
      <g transform="translate(480, 260)" fill="#2d261e" stroke="#f2c967" stroke-width="1.6">
        <path d="M-135,58 L-84,12 L84,12 L135,58 Z"/>
        <path d="M-92,12 L-56,-22 L56,-22 L92,12 Z"/>
        <rect x="-98" y="58" width="196" height="62"/>
      </g>
      <!-- 八旗彩纛（黄、白、红、蓝四正色代表） -->
      <g transform="translate(150, 185)"><g class="svg-wave">
        <line x1="0" y1="190" x2="0" y2="0" stroke="#e4c278" stroke-width="4"/>
        <polygon points="2,6 106,36 2,68" fill="#e6b83a" stroke="#9e2a22" stroke-width="2.5"/>
      </g></g>
      <g transform="translate(230, 205)"><g class="svg-wave">
        <line x1="0" y1="175" x2="0" y2="0" stroke="#e4c278" stroke-width="4"/>
        <polygon points="2,6 96,32 2,60" fill="#f5f3ec" stroke="#b53328" stroke-width="2.2"/>
      </g></g>
      <g transform="translate(726, 205)"><g class="svg-wave">
        <line x1="0" y1="175" x2="0" y2="0" stroke="#e4c278" stroke-width="4"/>
        <polygon points="-2,6 -96,32 -2,60" fill="#b82f26" stroke="#f2d282" stroke-width="2.2"/>
      </g></g>
      <g transform="translate(806, 185)"><g class="svg-wave">
        <line x1="0" y1="190" x2="0" y2="0" stroke="#e4c278" stroke-width="4"/>
        <polygon points="-2,6 -106,36 -2,68" fill="#2b5a82" stroke="#f2d282" stroke-width="2.5"/>
      </g></g>
      <!-- 白桦红松剪影 -->
      <path d="M0,382 Q300,350 620,382 T960,362 L960,440 L0,440 Z" fill="#15211e"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#2d6a4f" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">八旗</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">一统</text>
      </g>
    </svg>
  `,

  epilogue: `
    <svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" class="chapter-svg-art">
      <defs>
        <linearGradient id="sky-ep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1b2636"/>
          <stop offset="48%" stop-color="#4a6375"/>
          <stop offset="82%" stop-color="#d4a45c"/>
          <stop offset="100%" stop-color="#f4e6c8"/>
        </linearGradient>
      </defs>
      <rect width="960" height="440" fill="url(#sky-ep)"/>
      <!-- 奔涌江河汇聚 -->
      <path d="M0,255 Q240,185 480,235 T960,200 L960,440 L0,440 Z" fill="#2d3b45" opacity="0.72"/>
      <path d="M0,315 Q260,260 510,305 T960,275 L960,440 L0,440 Z" fill="#21282e"/>
      <!-- 几道金色文化之河汇入中央 -->
      <g fill="none" stroke-linecap="round" opacity="0.88">
        <path d="M60,130 C240,160 360,245 480,310" stroke="#c23b2b" stroke-width="5"/>
        <path d="M120,250 C260,265 360,295 480,310" stroke="#d4a44a" stroke-width="5"/>
        <path d="M880,140 C720,175 600,250 480,310" stroke="#2d6a4f" stroke-width="5"/>
        <path d="M840,265 C710,280 595,295 480,310" stroke="#3b7a9e" stroke-width="5"/>
        <path d="M480,310 C480,355 480,395 480,440" stroke="#f5d58b" stroke-width="10"/>
      </g>
      <circle cx="480" cy="310" r="26" fill="#fbe4a6" opacity="0.9"/>
      <circle cx="480" cy="310" r="46" fill="none" stroke="#fbe4a6" stroke-width="2" stroke-dasharray="5 5" class="svg-float"/>
      <g transform="translate(888, 36)">
        <rect x="0" y="0" width="38" height="38" rx="4" fill="#a87424" opacity="0.92"/>
        <rect x="3" y="3" width="32" height="32" rx="2" fill="none" stroke="#f7edd6" stroke-width="1.2"/>
        <text x="19" y="18" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">多元</text>
        <text x="19" y="31" text-anchor="middle" fill="#f7edd6" font-size="11" font-family="serif">一体</text>
      </g>
    </svg>
  `
};
