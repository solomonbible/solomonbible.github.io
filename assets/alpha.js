'use strict';
/* solomonbible.com/alpha/: a tester's code opens Solomon's alpha downloads, here in their own browser. /alpha-mac/ and /alpha-windows/ each hold a build scrambled with its own key, in 32 MiB pieces, and
   release.json, that key locked once for each tester's code; /alpha-mac/esv/ holds Crossway's ESV the same way, and /alpha-mac/guide/ the user guide (its pictures show the ESV). The code
   (PBKDF2-SHA-256, 600,000 rounds) unlocks the key; each piece is fetched, unscrambled (AES-256-GCM, which also proves it came
   through whole) and the file is saved. The code is never sent anywhere: when a code opens the page, and when a download
   finishes, the download counter is told which, with a stand-in for the code (see tell below).

   The page is three steps:
     1 Get the ESV Bible: it goes into the Downloads. On an iPad or iPhone, Solomon's own Get the ESV card, "Downloaded it in
       Safari already? Choose the file", copies it into Solomon's books (step 3). Solomon for Mac and Windows has it inside too.
     2 Get Solomon: iPad or iPhone (the App Store), Mac or Windows PC, the one this is picked first.
     3 Open Solomon: the last taps for what was picked in 2.
   Gold marks the step to do now; a step done turns purple with a check. */
