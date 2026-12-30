'use strict';
/* solomonbible.com: opens Solomon's own "The whole story" (assets/story/story.js and story-night.js, from the app) over the
   page: the night sky, in this site's purple and fonts, light device or dark, as in the app.
   - Any [data-story] button opens it; so does a link to /#the-whole-story.
   - The app's settings and lookups are stood in for here: its data comes from /assets/story/data, it never opens by itself,
     and the parts that only work inside Solomon (Read it, "Opens with Solomon", Go into Solomon) are hidden. */
(() => {
  const DATA = '/assets/story/data/';
  window.S = { user: { settings: { wsOff: true } }, ready: true };
  // (the app says Tap on a touch screen and Click under a mouse)
  const touch = matchMedia('(pointer: coarse)').matches;
  window.TW = { touch, tap: touch ? 'tap' : 'click', Tap: touch ? 'Tap' : 'Click' };
  // (the night version asks for Solomon's people list for "Who was there"; the site doesn't carry it)
  window.getData = p => p === 'names/people.json' ? Promise.resolve(null) : fetch(DATA + p).then(r => { if (!r.ok) throw new Error(p); return r.json(); });
  window.nmArtURL = f => DATA + 'names/art-color/' + encodeURIComponent(f) + '?v=3';

  let loading = null, opener = null;
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
  // story.js first: the night version builds on its WS
  const load = () => loading || (loading = script('/assets/story/story.js?v=5bb6477').then(() => script('/assets/story/story-night.js?v=5bb6477')).catch(e => { loading = null; throw e; }));
  const ON_SITE = { wsn: '#auto,[data-read],[data-enter],.refs{display:none!important}' };

  function fit() {
    for (const id of ['wsn']) {
      const host = document.getElementById(id); if (!host || host.dataset.site) continue;
      host.dataset.site = '1';
      const st = document.createElement('style'); st.textContent = ON_SITE[id]; host.shadowRoot.appendChild(st);
      new MutationObserver(() => {
        const on = !host.hidden;
        document.documentElement.classList.toggle('ws-on', on);
        if (!on && opener && opener.focus) opener.focus({ preventScroll: true });
      }).observe(host, { attributes: true, attributeFilter: ['hidden'] });
    }
  }
  async function open(at) {
    opener = document.activeElement;
    const b = opener && opener.closest && opener.closest('[data-story]'); if (b) b.setAttribute('aria-busy', 'true');
    try {
      await load();
      await window.wsShow(at ? { at } : { intro: true });
      fit(); document.documentElement.classList.add('ws-on');
    } catch (e) { console.error(e); }
    finally { if (b) b.removeAttribute('aria-busy'); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-story]'); if (!b) return;
    e.preventDefault(); open(b.dataset.story || '');
  });
  if (location.hash === '#the-whole-story') open('');
})();
