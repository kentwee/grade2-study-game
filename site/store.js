// 二年级学习游戏 · 本机记账：名字、金币、进度全存在这台设备的浏览器里。
// 做法：拦下页面发给 /api/ 的请求，在这里算完直接回（规则照搬原来的 server.py 和 config.json）。
(function () {
  var KEY = 'g2_save_v1';
  var CFG = { start: 100, swordCost: 500, first: 30, boss: 50, replay: 5, cap: 150, seed: 100, fert: 40, plots: 3, maxFruit: 3, dewCap: 3, perEra: 10,
    eras: ['🪵 木头时代', '⚒️ 铁器时代', '🥇 黄金时代', '💎 钻石时代', '🌟 星星时代'] };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function day(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function stamp() { var d = new Date(); return day(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
  function tail(a, n) { return a.length > n ? a.slice(-n) : a; }
  function int(v, d) { v = parseInt(v, 10); return isNaN(v) ? d : v; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function fresh(name) {
    return { v: 1, name: name || '', coins: CFG.start, sword: 1, levels: { '数学': 0, '语文': 0, '英语': 0 },
      ledger: [{ t: stamp(), d: CFG.start, why: '见面礼' }] };
  }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {}
    return fresh('');
  }
  function save(s) {
    s.ledger = tail(s.ledger, 200);
    try { localStorage.setItem(KEY, JSON.stringify(s)); }
    catch (e) { alert('进度没存上。请不要用「无痕 / 隐私」窗口玩。'); }
  }
  function addCoins(s, d, why) { s.coins = Math.max(0, s.coins + d); s.ledger.push({ t: stamp(), d: d, why: why }); }

  // ---------- 菜园 ----------
  var STAGES = ['种子', '小芽', '小树苗', '小树', '苹果树'];
  function gardenOf(s) {
    var g = s.garden || (s.garden = { plots: [], apples: 0, eaten: 0, dew: 0, wood: 0, fence_lv: 0, log: [] });
    while (g.plots.length < CFG.plots) g.plots.push(null);
    g.log = tail(g.log || [], 100);
    return g;
  }
  function awardDew(s, n) {
    var g = gardenOf(s), t = day(), dd = g.dew_days || (g.dew_days = {});
    var got = Math.max(0, Math.min(n, CFG.dewCap - (dd[t] || 0)));
    if (got) { g.dew = (g.dew || 0) + got; dd[t] = (dd[t] || 0) + got; }
    return got;
  }
  function gardenView(s) {
    var g = gardenOf(s), t = day();
    return { plots: g.plots.map(function (p) {
      return p ? { kind: 'apple', stage: p.stage, name: STAGES[p.stage], fruit: p.fruit || 0, watered: p.water_day === t,
        fed: p.fert_day === t, dewed: p.dew_day === t, planted: p.planted } : null; }),
      apples: g.apples || 0, eaten: g.eaten || 0, dew: g.dew || 0, wood: g.wood || 0, fence_lv: g.fence_lv || 0, coins: s.coins,
      price: { seed: CFG.seed, fert: CFG.fert, wood_fert: 10 }, max_fruit: CFG.maxFruit, stages: STAGES };
  }
  function grow(t) {
    if (t.stage < STAGES.length - 1) { t.stage++; return 'grow'; }
    if ((t.fruit || 0) < CFG.maxFruit) { t.fruit = (t.fruit || 0) + 1; return 'fruit'; }
    return 'full';
  }
  function no(msg) { return { ok: false, msg: msg }; }
  function gardenAct(s, b) {
    var g = gardenOf(s), act = b.act, today = day();
    var ok = function (extra) { save(s); return Object.assign({ ok: true, garden: gardenView(s) }, extra); };
    if (act === 'eat') { if ((g.apples || 0) <= 0) return no('篮子里没有苹果了'); g.apples--; g.eaten = (g.eaten || 0) + 1; return ok(); }
    if (act === 'chop') { g.wood = Math.min(99, (g.wood || 0) + clamp(int(b.n, 2), 1, 3)); return ok({ wood: g.wood }); }
    if (act === 'eyerest') {
      var er = g.eyerest_days || (g.eyerest_days = {});
      if ((er[today] || 0) >= 2) return ok({ dew_got: 0 });
      er[today] = (er[today] || 0) + 1; g.dew = (g.dew || 0) + 1; return ok({ dew_got: 1 });
    }
    if (act === 'fence') {
      if ((g.wood || 0) < 10) return no('升级篱笆要 10 块木头，去砍几棵树吧！');
      g.wood -= 10; g.fence_lv = Math.min(3, (g.fence_lv || 0) + 1); return ok({ res: 'fence' });
    }
    var i = int(b.plot, -1);
    if (i < 0 || i >= g.plots.length) return no('没找到这块地');
    var t = g.plots[i], res = null;
    if (act === 'plant') {
      if (t) return no('这块地已经种上啦');
      if (s.coins < CFG.seed) return no('种子要 ' + CFG.seed + ' 金币，再攒攒！');
      addCoins(s, -CFG.seed, '买苹果树种子'); g.plots[i] = { kind: 'apple', stage: 0, fruit: 0, planted: today }; res = 'plant';
    } else if (!t) return no('先种一棵树吧');
    else if (act === 'water') { if (t.water_day === today) return no('今天已经浇过水啦，明天再来！'); t.water_day = today; res = grow(t); }
    else if (act === 'fert') {
      if (t.fert_day === today) return no('今天已经施过肥啦，明天再来！');
      if (b.use_wood && (g.wood || 0) >= 10) g.wood -= 10;
      else { if (s.coins < CFG.fert) return no('肥料要 ' + CFG.fert + ' 金币（或攒 10 块木头免费换木灰肥）！'); addCoins(s, -CFG.fert, '买肥料'); }
      t.fert_day = today; res = grow(t);
    } else if (act === 'dew') {
      if (t.dew_day === today) return no('这棵树今天已经喝过阳光露水啦！');
      if ((g.dew || 0) <= 0) return no('还没有阳光露水，去三科拿满三星就有！');
      g.dew--; t.dew_day = today; res = grow(t);
    } else if (act === 'pick') {
      var n = t.fruit || 0; if (!n) return no('还没结苹果呢'); t.fruit = 0; g.apples = (g.apples || 0) + n; res = 'pick' + n;
    } else return { ok: false };
    return ok({ res: res });
  }

  // ---------- 三科闯关 ----------
  var SUBJ = { math: ['数学', '数学火山'], chinese: ['语文', '语文森林'], english: ['英语', '英语海岛'] };
  var STAGE_ZH = { c1: '第1关', c2: '第2关', c3: '第3关', boss: '守关怪', vocab: '词汇探险', forge: '拼词工坊', story: '句子剧场', king: '岛主大挑战', mix: '一键体验' };
  function starCoins(base, stars) { return Math.round(base * clamp(stars, 0, 3) / 3); }
  function coinsFor(base, first, prev, stars, practice) {
    if (practice) return stars === 3 ? CFG.replay : (stars === 2 ? 2 : 0);
    if (first) return starCoins(base, stars);
    if (stars > prev) return starCoins(base, stars) - starCoins(base, prev);
    return stars === 3 ? CFG.replay : 0;
  }
  function subjState(s, sub) {
    var e = s[sub] || {}, miss = {};
    Object.entries(e.miss || {}).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 20).forEach(function (x) { miss[x[0]] = x[1]; });
    return { coins: s.coins, sword: s.sword, stars: e.stars || {}, pets: e.pets || [], miss: miss };
  }
  function subjDone(s, sub, b) {
    var zh = SUBJ[sub][0], land = SUBJ[sub][1], en = sub === 'english';
    var unit = int(b.unit, NaN), stage = String(b.stage).slice(0, 10), stars = clamp(int(b.stars, 1), 1, 3);
    var okStages = en ? ['listen', 'read', 'sent', 'boss', 'vocab', 'forge', 'story', 'king', 'mix'] : ['c1', 'c2', 'c3', 'boss', 'mix', 'bonus'];
    if (isNaN(unit) || okStages.indexOf(stage) < 0) return { ok: false };
    var practice = stage === 'mix' || stage === 'bonus', key = unit + '-' + stage, today = day();
    var e = s[sub] || (s[sub] = { stars: {}, miss: {}, days: {}, log: [], types: {}, pets: [] });
    var first = !(key in e.stars) && (en || !practice), prev = e.stars[key] || 0;
    var base = (stage === 'boss' || stage === 'king') ? CFG.boss : CFG.first;
    var used = e.days[today] || 0;
    var got = clamp(coinsFor(base, first, prev, stars, practice), 0, Math.max(0, CFG.cap - used));
    if (en || !practice) e.stars[key] = Math.max(prev, stars);  // 原版英语的「一键体验」也记星、第一次也算一关
    (b.miss || []).slice(0, 30).forEach(function (w) { w = String(w).slice(0, 40); e.miss[w] = (e.miss[w] || 0) + 1; });
    var pet = String(b.pet || '').slice(0, 20);
    if (pet && e.pets.indexOf(pet) < 0) e.pets.push(pet);
    e.days[today] = used + got;
    e.log = tail(e.log.concat([{ t: stamp(), key: key, stars: stars, got: got }]), 100);
    if (first) s.levels[zh] = (s.levels[zh] || 0) + 1;
    var dew = (!practice && stars === 3 && prev < 3) ? awardDew(s, 1) : 0;
    if (got) addCoins(s, got, land + ' 第' + unit + '站 ' + (STAGE_ZH[stage] || stage) + ' ' + '⭐'.repeat(stars));
    save(s);
    var msg = got ? '' : (used >= CFG.cap ? '今天' + land + '的金币领满啦，明天再来拿！' : '这次点错太多，没拿到金币。一次就答对，金币才多哦！');
    return { ok: true, got: got, dew: dew, msg: msg, coins: s.coins };
  }

  // ---------- 家具、每日任务、岛民 ----------
  var ITEMS = [
    ['bed_wood','小木床','bed',0,'start'],['bed_rocket','火箭床','bed',380,'shop'],['bed_dino','恐龙床','bed',380,'shop'],
    ['rug_round','圆圆地毯','rug',0,'start'],['rug_rainbow','彩虹地毯','rug',80,'shop'],['rug_map','藏宝图地毯','rug',120,'shop'],
    ['desk_wood','小书桌','desk',0,'start'],['desk_globe','地球仪','desktop',100,'shop'],
    ['lamp_star','星星落地灯','lamp',90,'shop'],['lamp_moon','月亮夜灯','lamp',0,'quest'],
    ['sofa_blue','蓝色小沙发','sofa',150,'shop'],['sofa_bean','懒人豆袋','sofa',120,'shop'],['shelf_book','书架','shelf',120,'shop'],
    ['plant_cactus','仙人掌','plant',50,'shop'],['plant_sun','向日葵','plant',60,'shop'],
    ['poster_volcano','火山海报','wall',40,'shop'],['poster_space','太空海报','wall',40,'shop'],['tv_game','电视游戏机','tv',350,'shop'],
    ['piano','小钢琴','music',320,'shop'],['drum','小架子鼓','music',260,'shop'],
    ['dino_model','霸王龙模型','toy',220,'shop'],['rocket_model','火箭模型','toy',180,'shop'],['telescope','天文望远镜','window',280,'shop'],
    ['aquarium','锦鲤鱼缸','corner',0,'quest'],['trophy_gold','金色大奖杯','trophy',0,'quest'],
    ['plush_panda','团团抱枕','plush1',0,'friend'],['plush_deer','鹿鹿抱枕','plush2',0,'friend'],['plush_penguin','波波抱枕','plush3',0,'friend'],
    ['bed_double','蓝色大床','bed',260,'shop'],['rug_oval','蓝色椭圆地毯','rug',60,'shop'],['rug_stripe','黄色条纹地毯','rug',70,'shop'],
    ['lamp_warm','暖暖落地灯','lamp',80,'shop'],['armchair_yellow','黄色扶手椅','armchair',140,'shop'],
    ['table_tea','小茶几','coffee',90,'shop'],['cabinet_deco','小柜子','cabinet',110,'shop'],
    ['cactus_ball','小仙人球','plant2',30,'shop'],['lamp_desk','小台灯','desktop2',50,'shop'],['books_row','一排小书','desktop',40,'shop'],
    ['bamboo','竹子盆景','plant2',0,'friend'],['scroll_poem','古诗卷轴','wall2',0,'friend'],['snow_globe','雪花水晶球','desktop2',0,'friend']
  ].map(function (x) { return { id: x[0], name: x[1], slot: x[2], price: x[3], src: x[4] }; });
  var BY = {}; ITEMS.forEach(function (i) { BY[i.id] = i; });
  var VILL = { panda: ['团团', '数学', 'plush_panda', 'bamboo'], deer: ['鹿鹿', '语文', 'plush_deer', 'scroll_poem'], penguin: ['波波', '英语', 'plush_penguin', 'snow_globe'] };

  function lifeOf(s) {
    var L = s.life || (s.life = {});
    L.owned = L.owned || ITEMS.filter(function (i) { return i.src === 'start'; }).map(function (i) { return i.id; });
    L.use = L.use || {}; L.quests = L.quests || {}; L.streak = L.streak || { n: 0, last: '' }; L.vill = L.vill || {};
    Object.keys(VILL).forEach(function (k) { L.vill[k] = L.vill[k] || { hearts: 0, days: {} }; });
    L.owned.forEach(function (id) { if (BY[id] && !(BY[id].slot in L.use)) L.use[BY[id].slot] = id; });
    return L;
  }
  function quests(s) {
    var L = lifeOf(s), t = day();
    var subj = [['math', '🌋 去数学火山闯 1 关'], ['chinese', '🌳 去语文森林闯 1 关'], ['english', '🏝️ 去英语海岛闯 1 关']];
    var k = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5) % 3;
    var q = [subj[k], subj[(k + 1) % 3]].map(function (x) {
      return { id: x[0], text: x[1], done: ((s[x[0]] || {}).log || []).some(function (l) { return String(l.t).indexOf(t) === 0; }) }; });
    q.push({ id: 'villager', text: '🐼 帮岛民答一组题（找头上有「？」的小伙伴）', done: Object.values(L.vill).some(function (v) { return v.days[t] > 0; }) });
    q.push({ id: 'garden', text: '💧 给家门口的苹果树浇水', done: gardenOf(s).plots.some(function (p) { return p && p.water_day === t; }) });
    return { date: t, list: q, all_done: q.every(function (x) { return x.done; }), claimed: !!(L.quests[t] || {}).claimed, streak: L.streak.n };
  }
  function lifeView(s) {
    var L = lifeOf(s), t = day(), vill = {};
    Object.keys(VILL).forEach(function (k) { var v = VILL[k];
      vill[k] = { name: v[0], subj: v[1], hearts: L.vill[k].hearts, today: L.vill[k].days[t] || 0, gift3: BY[v[2]].name, gift7: BY[v[3]].name }; });
    return { coins: s.coins, owned: L.owned, use: L.use, catalog: ITEMS, quests: quests(s), vill: vill };
  }
  function give(L, id) {
    if (L.owned.indexOf(id) >= 0) return null;
    L.owned.push(id); L.use[BY[id].slot] = id; return { id: id, name: BY[id].name };
  }
  function lifeAct(s, b) {
    var L = lifeOf(s), t = day(), res = { ok: true };
    if (b.act === 'buy') {
      var it = BY[b.id];
      if (!it || it.src !== 'shop') return no('这件熊老板没有卖哦');
      if (L.owned.indexOf(it.id) >= 0) return no('你已经有啦，回家看看吧！');
      if (s.coins < it.price) return no('「' + it.name + '」要 ' + it.price + ' 金币，再去闯几关攒一攒！');
      addCoins(s, -it.price, '买家具：' + it.name); res.got = give(L, it.id);
    } else if (b.act === 'use') {
      if (L.owned.indexOf(b.id) < 0) return no('还没有这件');
      L.use[BY[b.id].slot] = b.id;
    } else if (b.act === 'claim') {
      var q = quests(s);
      if (!q.all_done) return no('今天的任务还没做完哦！');
      if (q.claimed) return no('今天的宝箱已经开过啦，明天再来！');
      L.quests[t] = { claimed: true };
      var y = day(new Date(Date.now() - 864e5));
      L.streak = { n: L.streak.last === y ? L.streak.n + 1 : 1, last: t };
      var bonus = 60 + (L.streak.n % 7 === 0 ? 40 : 0);
      addCoins(s, bonus, '每日任务宝箱（连续 ' + L.streak.n + ' 天）');
      var pool = ['aquarium', 'lamp_moon', 'trophy_gold'].filter(function (i) { return L.owned.indexOf(i) < 0; });
      if (!pool.length) pool = ITEMS.filter(function (i) { return i.src === 'shop' && L.owned.indexOf(i.id) < 0; })
        .sort(function (a, c) { return a.price - c.price; }).slice(0, 4).map(function (i) { return i.id; });
      res.got = pool.length ? give(L, pool[Math.floor(Math.random() * pool.length)]) : null;
      res.coins = bonus; res.dew = awardDew(s, 1); res.streak = L.streak.n;
    } else if (b.act === 'villager') {
      var v = L.vill[b.npc], info = VILL[b.npc];
      if (!v) return { ok: false };
      var n = clamp(int(b.n, 0), 0, 8), ok1 = clamp(int(b.ok, 0), 0, 8), rounds = v.days[t] || 0, coins = 0, heart = false, gift = null;
      if (n >= 5 && rounds < 2) {
        coins = 4 * Math.min(ok1, n); v.days[t] = rounds + 1; v.hearts = Math.min(10, v.hearts + 1); heart = true;
        if (coins) addCoins(s, coins, '帮' + info[0] + '答题（一次答对 ' + ok1 + '/' + n + '）');
        if (v.hearts >= 3) gift = give(L, info[2]);
        if (v.hearts >= 7 && !gift) gift = give(L, info[3]);
        if (ok1 === n) awardDew(s, 1);
      } else if (n >= 5) v.days[t] = rounds + 1;
      Object.assign(res, { coins: coins, heart: heart, hearts: v.hearts, gift: gift, more: rounds + 1 < 2 });
    } else return { ok: false };
    save(s); res.life = lifeView(s); return res;
  }

  // ---------- 总状态 ----------
  function publicState(s) {
    var total = Object.values(s.levels).reduce(function (a, b) { return a + b; }, 0);
    var i = Math.min(Math.floor(total / CFG.perEra), CFG.eras.length - 1), g = s.garden || {};
    return { coins: s.coins, sword: s.sword, levels: s.levels, total: total, era: CFG.eras[i], next_era: CFG.eras[Math.min(i + 1, CFG.eras.length - 1)],
      era_progress: total % CFG.perEra, per_era: CFG.perEra, monsters: [], subs: [], chat: [], orders: [], jarvis_busy: false,
      pets: { math: (s.math || {}).pets || [], chinese: (s.chinese || {}).pets || [], english: (s.english || {}).pets || [] },
      wood: g.wood || 0, dew: g.dew || 0, play: { left: 0, today: 0, max: 0 },
      price: { play_cost: 0, play_minutes: 0, sword_cost: CFG.swordCost, jarvis_cost: 0, coin_per_monster: 20, coin_per_correct: 20 } };
  }

  function handle(path, b) {
    var s = load(), m;
    if ((m = path.match(/^\/api\/(math|chinese|english)$/))) return subjState(s, m[1]);
    if ((m = path.match(/^\/api\/(math|chinese|english)\/done$/))) return subjDone(s, m[1], b || {});
    if (path === '/api/state') return publicState(s);
    if (path === '/api/garden') return b ? gardenAct(s, b) : gardenView(s);
    if (path === '/api/life') return b ? lifeAct(s, b) : lifeView(s);
    if (path === '/api/buy' && b && b.item === 'sword') {
      if (s.coins < CFG.swordCost) return { ok: false, msg: '金币还不够，再攒攒！' };
      addCoins(s, -CFG.swordCost, '木剑升到 +' + (s.sword + 1)); s.sword++; save(s); return { ok: true, state: publicState(s) };
    }
    return { ok: false, msg: '这一版没有这个功能' };
  }

  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = new URL(typeof input === 'string' ? input : input.url, location.href);
    if (url.origin !== location.origin || url.pathname.indexOf('/api/') !== 0) return realFetch(input, init);
    var body = null;
    if (init && String(init.method).toUpperCase() === 'POST') { try { body = JSON.parse(init.body); } catch (e) { body = {}; } }
    return Promise.resolve(new Response(JSON.stringify(handle(url.pathname, body)), { headers: { 'Content-Type': 'application/json' } }));
  };

  // ---------- 名字：页面里写 {名} 的地方换成孩子的名字 ----------
  var name = load().name;
  var girl = load().gender === 'girl';
  var WORDS = [['{名}勇士', '{名}公主'], ['勇士{名}', '公主{名}'], ['黄金剑', '金魔法棒'], ['钻石剑', '钻石魔法棒'], ['星光剑', '星光魔法棒'],
    ['宝剑', '魔法棒'], ['木剑', '魔法棒'], ['挥剑', '挥魔法棒'], ['剑身', '星星'], ['剑气', '魔力'], ['新剑光', '新魔光'], ['下一剑', '下一招'], ['一剑', '一下'], ['勇士', '公主'], ['剑 +', '魔法棒 +'], ['\u2694\uFE0F', '\u2728'], ['\uD83D\uDDE1\uFE0F', '\u2728']];
  function fill(t) {
    if (typeof t !== 'string') return t;
    if (girl) WORDS.forEach(function (w) { if (t.indexOf(w[0]) >= 0) t = t.split(w[0]).join(w[1]); });
    return t.indexOf('{名}') >= 0 ? t.split('{名}').join(name || '小勇士') : t;
  }
  var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C) ['fillText', 'strokeText', 'measureText'].forEach(function (fn) {
    var real = C[fn]; C[fn] = function (t) { arguments[0] = fill(t); return real.apply(this, arguments); };
  });
  var realConfirm = window.confirm.bind(window);
  window.confirm = function (t) { return realConfirm(fill(t)); };
  if (window.speechSynthesis) {
    var realSpeak = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = function (u) { u.text = fill(u.text); realSpeak(u); };
  }
  function walk(n) {
    if (n.nodeType === 3) { var v = fill(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  new MutationObserver(function (list) {
    list.forEach(function (m) { if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk); });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  function askName() {
    var box = document.createElement('div');
    box.id = 'g2-name';
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:linear-gradient(#8ed8ff,#d9f7c8);display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif';
    box.innerHTML = '<form style="background:#fff;border-radius:28px;padding:32px 36px;text-align:center;max-width:420px;width:100%;box-shadow:0 14px 40px rgba(0,0,0,.18)">' +
      '<div style="font-size:64px">🏝️</div><h2 style="margin:6px 0 4px;font-size:28px;color:#163a52">二年级学习游戏</h2>' +
      '<p style="margin:0 0 18px;font-size:18px;color:#567">你叫什么名字？</p>' +
      '<input maxlength="8" autocomplete="off" style="font-size:28px;text-align:center;width:100%;box-sizing:border-box;padding:10px;border:3px solid #9fd3ef;border-radius:16px">' +
      '<div style="display:flex;gap:14px;justify-content:center;margin-top:16px">' +
      ['boy|👦 男孩', 'girl|👧 女孩'].map(function (x) { x = x.split('|'); return '<button type="button" data-g="' + x[0] + '" style="flex:1;font-size:22px;font-weight:800;padding:14px 0;border-radius:18px;border:4px solid #d8e6ee;background:#fff;color:#163a52">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<button style="margin-top:18px;font-size:22px;font-weight:800;padding:14px 40px;border:0;border-radius:30px;background:#ffb02e;color:#2b1a00">出发！</button></form>';
    document.body.appendChild(box);
    var gender = '';
    box.querySelectorAll('[data-g]').forEach(function (btn) {
      btn.onclick = function () {
        gender = btn.dataset.g;
        box.querySelectorAll('[data-g]').forEach(function (o) { o.style.borderColor = o === btn ? '#ffb02e' : '#d8e6ee'; o.style.background = o === btn ? '#fff3d6' : '#fff'; });
      };
    });
    box.querySelector('form').onsubmit = function (ev) {
      ev.preventDefault();
      var v = box.querySelector('input').value.replace(/[<>&"'`\\{}]/g, '').trim().slice(0, 8);
      if (!v) { box.querySelector('input').focus(); return; }
      if (!gender) { alert('再选一下：男孩还是女孩？'); return; }
      var s = load(); s.name = v; s.gender = gender; save(s); location.reload();
    };
    box.addEventListener('keydown', function (e) { e.stopPropagation(); });
  }
  window.G2 = { load: load, save: save, fresh: fresh, name: name, girl: load().gender === 'girl' };
  document.addEventListener('DOMContentLoaded', function () { walk(document.documentElement); if (!name) askName(); });
})();
