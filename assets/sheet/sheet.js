/* The worksheet: choose a passage, type or print. Nothing typed is saved or sent. */
(() => {
  const ws = document.getElementById('ws');
  if (!ws) return;
  const pick = ws.querySelector('select'), own = ws.querySelector('.ws-own'), ref = own.querySelector('input');
  const texts = [...ws.querySelectorAll('blockquote')], areas = [...ws.querySelectorAll('textarea')];
  const outs = areas.map(a => {
    const o = document.createElement('span');
    o.className = 'ws-out';
    o.setAttribute('aria-hidden', 'true');
    a.after(o);
    return o;
  });
  const mine = document.createElement('blockquote');
  mine.hidden = true;
  texts[texts.length - 1].after(mine);
  function choose() {
    texts.forEach(t => { t.hidden = t.dataset.ref !== pick.value; });
    own.hidden = pick.value !== 'own';
    mine.hidden = own.hidden || !ref.value.trim();
    mine.textContent = ref.value.trim();
  }
  function print(blank) {
    outs.forEach((o, i) => {
      const said = blank ? '' : areas[i].value.trim();
      o.textContent = said;
      o.classList.toggle('blank', !said);
      if (!said) for (let n = 0; n < 2; n++) o.append(document.createElement('i'));
    });
    document.documentElement.classList.add('ws-print');
    window.print();
  }
  addEventListener('afterprint', () => document.documentElement.classList.remove('ws-print'));
  pick.addEventListener('change', choose);
  ref.addEventListener('input', choose);
  ws.querySelector('[data-print=typed]').addEventListener('click', () => print(false));
  ws.querySelector('[data-print=blank]').addEventListener('click', () => print(true));
  ws.querySelector('.ws-top').hidden = ws.querySelector('.ws-btns').hidden = false;
  choose();
})();
