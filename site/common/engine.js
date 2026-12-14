// 二年级学习游戏 · 数学火山 / 语文森林 共用闯关引擎（12-02 小助手）
// 照Antigravity英语海岛的玩法骨架：一关 8~10 题、题型轮换、错题放到最后再考、连对 3 题放木剑大招、过守关怪收伙伴、金币进冒险岛钱包。
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuf(a).slice(0, n);
  const XR = window.XR = { $, esc, shuf, pick };

  // ---------- 声音：全部是提前录好的豆包 mp3 ----------
  let AU = null, AC = null;
  function ensureAC() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (AC && AC.state === "suspended") AC.resume().catch(() => {});
  }
  let NEXT = null;  // 还没办的“念完就下一题”。12-14：新声音顶掉旧声音时接着办，不然这题永远停住
  XR.say = function (text, then) {
    ensureAC();
    if (then) NEXT = then;
    const job = NEXT, run = () => { if (job && NEXT === job) { NEXT = null; job(); } };
    const src = (window.AUDIO_MAP || {})[String(text).trim()];
    if (AU) { try { AU.pause(); } catch (e) {} AU = null; }
    if (!src) { if (text) console.warn("没录音：", text); setTimeout(run, 300); return; }
    const a = new Audio(src); AU = a;
    a.onended = () => { if (AU === a) run(); };
    a.play().catch(() => { if (AU === a) setTimeout(run, 300); });
  };
  XR.hush = () => { NEXT = null; if (AU) { try { AU.pause(); } catch (e) {} AU = null; } };
  function tone(fs, d = .1, type = "sine", g = .18) {
    ensureAC(); if (!AC) return; let t = AC.currentTime;
    fs.forEach(f => { const o = AC.createOscillator(), G = AC.createGain(); o.type = type; o.frequency.value = f;
      G.gain.setValueAtTime(g, t); G.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(G); G.connect(AC.destination); o.start(t); o.stop(t + d); t += d * .78; });
  }
  XR.sfx = {
    tap: () => tone([520], .06, "triangle", .12), ok: () => tone([587, 784, 1046], .11), no: () => tone([280, 210], .15, "triangle", .16),
    pop: () => tone([880, 1320], .06, "square", .08), combo: () => tone([523, 659, 784, 1047, 1319], .1, "sawtooth", .12),
    win: () => tone([523, 659, 784, 1047, 1319, 1568], .14), drop: () => tone([392, 523], .07, "triangle", .14)
  };

  // ---------- 拖拽（手指拖，也可以先点块再点格子） ----------
  // XR.dnd(root, {onDrop(tile, drop), canDrop(tile, drop)})：root 里 .tile 可以拖到 .drop 上
  XR.dnd = function (root, opt) {
    let sel = null;
    const clearSel = () => { if (sel) sel.classList.remove("sel"); sel = null; };
    root.addEventListener("pointerdown", e => {
      const t = e.target.closest(".tile");
      if (!t || !root.contains(t) || t.classList.contains("used")) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let ghost = null, hot = null, moved = false;
      const move = ev => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
        if (!moved) { moved = true; ghost = t.cloneNode(true); ghost.classList.add("ghost"); ghost.classList.remove("sel"); document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + "px"; ghost.style.top = ev.clientY + "px";
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        const d = el && el.closest(".drop");
        if (hot && hot !== d) hot.classList.remove("hot");
        hot = d && root.contains(d) ? d : null; if (hot) hot.classList.add("hot");
      };
      const up = ev => {
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
        if (ghost) ghost.remove();
        if (hot) hot.classList.remove("hot");
        if (moved) { clearSel(); if (hot && (!opt.canDrop || opt.canDrop(t, hot))) { XR.sfx.drop(); opt.onDrop(t, hot); } }
        else { if (sel === t) clearSel(); else { clearSel(); sel = t; t.classList.add("sel"); XR.sfx.tap(); if (opt.onPick) opt.onPick(t); } }
      };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
    root.addEventListener("click", e => {
      const d = e.target.closest(".drop");
      if (!d || !root.contains(d) || !sel) return;
      const t = sel; clearSel();
      if (!opt.canDrop || opt.canDrop(t, d)) { XR.sfx.drop(); opt.onDrop(t, d); }
    });
  };

  // ---------- 主程序 ----------
  let G, S, B, ON;
  XR.boot = function (game) {
    G = game;
    ON = location.protocol.startsWith("http") && location.pathname.startsWith("/" + G.sub);
    const KEY = "g2_" + G.sub + "_v1";
    try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    S = Object.assign({ coins: 0, sword: 1, stars: {}, pets: [], miss: {}, wrongQ: [], types: {} }, S || {});
    XR.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} topbar(); };
    document.title = G.title;
    document.documentElement.style.cssText += G.themeCss || "";
    document.body.insertAdjacentHTML("afterbegin", shell());
    if (ON) {
      fetch("/api/" + G.sub).then(r => r.ok ? r.json() : null).then(d => {
        if (!d) return; S.coins = d.coins; S.sword = d.sword || 1;
        Object.entries(d.stars || {}).forEach(([k, v]) => S.stars[k] = Math.max(S.stars[k] || 0, v));
        (d.pets || []).forEach(p => { if (!S.pets.includes(p)) S.pets.push(p); });
        XR.save(); renderMap();
      }).catch(() => {});
    }
    renderMap(); showScreen("map");
    if (G.dev) G.dev(XR);
  };

  function shell() {
    return `<div class="app">
    <header class="topbar">
      <button type="button" class="btn ghost" onclick="location.href='/'">🏠 冒险岛</button>
      <button type="button" class="btn ghost" id="btn-back" style="display:none" onclick="XR.back()">⬅ 返回</button>
      <span class="brand">${esc(G.title)}</span><span class="spacer"></span>
      <span class="pill">🗡️ 木剑 +<span id="ui-sword">1</span></span>
      <span class="pill">⭐ <span id="ui-stars">0</span></span>
      <span class="pill gold">🪙 <span id="ui-coins">0</span></span>
      <button type="button" class="btn ghost" onclick="XR.openPets()">🐾 伙伴</button>
      <button type="button" class="btn ghost" onclick="location.href='/dad'">👨‍👦 家长看</button>
    </header>
    <main class="screen" id="scr-map"><div class="hero-strip"><div class="hero-left"><div class="hero-avatar">${G.art("hero")}</div>
      <div><h1>${esc(G.mapTitle)}</h1><p>${esc(G.mapDesc)}</p></div></div>
      <div class="hero-actions"><button type="button" class="btn green" onclick="XR.daily()">🧭 今日复习（错过的题回来啦）</button>${G.extraMapButtons || ""}</div></div>
      <div class="map-grid" id="map-grid"></div></main>
    <section class="screen" id="scr-hub"><div class="hub-card"><div class="hub-head"><div class="hub-art" id="hub-art"></div>
      <div style="flex:1;min-width:220px"><h2 class="hub-title" id="hub-title"></h2><div class="hub-desc" id="hub-desc"></div></div></div>
      <div class="stages" id="hub-stages"></div><div class="hub-extra" id="hub-extra"></div></div></section>
    <section class="screen" id="scr-battle"><div class="battle">
      <div class="arena">
        <div class="fighter"><div class="f-art" id="b-hero">${G.art("hero")}</div><div><div class="f-name">{名}勇士 · 木剑 +<span id="b-sword">1</span></div>
          <div class="meter ult"><i id="b-ult" style="width:0%"></i></div><div class="f-note" id="b-combo">连对 3 题放大招</div></div></div>
        <div class="arena-mid"><div class="mode-badge" id="b-mode"></div><div class="step" id="b-step"></div></div>
        <div class="fighter right"><div><div class="f-name" id="b-boss-name"></div><div class="meter hp"><i id="b-hp" style="width:100%"></i></div>
          <div class="f-note" id="b-hp-txt"></div></div><div class="f-art" id="b-boss"></div></div>
        <div class="banner" id="b-banner"></div>
      </div>
      <div class="q-card"><div class="q-head"><button type="button" class="speak" id="q-speak" aria-label="再听一遍">🔊</button><div class="q-title" id="q-title"></div></div>
        <div class="q-body" id="q-body"></div><div class="feedback" id="q-fb">准备好啦！</div></div>
    </div></section>
    <section class="screen" id="scr-win"><div class="win-card" id="win-card"></div></section>
    </div>
    <dialog id="dlg-pets" aria-labelledby="pets-t"><div class="dlg-head"><h1 id="pets-t">🐾 ${esc(G.title)} · 伙伴图鉴</h1>
      <form method="dialog"><button class="btn light">关闭</button></form></div><div class="dlg-body"><div class="pet-grid" id="pet-grid"></div></div></dialog>`;
  }

  let screen = "map", curUnit = null;
  function showScreen(n) {
    screen = n;
    document.querySelectorAll(".screen").forEach(el => el.classList.toggle("active", el.id === "scr-" + n));
    $("btn-back").style.display = n === "map" ? "none" : "inline-flex";
    window.scrollTo(0, 0);
  }
  XR.back = () => { XR.hush(); if (screen === "battle" || screen === "win") { curUnit ? openUnit(curUnit) : (renderMap(), showScreen("map")); } else { renderMap(); showScreen("map"); } };
  function topbar() {
    $("ui-sword").textContent = S.sword || 1; $("ui-coins").textContent = S.coins || 0;
    $("ui-stars").textContent = Object.values(S.stars).reduce((a, b) => a + b, 0);
  }
  const unitStars = u => u.stages.reduce((a, st) => a + (S.stars[`${u.n}-${st.k}`] || 0), 0);

  function renderMap() {
    topbar();
    $("map-grid").innerHTML = G.units.map((u, i) => {
      const got = S.pets.includes(u.pet.id);
      return `<div class="unit-card" role="button" tabindex="0" onclick="XR.openUnit(${i})">
        <span class="unit-no" style="background:${u.color}">${esc(u.no)}</span>
        <div class="unit-art">${G.art(u.art)}</div><div class="unit-name">${esc(u.name)}</div>
        <div class="unit-sub">${esc(u.sub)}</div><div class="unit-stars">⭐ ${unitStars(u)} / ${u.stages.length * 3}</div>
        <div class="unit-pet ${got ? "got" : ""}">${got ? "✅ 伙伴：" : "🐾 守关后收服："}${esc(u.pet.name)}</div></div>`;
    }).join("");
  }
  XR.openUnit = i => openUnit(G.units[i]);
  function openUnit(u) {
    curUnit = u; XR.hush();
    $("hub-art").innerHTML = G.art(u.art);
    $("hub-title").textContent = `${u.no} · ${u.name}`;
    $("hub-desc").textContent = `${u.book}。打赢「${u.boss.name}」就能收服伙伴「${u.pet.name}」！`;
    $("hub-stages").innerHTML = u.stages.map((st, i) => {
      const s = S.stars[`${u.n}-${st.k}`] || 0;
      return `<div class="stage-card ${st.k === "boss" ? "boss" : ""}" role="button" tabindex="0" onclick="XR.startStage(${i})">
        <div class="stage-ic">${G.art(st.k === "boss" ? u.boss.art : (st.art || u.art))}</div><div class="stage-name">${esc(st.name)}</div>
        <div class="stage-desc">${esc(st.desc)}</div><div class="stage-stars">${"★".repeat(s)}${"☆".repeat(3 - s)}</div></div>`;
    }).join("");
    $("hub-extra").innerHTML = G.hubExtra ? G.hubExtra(u) : "";
    showScreen("hub");
    if (u.say) XR.say(u.say);
  }
  XR.startStage = function (i) {
    const u = curUnit, st = u.stages[i];
    const qs = st.gen(u);
    start({ unit: u, stage: st.k, stageName: st.name, mode: "unit", boss: st.k === "boss" ? u.boss : (u.minion || u.boss) }, qs);
  };
  XR.daily = function () {
    const wrong = (S.wrongQ || []).slice(-30);
    let qs = shuf(wrong).slice(0, 4).map(x => x.q);
    const opened = G.units;
    while (qs.length < 8) { const u = opened[(Math.random() * opened.length) | 0]; const st = u.stages[(Math.random() * 3) | 0]; const one = st.gen(u)[0]; if (one) qs.push(one); }
    curUnit = null;
    start({ unit: null, stage: "mix", stageName: "今日复习", mode: "mix", boss: G.dailyBoss }, shuf(qs));
  };
  XR.startCustom = function (meta, qs) { curUnit = meta.unit || curUnit; start(meta, qs); };

  function start(meta, qs) {
    XR.hush();
    qs.forEach(q => { if (q) q._round = 0; });
    B = { meta, qs: qs.slice(), allKeys: qs.map(q => q.key).filter(Boolean), max: qs.length, hp: qs.length, combo: 0, misses: 0, missKeys: [], missed: new Set(), types: {}, qlog: [], att: null };
    $("b-boss").innerHTML = G.art(meta.boss.art); $("b-boss-name").textContent = meta.boss.name; $("b-sword").textContent = S.sword || 1;
    showScreen("battle"); arena(); render();
  }
  function arena() {
    $("b-hp").style.width = Math.round(B.hp / B.max * 100) + "%";
    $("b-hp-txt").textContent = `还剩 ${B.hp} 滴血`;
    const c = B.combo % 3; $("b-ult").style.width = (B.combo && !c ? 100 : c * 34) + "%";
    $("b-combo").textContent = B.combo >= 3 ? `🔥 连对 ${B.combo} 题！` : `连对 ${B.combo} / 3 放大招`;
    $("b-step").textContent = `还剩 ${B.qs.length} 题`;
  }
  let lock = false;
  function render() {
    const q = B.qs[0]; lock = false;
    // 12-06 防瞎点：每次出题记开始时间和这次点错的时刻
    B.att = { t0: Date.now(), miss: [] };
    const T = G.types[q.type];
    $("b-mode").textContent = T.label;
    $("q-title").innerHTML = esc(q.title || T.title || "");
    const sayText = q.say || "";
    $("q-speak").style.visibility = sayText ? "visible" : "hidden";
    $("q-speak").onclick = () => XR.say(sayText);
    fb(q.tip || "做好了就会自动打怪哦！");
    const body = $("q-body"); body.innerHTML = "";
    const fresh = body.cloneNode(false); fresh.classList.remove("cool"); body.replaceWith(fresh);
    T.render(q, fresh, api(q));
    if (sayText) setTimeout(() => XR.say(sayText), 250);
    arena();
  }
  function fb(t, k) { const f = $("q-fb"); f.className = "feedback" + (k ? " " + k : ""); f.textContent = t; }
  function stat(q, ok) {
    const t = B.types[q.type] || (B.types[q.type] = [0, 0]); t[ok ? 0 : 1]++;
    const s = S.types[q.type] || (S.types[q.type] = [0, 0]); s[ok ? 0 : 1]++;
  }
  // 12-06 每道题的明细：点了几次、花了几秒、点错之间隔多久，交给后台给家长页看
  function logQ(q, at, ok) {
    const gaps = []; let prev = 0;
    at.miss.forEach(t => { gaps.push(t - prev); prev = t; });
    B.qlog.push({ k: String(q.key || q.title || q.type).slice(0, 40), type: q.type, round: q._round || 0,
      miss: at.miss.length, sec: Math.round((Date.now() - at.t0) / 100) / 10, gaps: gaps.map(g => Math.round(g / 100) / 10), ok });
    if (B.qlog.length > 60) B.qlog.shift();
  }
  function api(q) {
    return {
      ok(read, tip) {
        if (lock) return; lock = true;
        const at = B.att || { t0: Date.now(), miss: [] };
        q._round = q._round || 0;
        logQ(q, at, true);
        // 12-06 防瞎点：这一次里点错过，就不算过关；讲完答案挪到最后，换个顺序再考一次（最多补考 2 回）
        if (at.miss.length && q._round < 2) {
          q._round++;
          B.combo = 0; arena();
          XR.sfx.ok();
          fb("✅ 对了！不过刚才点错过，等会儿换个顺序再考你一次，要一次就对哦", "ok");
          const later = () => { B.qs.push(B.qs.shift()); render(); };
          if (read) setTimeout(() => XR.say(read, () => setTimeout(later, 600)), 200);
          else { XR.say("等会儿再考你一次"); setTimeout(later, 2200); }
          return;
        }
        if (!B.missed.has(B.qs[0])) stat(q, true);
        B.combo++;
        const hero = $("b-hero"), boss = $("b-boss");
        hero.classList.remove("atk"); void hero.offsetWidth; hero.classList.add("atk");
        setTimeout(() => { boss.classList.remove("hit"); void boss.offsetWidth; boss.classList.add("hit"); B.hp = Math.max(0, B.hp - 1); arena(); }, 180);
        if (B.combo % 3 === 0) {
          XR.sfx.combo();
          let bonusHit = 0;
          if ((S.sword || 1) >= 3 && B.qs.length > 2) {
            const lastIdx = B.qs.length - 1;
            if (!B.missed.has(B.qs[lastIdx])) {
              B.qs.pop();
              bonusHit = 1;
              setTimeout(() => { B.hp = Math.max(0, B.hp - 1); arena(); }, 220);
            }
          }
          const b = $("b-banner");
          b.textContent = bonusHit
            ? `⚡ 宝剑 +${S.sword} 破甲大招！连斩 2 滴血 ⚡`
            : `⚡ 木剑 +${S.sword} 大招！连对 ${B.combo} 题 ⚡`;
          b.classList.add("show"); setTimeout(() => b.classList.remove("show"), 1250);
        } else XR.sfx.ok();
        fb("✅ " + (tip || "答对啦！"), "ok");
        const next = () => { B.qs.shift(); if (!B.qs.length) finish(); else render(); };
        if (read) setTimeout(() => XR.say(read, () => setTimeout(next, 350)), 200);
        else { XR.say(G.cheers[B.combo % G.cheers.length]); setTimeout(next, 1500); }
      },
      no(hint, read, requeue = true) {
        if (lock) return;
        if (B.att) B.att.miss.push(Date.now() - B.att.t0);
        B.combo = 0; if (!(window.XRApple && XRApple.shield())) B.misses++;
        const cur = B.qs[0];
        if (!B.missed.has(cur)) { B.missed.add(cur); stat(q, false); if (q.key) { B.missKeys.push(q.key); S.miss[q.key] = (S.miss[q.key] || 0) + 1; }
          S.wrongQ = (S.wrongQ || []).filter(x => x.k !== q.key).concat(q.key ? [{ k: q.key, q }] : []).slice(-40); XR.save(); }
        XR.sfx.no();
        const boss = $("b-boss"); boss.classList.remove("laugh"); void boss.offsetWidth; boss.classList.add("laugh");
        fb("💡 " + hint, "no"); arena();
        if (requeue) {
          lock = true;
          if (B.att) logQ(q, B.att, false);
          const go = () => { B.qs.push(B.qs.shift()); render(); };
          if (read) setTimeout(() => XR.say(read, () => setTimeout(go, 600)), 300); else setTimeout(go, 2400);
        } else {
          if (read) XR.say(read);
          // 12-06 防瞎点：点错后整道题冷却 1.5 秒，点不动，没法连着挨个试
          const body = $("q-body"); body.classList.add("cool");
          setTimeout(() => { if ($("q-body") === body) body.classList.remove("cool"); }, 1500);
        }
      },
      fb, say: XR.say, get locked() { return lock; }
    };
  }

  function finish() {
    XR.sfx.win();
    const m = B.meta, stars = B.misses === 0 ? 3 : B.misses <= 2 ? 2 : 1;
    const u = m.unit, key = u ? `${u.n}-${m.stage}` : "";
    let pet = null;
    if (m.mode === "unit") {
      const first = !S.stars[key];
      S.stars[key] = Math.max(S.stars[key] || 0, stars);
      if (m.stage === "boss" && !S.pets.includes(u.pet.id)) { S.pets.push(u.pet.id); pet = u.pet; }
      if (!ON) S.coins += m.stage === "boss" ? (first ? 50 : 5) : (first ? 30 : 5);
    }
    // 做对了的题从「今日复习」里拿掉
    const asked = new Set(B.allKeys);
    S.wrongQ = (S.wrongQ || []).filter(x => !asked.has(x.k) || B.missKeys.includes(x.k));
    XR.save();
    if (ON) {
      fetch(`/api/${G.sub}/done`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unit: u ? u.n : 0, stage: m.mode === "unit" ? m.stage : (m.mode === "bonus" ? "bonus" : "mix"), stars, miss: B.missKeys, types: B.types, pet: pet ? pet.id : "", qlog: B.qlog }) })
        .then(r => r.json()).then(d => {
          const el = document.querySelector("#win-card .win-coins");
          if (!d || !d.ok) { if (el) el.textContent = "金币没记上，跟家长说一声"; return; }
          S.coins = d.coins; XR.save();
          if (el) el.textContent = (d.got ? `🪙 +${d.got} 金币` : (d.msg || "🪙 +0")) + (d.dew ? ` · 💧 +${d.dew} 阳光露水` : "");
        }).catch(() => { const el = document.querySelector("#win-card .win-coins"); if (el) el.textContent = "金币没记上（连不上冒险岛），跟家长说一声"; });
    }
    const petHtml = pet ? `<div class="win-pet" onclick="XR.say('${esc(pet.line)}')"><div class="a">${G.art(pet.art)}</div>
      <div style="text-align:left"><div style="font-size:18px;font-weight:900;color:var(--green-deep)">🎉 新伙伴加入：${esc(pet.name)}！</div>
      <div style="font-size:15px;color:var(--muted)">「${esc(pet.line)}」（点我听它说话）</div></div></div>` : "";
    const missHtml = B.missKeys.length ? `<p style="color:var(--muted);font-size:16px">这次回炉的题：${B.missKeys.slice(0, 8).map(k => `<b>${esc(k)}</b>`).join("、")}，明天「今日复习」还会再考。</p>`
      : `<p style="font-size:18px;font-weight:900;color:var(--green-deep)">一题都没错，完美通关！</p>`;
    $("win-card").innerHTML = `<div class="win-big">${G.art(m.stage === "boss" ? m.boss.art : "hero")}</div>
      <h2>${m.stage === "boss" ? `打败${esc(m.boss.name)}！` : `${esc(m.stageName)} 通关！`}</h2>
      <div class="win-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
      <div class="win-coins">${ON ? "🪙 金币记账中…" : "🪙 金币已记"}</div>${petHtml}${missHtml}
      <div class="row" style="margin-top:8px"><button class="btn light" onclick="XR.back()">${u ? "回关卡" : "回地图"}</button>
      ${u ? `<button class="btn big" onclick="XR.nextStage()">下一关 ➜</button>` : ""}</div>`;
    showScreen("win");
    setTimeout(() => XR.say(pet ? pet.line : (m.stage === "boss" ? G.winBossLine : G.winLine)), 400);
  }
  XR.nextStage = function () {
    const u = curUnit; const i = u.stages.findIndex(s => s.k === B.meta.stage);
    if (i >= 0 && i < u.stages.length - 1) XR.startStage(i + 1);
    else { const j = G.units.indexOf(u); if (j < G.units.length - 1) openUnit(G.units[j + 1]); else XR.back(); }
  };
  XR.openPets = function () {
    $("pet-grid").innerHTML = G.units.map(u => {
      const got = S.pets.includes(u.pet.id);
      return `<div class="pet ${got ? "" : "locked"}" ${got ? `onclick="XR.say('${esc(u.pet.line)}')"` : ""}><div class="a">${G.art(u.pet.art)}</div>
        <b>${got ? esc(u.pet.name) : "？？？"}</b><small>${got ? "点我听它说话" : `打赢${esc(u.boss.name)}收服`}</small></div>`;
    }).join("");
    $("dlg-pets").showModal();
  };
  XR.state = () => S;
})();
