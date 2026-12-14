// 苹果护盾（Antigravity优化版）：
// 1. 修复「同一道不换题关卡（如打气球、森林医生、量尺子）手滑连点多次连吞多颗苹果」的漏洞；
// 2. 修复「攒够苹果在一关里连错多题还能混完美三星」的钻空子问题：每关最多触发 1 次苹果免死护盾；
// 3. 后端扣减失败时自动回滚本地苹果数量，绝不冤枉吞苹果。
(function () {
  var apples = 0;
  var wasInBattle = false;
  var stageUsed = false;
  var protectedSig = '';
  var protectedAt = 0;

  var badge = document.createElement('div');
  badge.style.cssText = 'position:fixed;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9998;background:#fff7ed;border:3px solid #e11d48;border-radius:999px;padding:7px 16px;font:900 18px -apple-system,"PingFang SC",sans-serif;color:#9f1239;box-shadow:0 4px 0 rgba(0,0,0,0.16);display:none;pointer-events:none;transition:opacity .25s';

  var pop = document.createElement('div');
  pop.style.cssText = 'position:fixed;left:50%;top:30%;transform:translate(-50%,-50%) scale(.7);z-index:9999;background:#fff7ed;border:4px solid #e11d48;border-radius:26px;padding:18px 28px;font:900 24px -apple-system,"PingFang SC",sans-serif;color:#7c2d12;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,0.28);opacity:0;transition:all .24s;pointer-events:none;max-width:88vw';

  function mount() {
    if (!badge.parentNode && document.body) {
      document.body.appendChild(badge);
      document.body.appendChild(pop);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  function inBattle() {
    var b = document.getElementById('scr-battle');
    return !!(b && b.classList.contains('active'));
  }

  function currentQuestionSig() {
    var qt = document.getElementById('q-title') || document.getElementById('q-header');
    var qb = document.getElementById('q-body');
    var step = document.getElementById('b-step') || document.getElementById('b-hp-txt');
    var s1 = qt ? qt.textContent.trim().slice(0, 40) : '';
    var s2 = step ? step.textContent.trim().slice(0, 20) : '';
    var s3 = qb ? qb.textContent.replace(/\s+/g, ' ').trim().slice(0, 50) : '';
    return s1 + '|' + s2 + '|' + s3;
  }

  function showPop(html, ms) {
    mount();
    pop.innerHTML = html;
    pop.style.opacity = '1';
    pop.style.transform = 'translate(-50%,-50%) scale(1)';
    clearTimeout(pop._t);
    pop._t = setTimeout(function () {
      pop.style.opacity = '0';
      pop.style.transform = 'translate(-50%,-50%) scale(.7)';
    }, ms || 2000);
  }

  function draw() {
    mount();
    var active = inBattle();
    if (active && !wasInBattle) {
      stageUsed = false;
      protectedSig = '';
      protectedAt = 0;
    }
    wasInBattle = active;
    if (!active || (apples <= 0 && !stageUsed)) {
      badge.style.display = 'none';
      return;
    }
    badge.style.display = '';
    if (stageUsed) {
      badge.textContent = '🍎 本关已护盾 1 次（剩 ' + apples + '）';
      badge.style.opacity = '0.72';
    } else {
      badge.textContent = '🍎 护盾待命 × 1（篮里 ' + apples + '）';
      badge.style.opacity = '1';
    }
  }

  setInterval(draw, 400);
  fetch('/api/garden')
    .then(function (r) { return r.json(); })
    .then(function (g) { apples = (g && g.apples) || 0; draw(); })
    .catch(function () {});

  window.XRApple = {
    get count() { return apples; },
    shield: function (where) {
      var now = Date.now();
      var sig = currentQuestionSig();

      // 同一道不换题的关卡里刚吃过苹果：继续护住当前这道题，绝不连吃第 2 颗冤枉果
      if (stageUsed && sig && sig === protectedSig && (now - protectedAt) < 25000) {
        showPop('🍎 刚才那颗苹果还在守护这道题～<br><span style="font-size:17px">放心再试一次，不会多扣苹果</span>', 1500);
        return true;
      }

      // 每关最多允许吃 1 颗苹果抵消失误，防止攒苹果一路盲点混完美三星
      if (stageUsed) {
        if (apples > 0) {
          showPop('🛡️ 每关最多吃 1 颗苹果护盾哦<br><span style="font-size:17px">这道题靠真本事拿下它！</span>', 1700);
        }
        return false;
      }

      if (apples <= 0) return false;

      apples--;
      stageUsed = true;
      protectedSig = sig;
      protectedAt = now;
      draw();

      fetch('/api/garden', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ act: 'eat', where: where || location.pathname })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.ok) {
            apples++;
            draw();
          } else if (d.garden && typeof d.garden.apples === 'number') {
            apples = d.garden.apples;
            draw();
          }
        })
        .catch(function () {
          apples++;
          draw();
        });

      showPop('🍎 咔嚓！吃了一颗苹果护盾<br><span style="font-size:18px">这次按错不算，星星不会少～</span>', 2100);
      return true;
    }
  };
})();
