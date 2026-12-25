/* Counts presses of the App Store, Mac and Microsoft buttons: which button, on which page, and nothing about who pressed it.
   The link goes straight where it always did; the note is sent beside it, and a failed one changes nothing. */
(() => {
  const COUNT = location.hostname === 'solomonbible.com' ? 'https://counter.solomon-counter.workers.dev' : 'http://localhost:8787';
  const BUTTONS = [
    ['appstore', 'https://apps.apple.com/'],
    ['microsoft', 'https://apps.microsoft.com/'],
    ['android', 'https://github.com/solomonbible/solomonbible.github.io/releases/download/android/'],
    ['mac', 'https://github.com/solomonbible/solomonbible.github.io/releases/'],
  ];
  const last = {};
  const press = e => {
    const a = e.target.closest && e.target.closest('a[href]');
    const b = a && (e.type === 'click' || e.button === 1) && BUTTONS.find(([, at]) => a.href.startsWith(at));
    if (!b) return;
    const now = Date.now();
    if (now - (last[b[0]] || 0) < 2000) return; // a double click is one press
    last[b[0]] = now;
    const page = location.pathname.replace(/index\.html$/, '');
    try {
      fetch(`${COUNT}/press?what=${b[0]}&page=${encodeURIComponent(page)}`, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(() => {});
    } catch (err) { /* the button works the same, counted or not */ }
  };
  document.addEventListener('click', press);
  document.addEventListener('auxclick', press); // a middle click opens a new tab without a click event
})();
