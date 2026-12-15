// Boot screen: visible as soon as the page arrives. If the network is slow or
// drops while the game downloads, it says so and keeps the player waiting
// calmly; after a long stall it offers "Try again". The game removes it.
(function () {
  var el = document.getElementById('boot'); if (!el) return;
  var msg = el.querySelector('.msg'); var btn = el.querySelector('button'); var t0 = Date.now();
  btn.onclick = function () { location.reload(); };
  function set(text, slow) { msg.textContent = text; msg.className = 'msg' + (slow ? ' slow' : ''); }
  function tick() {
    if (!document.getElementById('boot')) return clearInterval(iv);
    var s = (Date.now() - t0) / 1000;
    if (navigator.onLine === false) set('No network connection. Please wait — the game will keep loading when you are back online.', true);
    else if (s > 40) { set('Your network is very slow. Please wait a little longer, or try again.', true); btn.style.display = 'inline-block'; }
    else if (s > 6) set('Your network seems slow. Please wait — the game is still loading…', true);
  }
  var iv = setInterval(tick, 1000);
  addEventListener('online', function () { set('Back online — loading…'); });
  addEventListener('offline', tick);
  var mod = document.querySelector('script[type="module"]');
  if (mod) mod.addEventListener('error', function () { set('The game could not finish downloading. Check your connection and try again.', true); btn.style.display = 'inline-block'; });
})();
