// 数学火山 手绘图（12-02 小助手）。和英语海岛同一画法：粗描边 #2b3648、平涂、圆角底。
(function () {
  const K = "#2b3648", W = 3.5;
  const sv = (inner, vb = "0 0 120 120") => `<svg viewBox="${vb}" class="art-svg" aria-hidden="true">${inner}</svg>`;
  const tile = (bg, inner) => sv(`<rect x="4" y="4" width="112" height="112" rx="26" fill="${bg}"/>${inner}`);
  const eyes = (x1, x2, y, r = 5) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x1 + 1}" cy="${y + 1}" r="${r / 2}" fill="${K}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x2 + 1}" cy="${y + 1}" r="${r / 2}" fill="${K}"/>`;
  const smile = (x, y, w = 10) => `<path d="M${x - w} ${y} Q${x} ${y + 8} ${x + w} ${y}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const frown = (x, y, w = 10) => `<path d="M${x - w} ${y + 5} Q${x} ${y - 4} ${x + w} ${y + 5}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const st = `stroke="${K}" stroke-width="${W}" stroke-linejoin="round" stroke-linecap="round"`;

  const A = {
    hero: sv(`${window.G2&&G2.girl?'<ellipse cx="28" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><ellipse cx="84" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><circle cx="29" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/><circle cx="83" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/>':''}<circle cx="56" cy="48" r="24" fill="#ffe0c2" ${st}/>
      <path d="M32 46 Q42 18 60 22 Q78 18 80 46 Q68 34 56 36 Q44 34 32 46 Z" fill="#3a2b20" stroke="${K}" stroke-width="3"/>
      <path d="M34 32 L56 18 L78 32" fill="#e0572a" stroke="${K}" stroke-width="3"/>
      <circle cx="48" cy="50" r="3.5" fill="${K}"/><circle cx="65" cy="50" r="3.5" fill="${K}"/>${smile(57, 60, 7)}
      <path d="M32 104 Q36 74 56 74 Q76 74 80 104 Z" fill="#e0572a" ${st}/>
      ${window.G2&&G2.girl?'<path d="M80 92 L100 52" stroke="#2b3648" stroke-width="8" stroke-linecap="round"/><path d="M80 92 L100 52" stroke="#ffd1e6" stroke-width="3.5" stroke-linecap="round"/><path d="M103 24 L108 36 L120 38 L111 46 L114 58 L103 52 L92 58 L95 46 L86 38 L98 36 Z" fill="#ff7ac0" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>':`<path d="M78 86 L104 38 L110 42 L84 90 Z" fill="#ffd23f" ${st}/>
      <rect x="74" y="80" width="16" height="6" rx="2" transform="rotate(30 82 83)" fill="#d97706" stroke="${K}" stroke-width="2.5"/>`}`),
    volcano: tile("#ffe3cf", `<path d="M14 104 L46 40 L74 40 L106 104 Z" fill="#8a4a2b" ${st}/><path d="M46 40 L54 56 L60 46 L66 58 L74 40 Z" fill="#ff7a2e" ${st}/>
      <path d="M52 34 Q48 20 58 14 Q56 24 64 22 Q62 30 68 34" fill="#ffb02e" ${st}/>`),
    // ---- 8 个营地 ----
    bridge: tile("#ffe3cf", `<rect x="10" y="80" width="100" height="26" rx="6" fill="#ff7a2e" ${st}/><path d="M18 88 Q30 82 40 90 Q52 96 64 88 Q78 80 92 90" fill="none" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 66 Q60 36 106 66" fill="none" ${st}/><rect x="14" y="62" width="92" height="10" rx="4" fill="#b07a4a" ${st}/>
      ${[24, 40, 56, 72, 88].map(x => `<rect x="${x}" y="50" width="12" height="12" rx="3" fill="#f3b35a" stroke="${K}" stroke-width="2.5"/>`).join("")}
      <text x="60" y="40" font-size="18" font-weight="900" text-anchor="middle" fill="${K}">26+19</text>`),
    ruler_cliff: tile("#fff0cf", `<path d="M10 108 L10 60 L50 40 L70 56 L110 30 L110 108 Z" fill="#c98a4b" ${st}/>
      <rect x="18" y="20" width="84" height="22" rx="4" fill="#ffd23f" ${st} transform="rotate(-8 60 31)"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${26 + i * 10}" y1="${18 + 0}" x2="${26 + i * 10}" y2="${28 - (i % 2) * 4}" stroke="${K}" stroke-width="2.5" transform="rotate(-8 60 31)"/>`).join("")}`),
    dot_cave: tile("#ffe0d6", `<path d="M10 108 Q10 24 60 20 Q110 24 110 108 Z" fill="#6b3a2e" ${st}/><path d="M30 108 Q30 50 60 48 Q90 50 90 108 Z" fill="#2b1a16"/>
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${42 + c * 12}" cy="${66 + r * 12}" r="4.5" fill="#ffb02e"/>`).join("")).join("")}`),
    spring: tile("#dff0ff", `<ellipse cx="60" cy="92" rx="46" ry="14" fill="#5cb8ff" ${st}/><path d="M60 92 Q52 60 60 30 Q68 60 60 92" fill="#9ad8ff" ${st}/>
      <circle cx="40" cy="44" r="6" fill="#9ad8ff" ${st}/><circle cx="82" cy="40" r="5" fill="#9ad8ff" ${st}/><text x="60" y="114" font-size="13" font-weight="900" text-anchor="middle" fill="${K}">二五一十</text>`),
    orchard: tile("#e3f5e0", `<rect x="26" y="66" width="12" height="38" fill="#8a5a2b" ${st}/><circle cx="32" cy="52" r="22" fill="#4caf50" ${st}/>
      <rect x="78" y="70" width="12" height="34" fill="#8a5a2b" ${st}/><circle cx="84" cy="56" r="20" fill="#4caf50" ${st}/>
      ${[[24, 46], [40, 54], [30, 62], [78, 50], [90, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ff7a6b" stroke="${K}" stroke-width="2.5"/>`).join("")}`),
    valley: tile("#ece6ff", `<path d="M6 108 L6 40 L34 60 L34 108 Z M114 108 L114 36 L86 58 L86 108 Z" fill="#9c88ff" ${st}/>
      <rect x="40" y="70" width="28" height="16" rx="5" fill="#eb5749" ${st}/><circle cx="46" cy="88" r="4" fill="${K}"/><circle cx="62" cy="88" r="4" fill="${K}"/>
      <rect x="70" y="44" width="14" height="36" rx="5" fill="#2788db" ${st}/><path d="M94 76 L106 76 M100 70 L106 76 L100 82" fill="none" ${st}/>`),
    journey_cave: tile("#fff0d6", `<path d="M10 108 Q14 30 60 26 Q106 30 110 108 Z" fill="#a0704a" ${st}/><path d="M38 108 Q38 66 60 64 Q82 66 82 108 Z" fill="#3a2414"/>
      <path d="M30 24 Q40 8 56 18 Q64 4 80 14 Q96 10 94 26 Z" fill="#fff" ${st}/><text x="60" y="56" font-size="14" font-weight="900" text-anchor="middle" fill="#ffd23f">9×9=81</text>`),
    summit: tile("#ffe3cf", `<path d="M8 108 L60 26 L112 108 Z" fill="#7a3b24" ${st}/><path d="M48 46 L60 26 L72 46 L64 42 L60 50 L56 42 Z" fill="#ff7a2e" ${st}/>
      <path d="M58 22 L58 6 L76 12 L58 18" fill="#ffd23f" ${st}/>`),
    // ---- 守关怪 ----
    rock_boss: sv(`<path d="M24 100 L18 60 L36 30 L80 24 L104 50 L100 100 Z" fill="#8a5a3b" ${st}/><path d="M30 64 L44 58 M76 40 L90 50 M60 90 L70 80" stroke="#ff7a2e" stroke-width="4" stroke-linecap="round"/>${eyes(48, 76, 58, 7)}${frown(62, 80, 12)}`, "0 0 120 120"),
    ruler_boss: sv(`<rect x="22" y="40" width="80" height="34" rx="6" fill="#ffd23f" ${st} transform="rotate(-14 62 57)"/>${eyes(50, 76, 52, 7)}${frown(64, 70, 10)}
      <path d="M30 86 L22 108 M90 76 L100 104" ${st}/>`),
    bat_boss: sv(`<path d="M60 50 Q30 20 8 40 Q22 50 18 64 Q34 56 44 70 Z M60 50 Q90 20 112 40 Q98 50 102 64 Q86 56 76 70 Z" fill="#6b4ca8" ${st}/><ellipse cx="60" cy="64" rx="22" ry="24" fill="#8a6bd1" ${st}/>${eyes(52, 68, 58, 5)}<path d="M52 74 L56 80 L60 74 L64 80 L68 74" fill="none" stroke="${K}" stroke-width="3"/>`),
    parrot_boss: sv(`<ellipse cx="60" cy="68" rx="30" ry="36" fill="#2eaf65" ${st}/><path d="M60 40 Q86 40 84 58 L70 56 Z" fill="#ffb02e" ${st}/><circle cx="54" cy="50" r="6" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="55" cy="51" r="3" fill="${K}"/>
      <path d="M40 30 Q46 14 56 32 Q60 16 68 32" fill="#eb5749" ${st}/><text x="92" y="36" font-size="22" font-weight="900" fill="#eb5749">?</text>`),
    bear_boss: sv(`<circle cx="34" cy="34" r="12" fill="#a0704a" ${st}/><circle cx="86" cy="34" r="12" fill="#a0704a" ${st}/><circle cx="60" cy="62" r="38" fill="#a0704a" ${st}/>
      <ellipse cx="60" cy="76" rx="16" ry="12" fill="#e8c9a0" ${st}/>${eyes(46, 72, 54, 6)}<circle cx="60" cy="72" r="4" fill="${K}"/><circle cx="100" cy="92" r="11" fill="#ff7a6b" ${st}/>`),
    truck_boss: sv(`<rect x="10" y="40" width="70" height="46" rx="6" fill="#2788db" ${st}/><path d="M80 52 L100 52 L112 68 L112 86 L80 86 Z" fill="#6cb9ff" ${st}/>
      <circle cx="32" cy="92" r="11" fill="${K}"/><circle cx="92" cy="92" r="11" fill="${K}"/>${eyes(30, 56, 60, 6)}${frown(44, 72, 9)}`),
    demon_boss: sv(`<path d="M30 44 L22 16 L44 36 M90 44 L98 16 L76 36" fill="#7b61ff" ${st}/><ellipse cx="60" cy="66" rx="38" ry="40" fill="#7b61ff" ${st}/>${eyes(46, 74, 56, 7)}
      <path d="M44 82 L50 76 L56 82 L62 76 L68 82 L74 76" fill="none" stroke="${K}" stroke-width="3"/><text x="60" y="104" font-size="16" font-weight="900" text-anchor="middle" fill="#ffd23f">81</text>`),
    dragon_boss: sv(`<polygon points="44,36 32,14 54,28" fill="#ffd23f" ${st}/><polygon points="96,36 108,14 86,28" fill="#ffd23f" ${st}/>
      <ellipse cx="70" cy="64" rx="34" ry="30" fill="#e85d4a" stroke="${K}" stroke-width="4"/><ellipse cx="70" cy="74" rx="22" ry="16" fill="#ffd97a" stroke="${K}" stroke-width="3"/>
      ${eyes(56, 84, 52, 6)}<circle cx="62" cy="72" r="3" fill="${K}"/><circle cx="78" cy="72" r="3" fill="${K}"/>
      <path d="M100 76 Q118 70 120 86 Q112 82 104 90" fill="#ff7a2e" ${st}/>`, "0 0 140 120"),
    lava_imp: sv(`<path d="M60 18 Q84 40 88 70 Q90 100 60 104 Q30 100 32 70 Q36 40 60 18 Z" fill="#ff7a2e" ${st}/><path d="M60 40 Q72 56 72 74 Q70 90 60 92 Q50 90 48 74 Q48 56 60 40 Z" fill="#ffd23f"/>${eyes(50, 70, 66, 5)}${smile(60, 80, 6)}`),
    // ---- 伙伴 ----
    pet_flame: sv(`<path d="M60 14 Q92 46 90 76 Q88 104 60 106 Q32 104 30 76 Q30 50 46 36 Q46 54 56 56 Q50 34 60 14 Z" fill="#ff8a3d" ${st}/><path d="M60 52 Q76 68 74 84 Q72 98 60 98 Q48 98 46 84 Q46 70 60 52 Z" fill="#ffe078"/>${eyes(52, 68, 78, 4.5)}${smile(60, 88, 5)}`),
    pet_inch: sv(`<path d="M16 86 Q30 50 46 86 Q60 50 74 86 Q88 50 100 80" fill="none" stroke="#6ccf6c" stroke-width="18" stroke-linecap="round"/><path d="M16 86 Q30 50 46 86 Q60 50 74 86 Q88 50 100 80" fill="none" stroke="${K}" stroke-width="3" stroke-dasharray="2 10"/>
      <circle cx="102" cy="74" r="13" fill="#6ccf6c" ${st}/><circle cx="104" cy="70" r="3" fill="${K}"/>`),
    pet_turtle: sv(`<ellipse cx="60" cy="70" rx="40" ry="28" fill="#4caf50" ${st}/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${38 + c * 14}" cy="${58 + r * 11}" r="4" fill="#ffd23f"/>`).join("")).join("")}
      <circle cx="104" cy="62" r="11" fill="#9be07a" ${st}/><circle cx="107" cy="59" r="2.5" fill="${K}"/><rect x="30" y="92" width="12" height="12" rx="5" fill="#9be07a" ${st}/><rect x="76" y="92" width="12" height="12" rx="5" fill="#9be07a" ${st}/>`),
    pet_drop: sv(`<path d="M60 12 Q96 58 92 80 Q86 106 60 106 Q34 106 28 80 Q24 58 60 12 Z" fill="#6cc4ff" ${st}/>${eyes(50, 70, 72, 5)}${smile(60, 86, 7)}<circle cx="44" cy="54" r="6" fill="#fff" opacity=".7"/>`),
    pet_monkey: sv(`<circle cx="30" cy="54" r="12" fill="#c98a4b" ${st}/><circle cx="90" cy="54" r="12" fill="#c98a4b" ${st}/><circle cx="60" cy="56" r="32" fill="#c98a4b" ${st}/>
      <ellipse cx="60" cy="66" rx="22" ry="18" fill="#f2d2a9" ${st}/>${eyes(50, 70, 56, 4.5)}${smile(60, 72, 7)}<circle cx="96" cy="96" r="12" fill="#ff9a8b" ${st}/>`),
    pet_butterfly: sv(`<path d="M58 60 Q20 14 14 50 Q12 72 58 64 Q18 82 30 104 Q48 110 58 68 Z" fill="#ff6fa8" ${st}/><path d="M62 60 Q100 14 106 50 Q108 72 62 64 Q102 82 90 104 Q72 110 62 68 Z" fill="#ff6fa8" ${st}/>
      <rect x="55" y="40" width="10" height="56" rx="5" fill="${K}"/><circle cx="34" cy="48" r="6" fill="#ffd23f"/><circle cx="86" cy="48" r="6" fill="#ffd23f"/>`),
    pet_cloud: sv(`<path d="M20 80 Q8 64 26 58 Q26 36 50 42 Q60 24 78 38 Q100 34 98 58 Q114 66 102 82 Z" fill="#fff" ${st}/>${eyes(50, 72, 62, 5)}${smile(61, 72, 7)}<path d="M100 86 Q112 96 104 106" fill="none" stroke="${K}" stroke-width="3"/>`),
    pet_dragon: sv(`<ellipse cx="60" cy="70" rx="30" ry="28" fill="#ff8a6b" ${st}/><ellipse cx="60" cy="80" rx="18" ry="12" fill="#ffd97a" ${st}/><polygon points="40,46 34,26 50,40" fill="#ffd23f" ${st}/><polygon points="80,46 86,26 70,40" fill="#ffd23f" ${st}/>${eyes(50, 70, 62, 5)}${smile(60, 76, 6)}`),
    // ---- 题目里的东西 ----
    stone: sv(`<path d="M20 70 Q16 40 42 30 Q72 22 92 40 Q106 60 92 82 Q70 98 40 92 Q22 86 20 70 Z" fill="#ff8a3d" ${st}/><path d="M40 50 Q50 42 62 46" fill="none" stroke="#ffe078" stroke-width="5" stroke-linecap="round"/>`),
    peach: sv(`<path d="M60 30 Q96 30 96 66 Q96 100 60 104 Q24 100 24 66 Q24 30 60 30 Z" fill="#ffa8a0" ${st}/><path d="M60 34 Q52 62 60 100" fill="none" stroke="#e8746b" stroke-width="3"/><path d="M60 30 Q72 12 88 18 Q78 32 60 30" fill="#4caf50" ${st}/>`),
    carrot: sv(`<path d="M40 40 L84 40 L62 110 Z" fill="#ff8a3d" ${st}/><path d="M50 40 Q40 14 56 22 Q60 6 66 22 Q82 14 72 40" fill="#4caf50" ${st}/><path d="M52 58 L64 58 M56 76 L66 76" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`),
    bone: sv(`<rect x="30" y="50" width="60" height="20" rx="8" fill="#fff6e0" ${st}/><circle cx="28" cy="50" r="11" fill="#fff6e0" ${st}/><circle cx="28" cy="72" r="11" fill="#fff6e0" ${st}/><circle cx="92" cy="50" r="11" fill="#fff6e0" ${st}/><circle cx="92" cy="72" r="11" fill="#fff6e0" ${st}/><rect x="30" y="52" width="60" height="16" fill="#fff6e0"/>`),
    apple: sv(`<path d="M60 38 Q30 22 22 54 Q18 92 46 104 Q60 98 74 104 Q102 92 98 54 Q90 22 60 38 Z" fill="#eb5749" ${st}/><path d="M60 38 L62 18" ${st}/><path d="M62 24 Q78 10 90 20 Q78 32 62 24" fill="#4caf50" ${st}/><ellipse cx="42" cy="56" rx="6" ry="10" fill="#fff" opacity=".5"/>`),
    monkey: null, goose: sv(`<ellipse cx="60" cy="80" rx="36" ry="22" fill="#fff" ${st}/><path d="M76 74 Q86 30 70 24 Q58 22 60 36 Q70 40 68 70" fill="#fff" ${st}/><path d="M60 34 L46 38 L60 42 Z" fill="#ffb02e" ${st}/><circle cx="66" cy="32" r="3" fill="${K}"/>`),
    squirrel: sv(`<path d="M80 100 Q120 80 100 40 Q90 20 74 40 Q96 60 78 90" fill="#c98a4b" ${st}/><ellipse cx="54" cy="80" rx="24" ry="22" fill="#d99a5b" ${st}/><circle cx="48" cy="48" r="18" fill="#d99a5b" ${st}/><path d="M38 34 L36 20 L46 30" fill="#d99a5b" ${st}/><circle cx="44" cy="46" r="3" fill="${K}"/>`),
    chick: sv(`<circle cx="60" cy="68" r="34" fill="#ffd23f" ${st}/><circle cx="50" cy="60" r="4" fill="${K}"/><circle cx="72" cy="60" r="4" fill="${K}"/><path d="M56 70 L62 78 L68 70 Z" fill="#ff8a3d" ${st}/><path d="M56 34 Q60 22 66 34" fill="none" ${st}/>`),
    peacock: sv(`<path d="M60 70 Q10 50 20 20 Q60 10 100 20 Q110 50 60 70 Z" fill="#2eaf65" ${st}/>${[[30, 30], [50, 22], [70, 22], [90, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#2788db" stroke="${K}" stroke-width="2"/>`).join("")}<ellipse cx="60" cy="84" rx="16" ry="22" fill="#2788db" ${st}/><circle cx="60" cy="58" r="10" fill="#2788db" ${st}/><circle cx="58" cy="56" r="2.5" fill="${K}"/>`),
    bird: sv(`<ellipse cx="58" cy="68" rx="34" ry="26" fill="#6cb9ff" ${st}/><path d="M50 64 Q60 48 76 62" fill="#2788db" ${st}/><circle cx="80" cy="56" r="4" fill="${K}"/><path d="M90 60 L104 64 L90 68 Z" fill="#ffb02e" ${st}/>`),
    rabbit: sv(`<path d="M44 46 Q34 6 48 8 Q56 12 54 46 M66 46 Q66 8 76 8 Q88 10 76 48" fill="#fff" ${st}/><circle cx="60" cy="72" r="32" fill="#fff" ${st}/><circle cx="50" cy="66" r="4" fill="${K}"/><circle cx="70" cy="66" r="4" fill="${K}"/><circle cx="60" cy="78" r="4" fill="#ff8a9b"/>`),
    cat: sv(`<path d="M30 46 L34 16 L54 36 M90 46 L86 16 L66 36" fill="#ffb02e" ${st}/><circle cx="60" cy="68" r="36" fill="#ffb02e" ${st}/><circle cx="48" cy="62" r="4" fill="${K}"/><circle cx="72" cy="62" r="4" fill="${K}"/><path d="M54 76 Q60 82 66 76" fill="none" stroke="${K}" stroke-width="3"/>`),
    bear: sv(`<circle cx="34" cy="36" r="13" fill="#c98a4b" ${st}/><circle cx="86" cy="36" r="13" fill="#c98a4b" ${st}/><circle cx="60" cy="66" r="38" fill="#c98a4b" ${st}/><ellipse cx="60" cy="78" rx="16" ry="12" fill="#f2d2a9"/>${eyes(46, 74, 58, 4)}<circle cx="60" cy="74" r="4" fill="${K}"/>`),
    ball: sv(`<circle cx="60" cy="62" r="40" fill="#2788db" ${st}/><path d="M22 62 Q60 40 98 62 M60 22 Q40 62 60 102" fill="none" stroke="#fff" stroke-width="6"/>`),
    candy: sv(`<circle cx="60" cy="46" r="30" fill="#ff6fa8" ${st}/><path d="M60 46 m-18 0 a18 18 0 1 1 18 18 a10 10 0 1 1 -10 -10" fill="none" stroke="#fff" stroke-width="5"/><rect x="56" y="76" width="8" height="38" rx="3" fill="#fff" ${st}/>`),
    car: sv(`<path d="M14 76 L24 52 Q28 44 40 44 L76 44 Q88 44 94 56 L106 66 L106 82 L14 82 Z" fill="#eb5749" ${st}/><path d="M34 52 L42 46 L72 46 L80 58 L34 58 Z" fill="#cfe9ff" ${st}/><circle cx="36" cy="84" r="11" fill="${K}"/><circle cx="86" cy="84" r="11" fill="${K}"/>`),
    pencil: sv(`<path d="M10 50 L90 50 L112 60 L90 70 L10 70 Z" fill="#ffd23f" ${st}/><path d="M90 50 L112 60 L90 70 Z" fill="#f2d2a9" ${st}/><path d="M104 57 L112 60 L104 63 Z" fill="${K}"/><rect x="4" y="50" width="12" height="20" rx="3" fill="#ff8a9b" ${st}/>`),
    eraser: sv(`<rect x="22" y="40" width="76" height="40" rx="10" fill="#ff9ab2" ${st}/><rect x="22" y="40" width="30" height="40" rx="10" fill="#6cb9ff" ${st}/>`),
    crayon: sv(`<path d="M10 52 L84 52 L108 60 L84 68 L10 68 Z" fill="#2eaf65" ${st}/><rect x="26" y="52" width="40" height="16" fill="#fff" opacity=".6"/>`),
    clip: sv(`<path d="M30 60 L30 44 Q30 30 44 30 L86 30 Q100 30 100 44 L100 76 Q100 88 88 88 L48 88 Q38 88 38 78 L38 52 Q38 44 46 44 L84 44 Q90 44 90 52 L90 72" fill="none" stroke="#8aa0b8" stroke-width="7" stroke-linecap="round"/>`),
    chalk: sv(`<rect x="10" y="48" width="100" height="24" rx="10" fill="#fff" ${st}/>`),
    key: sv(`<circle cx="30" cy="60" r="20" fill="#ffd23f" ${st}/><circle cx="30" cy="60" r="7" fill="#fff" ${st}/><path d="M50 54 L108 54 L108 66 L98 66 L98 76 L88 76 L88 66 L50 66 Z" fill="#ffd23f" ${st}/>`),
    leaf: sv(`<path d="M10 60 Q40 20 110 60 Q40 100 10 60 Z" fill="#4caf50" ${st}/><path d="M14 60 L104 60" stroke="${K}" stroke-width="3"/>`),
    balloon: c => sv(`<ellipse cx="60" cy="50" rx="36" ry="42" fill="${c}" ${st}/><path d="M56 92 L64 92 L60 100 Z" fill="${c}" ${st}/><path d="M60 100 Q52 110 62 118" fill="none" stroke="${K}" stroke-width="2"/><ellipse cx="44" cy="34" rx="8" ry="12" fill="#fff" opacity=".45"/>`),
    basket: sv(`<path d="M14 50 L106 50 L94 104 L26 104 Z" fill="#d99a5b" ${st}/><path d="M30 50 Q60 0 90 50" fill="none" ${st}/><path d="M22 70 L98 70 M26 88 L94 88" stroke="${K}" stroke-width="3"/>`),
    plate: sv(`<ellipse cx="60" cy="70" rx="50" ry="18" fill="#fff" ${st}/><ellipse cx="60" cy="66" rx="34" ry="10" fill="#f5efe1"/>`),
    bridge_scene: null,
    // 剪纸：完整图形（打开后的样子）
    f_heart: sv(`<path d="M60 100 Q10 66 18 40 Q28 14 60 36 Q92 14 102 40 Q110 66 60 100 Z" fill="#ff6fa8" ${st}/>`),
    f_tree: sv(`<path d="M60 10 L96 60 L76 60 L100 92 L20 92 L44 60 L24 60 Z" fill="#4caf50" ${st}/><rect x="52" y="92" width="16" height="18" fill="#8a5a2b" ${st}/>`),
    f_butterfly: sv(`<path d="M58 60 Q20 14 14 50 Q12 72 58 64 Q18 82 30 104 Q48 110 58 68 Z M62 60 Q100 14 106 50 Q108 72 62 64 Q102 82 90 104 Q72 110 62 68 Z" fill="#ffb02e" ${st}/><rect x="55" y="40" width="10" height="56" rx="5" fill="${K}"/>`),
    f_house: sv(`<path d="M60 14 L106 54 L94 54 L94 106 L26 106 L26 54 L14 54 Z" fill="#6cb9ff" ${st}/><rect x="50" y="74" width="20" height="32" fill="#fff" ${st}/>`),
    f_cup: sv(`<path d="M30 16 L90 16 L86 56 Q60 76 34 56 Z" fill="#ffd23f" ${st}/><path d="M30 24 Q8 26 16 44 Q22 54 34 52 M90 24 Q112 26 104 44 Q98 54 86 52" fill="none" ${st}/><rect x="54" y="66" width="12" height="20" fill="#ffd23f" ${st}/><rect x="36" y="86" width="48" height="16" rx="4" fill="#ffd23f" ${st}/>`),
    f_star: sv(`<path d="M60 10 L73 44 L110 46 L81 68 L91 104 L60 84 L29 104 L39 68 L10 46 L47 44 Z" fill="#ffd23f" ${st}/>`),
    fold_paper: sv(`<rect x="14" y="10" width="92" height="100" rx="6" fill="#fff" ${st}/><line x1="60" y1="10" x2="60" y2="110" stroke="#2788db" stroke-width="3" stroke-dasharray="6 5"/>`),
    // 人民币
    m_10: sv(`<rect x="4" y="30" width="112" height="60" rx="8" fill="#b4a0e0" ${st}/><text x="60" y="70" font-size="30" font-weight="900" text-anchor="middle" fill="${K}">10元</text>`),
    m_5: sv(`<rect x="4" y="30" width="112" height="60" rx="8" fill="#c99be0" ${st}/><text x="60" y="70" font-size="30" font-weight="900" text-anchor="middle" fill="${K}">5元</text>`),
    m_1: sv(`<circle cx="60" cy="60" r="42" fill="#d8dde6" ${st}/><circle cx="60" cy="60" r="32" fill="none" stroke="${K}" stroke-width="2"/><text x="60" y="70" font-size="26" font-weight="900" text-anchor="middle" fill="${K}">1元</text>`),
    m_05: sv(`<circle cx="60" cy="60" r="34" fill="#f2c94c" ${st}/><text x="60" y="70" font-size="24" font-weight="900" text-anchor="middle" fill="${K}">5角</text>`),
    m_01: sv(`<circle cx="60" cy="60" r="28" fill="#e6e9ef" ${st}/><text x="60" y="69" font-size="22" font-weight="900" text-anchor="middle" fill="${K}">1角</text>`),
  };
  // 半边图形（对折后看到的那一半）：用完整图形右半边裁出来
  ["heart", "tree", "butterfly", "house", "cup", "star"].forEach(k => {
    const inner = A["f_" + k].replace(/^<svg[^>]*>|<\/svg>$/g, "");
    A["h_" + k] = sv(`<defs><clipPath id="cp_${k}"><rect x="60" y="0" width="60" height="120"/></clipPath></defs><rect x="60" y="6" width="54" height="108" rx="4" fill="#fff" stroke="#c9b78e" stroke-width="2"/><g clip-path="url(#cp_${k})">${inner}</g><line x1="60" y1="4" x2="60" y2="116" stroke="#2788db" stroke-width="4" stroke-dasharray="6 5"/>`);
  });
  A.monkey = A.pet_monkey;
  window.getArt = function (k) { if (typeof A[k] === "function") return A[k]("#ff8a6b"); return A[k] || A.stone; };
  window.ART = A;
})();
