'use strict';
/* The dyslexia mode page's tool: the app's own choices on a passage, or on the whole page. Nothing chosen here is saved or
   sent. */
(() => {
  const box = document.getElementById('dyt'), set = document.getElementById('dyt-set'), all = document.getElementById('dyt-all');
  if (!box || !set || !all) return;
  const root = document.documentElement, main = document.querySelector('main');
  const now = { on: true, letters: 'lexend', tint: 'cream', shade: 0, guide: 'band', page: false };

  const pick = (k, v, label, cls = '', dot = '') => `<button type="button" class="${cls}" data-k="${k}" data-v="${v}">${dot}${label}</button>`;
  const TINTS = [['none', 'Plain'], ['cream', 'Cream'], ['blue', 'Blue'], ['green', 'Green'], ['peach', 'Peach']];
  const SHADES = [[-2, 'Lightest'], [-1, 'Lighter'], [0, 'Middle'], [1, 'Darker'], [2, 'Darkest']];
  set.innerHTML = `
    <div class="dyt-top"><span id="dyt-name">Dyslexia mode</span><button type="button" class="dyt-sw" role="switch" aria-labelledby="dyt-name" data-k="on"><i></i></button></div>
    <fieldset><legend>Letters</legend><div class="dyt-row">${pick('letters', 'lexend', 'Lexend')}${pick('letters', 'open', 'OpenDyslexic', 'dyt-f-open')}</div></fieldset>
    <fieldset><legend>Line guide</legend><div class="dyt-row">${pick('guide', 'off', 'Off')}${pick('guide', 'band', 'Band')}${pick('guide', 'fade', 'Fade the rest')}</div></fieldset>
    <fieldset><legend>Page color</legend><div class="dyt-row">${TINTS.map(([v, n]) => pick('tint', v, n, '', `<i data-tint="${v}"></i>`)).join('')}</div></fieldset>
    <fieldset id="dyt-shades"><legend>Lighter or darker</legend><div class="dyt-row">${SHADES.map(([v, n]) => `<button type="button" class="dyt-shade" data-k="shade" data-v="${v}" aria-label="${n}" title="${n}"><i data-shade="${v}"></i></button>`).join('')}</div></fieldset>`;
  set.hidden = all.hidden = false;

  const wear = (el, on) => {
    el.classList.toggle('dy-on', on);
    for (const k of ['letters', 'tint', 'shade']) on ? (el.dataset[k] = now[k]) : delete el.dataset[k];
  };
  const draw = () => {
    wear(box, now.on);
    wear(root, now.on && now.page);
    set.querySelectorAll('[data-k]').forEach(b => {
      if (b.dataset.k === 'on') b.setAttribute('aria-checked', String(now.on));
      else b.setAttribute('aria-pressed', String(String(now[b.dataset.k]) === b.dataset.v));
    });
    set.querySelectorAll('fieldset').forEach(f => (f.hidden = !now.on));
    set.querySelectorAll('.dyt-shade i').forEach(i => (i.dataset.tint = now.tint));
    set.querySelector('#dyt-shades').hidden = !now.on || now.tint === 'none';
    all.hidden = !now.on;
    all.firstElementChild.textContent = now.page ? 'Put the rest of the page back' : 'Show this whole page this way';
    all.firstElementChild.setAttribute('aria-pressed', String(now.page));
    soon();
  };
  set.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    const k = b.dataset.k;
    now[k] = k === 'on' ? !now.on : k === 'shade' ? +b.dataset.v : b.dataset.v;
    draw();
  });
  all.firstElementChild.addEventListener('click', e => {
    // (the letters above change size: the button stays where it was pressed)
    const was = e.currentTarget.getBoundingClientRect().top, b = e.currentTarget;
    now.page = !now.page;
    draw();
    const hold = () => scrollBy({ top: b.getBoundingClientRect().top - was, behavior: 'instant' });
    hold();
    document.fonts.ready.then(hold);
  });

  /* ---------- the line guide ---------- */
  const g = document.createElement('div'), band = document.createElement('i'), passage = box.querySelector('.dyt-page');
  g.className = 'dy-guide';
  g.hidden = true;
  g.setAttribute('aria-hidden', 'true');
  g.append(band);
  passage.append(g);
  let at = null, raf = 0; // (until a line is pointed at, the guide shows on the passage's first line)
  const soon = () => { raf = raf || requestAnimationFrame(place); };
  const caret = (x, y) => {
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p && [p.offsetNode, p.offset]; }
    const r = document.caretRangeFromPoint && document.caretRangeFromPoint(x, y);
    return r && [r.startContainer, r.startOffset];
  };
  const lineAt = (x, y) => {
    const hit = document.elementFromPoint(x, y), p = hit && hit.closest('p, li, dd');
    if (!p || hit.closest('button, .badge, .get-btn, .more, .from') || !(passage.contains(p) || (now.page && main.contains(p)))) return null;
    const c = caret(x, y);
    if (!c || !c[0] || c[0].nodeType !== 3 || !p.contains(c[0])) return null;
    const r = document.createRange();
    let best = null;
    for (const o of [c[1], c[1] - 1]) {
      if (o < 0 || o >= c[0].length) continue;
      r.setStart(c[0], o);
      r.setEnd(c[0], o + 1);
      for (const b of r.getClientRects()) if (b.height && (!best || Math.abs(b.top + b.height / 2 - y) < Math.abs(best.top + best.height / 2 - y))) best = b;
    }
    const lh = parseFloat(getComputedStyle(p).lineHeight) || 30;
    return best && Math.abs(best.top + best.height / 2 - y) <= lh / 2 + 2 ? { p, mid: best.top + best.height / 2, lh } : null;
  };
  const first = () => {
    const p = passage.querySelector('p'), n = p && [...p.childNodes].find(x => x.nodeType === 3 && x.data.trim());
    if (!n) return null;
    const r = document.createRange();
    r.setStart(n, 0);
    r.setEnd(n, 1);
    const b = r.getBoundingClientRect();
    return { p, mid: b.top + b.height / 2, lh: parseFloat(getComputedStyle(p).lineHeight) };
  };
  function place() {
    raf = 0;
    const L = !now.on || now.guide === 'off' ? null : at ? lineAt(...at) : first();
    g.hidden = !L;
    if (!L) return;
    const host = passage.contains(L.p) ? passage : main, h = host.getBoundingClientRect(), b = L.p.getBoundingClientRect();
    if (g.parentNode !== host) host.append(g);
    g.dataset.mode = now.guide;
    const top = Math.max(0, h.top), end = Math.min(innerHeight, h.bottom);
    Object.assign(g.style, { left: `${h.left}px`, top: `${top}px`, width: `${h.width}px`, height: `${Math.max(0, end - top)}px` });
    Object.assign(band.style, { left: `${b.left - 8 - h.left}px`, top: `${L.mid - L.lh / 2 - top}px`, width: `${b.width + 16}px`, height: `${L.lh}px` });
  }
  const point = e => { at = [e.clientX, e.clientY]; soon(); };
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') point(e); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !e.target.closest('button, a')) point(e); }, { passive: true });
  addEventListener('scroll', soon, { passive: true });
  addEventListener('resize', soon);
  document.fonts.addEventListener('loadingdone', soon);
  draw();
})();
