// Hand-crafted storybook vector art library for English Island (Units 1-5)
(function () {
  const wrap = (inner, bg = "#eef7ff") =>
    `<svg viewBox="0 0 120 120" class="art-svg" aria-hidden="true"><rect x="4" y="4" width="112" height="112" rx="24" fill="${bg}"/>${inner}</svg>`;

  const paintBucket = (hex, stroke = "#2b3648") => wrap(`
    <ellipse cx="60" cy="96" rx="34" ry="8" fill="#0001"/>
    <path d="M34 46 L40 90 Q60 98 80 90 L86 46 Z" fill="#f7f9fc" stroke="${stroke}" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="60" cy="46" rx="26" ry="9" fill="${hex}" stroke="${stroke}" stroke-width="3.5"/>
    <path d="M36 48 Q45 72 52 54 Q58 80 68 58 Q76 74 84 48 Z" fill="${hex}"/>
    <path d="M34 44 C34 22 86 22 86 44" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="92" cy="76" r="7" fill="${hex}" stroke="${stroke}" stroke-width="2.5"/>
    <circle cx="28" cy="78" r="5" fill="${hex}" stroke="${stroke}" stroke-width="2.5"/>
  `, "#f7f4ec");

  const shopArt = (awning, wall, badgeInner) => wrap(`
    <rect x="20" y="52" width="80" height="50" rx="8" fill="${wall}" stroke="#2b3648" stroke-width="3.5"/>
    <path d="M14 52 L22 30 L98 30 L106 52 Z" fill="${awning}" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M32 30 L28 52 M50 30 L49 52 M70 30 L71 52 M88 30 L92 52" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <rect x="30" y="64" width="32" height="38" rx="4" fill="#d9f2ff" stroke="#2b3648" stroke-width="3"/>
    <rect x="70" y="68" width="20" height="34" rx="4" fill="#8b5a2b" stroke="#2b3648" stroke-width="3"/>
    <circle cx="85" cy="85" r="2.5" fill="#ffd15c"/>
    <circle cx="46" cy="82" r="14" fill="#fff"/>
    ${badgeInner}
  `, "#eef6ff");

  const person = (hair, skin, shirt, opts = {}) => wrap(`
    <path d="M28 106 Q32 76 60 76 Q88 76 92 106 Z" fill="${shirt}" stroke="#2b3648" stroke-width="3.5"/>
    <circle cx="60" cy="52" r="26" fill="${skin}" stroke="#2b3648" stroke-width="3.5"/>
    ${opts.hairBack || ""}
    ${opts.hairTop || `<path d="M34 48 Q38 22 60 22 Q82 22 86 48 Q74 36 60 36 Q46 36 34 48 Z" fill="${hair}" stroke="#2b3648" stroke-width="3"/>`}
    <circle cx="50" cy="53" r="3.5" fill="#2b3648"/>
    <circle cx="70" cy="53" r="3.5" fill="#2b3648"/>
    <circle cx="43" cy="60" r="4" fill="#ff9e9e" opacity=".6"/>
    <circle cx="77" cy="60" r="4" fill="#ff9e9e" opacity=".6"/>
    ${opts.glasses ? `<circle cx="50" cy="53" r="8" fill="none" stroke="#2b3648" stroke-width="2.5"/><circle cx="70" cy="53" r="8" fill="none" stroke="#2b3648" stroke-width="2.5"/><line x1="58" y1="53" x2="62" y2="53" stroke="#2b3648" stroke-width="2.5"/>` : ""}
    ${opts.beard ? `<path d="M46 66 Q60 76 74 66" fill="none" stroke="${hair}" stroke-width="5" stroke-linecap="round"/>` : ""}
    <path d="M52 63 Q60 70 68 63" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
  `, opts.bg || "#fff5e8");

  const ART = {
    // Unit 1: Senses & Forest
    see: wrap(`
      <path d="M16 60 Q60 22 104 60 Q60 98 16 60 Z" fill="#fff" stroke="#2b3648" stroke-width="4"/>
      <circle cx="60" cy="60" r="19" fill="#2f8fd8" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="9" fill="#1b2638"/>
      <circle cx="53" cy="53" r="4.5" fill="#fff"/>
      <path d="M36 32 L30 22 M60 24 L60 14 M84 32 L90 22" stroke="#f5b73b" stroke-width="4" stroke-linecap="round"/>
    `, "#e8f6ff"),
    hear: wrap(`
      <path d="M48 34 C30 34 26 56 36 74 C42 86 52 94 60 88 C66 84 62 74 56 72 C50 70 46 62 50 54 C54 46 64 48 64 56" fill="#ffd4b0" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>
      <path d="M74 44 Q86 60 74 76" fill="none" stroke="#2f8fd8" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M86 34 Q104 60 86 86" fill="none" stroke="#5cc0ff" stroke-width="4.5" stroke-linecap="round"/>
    `, "#edf7ff"),
    smell: wrap(`
      <path d="M48 34 Q42 68 38 78 Q48 86 62 82 Q68 80 66 72" fill="#ffd4b0" stroke="#2b3648" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M72 72 Q84 62 78 48 Q72 36 86 26" fill="none" stroke="#ff7ca3" stroke-width="4" stroke-linecap="round"/>
      <path d="M88 78 Q100 66 94 52 Q88 40 100 32" fill="none" stroke="#62c985" stroke-width="4" stroke-linecap="round"/>
    `, "#fff0f5"),
    taste: wrap(`
      <path d="M26 52 Q60 36 94 52 Q92 78 60 80 Q28 78 26 52 Z" fill="#b3293f" stroke="#2b3648" stroke-width="4"/>
      <path d="M44 64 Q60 60 76 64 L74 88 Q60 102 46 88 Z" fill="#ff7494" stroke="#2b3648" stroke-width="3.5"/>
      <line x1="60" y1="64" x2="60" y2="84" stroke="#d84d6e" stroke-width="3" stroke-linecap="round"/>
    `, "#fff2f2"),
    feel: wrap(`
      <path d="M36 66 L36 34 A6 6 0 0 1 48 34 L48 52 L48 26 A6 6 0 0 1 60 26 L60 52 L60 28 A6 6 0 0 1 72 28 L72 54 L72 38 A6 6 0 0 1 84 38 L84 74 C84 92 72 100 56 100 C40 100 30 88 26 70 A6 6 0 0 1 36 66 Z" fill="#ffd4b0" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M22 36 L30 42 M94 34 L88 40" stroke="#f5b73b" stroke-width="4" stroke-linecap="round"/>
    `, "#fff7e6"),
    rabbit: wrap(`
      <ellipse cx="46" cy="34" rx="9" ry="24" transform="rotate(-10 46 34)" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="46" cy="36" rx="4.5" ry="15" transform="rotate(-10 46 36)" fill="#ffb5c8"/>
      <ellipse cx="74" cy="34" rx="9" ry="24" transform="rotate(10 74 34)" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="74" cy="36" rx="4.5" ry="15" transform="rotate(10 74 36)" fill="#ffb5c8"/>
      <ellipse cx="60" cy="74" rx="28" ry="25" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="49" cy="70" r="3.8" fill="#2b3648"/>
      <circle cx="71" cy="70" r="3.8" fill="#2b3648"/>
      <polygon points="56,77 64,77 60,82" fill="#ff7fa3"/>
      <path d="M52 84 Q60 90 68 84" fill="none" stroke="#2b3648" stroke-width="2.8" stroke-linecap="round"/>
    `, "#eafaf0"),
    ant: wrap(`
      <ellipse cx="36" cy="70" rx="14" ry="11" fill="#c94736" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="58" cy="68" r="10" fill="#d95342" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="80" cy="60" r="13" fill="#e65f4d" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="84" cy="57" r="3" fill="#fff"/><circle cx="85" cy="57" r="1.5" fill="#2b3648"/>
      <path d="M84 48 Q90 36 98 38 M76 48 Q78 36 86 34" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 79 L38 92 M58 78 L58 92 M66 76 L76 90" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
    `, "#fff5eb"),
    flowers: wrap(`
      <path d="M60 60 L60 102" stroke="#2eaf65" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 88 Q42 82 38 72 Q52 72 60 84" fill="#46c97a" stroke="#2b3648" stroke-width="2.5"/>
      <path d="M60 84 Q78 78 84 68 Q68 68 60 80" fill="#46c97a" stroke="#2b3648" stroke-width="2.5"/>
      <circle cx="60" cy="34" r="13" fill="#ff7494" stroke="#2b3648" stroke-width="3"/>
      <circle cx="77" cy="46" r="13" fill="#ff7494" stroke="#2b3648" stroke-width="3"/>
      <circle cx="70" cy="64" r="13" fill="#ff7494" stroke="#2b3648" stroke-width="3"/>
      <circle cx="50" cy="64" r="13" fill="#ff7494" stroke="#2b3648" stroke-width="3"/>
      <circle cx="43" cy="46" r="13" fill="#ff7494" stroke="#2b3648" stroke-width="3"/>
      <circle cx="60" cy="51" r="12" fill="#ffd23f" stroke="#2b3648" stroke-width="3"/>
    `, "#fef2f6"),
    birds: wrap(`
      <ellipse cx="56" cy="68" rx="26" ry="20" fill="#4aa8ff" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="76" cy="50" r="15" fill="#4aa8ff" stroke="#2b3648" stroke-width="3.5"/>
      <polygon points="89,48 104,52 89,57" fill="#ffb02e" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="80" cy="47" r="3" fill="#2b3648"/>
      <path d="M40 66 Q56 54 68 68 Q56 78 40 66 Z" fill="#82c8ff" stroke="#2b3648" stroke-width="3"/>
      <polygon points="32,64 16,56 22,74" fill="#2f7fd4" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
      <path d="M52 88 L50 98 M64 88 L66 98" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
    `, "#e8f6ff"),
    lollipop: wrap(`
      <line x1="60" y1="66" x2="60" y2="104" stroke="#d4c7b4" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="46" r="28" fill="#ff6b8b" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M60 46 m-20 0 a20 20 0 1 0 40 0 a14 14 0 1 0 -28 0 a8 8 0 1 0 16 0" fill="none" stroke="#fff6d6" stroke-width="5" stroke-linecap="round"/>
    `, "#fff0f4"),
    cat: wrap(`
      <polygon points="34,54 38,24 54,42" fill="#ffb84d" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="86,54 82,24 66,42" fill="#ffb84d" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="60" cy="68" rx="30" ry="26" fill="#ffc46b" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="48" cy="64" r="4" fill="#2b3648"/><circle cx="72" cy="64" r="4" fill="#2b3648"/>
      <polygon points="56,72 64,72 60,77" fill="#ff7494"/>
      <path d="M22 68 L38 70 M22 76 L38 75 M98 68 L82 70 M98 76 L82 75" stroke="#2b3648" stroke-width="2.5" stroke-linecap="round"/>
    `, "#fff7e8"),
    apples: wrap(`
      <path d="M60 36 C42 30 28 46 30 68 C32 90 48 98 60 94 C72 98 88 90 90 68 C92 46 78 30 60 36 Z" fill="#eb4646" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M60 36 Q62 22 68 18" fill="none" stroke="#7a4b24" stroke-width="4" stroke-linecap="round"/>
      <path d="M62 28 Q78 18 84 30 Q72 36 62 28 Z" fill="#42b868" stroke="#2b3648" stroke-width="2.8"/>
      <ellipse cx="45" cy="54" rx="5" ry="10" transform="rotate(-20 45 54)" fill="#ff8f8f" opacity=".7"/>
    `, "#fff1f1"),
    puppy: wrap(`
      <ellipse cx="30" cy="64" rx="12" ry="22" transform="rotate(14 30 64)" fill="#9e6232" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="90" cy="64" rx="12" ry="22" transform="rotate(-14 90 64)" fill="#9e6232" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="64" r="28" fill="#d99b5e" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="60" cy="74" rx="15" ry="12" fill="#f9e3c6"/>
      <circle cx="49" cy="58" r="4" fill="#2b3648"/><circle cx="71" cy="58" r="4" fill="#2b3648"/>
      <ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#2b3648"/>
      <path d="M54 78 Q60 86 66 78" fill="#ff7494" stroke="#2b3648" stroke-width="2.5"/>
    `, "#fff6ea"),
    egg: wrap(`
      <ellipse cx="60" cy="96" rx="26" ry="7" fill="#0001"/>
      <path d="M60 22 C82 22 92 56 88 76 C84 94 72 98 60 98 C48 98 36 94 32 76 C28 56 38 22 60 22 Z" fill="#fff4d6" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="48" cy="48" rx="6" ry="12" transform="rotate(-14 48 48)" fill="#fff" opacity=".85"/>
    `, "#eef7ff"),
    ball: wrap(`
      <circle cx="60" cy="60" r="36" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M36 33 Q60 58 84 33" fill="none" stroke="#ff6b4a" stroke-width="7"/>
      <path d="M36 87 Q60 62 84 87" fill="none" stroke="#2f8fd8" stroke-width="7"/>
      <circle cx="60" cy="60" r="11" fill="#ffd23f" stroke="#2b3648" stroke-width="3"/>
      <circle cx="60" cy="60" r="36" fill="none" stroke="#2b3648" stroke-width="3.5"/>
    `, "#eef8ff"),

    // Unit 2: Family
    grandfather: person("#d7dce3", "#ffd7b5", "#5a7d9a", { glasses: true, beard: true, bg: "#f1f5f9" }),
    grandmother: person("#dce1e8", "#ffd7b5", "#c76c9a", {
      glasses: true,
      hairBack: `<circle cx="60" cy="20" r="11" fill="#dce1e8" stroke="#2b3648" stroke-width="3"/>`,
      bg: "#fdf2f8"
    }),
    father: person("#3b2f2f", "#ffd0aa", "#2f74b5", { bg: "#eef6ff" }),
    mother: person("#5c3a21", "#ffd7b5", "#e8647c", {
      hairBack: `<path d="M30 48 Q26 86 40 94 L80 94 Q94 86 90 48 Z" fill="#5c3a21" stroke="#2b3648" stroke-width="3"/>`,
      bg: "#fff1f4"
    }),
    brother: person("#4a3320", "#ffd7b5", "#35a86b", { bg: "#ecfdf3" }),
    sister: person("#4a3320", "#ffd7b5", "#ff8fab", {
      hairBack: `<circle cx="28" cy="50" r="10" fill="#4a3320" stroke="#2b3648" stroke-width="3"/><circle cx="92" cy="50" r="10" fill="#4a3320" stroke="#2b3648" stroke-width="3"/>`,
      bg: "#fff0f6"
    }),
    uncle: person("#3a2a1d", "#f5c299", "#e0842c", { beard: true, bg: "#fff7ed" }),
    aunt: person("#6b3e26", "#ffd7b5", "#8b66e8", {
      hairBack: `<path d="M32 52 Q30 78 42 84 L78 84 Q90 78 88 52 Z" fill="#6b3e26" stroke="#2b3648" stroke-width="3"/>`,
      bg: "#f5f3ff"
    }),
    cousin: person("#543822", "#ffd7b5", "#2ba8c9", { bg: "#ecfeff" }),
    baby: wrap(`
      <circle cx="60" cy="64" r="28" fill="#ffe0c2" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M56 36 Q60 22 68 30 Q62 34 60 38" fill="none" stroke="#5c3a21" stroke-width="4" stroke-linecap="round"/>
      <circle cx="49" cy="60" r="3.8" fill="#2b3648"/><circle cx="71" cy="60" r="3.8" fill="#2b3648"/>
      <circle cx="42" cy="67" r="4.5" fill="#ff9e9e" opacity=".7"/><circle cx="78" cy="67" r="4.5" fill="#ff9e9e" opacity=".7"/>
      <circle cx="60" cy="76" r="7" fill="#66c7ff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="60" cy="76" r="3" fill="#ffd23f"/>
    `, "#fff9e6"),
    tall: wrap(`
      <line x1="22" y1="20" x2="22" y2="100" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 28 H26 M18 48 H26 M18 68 H26 M18 88 H26" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="66" cy="28" r="12" fill="#ffd4b0" stroke="#2b3648" stroke-width="3"/>
      <rect x="54" y="42" width="24" height="36" rx="10" fill="#2f8fd8" stroke="#2b3648" stroke-width="3"/>
      <path d="M60 78 L60 100 M72 78 L72 100" stroke="#2b3648" stroke-width="5" stroke-linecap="round"/>
      <path d="M96 90 L96 26 M88 34 L96 24 L104 34" fill="none" stroke="#2eaf65" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `, "#eef7ff"),
    short: wrap(`
      <line x1="22" y1="20" x2="22" y2="100" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 28 H26 M18 48 H26 M18 68 H26 M18 88 H26" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="64" cy="66" r="12" fill="#ffd4b0" stroke="#2b3648" stroke-width="3"/>
      <rect x="53" y="79" width="22" height="15" rx="7" fill="#ff7ca3" stroke="#2b3648" stroke-width="3"/>
      <path d="M58 94 L58 102 M70 94 L70 102" stroke="#2b3648" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M94 34 L94 86 M86 78 L94 88 L102 78" fill="none" stroke="#e85d4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `, "#fff2f6"),

    // Unit 3: Toys
    doll: wrap(`
      <circle cx="34" cy="40" r="11" fill="#f5a623" stroke="#2b3648" stroke-width="3"/>
      <circle cx="86" cy="40" r="11" fill="#f5a623" stroke="#2b3648" stroke-width="3"/>
      <path d="M36 98 L48 64 L72 64 L84 98 Z" fill="#ff6fa8" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="60" cy="44" r="20" fill="#ffe0c2" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M40 42 Q60 20 80 42 Q68 34 60 34 Q52 34 40 42 Z" fill="#f5a623" stroke="#2b3648" stroke-width="3"/>
      <circle cx="52" cy="45" r="3" fill="#2b3648"/><circle cx="68" cy="45" r="3" fill="#2b3648"/>
      <path d="M55 53 Q60 58 65 53" fill="none" stroke="#2b3648" stroke-width="2.5" stroke-linecap="round"/>
    `, "#fff0f6"),
    plane: wrap(`
      <path d="M22 66 L54 54 L84 26 L94 32 L72 60 L96 72 L90 80 L64 70 L46 92 L38 88 L48 68 L22 72 Z" fill="#46a3ff" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="72" cy="48" r="5" fill="#fff" stroke="#2b3648" stroke-width="2.5"/>
    `, "#e8f6ff"),
    bear: wrap(`
      <circle cx="36" cy="36" r="12" fill="#b8733e" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="84" cy="36" r="12" fill="#b8733e" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="28" fill="#c98249" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="60" cy="68" rx="14" ry="11" fill="#f6d8b4"/>
      <circle cx="49" cy="54" r="3.8" fill="#2b3648"/><circle cx="71" cy="54" r="3.8" fill="#2b3648"/>
      <ellipse cx="60" cy="64" rx="5.5" ry="4" fill="#2b3648"/>
      <path d="M52 90 L68 90 L60 82 Z" fill="#e85d4a" stroke="#2b3648" stroke-width="2.5"/>
    `, "#fff6ea"),
    bears: wrap(`
      <g transform="translate(-14,6) scale(0.72)">
        <circle cx="36" cy="36" r="12" fill="#b8733e" stroke="#2b3648" stroke-width="4"/><circle cx="84" cy="36" r="12" fill="#b8733e" stroke="#2b3648" stroke-width="4"/>
        <circle cx="60" cy="60" r="28" fill="#c98249" stroke="#2b3648" stroke-width="4"/><ellipse cx="60" cy="68" rx="14" ry="11" fill="#f6d8b4"/>
        <circle cx="49" cy="54" r="4" fill="#2b3648"/><circle cx="71" cy="54" r="4" fill="#2b3648"/><ellipse cx="60" cy="64" rx="5" ry="4" fill="#2b3648"/>
      </g>
      <g transform="translate(36,24) scale(0.72)">
        <circle cx="36" cy="36" r="12" fill="#d98c4a" stroke="#2b3648" stroke-width="4"/><circle cx="84" cy="36" r="12" fill="#d98c4a" stroke="#2b3648" stroke-width="4"/>
        <circle cx="60" cy="60" r="28" fill="#e89e5a" stroke="#2b3648" stroke-width="4"/><ellipse cx="60" cy="68" rx="14" ry="11" fill="#fce4c4"/>
        <circle cx="49" cy="54" r="4" fill="#2b3648"/><circle cx="71" cy="54" r="4" fill="#2b3648"/><ellipse cx="60" cy="64" rx="5" ry="4" fill="#2b3648"/>
      </g>
    `, "#fff6ea"),
    robot: wrap(`
      <line x1="60" y1="18" x2="60" y2="32" stroke="#2b3648" stroke-width="4"/>
      <circle cx="60" cy="16" r="6" fill="#ff5a4e" stroke="#2b3648" stroke-width="3"/>
      <rect x="30" y="32" width="60" height="44" rx="12" fill="#6ab8ff" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="47" cy="52" r="7" fill="#fff" stroke="#2b3648" stroke-width="3"/><circle cx="47" cy="52" r="3" fill="#2b3648"/>
      <circle cx="73" cy="52" r="7" fill="#fff" stroke="#2b3648" stroke-width="3"/><circle cx="73" cy="52" r="3" fill="#2b3648"/>
      <rect x="44" y="64" width="32" height="6" rx="3" fill="#ffd23f" stroke="#2b3648" stroke-width="2.5"/>
      <rect x="38" y="80" width="44" height="24" rx="8" fill="#3a8ee6" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="92" r="6" fill="#35c759" stroke="#2b3648" stroke-width="2.5"/>
    `, "#edf6ff"),
    puzzle: wrap(`
      <path d="M28 36 H52 A9 9 0 1 1 68 36 H84 V56 A9 9 0 1 1 84 72 V90 H28 V70 A9 9 0 1 0 28 54 Z" fill="#ffb838" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="56" cy="62" r="10" fill="#ff6b6b" stroke="#2b3648" stroke-width="3"/>
    `, "#fff8e8"),
    car: wrap(`
      <path d="M22 72 L30 48 Q34 40 44 40 H74 Q84 40 88 48 L98 72 Z" fill="#ff5a4e" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="16" y="64" width="88" height="24" rx="10" fill="#ff5a4e" stroke="#2b3648" stroke-width="3.5"/>
      <rect x="36" y="48" width="44" height="16" rx="5" fill="#d9f2ff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="36" cy="88" r="11" fill="#2b3648"/><circle cx="36" cy="88" r="5" fill="#e2e8f0"/>
      <circle cx="84" cy="88" r="11" fill="#2b3648"/><circle cx="84" cy="88" r="5" fill="#e2e8f0"/>
    `, "#fff2f0"),
    kite: wrap(`
      <polygon points="60,16 92,48 60,82 28,48" fill="#ff7494" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="60,16 92,48 60,48" fill="#ffd23f" stroke="#2b3648" stroke-width="2.5"/>
      <polygon points="60,48 28,48 60,82" fill="#4aa8ff" stroke="#2b3648" stroke-width="2.5"/>
      <path d="M60 82 Q74 92 60 100 Q46 106 62 110" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
    `, "#e8f7ff"),
    eyes: wrap(`
      <ellipse cx="40" cy="60" rx="18" ry="22" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="80" cy="60" rx="18" ry="22" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="44" cy="60" r="8" fill="#2b3648"/><circle cx="84" cy="60" r="8" fill="#2b3648"/>
      <circle cx="41" cy="56" r="3" fill="#fff"/><circle cx="81" cy="56" r="3" fill="#fff"/>
    `, "#eef7ff"),
    ears: wrap(`
      <path d="M40 34 C22 34 18 58 28 76 C34 86 44 90 48 82" fill="#ffd4b0" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>
      <path d="M80 34 C98 34 102 58 92 76 C86 86 76 90 72 82" fill="#ffd4b0" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 48 C30 52 30 66 38 72 M84 48 C90 52 90 66 82 72" fill="none" stroke="#c88a5e" stroke-width="3" stroke-linecap="round"/>
    `, "#fff5eb"),
    nose: wrap(`
      <path d="M56 26 Q52 62 42 74 Q36 84 48 88 Q60 92 72 88 Q84 84 78 74 Q68 62 66 42" fill="#ffd4b0" stroke="#2b3648" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="52" cy="80" rx="4" ry="2.5" fill="#a86d46"/><ellipse cx="68" cy="80" rx="4" ry="2.5" fill="#a86d46"/>
    `, "#fff5eb"),
    mouth: wrap(`
      <path d="M24 58 Q60 38 96 58 Q88 90 60 90 Q32 90 24 58 Z" fill="#e84a5f" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M36 58 Q60 66 84 58" fill="#fff" stroke="#2b3648" stroke-width="2.5"/>
      <path d="M44 82 Q60 72 76 82 Q60 90 44 82 Z" fill="#ff8fa3"/>
    `, "#fff1f4"),
    spider: wrap(`
      <path d="M60 8 V38" stroke="#94a3b8" stroke-width="2.5"/>
      <path d="M44 58 L20 44 M42 66 L18 66 M44 74 L22 86 M76 58 L100 44 M78 66 L102 66 M76 74 L98 86" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>
      <circle cx="60" cy="64" r="22" fill="#4b3f6b" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="52" cy="60" r="4.5" fill="#fff"/><circle cx="52" cy="60" r="2" fill="#2b3648"/>
      <circle cx="68" cy="60" r="4.5" fill="#fff"/><circle cx="68" cy="60" r="2" fill="#2b3648"/>
      <path d="M54 72 Q60 76 66 72" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    `, "#f4f0ff"),
    blue: paintBucket("#2f7fe0"),

    // Unit 4: Around my home
    pet_shop: shopArt("#ff9f1c", "#fff3db", `<circle cx="46" cy="84" r="6" fill="#8b5a2b"/><circle cx="39" cy="76" r="3" fill="#8b5a2b"/><circle cx="46" cy="73" r="3" fill="#8b5a2b"/><circle cx="53" cy="76" r="3" fill="#8b5a2b"/>`),
    fruit_shop: shopArt("#2eaf65", "#eefcf2", `<circle cx="46" cy="84" r="8" fill="#eb4646"/><path d="M46 76 Q50 70 54 74" fill="none" stroke="#2eaf65" stroke-width="3" stroke-linecap="round"/>`),
    toy_shop: shopArt("#7b61ff", "#f3f0ff", `<polygon points="46,72 49,80 57,80 51,85 53,93 46,88 39,93 41,85 35,80 43,80" fill="#ffd23f" stroke="#2b3648" stroke-width="1.5"/>`),
    flower_shop: shopArt("#ff6fa8", "#fff0f6", `<circle cx="46" cy="77" r="4.5" fill="#ff6fa8"/><circle cx="52" cy="82" r="4.5" fill="#ff6fa8"/><circle cx="46" cy="87" r="4.5" fill="#ff6fa8"/><circle cx="40" cy="82" r="4.5" fill="#ff6fa8"/><circle cx="46" cy="82" r="4" fill="#ffd23f"/>`),
    cinema: wrap(`
      <rect x="20" y="42" width="80" height="58" rx="10" fill="#334155" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M20 42 L94 24 L98 38 L24 56 Z" fill="#1e293b" stroke="#2b3648" stroke-width="3"/>
      <path d="M36 38 L44 50 M56 33 L64 45 M76 28 L84 40" stroke="#fff" stroke-width="5"/>
      <polygon points="50,60 76,72 50,84" fill="#ffd23f" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
    `, "#eef2ff"),
    zoo: wrap(`
      <path d="M20 96 V50 Q60 22 100 50 V96" fill="none" stroke="#b8733e" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="74" r="20" fill="#f5b73b" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="74" r="14" fill="#ffd97a"/>
      <circle cx="54" cy="72" r="2.8" fill="#2b3648"/><circle cx="66" cy="72" r="2.8" fill="#2b3648"/>
      <polygon points="57,78 63,78 60,81" fill="#2b3648"/>
      <rect x="40" y="34" width="40" height="16" rx="6" fill="#2eaf65" stroke="#2b3648" stroke-width="2.5"/>
      <text x="60" y="46" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">ZOO</text>
    `, "#ecfdf3"),
    park: wrap(`
      <ellipse cx="60" cy="96" rx="44" ry="12" fill="#6dd689"/>
      <rect x="52" y="64" width="14" height="32" rx="4" fill="#8b5a2b" stroke="#2b3648" stroke-width="3"/>
      <circle cx="59" cy="46" r="24" fill="#2eaf65" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="42" cy="54" r="15" fill="#3ec475" stroke="#2b3648" stroke-width="3"/>
      <circle cx="76" cy="54" r="15" fill="#3ec475" stroke="#2b3648" stroke-width="3"/>
      <circle cx="94" cy="28" r="10" fill="#ffd23f"/>
    `, "#e8f8ff"),
    mall: wrap(`
      <rect x="20" y="32" width="80" height="70" rx="8" fill="#e2ecff" stroke="#2b3648" stroke-width="3.5"/>
      <rect x="28" y="42" width="16" height="16" rx="3" fill="#63b3ff" stroke="#2b3648" stroke-width="2.5"/>
      <rect x="52" y="42" width="16" height="16" rx="3" fill="#63b3ff" stroke="#2b3648" stroke-width="2.5"/>
      <rect x="76" y="42" width="16" height="16" rx="3" fill="#63b3ff" stroke="#2b3648" stroke-width="2.5"/>
      <rect x="46" y="72" width="28" height="30" rx="4" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/>
      <rect x="36" y="20" width="48" height="14" rx="6" fill="#e85d4a" stroke="#2b3648" stroke-width="2.5"/>
    `, "#eef6ff"),
    restaurant: wrap(`
      <circle cx="60" cy="64" r="32" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="60" cy="64" r="22" fill="#fff5d6" stroke="#f5b73b" stroke-width="3"/>
      <path d="M20 34 V86 M16 34 V52 M24 34 V52" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M100 34 V86 M100 34 C106 38 106 54 100 58" fill="#94a3b8" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="54" cy="62" r="7" fill="#e85d4a"/><circle cx="68" cy="68" r="6" fill="#2eaf65"/>
    `, "#fff6ea"),
    giraffe: wrap(`
      <rect x="50" y="46" width="18" height="54" rx="8" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="58" cy="66" r="4" fill="#b86b24"/><circle cx="62" cy="82" r="5" fill="#b86b24"/>
      <ellipse cx="64" cy="40" rx="18" ry="14" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <line x1="54" y1="26" x2="50" y2="16" stroke="#2b3648" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="15" r="4" fill="#b86b24"/>
      <line x1="64" y1="26" x2="68" y2="16" stroke="#2b3648" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="68" cy="15" r="4" fill="#b86b24"/>
      <circle cx="68" cy="38" r="3" fill="#2b3648"/>
      <ellipse cx="78" cy="44" rx="7" ry="5" fill="#ffe8a3"/>
    `, "#fffbeb"),
    home: wrap(`
      <polygon points="60,20 18,56 102,56" fill="#e85d4a" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="28" y="56" width="64" height="44" rx="6" fill="#fff3d6" stroke="#2b3648" stroke-width="3.5"/>
      <rect x="50" y="70" width="20" height="30" rx="4" fill="#8b5a2b" stroke="#2b3648" stroke-width="3"/>
      <rect x="34" y="66" width="12" height="12" rx="2" fill="#8cd2ff" stroke="#2b3648" stroke-width="2.5"/>
      <rect x="74" y="66" width="12" height="12" rx="2" fill="#8cd2ff" stroke="#2b3648" stroke-width="2.5"/>
    `, "#eef7ff"),

    // Unit 5: Farm & Colors
    cow: wrap(`
      <ellipse cx="32" cy="46" rx="10" ry="6" transform="rotate(-20 32 46)" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <ellipse cx="88" cy="46" rx="10" ry="6" transform="rotate(20 88 46)" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <path d="M40 34 Q36 22 44 24 M80 34 Q84 22 76 24" fill="none" stroke="#d4a359" stroke-width="5" stroke-linecap="round"/>
      <rect x="34" y="34" width="52" height="58" rx="22" fill="#fff" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M36 44 Q52 44 48 60 Q36 62 36 44 Z" fill="#2b3648"/>
      <ellipse cx="60" cy="76" rx="22" ry="15" fill="#ffb8c9" stroke="#2b3648" stroke-width="3"/>
      <circle cx="52" cy="75" r="3" fill="#2b3648"/><circle cx="68" cy="75" r="3" fill="#2b3648"/>
      <circle cx="49" cy="54" r="3.8" fill="#2b3648"/><circle cx="71" cy="54" r="3.8" fill="#2b3648"/>
    `, "#ecfdf3"),
    sheep: wrap(`
      <circle cx="44" cy="44" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="76" cy="44" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="36" cy="64" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="84" cy="64" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="60" cy="36" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <circle cx="60" cy="76" r="16" fill="#fff" stroke="#2b3648" stroke-width="3"/>
      <ellipse cx="60" cy="64" rx="20" ry="22" fill="#ffe2c6" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="52" cy="60" r="3.5" fill="#2b3648"/><circle cx="68" cy="60" r="3.5" fill="#2b3648"/>
      <path d="M55 70 Q60 75 65 70" fill="none" stroke="#2b3648" stroke-width="2.5" stroke-linecap="round"/>
    `, "#eef7ff"),
    duck: wrap(`
      <ellipse cx="56" cy="76" rx="28" ry="18" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="72" cy="48" r="18" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="92" cy="52" rx="11" ry="6" fill="#ff8a2b" stroke="#2b3648" stroke-width="3"/>
      <circle cx="76" cy="44" r="3.5" fill="#2b3648"/>
      <path d="M40 74 Q54 66 64 78 Q50 86 40 74 Z" fill="#f5b73b" stroke="#2b3648" stroke-width="2.5"/>
    `, "#e8f7ff"),
    chick: wrap(`
      <circle cx="60" cy="64" r="28" fill="#ffe14d" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M56 36 Q60 24 66 32" fill="none" stroke="#ffe14d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="49" cy="58" r="3.8" fill="#2b3648"/><circle cx="71" cy="58" r="3.8" fill="#2b3648"/>
      <polygon points="55,66 65,66 60,74" fill="#ff8a2b" stroke="#2b3648" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 92 L50 100 M68 92 L70 100" stroke="#ff8a2b" stroke-width="3.5" stroke-linecap="round"/>
    `, "#fffbeb"),
    chicken: wrap(`
      <path d="M52 28 Q56 18 62 26 Q68 18 72 28 Q78 24 76 34 L50 34 Z" fill="#e84545" stroke="#2b3648" stroke-width="2.8"/>
      <ellipse cx="58" cy="74" rx="28" ry="22" fill="#fff7ea" stroke="#2b3648" stroke-width="3.5"/>
      <circle cx="64" cy="48" r="18" fill="#fff7ea" stroke="#2b3648" stroke-width="3.5"/>
      <polygon points="80,46 94,50 80,55" fill="#ff9f1c" stroke="#2b3648" stroke-width="2.8"/>
      <circle cx="69" cy="45" r="3.5" fill="#2b3648"/>
      <path d="M42 72 Q58 64 68 78 Q52 86 42 72 Z" fill="#f0d9b5" stroke="#2b3648" stroke-width="2.5"/>
    `, "#fff6ea"),
    pig: wrap(`
      <polygon points="34,48 28,28 48,36" fill="#ff9fc4" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="86,48 92,28 72,36" fill="#ff9fc4" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="60" cy="64" r="30" fill="#ffb3cf" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="60" cy="70" rx="14" ry="10" fill="#ff85b3" stroke="#2b3648" stroke-width="3"/>
      <circle cx="55" cy="70" r="2.8" fill="#2b3648"/><circle cx="65" cy="70" r="2.8" fill="#2b3648"/>
      <circle cx="48" cy="55" r="3.8" fill="#2b3648"/><circle cx="72" cy="55" r="3.8" fill="#2b3648"/>
    `, "#fff0f6"),
    donkey: wrap(`
      <ellipse cx="44" cy="30" rx="7" ry="20" transform="rotate(-14 44 30)" fill="#8c96a5" stroke="#2b3648" stroke-width="3"/>
      <ellipse cx="76" cy="30" rx="7" ry="20" transform="rotate(14 76 30)" fill="#8c96a5" stroke="#2b3648" stroke-width="3"/>
      <rect x="36" y="42" width="48" height="52" rx="22" fill="#9ca6b5" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="60" cy="78" rx="18" ry="14" fill="#e2e8f0" stroke="#2b3648" stroke-width="3"/>
      <circle cx="49" cy="58" r="3.5" fill="#2b3648"/><circle cx="71" cy="58" r="3.5" fill="#2b3648"/>
      <circle cx="54" cy="76" r="2.5" fill="#2b3648"/><circle cx="66" cy="76" r="2.5" fill="#2b3648"/>
    `, "#f1f5f9"),
    goat: wrap(`
      <path d="M44 38 Q36 18 48 22 M76 38 Q84 18 72 22" fill="none" stroke="#c89e66" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="64" rx="24" ry="26" fill="#f7f4ec" stroke="#2b3648" stroke-width="3.5"/>
      <polygon points="54,88 66,88 60,102" fill="#e2dcd0" stroke="#2b3648" stroke-width="2.5"/>
      <circle cx="50" cy="58" r="3.5" fill="#2b3648"/><circle cx="70" cy="58" r="3.5" fill="#2b3648"/>
      <path d="M55 72 Q60 76 65 72" fill="none" stroke="#2b3648" stroke-width="2.5" stroke-linecap="round"/>
    `, "#f5f7f0"),
    butterfly: wrap(`
      <ellipse cx="38" cy="48" rx="22" ry="18" fill="#ff8c42" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="82" cy="48" rx="22" ry="18" fill="#ff8c42" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="42" cy="74" rx="16" ry="14" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="78" cy="74" rx="16" ry="14" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <rect x="55" y="34" width="10" height="52" rx="5" fill="#2b3648"/>
      <path d="M57 34 Q50 20 42 22 M63 34 Q70 20 78 22" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
    `, "#fffbeb"),
    yellow: paintBucket("#ffd23f"),
    white: paintBucket("#ffffff"),
    pink: paintBucket("#ff9fc4"),
    black: paintBucket("#222831"),
    brown: paintBucket("#8b5a2b"),

    // Characters & Bosses
    guide: person("#7c4d2b", "#ffd7b5", "#2eaf65", {
      hairTop: `<path d="M28 42 Q60 14 92 42 Z" fill="#f5b73b" stroke="#2b3648" stroke-width="3.5"/><rect x="24" y="40" width="72" height="8" rx="4" fill="#d97706" stroke="#2b3648" stroke-width="3"/>`,
      bg: "#ecfdf3"
    }),
    hero: `<svg viewBox="0 0 120 120" class="art-svg" aria-hidden="true">
      ${window.G2&&G2.girl?'<ellipse cx="28" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><ellipse cx="84" cy="62" rx="10" ry="17" fill="#4a2c1a" stroke="#2b3648" stroke-width="3"/><circle cx="29" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/><circle cx="83" cy="40" r="7" fill="#ff9f1c" stroke="#2b3648" stroke-width="3"/>':''}<circle cx="56" cy="48" r="24" fill="#ffe0c2" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M32 46 Q42 18 60 22 Q78 18 80 46 Q68 34 56 36 Q44 34 32 46 Z" fill="#3a2b20" stroke="#2b3648" stroke-width="3"/>
      <path d="M34 32 L56 18 L78 32" fill="#2f8fd8" stroke="#2b3648" stroke-width="3"/>
      <circle cx="48" cy="50" r="3.5" fill="#2b3648"/><circle cx="65" cy="50" r="3.5" fill="#2b3648"/>
      <path d="M50 60 Q57 66 64 60" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 104 Q36 74 56 74 Q76 74 80 104 Z" fill="#2f8fd8" stroke="#2b3648" stroke-width="3.5"/>
      ${window.G2&&G2.girl?'<path d="M80 92 L100 52" stroke="#2b3648" stroke-width="8" stroke-linecap="round"/><path d="M80 92 L100 52" stroke="#ffd1e6" stroke-width="3.5" stroke-linecap="round"/><path d="M103 24 L108 36 L120 38 L111 46 L114 58 L103 52 L92 58 L95 46 L86 38 L98 36 Z" fill="#ff7ac0" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>':`<path d="M78 86 L104 38 L110 42 L84 90 Z" fill="#ffd23f" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
      <rect x="74" y="80" width="16" height="6" rx="2" transform="rotate(30 82 83)" fill="#d97706" stroke="#2b3648" stroke-width="2.5"/>`}
    </svg>`,
    crab_boss: `<svg viewBox="0 0 140 120" class="art-svg" aria-hidden="true">
      <path d="M34 50 C14 34 18 14 36 24 C28 32 32 40 42 42" fill="#e84545" stroke="#2b3648" stroke-width="3.5"/>
      <path d="M106 50 C126 34 122 14 104 24 C112 32 108 40 98 42" fill="#e84545" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="70" cy="68" rx="38" ry="26" fill="#ff5a4e" stroke="#2b3648" stroke-width="4"/>
      <polygon points="52,42 58,28 70,38 82,28 88,42" fill="#ffd23f" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="56" cy="64" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="56" cy="64" r="3" fill="#2b3648"/>
      <circle cx="84" cy="64" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="84" cy="64" r="3" fill="#2b3648"/>
      <path d="M56 78 Q70 86 84 78" fill="none" stroke="#2b3648" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    puffer_boss: `<svg viewBox="0 0 140 120" class="art-svg" aria-hidden="true">
      <circle cx="70" cy="64" r="34" fill="#f5b73b" stroke="#2b3648" stroke-width="4"/>
      <path d="M70 22 L74 30 M108 64 L100 64 M32 64 L40 64 M98 36 L92 42 M42 36 L48 42 M98 92 L92 86 M42 92 L48 86" stroke="#2b3648" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="70" cy="76" rx="22" ry="14" fill="#fff3c4"/>
      <circle cx="56" cy="56" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="56" cy="56" r="3" fill="#2b3648"/>
      <circle cx="84" cy="56" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="84" cy="56" r="3" fill="#2b3648"/>
      <circle cx="70" cy="72" r="5" fill="#ff6b8b" stroke="#2b3648" stroke-width="2.5"/>
    </svg>`,
    octo_boss: `<svg viewBox="0 0 140 120" class="art-svg" aria-hidden="true">
      <path d="M40 78 Q30 98 44 102 M56 84 Q52 104 64 102 M84 84 Q88 104 76 102 M100 78 Q110 98 96 102" fill="none" stroke="#7b61ff" stroke-width="10" stroke-linecap="round"/>
      <circle cx="70" cy="56" r="32" fill="#8b73ff" stroke="#2b3648" stroke-width="4"/>
      <polygon points="54,28 60,16 70,24 80,16 86,28" fill="#ffd23f" stroke="#2b3648" stroke-width="3"/>
      <circle cx="58" cy="54" r="6.5" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="58" cy="54" r="3" fill="#2b3648"/>
      <circle cx="82" cy="54" r="6.5" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="82" cy="54" r="3" fill="#2b3648"/>
      <path d="M62 68 Q70 74 78 68" fill="none" stroke="#2b3648" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    shark_boss: `<svg viewBox="0 0 140 120" class="art-svg" aria-hidden="true">
      <polygon points="64,18 82,42 54,42" fill="#2f8fd8" stroke="#2b3648" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="70" cy="66" rx="42" ry="26" fill="#46a3ff" stroke="#2b3648" stroke-width="4"/>
      <ellipse cx="70" cy="78" rx="28" ry="12" fill="#eef7ff"/>
      <circle cx="54" cy="58" r="5" fill="#2b3648"/><circle cx="86" cy="58" r="5" fill="#2b3648"/>
      <path d="M52 74 L58 80 L64 74 L70 80 L76 74 L82 80 L88 74" fill="none" stroke="#2b3648" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,
    dragon_boss: `<svg viewBox="0 0 140 120" class="art-svg" aria-hidden="true">
      <polygon points="44,36 32,14 54,28" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <polygon points="96,36 108,14 86,28" fill="#ffd23f" stroke="#2b3648" stroke-width="3.5"/>
      <ellipse cx="70" cy="64" rx="34" ry="30" fill="#e85d4a" stroke="#2b3648" stroke-width="4"/>
      <ellipse cx="70" cy="74" rx="22" ry="16" fill="#ffd97a" stroke="#2b3648" stroke-width="3"/>
      <circle cx="56" cy="52" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="56" cy="52" r="3" fill="#2b3648"/>
      <circle cx="84" cy="52" r="6" fill="#fff" stroke="#2b3648" stroke-width="2.5"/><circle cx="84" cy="52" r="3" fill="#2b3648"/>
      <circle cx="62" cy="72" r="3" fill="#2b3648"/><circle cx="78" cy="72" r="3" fill="#2b3648"/>
    </svg>`
  };

  window.getArt = function (key) {
    return ART[key] || ART.ball;
  };
})();
