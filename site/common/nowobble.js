// 闯关页面不晃（12-04 小助手）：iPad 上手指在空白处拖，整页会跟着弹/晃。
// 页面放得下的时候就不让整页跟着手指走；页面里自己能滚的框（对话框、列表）照常滚；也不让两指把页面放大。
(function () {
  var st = document.createElement('style');
  st.textContent = 'html,body{overscroll-behavior:none}body{touch-action:manipulation}';
  document.head.appendChild(st);
  function canScroll(el, dy) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      var cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) {
        if (dy < 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;  // 往上推 → 往下滚
        if (dy > 0 && el.scrollTop > 0) return true;
      }
    }
    return false;
  }
  var y0 = 0;
  document.addEventListener('touchstart', function (e) { if (e.touches.length === 1) y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (e.touches.length > 1) { e.preventDefault(); return; }                 // 两指不缩放
    var page = document.scrollingElement || document.documentElement;
    var pageFits = page.scrollHeight <= window.innerHeight + 4;
    if (!pageFits) return;                                                    // 页面比屏幕长，就让它正常上下滚
    if (canScroll(e.target, e.touches[0].clientY - y0)) return;
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
})();
