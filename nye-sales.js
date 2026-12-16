// NYE ticket count: update `sold` as tickets sell.
// Read by every [data-meter] bar (homepage events row, /nye/, /seasonpass)
// and the homepage hero line.
// passEnds: last day to get a season pass (shown on meters + homepage hero).
// Season passes closed Dec 15 at 34 sold: passes = 34 ends the pass phase.
// showCount: false hides the tickets-left meters; hero says GA is on sale instead.
window.NYE_SALES = { sold: 34, capacity: 100, passes: 34, passEnds: '', showCount: false };

// Sales meters. While season passes remain (first `passes` sold), they count those
// down; after that they count tickets left of 100.
(function () {
  function render() {
    var s = window.NYE_SALES, sold = s.sold;
    var passPhase = sold < s.passes;
    if (!passPhase && s.showCount === false && sold < s.capacity) return;
    var total = passPhase ? s.passes : s.capacity;
    var left = Math.max(total - sold, 0);
    var pct = Math.min(sold / total * 100, 100);
    var text = left === 0 ? 'Sold out'
      : passPhase ? 'of ' + s.passes + ' free season passes left'
      : (left === 1 ? 'ticket left' : 'tickets left');
    var sub = passPhase ? (s.passEnds ? 'Last week. Ends ' + s.passEnds : 'First ' + s.passes + ' buyers only') : 'No door sales';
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
