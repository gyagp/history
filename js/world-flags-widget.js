// 《史海浮沉录 · 世界史》世界各国国旗 SVG 矢量渲染引擎 + 十大最易混淆相似国旗对比组件
// 全矢量 SVG（在 Windows / 4K 屏下 100% 锐利清晰，不依赖可能显示为字母码的 Emoji 旗帜！）

(function () {
  function starPoints(cx, cy, rOuter, rInner, rotDeg) {
    const pts = [];
    const step = Math.PI / 5;
    let angle = ((rotDeg || -90) * Math.PI) / 180;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
      angle += step;
    }
    return pts.join(" ");
  }

  function hStripes(colors) {
    const h = 60 / colors.length;
    return colors
      .map((c, i) => `<rect x="0" y="${(i * h).toFixed(2)}" width="90" height="${(h + 0.3).toFixed(2)}" fill="${c}"/>`)
      .join("");
  }

  function vStripes(colors) {
    const w = 90 / colors.length;
    return colors
      .map((c, i) => `<rect x="${(i * w).toFixed(2)}" y="0" width="${(w + 0.3).toFixed(2)}" height="60" fill="${c}"/>`)
      .join("");
  }

  function nordicCross(bg, outer, inner) {
    return (
      `<rect width="90" height="60" fill="${bg}"/>` +
      (outer
        ? `<rect x="24" y="0" width="16" height="60" fill="${outer}"/><rect x="0" y="22" width="90" height="16" fill="${outer}"/>`
        : "") +
      `<rect x="27" y="0" width="10" height="60" fill="${inner}"/><rect x="0" y="25" width="90" height="10" fill="${inner}"/>`
    );
  }

  function unionJackMini(w, h) {
    return `
      <g>
        <rect width="${w}" height="${h}" fill="#012169"/>
        <path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#fff" stroke-width="${(h * 0.2).toFixed(1)}"/>
        <path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#C8102E" stroke-width="${(h * 0.1).toFixed(1)}"/>
        <rect x="${(w * 0.4).toFixed(1)}" y="0" width="${(w * 0.2).toFixed(1)}" height="${h}" fill="#fff"/>
        <rect x="0" y="${(h * 0.36).toFixed(1)}" width="${w}" height="${(h * 0.28).toFixed(1)}" fill="#fff"/>
        <rect x="${(w * 0.44).toFixed(1)}" y="0" width="${(w * 0.12).toFixed(1)}" height="${h}" fill="#C8102E"/>
        <rect x="0" y="${(h * 0.42).toFixed(1)}" width="${w}" height="${(h * 0.16).toFixed(1)}" fill="#C8102E"/>
      </g>
    `;
  }

  function crescentStar(cx, cy, r, fill, bg, sx, sy, sr) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>
      <circle cx="${cx + r * 0.28}" cy="${cy}" r="${(r * 0.8).toFixed(2)}" fill="${bg}"/>
      <polygon points="${starPoints(sx, sy, sr, sr * 0.4, -18)}" fill="${fill}"/>
    `;
  }

  function svgFlag(code) {
    const inner = (() => {
      switch (code) {
        case "CN":
          return (
            `<rect width="90" height="60" fill="#DE2910"/>` +
            `<polygon points="${starPoints(15, 15, 7.5, 3)}" fill="#FFDE00"/>` +
            `<polygon points="${starPoints(28, 7, 2.5, 1, -60)}" fill="#FFDE00"/>` +
            `<polygon points="${starPoints(33, 13, 2.5, 1, -30)}" fill="#FFDE00"/>` +
            `<polygon points="${starPoints(33, 21, 2.5, 1, 0)}" fill="#FFDE00"/>` +
            `<polygon points="${starPoints(28, 27, 2.5, 1, 30)}" fill="#FFDE00"/>`
          );
        case "VN":
          return `<rect width="90" height="60" fill="#DA251D"/><polygon points="${starPoints(45, 30, 15, 6)}" fill="#FFFF00"/>`;
        case "JP":
          return `<rect width="90" height="60" fill="#FFFFFF"/><circle cx="45" cy="30" r="17" fill="#BC002D"/>`;
        case "BD":
          return `<rect width="90" height="60" fill="#006A4E"/><circle cx="40" cy="30" r="16" fill="#F42A41"/>`;
        case "PW":
          return `<rect width="90" height="60" fill="#4AADD6"/><circle cx="40" cy="30" r="16" fill="#FFDE00"/>`;
        case "KR":
          return `
            <rect width="90" height="60" fill="#FFFFFF"/>
            <path d="M45,16 A14,14 0 0,1 45,44 A7,7 0 0,1 45,30 A7,7 0 0,0 45,16 Z" fill="#CD2E3A"/>
            <path d="M45,44 A14,14 0 0,1 45,16 A7,7 0 0,1 45,30 A7,7 0 0,0 45,44 Z" fill="#0047A0"/>
            <g stroke="#111" stroke-width="2.1">
              <line x1="16" y1="18" x2="25" y2="9"/><line x1="19" y1="21" x2="28" y2="12"/><line x1="22" y1="24" x2="31" y2="15"/>
              <line x1="65" y1="9" x2="74" y2="18"/><line x1="62" y1="12" x2="71" y2="21"/><line x1="59" y1="15" x2="68" y2="24"/>
              <line x1="16" y1="42" x2="25" y2="51"/><line x1="19" y1="39" x2="28" y2="48"/><line x1="22" y1="36" x2="31" y2="45"/>
              <line x1="65" y1="51" x2="74" y2="42"/><line x1="62" y1="48" x2="71" y2="39"/><line x1="59" y1="45" x2="68" y2="36"/>
            </g>`;
        case "KP":
          return `
            <rect width="90" height="60" fill="#024FA2"/>
            <rect y="10" width="90" height="40" fill="#FFFFFF"/>
            <rect y="12.5" width="90" height="35" fill="#ED1C27"/>
            <circle cx="31" cy="30" r="11" fill="#FFFFFF"/>
            <polygon points="${starPoints(31, 30, 9.5, 3.8)}" fill="#ED1C27"/>`;
        case "US": {
          let s = "";
          for (let i = 0; i < 13; i++) {
            s += `<rect x="0" y="${((i * 60) / 13).toFixed(2)}" width="90" height="${(60 / 13 + 0.3).toFixed(2)}" fill="${i % 2 === 0 ? "#B22234" : "#FFFFFF"}"/>`;
          }
          s += `<rect width="38" height="32.3" fill="#3C3B6E"/>`;
          for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 6; c++) {
              s += `<circle cx="${(4 + c * 6).toFixed(1)}" cy="${(3.8 + r * 6).toFixed(1)}" r="1.15" fill="#fff"/>`;
            }
          }
          return s;
        }
        case "MY": {
          let s = "";
          for (let i = 0; i < 14; i++) {
            s += `<rect x="0" y="${((i * 60) / 14).toFixed(2)}" width="90" height="${(60 / 14 + 0.3).toFixed(2)}" fill="${i % 2 === 0 ? "#CC0001" : "#FFFFFF"}"/>`;
          }
          s += `<rect width="45" height="34.3" fill="#010066"/>`;
          s += crescentStar(19, 17, 10, "#FFCC00", "#010066", 29, 17, 6.5);
          return s;
        }
        case "LR": {
          let s = "";
          for (let i = 0; i < 11; i++) {
            s += `<rect x="0" y="${((i * 60) / 11).toFixed(2)}" width="90" height="${(60 / 11 + 0.3).toFixed(2)}" fill="${i % 2 === 0 ? "#BF0A30" : "#FFFFFF"}"/>`;
          }
          s += `<rect width="28" height="27.3" fill="#002868"/><polygon points="${starPoints(14, 13.6, 8, 3.2)}" fill="#FFFFFF"/>`;
          return s;
        }
        case "GB":
          return unionJackMini(90, 60);
        case "AU":
          return (
            `<rect width="90" height="60" fill="#00008B"/>` +
            unionJackMini(45, 30) +
            `<polygon points="${starPoints(22.5, 45, 6.2, 2.8)}" fill="#fff"/>` +
            `<polygon points="${starPoints(67, 13, 3.4, 1.5)}" fill="#fff"/>` +
            `<polygon points="${starPoints(59, 27, 3.4, 1.5)}" fill="#fff"/>` +
            `<polygon points="${starPoints(76, 25, 3.4, 1.5)}" fill="#fff"/>` +
            `<polygon points="${starPoints(67, 46, 3.6, 1.6)}" fill="#fff"/>` +
            `<polygon points="${starPoints(73, 34, 2.1, 0.9)}" fill="#fff"/>`
          );
        case "NZ":
          return (
            `<rect width="90" height="60" fill="#00247D"/>` +
            unionJackMini(45, 30) +
            `<polygon points="${starPoints(68, 13, 4, 1.7)}" fill="#CC142B" stroke="#fff" stroke-width="0.9"/>` +
            `<polygon points="${starPoints(59, 27, 3.8, 1.6)}" fill="#CC142B" stroke="#fff" stroke-width="0.9"/>` +
            `<polygon points="${starPoints(76, 25, 3.5, 1.5)}" fill="#CC142B" stroke="#fff" stroke-width="0.9"/>` +
            `<polygon points="${starPoints(68, 46, 4.4, 1.9)}" fill="#CC142B" stroke="#fff" stroke-width="0.9"/>`
          );
        case "FR":
          return vStripes(["#002395", "#FFFFFF", "#ED2939"]);
        case "NL":
          return hStripes(["#AE1C28", "#FFFFFF", "#21468B"]);
        case "LU":
          return hStripes(["#EF3340", "#FFFFFF", "#00A3E0"]);
        case "RU":
          return hStripes(["#FFFFFF", "#0039A6", "#D52B1E"]);
        case "RS":
          return hStripes(["#C6363C", "#0C4076", "#FFFFFF"]) + `<rect x="24" y="20" width="12" height="17" rx="4" fill="#B52A30" stroke="#F4D03F" stroke-width="1.3"/>`;
        case "SK":
          return hStripes(["#FFFFFF", "#0B4EA2", "#EE1C25"]) + `<path d="M21,19 H35 V32 C35,38 28,42 28,42 C28,42 21,38 21,32 Z" fill="#EE1C25" stroke="#fff" stroke-width="1.3"/><path d="M28,22 V36 M24,26 H32 M23,30 H33" stroke="#fff" stroke-width="1.6"/>`;
        case "SI":
          return hStripes(["#FFFFFF", "#005DA4", "#ED1C24"]) + `<path d="M18,14 H30 V24 C30,29 24,32 24,32 C24,32 18,29 18,24 Z" fill="#005DA4" stroke="#ED1C24" stroke-width="1.1"/><polygon points="20,26 24,20 28,26" fill="#fff"/>`;
        case "IT":
          return vStripes(["#009246", "#FFFFFF", "#CE2B37"]);
        case "IE":
          return vStripes(["#169B62", "#FFFFFF", "#FF883E"]);
        case "CI":
          return vStripes(["#F77F00", "#FFFFFF", "#009E60"]);
        case "MX":
          return vStripes(["#006847", "#FFFFFF", "#CE1126"]) + `<circle cx="45" cy="30" r="7.5" fill="#7A5230" stroke="#2D7A3B" stroke-width="1.6"/>`;
        case "RO":
          return vStripes(["#002B7F", "#FCD116", "#CE1126"]);
        case "TD":
          return vStripes(["#002664", "#FECB00", "#C60C30"]);
        case "AD":
          return vStripes(["#10069F", "#FEDD00", "#D50032"]) + `<rect x="39" y="23" width="12" height="14" rx="2" fill="#C49A38" stroke="#8C1D18" stroke-width="1.2"/>`;
        case "MD":
          return vStripes(["#003DA5", "#FFD200", "#CC092F"]) + `<polygon points="45,21 51,31 45,39 39,31" fill="#8C5A2B" stroke="#CC092F" stroke-width="1"/>`;
        case "ID":
          return hStripes(["#CE1126", "#FFFFFF"]);
        case "MC":
          return hStripes(["#CE1126", "#FFFFFF"]);
        case "PL":
          return hStripes(["#FFFFFF", "#DC143C"]);
        case "SG":
          return hStripes(["#EF3340", "#FFFFFF"]) + `<circle cx="19" cy="15" r="8.5" fill="#fff"/><circle cx="22.2" cy="15" r="7.5" fill="#EF3340"/>` +
            [[25, 10], [29, 13], [27.5, 18], [22.5, 18], [21, 13]].map(([x, y]) => `<polygon points="${starPoints(x + 3, y, 2.2, 0.9)}" fill="#fff"/>`).join("");
        case "DE":
          return hStripes(["#000000", "#DD0000", "#FFCE00"]);
        case "BE":
          return vStripes(["#000000", "#FDDA24", "#EF3340"]);
        case "DK":
          return nordicCross("#C60C30", null, "#FFFFFF");
        case "SE":
          return nordicCross("#006AA7", null, "#FECC00");
        case "FI":
          return nordicCross("#FFFFFF", null, "#003580");
        case "NO":
          return nordicCross("#BA0C2F", "#FFFFFF", "#00205B");
        case "IS":
          return nordicCross("#02529C", "#FFFFFF", "#DC1E35");
        case "TR":
          return `<rect width="90" height="60" fill="#E30A17"/>` + crescentStar(36, 30, 14, "#FFFFFF", "#E30A17", 54, 30, 7);
        case "TN":
          return `<rect width="90" height="60" fill="#E70013"/><circle cx="45" cy="30" r="15" fill="#FFFFFF"/>` + crescentStar(45, 30, 10, "#E70013", "#FFFFFF", 50, 30, 4.5);
        case "PK":
          return `<rect width="90" height="60" fill="#01411C"/><rect width="23" height="60" fill="#FFFFFF"/>` + crescentStar(55, 30, 13, "#FFFFFF", "#01411C", 63, 24, 5.5);
        case "EG":
          return hStripes(["#CE1126", "#FFFFFF", "#000000"]) + `<polygon points="45,22 49,33 45,37 41,33" fill="#C09300"/>`;
        case "IQ":
          return hStripes(["#CE1126", "#FFFFFF", "#000000"]) + `<rect x="28" y="27" width="34" height="6" rx="2" fill="#007A3D"/>`;
        case "SY":
          return hStripes(["#CE1126", "#FFFFFF", "#000000"]) + `<polygon points="${starPoints(33, 30, 5, 2)}" fill="#007A3D"/><polygon points="${starPoints(57, 30, 5, 2)}" fill="#007A3D"/>`;
        case "YE":
          return hStripes(["#CE1126", "#FFFFFF", "#000000"]);
        case "IN":
          return hStripes(["#FF9933", "#FFFFFF", "#138808"]) + `<circle cx="45" cy="30" r="7.5" fill="none" stroke="#000080" stroke-width="1.5"/><circle cx="45" cy="30" r="1.5" fill="#000080"/>`;
        case "NE":
          return hStripes(["#E05206", "#FFFFFF", "#0DB02B"]) + `<circle cx="45" cy="30" r="7" fill="#E05206"/>`;
        case "IR":
          return hStripes(["#239F40", "#FFFFFF", "#DA0000"]) + `<circle cx="45" cy="30" r="6" fill="none" stroke="#DA0000" stroke-width="1.8"/><line x1="45" y1="23" x2="45" y2="37" stroke="#DA0000" stroke-width="1.6"/>`;
        case "CO":
          return `<rect width="90" height="30" fill="#FCD116"/><rect y="30" width="90" height="15" fill="#003893"/><rect y="45" width="90" height="15" fill="#CE1126"/>`;
        case "EC":
          return `<rect width="90" height="30" fill="#FFD100"/><rect y="30" width="90" height="15" fill="#0072CE"/><rect y="45" width="90" height="15" fill="#EF3340"/><circle cx="45" cy="30" r="7" fill="#8C6239" stroke="#FFD100" stroke-width="1.2"/>`;
        case "VE":
          return hStripes(["#FFCC00", "#00247D", "#CF142B"]) +
            [-14, -9, -4, 0, 4, 9, 14].map((dx) => `<circle cx="${45 + dx}" cy="${(28 + Math.abs(dx) * 0.25).toFixed(1)}" r="1.5" fill="#fff"/>`).join("");
        case "CA":
          return `<rect width="90" height="60" fill="#FFFFFF"/><rect width="22" height="60" fill="#FF0000"/><rect x="68" width="22" height="60" fill="#FF0000"/><polygon points="45,14 48,25 56,22 52,31 59,34 50,39 51,43 46,42 46,49 44,49 44,42 39,43 40,39 31,34 38,31 34,22 42,25" fill="#FF0000"/>`;
        case "BR":
          return `<rect width="90" height="60" fill="#009C3B"/><polygon points="45,8 80,30 45,52 10,30" fill="#FFDF00"/><circle cx="45" cy="30" r="12" fill="#002776"/><path d="M33.5,27 Q45,24 56.5,32" fill="none" stroke="#fff" stroke-width="2.2"/>`;
        case "CH":
          return `<rect width="90" height="60" fill="#FF0000"/><rect x="39" y="13" width="12" height="34" fill="#FFFFFF"/><rect x="28" y="24" width="34" height="12" fill="#FFFFFF"/>`;
        case "ES":
          return `<rect width="90" height="60" fill="#AA151B"/><rect y="15" width="90" height="30" fill="#F1BF00"/><rect x="20" y="22" width="11" height="15" rx="2" fill="#AA151B" stroke="#8C6239" stroke-width="1.3"/>`;
        case "GR": {
          let s = "";
          for (let i = 0; i < 9; i++) {
            s += `<rect y="${((i * 60) / 9).toFixed(2)}" width="90" height="${(60 / 9 + 0.3).toFixed(2)}" fill="${i % 2 === 0 ? "#0D5EAF" : "#FFFFFF"}"/>`;
          }
          s += `<rect width="33" height="33.3" fill="#0D5EAF"/><rect x="13" y="0" width="7" height="33.3" fill="#fff"/><rect x="0" y="13" width="33" height="7" fill="#fff"/>`;
          return s;
        }
        case "SA":
          return `<rect width="90" height="60" fill="#006C35"/><rect x="18" y="22" width="54" height="7" rx="3" fill="#fff"/><line x1="24" y1="38" x2="66" y2="38" stroke="#fff" stroke-width="2.4"/>`;
        case "ZA":
          return `
            <rect width="90" height="30" fill="#E03C31"/><rect y="30" width="90" height="30" fill="#001489"/>
            <polygon points="0,0 44,30 0,60" fill="#000"/>
            <path d="M0,0 L42,30 L0,60 M42,30 L90,30" fill="none" stroke="#fff" stroke-width="14"/>
            <path d="M0,0 L42,30 L0,60 M42,30 L90,30" fill="none" stroke="#007749" stroke-width="9"/>
            <polygon points="0,8 28,30 0,52" fill="#000" stroke="#FFB81C" stroke-width="2.8"/>`;
        case "MN":
          return vStripes(["#DA2032", "#0066B3", "#DA2032"]) + `<circle cx="15" cy="30" r="6" fill="#FFD900"/><rect x="12" y="16" width="6" height="6" fill="#FFD900"/><rect x="12" y="38" width="6" height="6" fill="#FFD900"/>`;
        default:
          return `<rect width="90" height="60" fill="#6c7a89"/>`;
      }
    })();

    return `<svg viewBox="0 0 90 60" class="flag-svg" xmlns="http://www.w3.org/2000/svg">${inner}<rect x="0.5" y="0.5" width="89" height="59" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="1"/></svg>`;
  }

  // 十大最容易脸盲的“相似国旗”同屏对比组
  const SIMILAR_GROUPS = [
    {
      title: "1. 红白双色组：印尼 · 摩纳哥 · 波兰 · 新加坡",
      tag: "全网第一脸盲",
      diff: "印尼与摩纳哥几乎一模一样（都是上红下白），区别仅在长宽比例（印尼 2:3 更修长，摩纳哥 4:5 更偏方）；<strong>波兰</strong>则是彻底反过来的<strong>上白下红</strong>；<strong>新加坡</strong>左上角多了新月与五颗星。",
      flags: [
        { code: "ID", name: "印度尼西亚", tip: "上红下白 · 2:3 偏长" },
        { code: "MC", name: "摩纳哥", tip: "上红下白 · 4:5 偏方" },
        { code: "PL", name: "波兰", tip: "上白下红（上下相反）" },
        { code: "SG", name: "新加坡", tip: "上红下白 + 左上新月五星" }
      ]
    },
    {
      title: "2. 蓝黄红竖三色组：罗马尼亚 · 乍得 · 安道尔 · 摩尔多瓦",
      tag: "连奥运都曾挂错",
      diff: "<strong>罗马尼亚与乍得</strong>肉眼几乎难分（乍得的蓝色仅略深一点，源于两地历史巧合）；<strong>安道尔</strong>与<strong>摩尔多瓦</strong>同为蓝黄红竖条，但中间各自加了国徽（摩尔多瓦是金鹰衔十字）。",
      flags: [
        { code: "RO", name: "罗马尼亚", tip: "蓝稍浅（钴蓝）· 无国徽" },
        { code: "TD", name: "乍得", tip: "蓝更深（靛蓝）· 无国徽" },
        { code: "AD", name: "安道尔", tip: "中间带盾形四分国徽" },
        { code: "MD", name: "摩尔多瓦", tip: "中间带金色雄鹰国徽" }
      ]
    },
    {
      title: "3. 绿白橙/红竖三色组：意大利 · 爱尔兰 · 科特迪瓦 · 墨西哥",
      tag: "颜色顺序与国徽",
      diff: "<strong>意大利</strong>是绿白红，<strong>墨西哥</strong>在其正中加上雄鹰叼蛇仙人掌国徽；<strong>爱尔兰</strong>右侧是橙色（绿白橙），而<strong>科特迪瓦</strong>正好左右镜像翻转（橙白绿）！",
      flags: [
        { code: "IT", name: "意大利", tip: "绿 · 白 · 红（无徽）" },
        { code: "MX", name: "墨西哥", tip: "绿 · 白 · 红 + 中央鹰蛇徽" },
        { code: "IE", name: "爱尔兰", tip: "绿 · 白 · 橙（绿在左）" },
        { code: "CI", name: "科特迪瓦", tip: "橙 · 白 · 绿（左右反转）" }
      ]
    },
    {
      title: "4. 红白蓝泛斯拉夫与西欧三色组：荷兰 · 卢森堡 · 法国 · 俄罗斯 · 斯洛伐克 · 斯洛文尼亚",
      tag: "泛斯拉夫色源头",
      diff: "彼得大帝仿照<strong>荷兰</strong>红白蓝横条创制<strong>俄罗斯</strong>白蓝红三色旗，成为泛斯拉夫色母本（<strong>斯洛伐克、斯洛文尼亚</strong>再加各自国徽）；<strong>卢森堡</strong>比荷兰蓝色更浅亮；<strong>法国</strong>则是蓝白红竖条。",
      flags: [
        { code: "NL", name: "荷兰", tip: "红·白·深蓝（横条鼻祖）" },
        { code: "LU", name: "卢森堡", tip: "红·白·天蓝（蓝色更浅）" },
        { code: "FR", name: "法国", tip: "蓝·白·红（竖条大革命旗）" },
        { code: "RU", name: "俄罗斯", tip: "白·蓝·红（泛斯拉夫母旗）" },
        { code: "SK", name: "斯洛伐克", tip: "白·蓝·红 + 双十字大盾徽" },
        { code: "SI", name: "斯洛文尼亚", tip: "白·蓝·红 + 左上三峰雪山徽" }
      ]
    },
    {
      title: "5. 南十字米字旗双胞胎：澳大利亚 · 新西兰",
      tag: "英联邦双星",
      diff: "都源自英国蓝船旗 + 南十字星座：<strong>澳大利亚</strong>星星为<strong>白色七角星</strong>且左侧米字旗下多一颗大“联邦星”（共 6 颗）；<strong>新西兰</strong>只有右侧 <strong>4 颗白边红五角星</strong>。",
      flags: [
        { code: "AU", name: "澳大利亚", tip: "6 颗白色星（含左侧联邦大星）" },
        { code: "NZ", name: "新西兰", tip: "仅右侧 4 颗白边红五角星" },
        { code: "GB", name: "英国（母旗）", tip: "英格兰/苏格兰/圣帕特里克三十字叠加" }
      ]
    },
    {
      title: "6. 北欧十字家族：丹麦 · 瑞典 · 芬兰 · 挪威 · 冰岛",
      tag: "世界最古老国旗家族",
      diff: "全部源自世界现存最古老国旗<strong>丹麦“丹麦人的力量”红底白十字</strong>（13世纪）：瑞典（蓝底黄十字）、芬兰（白底蓝十字）、挪威（红底白边蓝十字）、冰岛（蓝底白边红十字，刚好与挪威反色！）。",
      flags: [
        { code: "DK", name: "丹麦", tip: "红底白十字（世界最古老国旗）" },
        { code: "SE", name: "瑞典", tip: "蓝底黄十字" },
        { code: "FI", name: "芬兰", tip: "白底蓝十字（千湖与白雪）" },
        { code: "NO", name: "挪威", tip: "红底白边蓝十字" },
        { code: "IS", name: "冰岛", tip: "蓝底白边红十字（挪威反色）" }
      ]
    },
    {
      title: "7. 星条旗家族：美国 · 马来西亚 · 利比里亚",
      tag: "红白横条 + 左上蓝角",
      diff: "<strong>美国</strong> 13 条 + 50 颗白星；<strong>利比里亚</strong>由获释美国黑奴建国，故仿美国用 11 条 + <strong>1 颗大白星</strong>；<strong>马来西亚</strong>则是 14 条 + <strong>黄色新月与十四角星</strong>。",
      flags: [
        { code: "US", name: "美国", tip: "13 条 + 50 颗白星" },
        { code: "LR", name: "利比里亚", tip: "11 条 + 1 颗大白星" },
        { code: "MY", name: "马来西亚", tip: "14 条 + 金色新月与十四角星" }
      ]
    },
    {
      title: "8. 泛阿拉伯四色组：埃及 · 伊拉克 · 叙利亚 · 也门",
      tag: "红白黑横三色",
      diff: "同源阿拉伯大起义颜色，全部为上红中白下黑：<strong>也门</strong>中间空白；<strong>埃及</strong>中央是金色萨拉丁之鹰；<strong>伊拉克</strong>中央是绿色阿拉伯语“真主至大”；<strong>叙利亚</strong>中央是两颗绿五角星。",
      flags: [
        { code: "YE", name: "也门", tip: "红白黑三色（中间纯白无纹）" },
        { code: "EG", name: "埃及", tip: "中央金色萨拉丁之鹰" },
        { code: "IQ", name: "伊拉克", tip: "中央绿色库法体“真主至大”" },
        { code: "SY", name: "叙利亚", tip: "中央两颗绿色五角星" }
      ]
    },
    {
      title: "9. 太阳圆盘组：日本 · 孟加拉国 · 帕劳",
      tag: "极简一圆定乾坤",
      diff: "构图完全一致的“纯底 + 单圆”：<strong>日本</strong>白底红日居正中；<strong>孟加拉国</strong>深绿底红日略偏左（旗飘时视觉居中）；<strong>帕劳</strong>天蓝底明黄满月略偏左。",
      flags: [
        { code: "JP", name: "日本", tip: "白底居中红日" },
        { code: "BD", name: "孟加拉国", tip: "深绿底偏左红日" },
        { code: "PW", name: "帕劳", tip: "天蓝底偏左金色满月" }
      ]
    },
    {
      title: "10. 大哥伦比亚黄蓝红 & 橙白绿/星月双胞胎",
      tag: "历史同源兄弟旗",
      diff: "<strong>哥伦比亚、厄瓜多尔、委内瑞拉</strong>曾同属玻利瓦尔的大哥伦比亚共和国，均用黄蓝红横条；<strong>印度与尼日尔</strong>都是橙白绿横条（印度中央蓝法轮，尼日尔橙圆）；<strong>土耳其与突尼斯</strong>同源自奥斯曼红底星月（突尼斯加白底圆盘）；<strong>德国与比利时</strong>都是黑红黄（德国横条、比利时竖条）。",
      flags: [
        { code: "CO", name: "哥伦比亚", tip: "黄占一半 · 蓝红各1/4" },
        { code: "EC", name: "厄瓜多尔", tip: "同哥伦比亚 + 中央国徽" },
        { code: "VE", name: "委内瑞拉", tip: "黄蓝红三等分 + 8颗弧形白星" },
        { code: "IN", name: "印度", tip: "橙白绿 + 蓝色24辐法轮" },
        { code: "NE", name: "尼日尔", tip: "橙白绿 + 中央橙色太阳圆" },
        { code: "TR", name: "土耳其", tip: "红底白色星月" },
        { code: "TN", name: "突尼斯", tip: "红底白圆盘 + 红色星月" },
        { code: "DE", name: "德国", tip: "黑·红·金（横条）" },
        { code: "BE", name: "比利时", tip: "黑·黄·红（竖条）" }
      ]
    }
  ];

  // 世界主要代表国家国旗百科卡片（按大洲检索）
  const ALL_FLAGS = [
    { code: "CN", name: "中国", region: "asia", story: "五星红旗（1949）：红底象征革命，大五角星代表中国共产党，四颗小星环拱象征全国各族人民大团结。" },
    { code: "JP", name: "日本", region: "asia", story: "日章旗：白底红日象征“日出之国”，纯洁与光明。" },
    { code: "KR", name: "韩国", region: "asia", story: "太极旗：源自中华《周易》太极阴阳与乾坤坎离四卦。" },
    { code: "KP", name: "朝鲜", region: "asia", story: "蓝白红横条配红五角星，象征主权、和平与革命。" },
    { code: "MN", name: "蒙古", region: "asia", story: "红蓝红竖条配左侧金色“索永布（Soyombo）”民族图腾。" },
    { code: "VN", name: "越南", region: "asia", story: "金星红旗：五角代表士农工商兵五大阶层团结。" },
    { code: "IN", name: "印度", region: "asia", story: "藏红、白、绿三色配中央孔雀王朝阿育王 24 辐蓝色法轮。" },
    { code: "PK", name: "巴基斯坦", region: "asia", story: "深绿底白新月五角星代表伊斯兰信仰，左侧白条代表少数族裔。" },
    { code: "ID", name: "印度尼西亚", region: "asia", story: "红白旗（源自13世纪满者伯夷帝国）：红表勇敢，白表纯洁。" },
    { code: "SG", name: "新加坡", region: "asia", story: "新月代表年轻国家，五颗星代表民主、和平、进步、公正、平等。" },
    { code: "MY", name: "马来西亚", region: "asia", story: "辉煌条纹：14道红白条与14角星代表联邦成员州与直辖区。" },
    { code: "IR", name: "伊朗", region: "asia", story: "绿白红三色配中央红色国徽（由伊斯兰书法构成郁金香形）。" },
    { code: "SA", name: "沙特阿拉伯", region: "asia", story: "绿底白字阿拉伯书法清真言与宝剑，是极少数严禁降半旗的国旗。" },
    { code: "TR", name: "土耳其", region: "asia", story: "承袭奥斯曼帝国红底白星月旗，象征欧亚十字路口的星月传统。" },
    { code: "GB", name: "英国", region: "europe", story: "米字旗（Union Jack）：叠加英格兰白底红十字、苏格兰蓝底白叉、爱尔兰白底红叉而成！" },
    { code: "FR", name: "法国", region: "europe", story: "蓝白红三色旗：1789法国大革命诞生，象征自由、平等、博爱。" },
    { code: "DE", name: "德国", region: "europe", story: "黑红金三色：源于1813反拿破仑义勇军军服颜色，象征统一自由。" },
    { code: "IT", name: "意大利", region: "europe", story: "绿白红三色：受法国大革命启发，象征阿尔卑斯白雪、绿野与先烈热血。" },
    { code: "ES", name: "西班牙", region: "europe", story: "红黄红“血与金”配国徽（含赫拉克勒斯之柱“海外还有天地”铭文）。" },
    { code: "RU", name: "俄罗斯", region: "europe", story: "白蓝红三色：彼得大帝借鉴荷兰船旗制定，影响整个东欧斯拉夫国旗。" },
    { code: "NL", name: "荷兰", region: "europe", story: "世界上最早的三色国旗（16世纪独立战争），深刻启发了法、俄等国。" },
    { code: "GR", name: "希腊", region: "europe", story: "9条蓝白条对应独立口号“不自由毋宁死”9个音节，左上十字象征东正教。" },
    { code: "CH", name: "瑞士", region: "europe", story: "全球仅有的两面正方形主权国旗之一（另一面是梵蒂冈），红十字会旗由其反色而来！" },
    { code: "DK", name: "丹麦", region: "europe", story: "连续使用逾八百年的世界最古老国旗，开创了整个北欧十字家族。" },
    { code: "SE", name: "瑞典", region: "europe", story: "蓝底金十字，源自中世纪瑞典王室徽章三王冠配色。" },
    { code: "NO", name: "挪威", region: "europe", story: "在丹麦红底白十字基础上叠加蓝色十字，象征自由独立。" },
    { code: "PL", name: "波兰", region: "europe", story: "上白下红，取自波兰古老红底白鹰王室纹章。" },
    { code: "US", name: "美国", region: "americas", story: "星条旗：13条纪念最初独立13州，50颗星代表如今50个联邦州。" },
    { code: "CA", name: "加拿大", region: "americas", story: "1965启用红白红配11角红枫叶旗，被公认平面设计最简洁辨识度最高国旗之一。" },
    { code: "MX", name: "墨西哥", region: "americas", story: "绿白红配阿兹特克神话建城徽记：站立仙人掌上的雄鹰口衔毒蛇。" },
    { code: "BR", name: "巴西", region: "americas", story: "绿底黄菱蓝球，球上27颗星精准按1889年里约热内卢建国之夜星空排列！" },
    { code: "CO", name: "哥伦比亚", region: "americas", story: "大面积明黄象征黄金与土地财富，蓝表两洋，红表独立牺牲。" },
    { code: "EG", name: "埃及", region: "africa", story: "泛阿拉伯红白黑三色配中央金色萨拉丁之鹰。" },
    { code: "ZA", name: "南非", region: "africa", story: "1994结束种族隔离后启用六色“Y”字旗，象征多元族群汇流合一的彩虹之国。" },
    { code: "AU", name: "澳大利亚", region: "oceania", story: "英联邦米字旗 + 7角联邦大星与南半球标志南十字星座。" },
    { code: "NZ", name: "新西兰", region: "oceania", story: "英联邦米字旗 + 4颗白边红五角星组成的南十字星座。" }
  ];

  function mountWorldFlagsWidget(host) {
    if (!host) return;
    let activeRegion = "all";
    let query = "";

    const similarHtml = SIMILAR_GROUPS.map(
      (grp) => `
      <div class="flag-sim-card">
        <div class="flag-sim-head">
          <h4>${grp.title}</h4>
          <span class="flag-sim-tag">${grp.tag}</span>
        </div>
        <div class="flag-sim-row">
          ${grp.flags
            .map(
              (f) => `
            <div class="flag-sim-item">
              <div class="flag-svg-box">${svgFlag(f.code)}</div>
              <div class="flag-sim-name">${f.name}</div>
              <div class="flag-sim-tip">${f.tip}</div>
            </div>`
            )
            .join("")}
        </div>
        <p class="flag-sim-diff"><strong>🔍 一眼分辨秘诀：</strong>${grp.diff}</p>
      </div>`
    ).join("");

    host.innerHTML = `
      <div class="flags-section-block">
        <h3 class="flags-sub-title">🎯 十大最容易“脸盲”的相似国旗同屏对比</h3>
        <div class="flag-sim-grid">${similarHtml}</div>
      </div>

      <div class="flags-section-block">
        <div class="flags-gallery-bar">
          <h3 class="flags-sub-title" style="margin:0;">🌍 世界主要国家国旗图鉴与设计含义（按洲筛选）</h3>
          <div class="flags-filter-controls">
            <div class="lineage-filter-group" id="flags-region-pills">
              <button type="button" class="lineage-filter-btn active" data-flag-reg="all">全部 (${ALL_FLAGS.length})</button>
              <button type="button" class="lineage-filter-btn" data-flag-reg="asia">亚洲</button>
              <button type="button" class="lineage-filter-btn" data-flag-reg="europe">欧洲</button>
              <button type="button" class="lineage-filter-btn" data-flag-reg="americas">美洲</button>
              <button type="button" class="lineage-filter-btn" data-flag-reg="africa">非洲</button>
              <button type="button" class="lineage-filter-btn" data-flag-reg="oceania">大洋洲</button>
            </div>
            <input type="search" id="flags-search-input" class="dynasty-search-input" placeholder="🔍 搜国家名或元素（如 十字、新月、枫叶）" />
          </div>
        </div>
        <div class="flags-all-grid" id="flags-all-grid"></div>
      </div>
    `;

    const gridEl = host.querySelector("#flags-all-grid");
    const renderGallery = () => {
      const list = ALL_FLAGS.filter((f) => {
        const regOk = activeRegion === "all" || f.region === activeRegion;
        const qOk = !query || f.name.toLowerCase().includes(query) || f.story.toLowerCase().includes(query);
        return regOk && qOk;
      });
      if (list.length === 0) {
        gridEl.innerHTML = '<div style="grid-column:1/-1;padding:18px;text-align:center;color:#847463;">未找到匹配的国旗，请换个关键词试试。</div>';
        return;
      }
      gridEl.innerHTML = list
        .map(
          (f) => `
        <div class="flag-card">
          <div class="flag-card-top">
            <div class="flag-svg-box is-sm">${svgFlag(f.code)}</div>
            <strong>${f.name}</strong>
          </div>
          <p>${f.story}</p>
        </div>`
        )
        .join("");
    };

    host.querySelectorAll("[data-flag-reg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegion = btn.dataset.flagReg;
        host.querySelectorAll("[data-flag-reg]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGallery();
      });
    });

    const sInput = host.querySelector("#flags-search-input");
    if (sInput) {
      sInput.addEventListener("input", () => {
        query = (sInput.value || "").trim().toLowerCase();
        renderGallery();
      });
    }

    renderGallery();
  }

  window.mountWorldFlagsWidget = mountWorldFlagsWidget;
})();
