// NYE ticket count: update `sold` as tickets sell.
// Read by every [data-meter] bar (homepage events row, /nye/, /seasonpass)
// and the homepage hero line.
// `passes`: season passes given away. Capped at 30 on Dec 8 2026 (sold out).
window.NYE_SALES = { sold: 30, capacity: 100, passes: 30 };

// Sales meters. While season passes remain (first `passes` sold), they count those
// down; after that they count tickets left of 100.
(function () {
  function render() {
    var s = window.NYE_SALES, sold = s.sold;
    var passPhase = sold < s.passes;
    var total = passPhase ? s.passes : s.capacity;
    var left = Math.max(total - sold, 0);
    var pct = Math.min(sold / total * 100, 100);
    var text = left === 0 ? 'Sold out'
      : passPhase ? 'of ' + s.passes + ' free season passes left'
      : (left === 1 ? 'ticket left' : 'tickets left');
    var sub = passPhase ? 'First ' + s.passes + ' buyers only'
      : left === 0 ? 'No door sales' : 'Season passes sold out. No door sales';
    document.querySelectorAll('[data-meter]').forEach(function (m) {
      m.querySelector('[data-meter-left]').textContent = left === 0 ? '' : left;
      m.querySelector('[data-meter-text]').textContent = text;
      m.querySelector('[data-meter-sub]').textContent = sub;
      var bar = m.querySelector('[data-meter-bar]');
      bar.setAttribute('aria-valuemax', total);
      bar.setAttribute('aria-valuenow', sold);
      bar.setAttribute('aria-label', (left ? left + ' ' : '') + text);
      m.hidden = false;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { bar.firstElementChild.style.width = pct + '%'; });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
