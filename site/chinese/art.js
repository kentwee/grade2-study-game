// 语文森林 手绘图（12-02 小助手），和英语海岛、数学火山同一画法。
(function () {
  const K = "#2b3648", W = 3.5;
  const sv = (inner, vb = "0 0 120 120") => `<svg viewBox="${vb}" class="art-svg" aria-hidden="true">${inner}</svg>`;
  const tile = (bg, inner) => sv(`<rect x="4" y="4" width="112" height="112" rx="26" fill="${bg}"/>${inner}`);
  const st = `stroke="${K}" stroke-width="${W}" stroke-linejoin="round" stroke-linecap="round"`;
  const eyes = (x1, x2, y, r = 5) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x1 + 1}" cy="${y + 1}" r="${r / 2}" fill="${K}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x2 + 1}" cy="${y + 1}" r="${r / 2}" fill="${K}"/>`;
  const smile = (x, y, w = 8) => `<path d="M${x - w} ${y} Q${x} ${y + 8} ${x + w} ${y}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const frown = (x, y, w = 9) => `<path d="M${x - w} ${y + 5} Q${x} ${y - 4} ${x + w} ${y + 5}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const blob = (c, d) => `<path d="${d}" fill="${c}" ${st}/>`;
  const A = {
    hero: sv(`${window.G2&&G2.girl?'<ellipse cx="28" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><ellipse cx="84" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><circle cx="29" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/><circle cx="83" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/>':''}<circle cx="56" cy="48" r="24" fill="#ffe0c2" ${st}/><path d="M32 46 Q42 18 60 22 Q78 18 80 46 Q68 34 56 36 Q44 34 32 46 Z" fill="#3a2b20" stroke="${K}" stroke-width="3"/>
      <path d="M34 32 L56 18 L78 32" fill="#3d8b4f" stroke="${K}" stroke-width="3"/><circle cx="48" cy="50" r="3.5" fill="${K}"/><circle cx="65" cy="50" r="3.5" fill="${K}"/>${smile(57, 60, 7)}
      <path d="M32 104 Q36 74 56 74 Q76 74 80 104 Z" fill="#3d8b4f" ${st}/>${window.G2&&G2.girl?'<path d="M80 92 L100 52" stroke="#2b3648" stroke-width="8" stroke-linecap="round"/><path d="M80 92 L100 52" stroke="#ffd1e6" stroke-width="3.5" stroke-linecap="round"/><path d="M103 24 L108 36 L120 38 L111 46 L114 58 L103 52 L92 58 L95 46 L86 38 L98 36 Z" fill="#ff7ac0" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>':`<path d="M78 86 L104 38 L110 42 L84 90 Z" fill="#ffd23f" ${st}/>
      <rect x="74" y="80" width="16" height="6" rx="2" transform="rotate(30 82 83)" fill="#d97706" stroke="${K}" stroke-width="2.5"/>`}`),
    // 8 片林子
    pond: tile("#e3f5e0", `<ellipse cx="60" cy="80" rx="48" ry="24" fill="#6cc4ff" ${st}/><ellipse cx="40" cy="78" rx="16" ry="7" fill="#4caf50" ${st}/>
      <path d="M78 84 Q86 76 94 84 Q86 90 78 84 Z" fill="#2b3648"/><path d="M94 84 Q102 80 106 86" fill="none" stroke="${K}" stroke-width="3"/>
      <path d="M62 92 Q68 86 74 92 Q68 96 62 92 Z" fill="#2b3648"/><rect x="20" y="20" width="6" height="50" fill="#5aa13a"/><ellipse cx="23" cy="20" rx="6" ry="12" fill="#8a5a2b"/>`),
    trees: tile("#e6f5d8", `${[[30, 60], [60, 44], [90, 62]].map(([x, y]) => `<rect x="${x - 5}" y="${y + 20}" width="10" height="${96 - y - 20}" fill="#8a5a2b" ${st}/><circle cx="${x}" cy="${y}" r="22" fill="#5aa13a" ${st}/>`).join("")}`),
    rainbow: tile("#fff4e0", `${["#eb5749", "#ffb02e", "#ffd23f", "#2eaf65", "#2788db", "#7b61ff"].map((c, i) => `<path d="M${14 + i * 6} 96 A${46 - i * 6} ${46 - i * 6} 0 0 1 ${106 - i * 6} 96" fill="none" stroke="${c}" stroke-width="6"/>`).join("")}`),
    mountain: tile("#e0f0ff", `<path d="M6 104 L42 40 L60 64 L80 30 L114 104 Z" fill="#7a8fa6" ${st}/><path d="M72 44 L80 30 L88 44 Z" fill="#fff"/><circle cx="92" cy="24" r="10" fill="#ffd23f"/>
      <circle cx="40" cy="56" r="7" fill="#c98a4b" ${st}/>`),
    well: tile("#f2e6d6", `<ellipse cx="60" cy="56" rx="38" ry="12" fill="#2b3648"/><path d="M22 56 L22 100 Q60 114 98 100 L98 56" fill="#a0a8b4" ${st}/><ellipse cx="60" cy="56" rx="38" ry="12" fill="none" ${st}/>
      <circle cx="60" cy="54" r="9" fill="#4caf50" ${st}/><circle cx="56" cy="51" r="2" fill="${K}"/><circle cx="64" cy="51" r="2" fill="${K}"/><path d="M80 24 Q88 16 96 24" fill="none" ${st}/>`),
    red_star: tile("#ffe6e0", `<path d="M60 14 L73 46 L108 48 L81 70 L91 104 L60 84 L29 104 L39 70 L12 48 L47 46 Z" fill="#e8463b" ${st}/>`),
    snow: tile("#e6f3ff", `<circle cx="60" cy="80" r="26" fill="#fff" ${st}/><circle cx="60" cy="42" r="18" fill="#fff" ${st}/><circle cx="54" cy="40" r="2.5" fill="${K}"/><circle cx="66" cy="40" r="2.5" fill="${K}"/>
      <path d="M58 46 L66 48 L58 50 Z" fill="#ff8a3d"/>${[[20, 20], [100, 30], [24, 60], [96, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#9ad8ff"/>`).join("")}`),
    river: tile("#dff7f3", `<path d="M10 40 Q40 30 60 50 Q80 70 110 60 L110 90 Q80 100 60 80 Q40 60 10 70 Z" fill="#6cc4ff" ${st}/><path d="M30 20 L40 10 L50 20 Z" fill="#7a8fa6" ${st}/><path d="M26 52 Q36 48 44 54" fill="none" stroke="#fff" stroke-width="4"/>`),
    // 守林怪
    mud_boss: sv(`${blob("#8a6a4a", "M14 100 Q10 60 34 46 Q40 22 64 30 Q94 26 102 56 Q114 80 104 100 Z")}${eyes(48, 74, 64, 7)}${frown(61, 82, 11)}<circle cx="30" cy="94" r="5" fill="#6b4f36"/>`),
    leaf_boss: sv(`${blob("#c98a4b", "M60 10 Q104 30 100 70 Q94 104 60 110 Q26 104 20 70 Q16 30 60 10 Z")}<path d="M60 14 L60 106" stroke="${K}" stroke-width="3"/>${eyes(46, 74, 56, 6)}${frown(60, 74, 9)}`),
    cloud_boss: sv(`${blob("#6b7a8f", "M18 82 Q4 66 22 56 Q20 32 46 38 Q56 18 78 32 Q104 28 102 56 Q118 66 104 84 Z")}${eyes(48, 74, 58, 6)}${frown(61, 72, 9)}<path d="M40 92 L36 106 M60 92 L56 108 M80 92 L76 106" stroke="#6cc4ff" stroke-width="4" stroke-linecap="round"/>`),
    rock_boss2: sv(`${blob("#9aa3ad", "M20 104 L14 64 L36 30 L82 24 L106 56 L100 104 Z")}${eyes(48, 76, 60, 7)}${frown(62, 80, 11)}`),
    lazy_boss: sv(`${blob("#a58bd1", "M16 96 Q14 50 60 46 Q106 50 104 96 Z")}<path d="M40 64 L54 64 M66 64 L80 64" stroke="${K}" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="80" rx="8" ry="6" fill="${K}"/>
      <text x="88" y="40" font-size="18" font-weight="900" fill="${K}">z</text><text x="98" y="26" font-size="14" font-weight="900" fill="${K}">z</text>`),
    muddle_boss: sv(`${blob("#6b8f71", "M60 14 Q100 20 102 60 Q104 104 60 106 Q16 104 18 60 Q20 20 60 14 Z")}<path d="M40 52 l10 10 m0 -10 l-10 10 M70 52 l10 10 m0 -10 l-10 10" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M44 84 Q52 76 60 84 Q68 92 76 84" fill="none" stroke="${K}" stroke-width="3"/>`),
    fog_boss: sv(`${blob("#c9d4e0", "M10 80 Q4 56 28 52 Q30 26 60 30 Q92 22 98 50 Q118 56 110 80 Q100 98 60 96 Q20 100 10 80 Z")}${eyes(46, 74, 62, 6)}<ellipse cx="60" cy="80" rx="9" ry="5" fill="${K}"/>`),
    stone_boss: sv(`${blob("#8a8f99", "M14 96 Q10 56 40 40 Q70 26 96 46 Q114 66 104 96 Z")}${eyes(46, 74, 64, 7)}${frown(60, 82, 10)}<path d="M30 54 L40 60 M84 52 L92 58" stroke="${K}" stroke-width="3"/>`),
    forest_imp: sv(`${blob("#5aa13a", "M60 16 Q90 30 92 66 Q92 102 60 104 Q28 102 28 66 Q30 30 60 16 Z")}${eyes(50, 70, 62, 5)}${smile(60, 78, 6)}<path d="M60 16 Q66 4 76 8" fill="none" stroke="${K}" stroke-width="3"/>`),
    // 伙伴
    pet_frog: sv(`${blob("#6ccf6c", "M14 86 Q14 50 60 46 Q106 50 106 86 Q100 104 60 104 Q20 104 14 86 Z")}<circle cx="38" cy="44" r="14" fill="#6ccf6c" ${st}/><circle cx="82" cy="44" r="14" fill="#6ccf6c" ${st}/>${eyes(38, 82, 44, 6)}${smile(60, 74, 14)}`),
    pet_peacock: sv(`<path d="M60 70 Q8 50 18 16 Q60 4 102 16 Q112 50 60 70 Z" fill="#2eaf65" ${st}/>${[[30, 26], [50, 16], [70, 16], [90, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2788db" stroke="${K}" stroke-width="2"/>`).join("")}<ellipse cx="60" cy="86" rx="18" ry="22" fill="#2788db" ${st}/><circle cx="60" cy="58" r="12" fill="#2788db" ${st}/><circle cx="57" cy="56" r="2.5" fill="${K}"/><path d="M68 58 L76 60 L68 62 Z" fill="#ffb02e"/>`),
    pet_star: sv(`<path d="M60 14 L73 46 L108 48 L81 70 L91 104 L60 84 L29 104 L39 70 L12 48 L47 46 Z" fill="#ffd23f" ${st}/>${eyes(50, 70, 60, 5)}${smile(60, 72, 6)}`),
    pet_monkey2: sv(`<circle cx="30" cy="54" r="12" fill="#c98a4b" ${st}/><circle cx="90" cy="54" r="12" fill="#c98a4b" ${st}/><circle cx="60" cy="56" r="32" fill="#c98a4b" ${st}/><ellipse cx="60" cy="66" rx="22" ry="18" fill="#f2d2a9" ${st}/>${eyes(50, 70, 56, 4.5)}${smile(60, 72, 7)}<path d="M20 100 Q60 86 100 100" fill="none" stroke="#9ad8ff" stroke-width="6"/>`),
    pet_magpie: sv(`<ellipse cx="56" cy="70" rx="34" ry="24" fill="#2b3648" ${st}/><ellipse cx="54" cy="76" rx="20" ry="12" fill="#fff"/><circle cx="84" cy="50" r="14" fill="#2b3648" ${st}/><circle cx="88" cy="47" r="3" fill="#fff"/><path d="M96 52 L110 56 L96 58 Z" fill="#ffb02e"/><path d="M24 70 L4 60 L8 76 Z" fill="#2788db" ${st}/>`),
    pet_flower: sv(`${[0, 72, 144, 216, 288].map(a => `<ellipse cx="60" cy="34" rx="14" ry="22" fill="#eb5749" ${st} transform="rotate(${a} 60 60)"/>`).join("")}<circle cx="60" cy="60" r="16" fill="#ffd23f" ${st}/>${eyes(54, 66, 58, 3)}${smile(60, 66, 4)}`),
    pet_snow: sv(`<circle cx="60" cy="84" r="28" fill="#fff" ${st}/><circle cx="60" cy="42" r="22" fill="#fff" ${st}/><circle cx="52" cy="40" r="3" fill="${K}"/><circle cx="68" cy="40" r="3" fill="${K}"/><path d="M58 46 L72 49 L58 52 Z" fill="#ff8a3d" ${st}/>${smile(60, 54, 6)}<path d="M40 64 L80 64" stroke="#eb5749" stroke-width="7" stroke-linecap="round"/>`),
    pet_hedgehog: sv(`<path d="M14 86 L20 56 L30 70 L36 40 L48 62 L56 34 L64 60 L76 36 L82 62 L96 48 L96 86 Z" fill="#8a5a2b" ${st}/><ellipse cx="62" cy="84" rx="40" ry="20" fill="#d99a5b" ${st}/><circle cx="96" cy="80" r="4" fill="${K}"/><circle cx="104" cy="84" r="4" fill="#2b3648"/><circle cx="40" cy="100" r="9" fill="#eb5749" ${st}/>`),
    fruit: c => sv(`<circle cx="60" cy="64" r="44" fill="${c}" ${st}/><path d="M60 20 Q64 6 76 6" fill="none" ${st}/><path d="M64 14 Q80 4 90 14 Q78 22 64 14" fill="#4caf50" ${st}/><ellipse cx="42" cy="46" rx="9" ry="13" fill="#fff" opacity=".45"/>`),
    tree_big: sv(`<rect x="50" y="80" width="20" height="38" fill="#8a5a2b" ${st}/><circle cx="60" cy="54" r="50" fill="#4caf50" ${st}/>`, "0 0 120 120"),
    scroll: sv(`<rect x="16" y="14" width="88" height="92" rx="8" fill="#fff6dc" ${st}/><rect x="10" y="8" width="100" height="12" rx="6" fill="#c98a4b" ${st}/><rect x="10" y="100" width="100" height="12" rx="6" fill="#c98a4b" ${st}/>`),
  };
  window.getArt = function (k) { if (typeof A[k] === "function") return A[k]("#ffb02e"); return A[k] || A.forest_imp; };
  window.ART = A;
})();