(() => {
  const SALT = 'solomonbible.com/alpha', ITER = 600000, OSES = ['mac', 'windows', 'esv', 'guide'];
  const AT = { mac: '/alpha-mac/', windows: '/alpha-windows/', esv: '/alpha-mac/esv/', guide: '/alpha-mac/guide/' };
  const STORE = 'https://apps.apple.com/app/id6842755134';   // the App Store's Solomon, free, for iPad and iPhone
  const MAIL = 'support@solomonbible.com', PAGE = 'solomonbible.com/alpha';
  const $ = id => document.getElementById(id);
  const enc = s => new TextEncoder().encode(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const normalize = s => String(s).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
  const pretty = s => { const n = normalize(s); return n.length === 12 ? `${n.slice(0, 4)}-${n.slice(4, 8)}-${n.slice(8)}` : s; };
  const mb = n => Math.round(n / 1e6).toLocaleString();
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const subtle = window.crypto && crypto.subtle;
  const form = $('ask'), input = $('code'), note = $('code-note'), openBtn = form.querySelector('button');
  const path = $('path'), esvBtn = $('esv-go'), devs = $('devs'), panel = $('dev-panel'), last = $('open-steps');
  const say = (text, how) => { note.textContent = text; note.classList.toggle('bad', how === 'bad'); note.classList.toggle('ok', how === 'ok'); };

  // where the visitor is: 'ipad', 'phone', 'mac', 'windows', 'android' or '' (another computer)
  const plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '') + ' ' + navigator.userAgent;
  const here = /Android/.test(plat) ? 'android' : /iPhone|iPod/.test(plat) ? 'phone' : /iPad/.test(plat) || (/Mac/.test(plat) && navigator.maxTouchPoints > 1) ? 'ipad' : /Win/.test(plat) ? 'windows' : /Mac/.test(plat) ? 'mac' : '';
  const onIOS = here === 'ipad' || here === 'phone';
  const DEV = here === 'phone' ? 'iPhone' : 'iPad';
  const kindHere = onIOS ? 'ios' : here === 'mac' || here === 'windows' ? here : '';

  const st = { open: null, dev: kindHere, esv: false, sol: false, fp: '' };   // open: {mac, windows, esv} the code unlocked

  // ---- the download counter: which code opened the page and finished which download, and nothing else. The code itself
  // is never sent: only 16 hex of SHA-256 over its unlocked key, as slow to guess back as the lock -------------------------
  const COUNT = 'https://counter.solomon-counter.workers.dev';
  const told = new Set();
  function tell(what) {
    if (!COUNT || !st.fp || told.has(st.fp + what)) return;
    told.add(st.fp + what);
    try { fetch(`${COUNT}/n?h=${st.fp}&what=${what}`, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(() => {}); } catch (e) { /* counted or not, the download is the same */ }
  }
  const standIn = async bits => {
    const pre = enc('solomon-count|'), all = new Uint8Array(pre.length + bits.byteLength);
    all.set(pre); all.set(new Uint8Array(bits), pre.length);
    return [...new Uint8Array(await subtle.digest('SHA-256', all))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // ---- the lock -------------------------------------------------------------------------------------------------------
  let releases = null;
  const getReleases = () => releases || (releases = Promise.all(OSES.map(o =>
    fetch(`${AT[o]}release.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null))));
  const ivFor = i => { const iv = new Uint8Array(12); new DataView(iv.buffer).setBigUint64(4, BigInt(i)); return iv; };
  const aadFor = (f, i) => enc(`solomon-alpha|${f.os}|${f.name}|${f.size}|${f.count}|${i}`);
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  async function unlock(code) {
    const base = await subtle.importKey('raw', enc(normalize(code)), 'PBKDF2', false, ['deriveBits']);
    const [rels, bits] = await Promise.all([getReleases(),
      subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc(SALT), iterations: ITER }, base, 256)]);
    const key = await subtle.importKey('raw', bits, 'AES-GCM', false, ['decrypt']);
    const open = {};
    for (const rel of rels) {
      if (!rel || !rel.file) continue;
      for (const s of rel.slots) {
        const b = unb64(s);
        try {
          const raw = await subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: enc('solomon-alpha-slot|' + rel.file.os) }, key, b.subarray(12));
          open[rel.file.os] = { file: rel.file, made: rel.made, upd: !!rel.update, key: await subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']) };
          break;
        } catch (e) { /* not this one */ }
      }
    }
    return { open, up: rels.filter(Boolean).length, fp: await standIn(bits) };
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!subtle) { say('This browser can’t open the downloads. Please try the newest Safari, Edge or Chrome.', 'bad'); return; }
    const code = normalize(input.value);
    if (code.length !== 12) { say(code ? `That’s ${code.length} letters and numbers; a code has 12, in three groups of four.` : 'Type the code from your invitation first.', 'bad'); input.focus(); return; }
    input.value = pretty(code);
    openBtn.disabled = true; form.setAttribute('aria-busy', 'true'); say('Checking your code…');
    try {
      const { open, up, fp } = await unlock(code);
      if (!up) { releases = null; say(`The downloads can’t be reached right now. Please try again in a little while, or write to ${MAIL}.`, 'bad'); return; }
      if (!Object.keys(open).length) { say(`That code didn’t open it. Check each letter against your invitation, or write to ${MAIL}.`, 'bad'); input.select(); return; }
      say('Your code opened it. Start with step 1, just below.', 'ok');
      form.classList.add('opened');
      st.fp = fp; tell('open');
      opened(open);
    } catch (err) {
      console.error(err); releases = null;
      say(`Something went wrong opening it. Please try again, or write to ${MAIL}.`, 'bad');
    } finally { openBtn.disabled = false; form.removeAttribute('aria-busy'); }
  });

  // ---- the three steps ------------------------------------------------------------------------------------------------
  function opened(open) {
    const first = !st.open;
    st.open = open;
    path.classList.remove('locked');
    if (first) path.classList.add('lit');
    devs.disabled = false;
    esvBtn.disabled = !open.esv;
    $('guide').hidden = !open.guide;
    if (!open.esv) setState($('st1'), `The ESV isn’t up yet. Write to ${MAIL} and we’ll send it.`);
    if (here === 'android') { const w = $('ap-where'); w.hidden = false; w.textContent = `Solomon isn’t on Android phones yet. On a Mac, a Windows PC, an iPad or an iPhone, open ${PAGE} and type your code there.`; }
    draw();
    const top = $('st1').getBoundingClientRect().top + scrollY - 24;
    scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => (esvBtn.disabled ? devs.querySelector('input') : esvBtn).focus({ preventScroll: true }), 500);
  }

  // which step is the one to do now; the device picked; step 2's panel and step 3's taps
  function draw() {
    const cur = !st.open ? 0 : !st.esv && st.open.esv ? 1 : !st.sol ? 2 : 3;
    [1, 2, 3].forEach(n => {
      const li = $('st' + n);
      li.classList.toggle('cur', n === cur);
      li.classList.toggle('done', (n === 1 && st.esv) || (n === 2 && st.sol));
    });
    esvBtn.className = 'ap-btn ' + (cur === 1 || !st.open ? 'gold' : 'quiet');
    for (const lab of devs.querySelectorAll('.ap-dev')) {
      const v = lab.querySelector('input').value;
      lab.classList.toggle('here', v === kindHere);
      lab.classList.toggle('on', v === st.dev);
      lab.querySelector('input').checked = v === st.dev;
    }
    drawPanel(cur);
    drawLast();
  }

  let panelFor = '';
  function drawPanel(cur) {
    const key = `${st.dev}|${!!st.open}`;
    if (key === panelFor) {   // (the same panel: only its button's colour follows the step; a download keeps going)
      const b = panel.querySelector('.ap-btn');
      if (b) { b.classList.toggle('gold', cur === 2); b.classList.toggle('quiet', cur > 2); }
      return;
    }
    panelFor = key; panel.textContent = '';
    if (!st.open || !st.dev) return;
    const d = st.dev, gold = cur === 2 ? ' gold' : '';
    if (d === 'ios') {
      if (!onIOS) { panel.innerHTML = `<p class="ap-elsewhere">Do all three steps <b>on the iPad or iPhone itself</b>: open <b>${PAGE}</b> there in Safari and type your code. The ESV has to go into that iPad’s or iPhone’s own Downloads.</p>`; return; }
      panel.innerHTML = `<div class="ap-do"><a class="ap-btn${gold}" href="${STORE}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>Get Solomon on the App Store</a></div>
        <p class="ap-meta">Free · No code needed · Tap Get, and Solomon goes on your Home Screen. The App Store keeps it up to date.</p>`;
      panel.querySelector('a').addEventListener('click', () => { st.sol = true; setTimeout(draw, 300); });
      return;
    }
    const name = d === 'mac' ? 'Mac' : 'Windows PC', o = st.open[d];
    if (onIOS || here === 'android') {
      panel.innerHTML = `<p class="ap-elsewhere">Solomon for ${name} is downloaded <b>on the ${name} itself</b>: open <b>${PAGE}</b> there and type your code.</p>`;
      return;
    }
    if (!o) { panel.innerHTML = `<p class="ap-elsewhere">Solomon for ${name} isn’t up yet. Write to <b>${MAIL}</b> and we’ll let you know when it is.</p>`; return; }
    const f = o.file;
    panel.innerHTML = `<div class="ap-do"><button class="ap-btn${gold}" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/></svg>Download Solomon for ${d === 'mac' ? 'Mac' : 'Windows'}</button><span class="ap-state" role="status" aria-live="polite"></span></div>
      <p class="ap-meta">${esc([f.version && 'Version ' + f.version, mb(f.size) + ' MB', needs(f)].filter(Boolean).join(' · '))}${here && here !== d ? ` · For ${d === 'mac' ? 'a Mac' : 'a Windows PC'}, not this ${here === 'mac' ? 'Mac' : 'PC'}` : ''}</p>
      <progress max="1" value="0" hidden></progress><p class="ap-again" hidden></p>`;
    panel.querySelector('button').addEventListener('click', () => download(o, panel, () => { st.sol = true; draw(); }));
  }
  function needs(f) {
    if (f.os === 'windows') return 'Windows 10 or 11 (64-bit)';
    const v = (f.min || '').split('.')[0], intel = (f.archs || []).includes('x86_64');
    return `macOS ${v || '14'} or later${f.archs && !intel ? ', on a Mac with Apple’s own chip (M1 or later)' : ''}`;
  }

  function drawLast() {
    const d = st.dev, esvName = st.open && st.open.esv ? st.open.esv.file.name.replace(/\.epub$/i, '') : 'esv_classic_reference_bible_5';
    const o = st.open && st.open[d], f = o && o.file;
    const upd = o && o.upd ? ['That’s the only download. Solomon keeps itself up to date: when a new version is ready, it tells you, and it goes in by itself the next time you close Solomon.'] : [];
    const steps = d === 'ios' ? [
      `Open Solomon on your ${onIOS ? DEV : 'iPad or iPhone'}.`,
      'Find <b>Get the ESV (free)</b>: on Home, tap <b>Show me how</b>. (The first time Solomon opens, it’s one of the first steps.)',
      'At the bottom of it, by “Downloaded it in Safari already?”, tap <b>Choose the file</b>.',
      `Tap <code>${esc(esvName)}</code> (in Recents or Downloads). Solomon puts it in its books by itself, and the ESV becomes your main Bible.`]
      : d === 'mac' ? [
      `Open your Downloads folder and double-click <b>${esc(f ? f.name : 'Solomon for Mac.zip')}</b>, if Safari hasn’t opened it already.`,
      'Drag Solomon into your Applications folder, then open it from there.',
      'The ESV is already inside Solomon for Mac: it opens as your main Bible.', ...upd]
      : d === 'windows' ? [
      `Open <b>${esc(f ? f.name : 'Solomon Setup')}</b> from your downloads.`,
      'If Windows says it protected your PC, click <b>More info</b>, then <b>Run anyway</b>. (Solomon isn’t signed yet: that costs money, so it waits until Solomon is finished.)',
      'Solomon puts itself on your Desktop and in the Start menu, and opens, with the ESV inside as your main Bible.', ...upd]
      : ['Pick what you’ll use it on in step 2, and the last few taps show here.'];
    last.innerHTML = steps.map(s => `<li>${s}</li>`).join('');
  }

  devs.addEventListener('change', e => { if (e.target.name === 'dev') { st.dev = e.target.value; draw(); } });
  esvBtn.addEventListener('click', () => st.open && st.open.esv && download(st.open.esv, $('st1'), () => { st.esv = true; draw(); }));
  $('guide-go').addEventListener('click', () => st.open && st.open.guide && download(st.open.guide, $('guide'), () => {}));
  const setState = (root, text, ok) => { const s = root.querySelector('.ap-state'); if (s) { s.textContent = text; s.classList.toggle('ok', !!ok); } };

  // ---- a download: one piece, with its bytes counted as they come; tried again (from GitHub, not the browser's copy) when
  // the connection drops ------------------------------------------------------------------------------------------------
  async function piece(url, count, signal) {
    for (let attempt = 0; ; attempt++) {
      let got = 0;
      try {
        const res = await fetch(url, { cache: attempt ? 'reload' : 'default', signal });
        if (!res.ok) throw new Error(`${res.status} ${url}`);
        if (!res.body || !res.body.getReader) { const b = new Uint8Array(await res.arrayBuffer()); count(b.length); return b; }
        const reader = res.body.getReader(), parts = [];
        for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; count(value.length); }
        const out = new Uint8Array(got); let at = 0; for (const p of parts) { out.set(p, at); at += p.length; } return out;
      } catch (e) {
        count(-got);
        if (attempt >= 3 || signal.aborted) throw e;
        await sleep(1500 * (attempt + 1));
      }
    }
  }

  let busy = 0;
  window.addEventListener('beforeunload', e => { if (busy) { e.preventDefault(); e.returnValue = ''; } });

  // o: what the code opened; root: the step holding its button, .ap-state, progress and .ap-again
  async function download(o, root, done) {
    const f = o.file, b = root.querySelector('.ap-btn'), bar = root.querySelector('progress'), again = root.querySelector('.ap-again');
    const base = AT[f.os] + f.dir, total = f.size + 16 * f.count;
    let have = 0, lock = null;
    const stop = new AbortController();   // one piece failing stops the one fetched ahead of it
    const count = n => { if (stop.signal.aborted) return; have += n; bar.value = have / total; setState(root, `Downloading: ${mb(have)} of ${mb(total)} MB`); };
    b.disabled = true; bar.hidden = false; bar.value = 0; again.hidden = true; busy++;
    try { lock = navigator.wakeLock && await navigator.wakeLock.request('screen'); } catch (e) { /* the computer may sleep */ }
    try {
      const parts = [];
      const get = i => { const p = piece(base + String(i).padStart(3, '0') + '.bin', count, stop.signal); p.catch(() => {}); return p; };
      let next = get(0);
      for (let i = 0; i < f.count; i++) {
        const ct = await next;
        if (i + 1 < f.count) next = get(i + 1);
        let pt;
        try { pt = await subtle.decrypt({ name: 'AES-GCM', iv: ivFor(i), additionalData: aadFor(f, i) }, o.key, ct); }
        catch (e) { throw Object.assign(new Error('piece ' + i + ' did not open'), { damaged: true }); }
        parts.push(new Blob([pt]));
      }
      setState(root, 'Saving…');
      const url = URL.createObjectURL(new Blob(parts, { type: f.type || 'application/octet-stream' }));
      const a = document.createElement('a'); a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setState(root, f.os === 'esv' ? '✓ It’s in your Downloads. Now step 2.' : f.os === 'guide' ? '✓ It’s in your Downloads.' : `✓ “${f.name}” is in your Downloads. Now step 3.`, true);
      if (f.os !== 'guide') tell(f.os);
      bar.hidden = true;
      again.hidden = false; again.textContent = 'Nothing saved? ';
      const link = document.createElement('a'); link.href = url; link.download = f.name; link.textContent = 'Save it again';
      again.appendChild(link);
      done();
    } catch (e) {
      stop.abort(); console.error(e); releases = null;
      setState(root, e.damaged
        ? 'This download didn’t come through right (Solomon may have just been updated). Type your code and press Open again.'
        : 'The download stopped (the connection dropped). Press the button to try again.');
      bar.hidden = true;
    } finally {
      busy--; b.disabled = false;
      if (lock) lock.release().catch(() => {});
    }
  }

  draw();

  // a link with the code after # (https://solomonbible.com/alpha/#CODE) opens straight away; the code then leaves the
  // address bar
  function fromLink() {
    let code = ''; try { code = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    if (normalize(code).length !== 12) return;
    input.value = pretty(code);
    history.replaceState(null, '', location.pathname + location.search);
    form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true }));
  }
  fromLink();
  window.addEventListener('hashchange', fromLink);
})();
