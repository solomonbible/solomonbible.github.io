'use strict';
/* The home page's three tools to try: a study's first look at a passage (#say), the word card (#try) and today's reading
   (#plan). They work as Solomon does, with its own words and data. Nothing typed or tapped here is saved or sent. */
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
  const Tap = touch ? 'Tap' : 'Click', tap = Tap.toLowerCase();
  const VER = (document.currentScript && document.currentScript.src.split('?')[1]) || '';
  const get = f => fetch(`/assets/tryit/${f}?${VER}`).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  const near = (el, go) => new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '900px' }).observe(el);
  const CHEV = '<svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  /* ---------- Say: mark, shape, big picture, question (Romans 8:5–8, Berean Standard Bible) ---------- */
  const desk = $('#desk');
  if (desk) {
    const VERSES = [
      [5, 'Those who live according to the flesh set their minds on the things of the flesh; but those who live according to the Spirit set their minds on the things of the Spirit.'],
      [6, 'The mind of the flesh is death, but the mind of the Spirit is life and peace,'],
      [7, 'because the mind of the flesh is hostile to God: It does not submit to God’s law, nor can it do so.'],
      [8, 'Those controlled by the flesh cannot please God.'],
    ];
    const BEFORE = [4, 'so that the righteous standard of the law might be fulfilled in us, who do not walk according to the flesh but according to the Spirit.'];
    const AFTER = [9, 'You, however, are controlled not by the flesh, but by the Spirit, if the Spirit of God lives in you. And if anyone does not have the Spirit of Christ, he does not belong to Christ.'];
    const W = [], V = VERSES.map(([v, t]) => { const a = W.length; t.split(' ').forEach(w => W.push({ v, w })); return { v, a, z: W.length }; });
    const bare = s => s.replace(/^[“‘(]+/, '').replace(/[.,;:?!”’)]+$/, ''), norm = s => bare(s).toLowerCase();
    const phrase = ([a, z]) => bare(W.slice(a, z + 1).map(x => x.w).join(' '));
    const JOINS = W.map((x, k) => (/^(but|because)$/.test(x.w) ? k : -1)).filter(k => k >= 0);

    // how: 'word' marks the word itself, 'span' takes a first and a last word, 'pair' one side and then the other
    const PENS = [
      { k: 'key', n: 'Key words/phrases', how: 'word', say: `${Tap} the words that matter most.`, q: p => `What does “${p}” mean here?` },
      { k: 'rep', n: 'Repeated', how: 'rep', say: `${Tap} a word to mark every place it comes back.` },
      { k: 'cmp', n: 'Contrast', how: 'pair', say: `${Tap} the first and last word of one side, then of the other, like death, then life and peace: they’re joined with ≠.`, q: p => `What is “${p}” set against?` },
      { k: 'fig', n: 'Word picture', how: 'word', say: `${Tap} a picture the writer paints, like “set their minds”.`, q: p => `What does the picture in “${p}” show?` },
      { k: 'cqp', n: 'Promise', how: 'span', say: `${Tap} the first and last word of a promise, or of something God gives.`, sign: '★', q: p => `What is promised in “${p}”, and to whom?` },
      { k: 'cmd', n: 'Command', how: 'span', say: `${Tap} the first and last word of a command: what someone is told to do.`, sign: '!', q: p => `Who is told “${p}”, and to do what?` },
      { k: 'warn', n: 'Warning', how: 'span', say: `${Tap} the first and last word of a warning.`, sign: '⚠︎', q: p => `What is at stake in “${p}”?` },
      { k: 'qst', n: 'Question', how: 'span', say: `${Tap} the first and last word of a question the writer asks.`, sign: '?', q: p => `What answer does “${p}” look for?` },
      { k: 'like', n: 'Compare', how: 'pair', say: `${Tap} the first and last word of one thing, then of the other it is set beside: they’re joined with =.` },
      { k: 'verb', n: 'Who does what', how: 'word', say: `${Tap} who does what: the doing words.`, q: p => `In “${p}”, who does it, and when?` },
      { k: 'odd', n: 'Surprise', how: 'word', say: `${Tap} what surprises you.`, q: p => `Why does it say “${p}”?` },
    ];
    const JOBS = [
      { k: 'contrast', w: 'but', also: 'yet · however', h: 'says the opposite', q: w => `What does “${w}” set against what?` },
      { k: 'reason', w: 'because', also: 'for · since', h: 'gives a reason', q: w => `What reason does “${w}” give?` },
      { k: 'purpose', w: 'in order that', also: 'so that · that', h: 'aims at something', q: w => `What does “${w}” say it is for?` },
      { k: 'if', w: 'if', also: 'if in fact · unless', h: 'what has to be true first', q: w => `What does “${w}” make it depend on?` },
      { k: 'explains', w: 'that is', also: 'namely · in other words', h: 'says it again', q: w => `What does “${w}” explain?` },
      { k: 'therefore', w: 'so', also: 'so then · therefore', h: 'what follows from it', q: w => `What does “${w}” point back to?` },
    ];
    const STEPS = [
      { k: 'mark', n: 'Mark', h: 'Mark the passage', next: 'Next: Shape' },
      { k: 'shape', n: 'Shape', h: 'Shape the passage', next: 'Next: Big picture' },
      { k: 'big', n: 'Big picture', h: 'Where does a new thought begin?', next: 'Next: Question' },
      { k: 'ask', n: 'Question', h: 'Ask about the passage', next: 'Next: Mean' },
    ];
    const fresh = () => ({ step: 0, been: new Set([0]), pen: 'key', all: false, hide: false, spans: [], pairs: [], rep: [], pick: null, side: null, jobs: {}, open: -1, cuts: new Set(), names: {}, v: 6, words: null, asked: [], at: -1 });
    let st = fresh();
    const penOf = k => PENS.find(p => p.k === k);
    const count = k => (k === 'rep' ? st.rep.length : penOf(k).how === 'pair' ? st.pairs.filter(p => p.pen === k).length * 2 : st.spans.filter(s => s.pen === k).length);
    const marked = () => st.spans.length + st.pairs.length + st.rep.length;

    const wordHTML = k => `<span class="t" data-k="${k}">${esc(W[k].w)}</span>`;
    const run = (a, z) => { let h = ''; for (let k = a; k < z; k++) h += (k > a ? ' ' : '') + wordHTML(k); return h; };
    const verseHTML = (V1, a = V1.a, z = V1.z) => (a === V1.a ? `<span class="vn"><sup>${V1.v}</sup>${wordHTML(a)}</span>${z > a + 1 ? ' ' + run(a + 1, z) : ''}` : run(a, z));
    const ctx = ([v, t]) => `<p class="ctx"><sup>${v}</sup>${esc(t)}</p>`;
    const verseAt = k => V.find(x => k >= x.a && k < x.z);

    /* each step's page */
    const pages = {
      mark: () => `${ctx(BEFORE)}<p>${V.map(x => verseHTML(x)).join(' ')}</p>${ctx(AFTER)}`,
      shape: () => {
        const line = (V1, a, z, lv) => {
          const j = JOINS.includes(a) ? a : -1;
          const jb = k => { const J = JOBS.find(x => x.k === st.jobs[k]); return `<button type="button" class="j${J ? ` set j-${J.k}` : ''}" data-j="${k}" aria-haspopup="dialog" aria-expanded="${st.open === k}" aria-label="${esc(W[k].w)}: ${J ? esc(J.h) : 'what does it do?'}">${esc(W[k].w)}</button>`; };
          let h = a === V1.a ? `<sup>${V1.v}</sup>` : '';
          for (let k = a; k < z; k++) h += (k > a ? ' ' : '') + (JOINS.includes(k) ? jb(k) : wordHTML(k));
          return `<p class="ln" style="--lv:${lv}"${j >= 0 ? ` data-from="${j}"` : ''}>${h}</p>`;
        };
        return ctx(BEFORE) + V.map(x => {
          const cut = JOINS.find(k => k > x.a && k < x.z && st.jobs[k]);
          const lv = st.jobs[x.a] ? 1 : 0;
          return cut ? line(x, x.a, cut, lv) + line(x, cut, x.z, lv + 1) : line(x, x.a, x.z, lv);
        }).join('') + ctx(AFTER);
      },
      big: () => {
        const parts = []; V.forEach((x, i) => { if (!i || st.cuts.has(i)) parts.push([]); parts[parts.length - 1].push(i); });
        return parts.map((p, n) => {
          const a = V[p[0]].v, z = V[p[p.length - 1]].v;
          return `<div class="part"><div class="part-n"><b>Part ${n + 1}</b><span>verse${a === z ? ` ${a}` : `s ${a}–${z}`}</span></div><div class="part-b">
            <input class="part-i" data-name="${p[0]}" value="${esc(st.names[p[0]] || '')}" placeholder="What is this part about?" aria-label="What is part ${n + 1} about?" maxlength="80" autocomplete="off">
            ${p.map((i, m) => `${m ? `<button type="button" class="cut" data-cut="${i}"><span>New part here</span></button>` : ''}<p>${verseHTML(V[i])}</p>`).join('')}</div></div>`
            + (n < parts.length - 1 ? `<button type="button" class="cut on" data-cut="${parts[n + 1][0]}"><span>Join these two again</span></button>` : '');
        }).join('');
      },
      ask: () => ctx(BEFORE) + V.map(x => { const n = st.asked.filter(q => q.v === x.v).length; return `<div class="av${st.v === x.v ? ' on' : ''}" data-v="${x.v}"><p>${verseHTML(x)}</p><button type="button" class="qb" data-av="${x.v}" aria-pressed="${st.v === x.v}" aria-label="Ask about verse ${x.v}${n ? `, ${n} asked` : ''}">?${n ? `<b>${n}</b>` : ''}</button></div>`; }).join('') + ctx(AFTER),
    };

    const NIB = '<svg class="nib" viewBox="0 0 32 30" aria-hidden="true"><g transform="rotate(40 16 15)"><path d="M13 21h6v5l-6 3Z" fill="currentColor"/><path d="M10.8 14h10.4l-1.5 8h-7.4Z" fill="currentColor" opacity=".7"/><rect width="12" height="17.8" x="10" y=".8" rx="3.3" fill="currentColor"/></g><path d="M5 27h22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    const pensHTML = () => {
      const show = PENS.filter((p, i) => i < 3 || st.all || st.pen === p.k || count(p.k)), more = PENS.length - show.length;
      return `<span class="side-h">Pens</span>${show.map(p => { const n = count(p.k); return `<button type="button" class="pen p-${p.k}" data-pen="${p.k}" aria-pressed="${st.pen === p.k}">${NIB}<span>${p.n}</span>${n ? `<small aria-label="${n} marked">${n}</small>` : ''}</button>`; }).join('')}
        ${st.all || more ? `<button type="button" class="pen more" data-pens aria-expanded="${st.all}"><span>${st.all ? 'Fewer pens' : 'More pens'}</span>${st.all ? '' : `<small>${more}</small>`}</button>` : ''}
        <button type="button" class="pen hide" data-hide aria-pressed="${st.hide}"><span>${st.hide ? 'Show marks' : 'Hide marks'}</span></button>`;
    };
    const bigSide = () => `<div class="tip"><h4>${STEPS[2].h}</h4><p>${Tap} between two sentences wherever the passage moves on to something new. Then say, in a few words, what each part is about.</p>
      <span class="side-h">A clue</span><p>One sentence starts with a joining word: <span class="gold">because</span></p>
      <p class="quiet">These are clues, not answers. Most passages have two to four parts, and you can change yours any time. In Solomon you then say how the parts fit, and which one is the main point.</p></div>`;
    const sugs = x => {
      const out = [], add = q => { if (!out.includes(q) && !st.asked.some(a => a.q === q)) out.push(q); };
      if (st.words) add(`What does “${phrase(st.words)}” mean here?`);
      JOINS.forEach(k => { const J = JOBS.find(j => j.k === st.jobs[k]); if (J && k >= x.a && k < x.z) add(J.q(W[k].w)); });
      st.spans.forEach(s => { const P = penOf(s.pen); if (P.q && s.a >= x.a && s.a < x.z) add(P.q(phrase([s.a, s.z]))); });
      st.pairs.forEach(p => {
        if (p.pen === 'like') { if (p.a[0] >= x.a && p.a[0] < x.z) add(`How are “${phrase(p.a)}” and “${phrase(p.b)}” alike?`); return; }
        [p.a, p.b].forEach(s => { if (s[0] >= x.a && s[0] < x.z) add(penOf('cmp').q(phrase(s))); });
      });
      st.rep.forEach(w => { const f = W.findIndex(y => norm(y.w) === w); if (f >= x.a && f < x.z) add(`Why does “${bare(W[f].w)}” keep coming back?`); });
      return out.slice(0, 4);
    };
    const askSide = () => {
      const i = V.findIndex(x => x.v === st.v), x = V[i], mine = st.asked.filter(q => q.v === x.v);
      return `<div class="tip askbox"><div class="ask-h"><button type="button" class="ib" data-av="${i ? V[i - 1].v : ''}"${i ? '' : ' disabled'} aria-label="The verse before">${CHEV}</button><h4>Verse ${x.v}</h4><button type="button" class="ib nx" data-av="${i < V.length - 1 ? V[i + 1].v : ''}"${i < V.length - 1 ? '' : ' disabled'} aria-label="The next verse">${CHEV}</button></div>
        ${mine.length ? `<ul class="mine">${mine.map(q => `<li><span>${esc(q.q)}</span><button type="button" data-unask="${st.asked.indexOf(q)}" aria-label="Take out: ${esc(q.q)}">×</button></li>`).join('')}</ul>` : ''}
        <form class="ask-f"><input id="ask-q" placeholder="What would you like to know?" aria-label="Your question about verse ${x.v}" maxlength="140" autocomplete="off"><button type="submit">Ask</button></form>
        <div class="sugs">${sugs(x).map(q => `<button type="button" class="sug" data-ask="${esc(q)}">+ ${esc(q)}</button>`).join('')}<button type="button" class="sug fill" data-fill="What does  mean?" data-at="10">What does … mean?</button><button type="button" class="sug fill" data-fill="Why ?" data-at="4">Why …?</button></div>
        <p class="quiet">${Tap} a word in the verse to ask about it. What you marked and shaped starts questions too.</p></div>`;
    };

    const tabs = $('.steps', desk), side = $('.side', desk), pass = $('.pass', desk), head = $('.pass-h', desk), foot = $('.desk-foot', desk);
    const how = () => {
      const s = STEPS[st.step].k, P = penOf(st.pen);
      if (s === 'mark') {
        if (st.pick != null) return P.how === 'pair' && st.side ? `Now the last word of the other side. If it’s one word, ${tap} it again.` : `Now its last word. If it’s one word, ${tap} it again.`;
        if (st.side) return 'Now the other side: its first word, then its last.';
        return P.say;
      }
      if (s === 'shape') { const n = JOINS.filter(k => st.jobs[k]).length; return n === JOINS.length ? 'All 3 joining words have their job. Each thought is set in under the one it hangs on.' : `${Tap} each gold word to say how it joins the thoughts: ${n} of ${JOINS.length}`; }
      if (s === 'big') return `${Tap} between two sentences to start a new part.`;
      return `What would you like to know? ${Tap} a verse to ask about it. You’ll look for the answers on Mean.`;
    };

    function chrome() {
      const S = STEPS[st.step];
      desk.dataset.step = S.k;
      tabs.innerHTML = STEPS.map((x, i) => `<button type="button" data-step="${i}"${i === st.step ? ' aria-current="step"' : ''}><i>${st.been.has(i) && i !== st.step ? CHECK : i + 1}</i>${x.n}</button>`).join('');
      head.innerHTML = `<h3>${S.k === 'big' ? 'Find the parts' : S.h}</h3><p aria-live="polite">${esc(how())}</p>`;
      side.innerHTML = S.k === 'big' ? bigSide() : S.k === 'ask' ? askSide() : pensHTML();
      foot.innerHTML = `${st.step ? `<button type="button" class="back" data-step="${st.step - 1}">${CHEV}${STEPS[st.step - 1].n}</button>` : marked() ? '<button type="button" class="back plain" data-again>Start again</button>' : '<span></span>'}<span class="src">Romans 8:5–8 · <b>BSB</b></span><button type="button" class="next" data-next>${S.next}${CHEV}</button>`;
    }
    function paint() {
      const cls = W.map(() => new Set()), sign = {};
      const span = (pen, a, z) => { for (let k = a; k <= z; k++) { cls[k].add(`m-${pen}`); if (k < z) cls[k].add(`on-${pen}`).add('on'); if (k > a) cls[k].add(`to-${pen}`).add('to'); } };
      if (!st.hide) {
        st.spans.forEach(s => { span(s.pen, s.a, s.z); const g = penOf(s.pen).sign; if (g) sign[s.a] = [g, s.pen]; });
        st.pairs.forEach(p => { span(p.pen, ...p.a); span(p.pen, ...p.b); });
        st.rep.forEach((w, i) => W.forEach((x, k) => { if (norm(x.w) === w) cls[k].add('rep').add(`r${i % 5}`); }));
      }
      const inPick = k => (st.pick === k && STEPS[st.step].k === 'mark') || (st.side && k >= st.side[0] && k <= st.side[1]) || (STEPS[st.step].k === 'ask' && st.words && k >= st.words[0] && k <= st.words[1]);
      $$('.t', pass).forEach(e => {
        const k = +e.dataset.k;
        e.className = ['t', ...cls[k], inPick(k) ? 'pick' : '', st.at === k && pass.matches(':focus') ? 'at' : ''].filter(Boolean).join(' ');
        if (sign[k]) { e.dataset.sign = sign[k][0]; e.classList.add(`s-${sign[k][1]}`); } else delete e.dataset.sign;
      });
      threads();
    }
    /* the faint lines between a repeated word's places, and a pair's two sides joined */
    function threads() {
      let svg = $('.threads', pass); if (svg) svg.remove();
      const s = STEPS[st.step].k;
      if (st.hide || (s !== 'mark' && s !== 'shape')) return;
      if (s === 'shape' && !['rep', 'cmp', 'like'].includes(st.pen)) return;
      const box = pass.getBoundingClientRect(), at = {};
      $$('.t', pass).forEach(e => { const r = e.getBoundingClientRect(); at[e.dataset.k] = { l: r.left - box.left, r: r.right - box.left, x: (r.left + r.right) / 2 - box.left, t: r.top - box.top, b: r.bottom - box.top }; });
      const link = (A, B) => {
        if (Math.abs(A.t - B.t) < 6) { const m = (A.x + B.x) / 2, y = A.b + 9; return { d: `M${A.x} ${A.b}Q${m} ${y + 4} ${B.x} ${B.b}`, x: m, y: A.b + 6.5 }; }
        const y = A.b + 6, dx = B.x - A.x, c = Math.min(8, Math.abs(dx) / 2) * Math.sign(dx);
        return Math.abs(dx) < 3 ? { d: `M${A.x} ${A.b}V${B.t}`, x: A.x, y: (A.b + B.t) / 2 } : { d: `M${A.x} ${A.b}Q${A.x} ${y} ${A.x + c} ${y}H${B.x - c}Q${B.x} ${y} ${B.x} ${Math.min(y + 8, B.t)}V${B.t}`, x: (A.x + B.x) / 2, y };
      };
      let h = '';
      st.rep.forEach((w, i) => { const ks = W.map((x, k) => (norm(x.w) === w ? k : -1)).filter(k => k >= 0); h += `<g class="r${i % 5}">${ks.slice(1).map((k, n) => `<path d="${link(at[ks[n]], at[k]).d}"/>`).join('')}</g>`; });
      st.pairs.forEach(p => {
        const [f, g] = p.a[0] < p.b[0] ? [p.a, p.b] : [p.b, p.a];
        if (![...f, ...g].every(k => at[k])) return;
        const mid = (s, last) => (Math.abs(at[s[0]].t - at[s[1]].t) < 6 ? { ...at[s[0]], x: (at[s[0]].l + at[s[1]].r) / 2 } : at[last ? s[1] : s[0]]);
        const L = link(mid(f, true), mid(g));
        h += `<g class="pair ${p.pen}"><path d="${L.d}"/><circle cx="${L.x}" cy="${L.y}" r="8"/><text x="${L.x}" y="${L.y + 3.6}">${p.pen === 'like' ? '=' : '≠'}</text></g>`;
      });
      if (!h) return;
      pass.insertAdjacentHTML('afterbegin', `<svg class="threads" width="${box.width}" height="${box.height}" aria-hidden="true">${h}</svg>`);
    }
    function page() { pass.classList.toggle('sh', STEPS[st.step].k === 'shape'); pass.style.minHeight = ''; pass.innerHTML = pages[STEPS[st.step].k](); paint(); }
    const draw = () => { chrome(); page(); };
    function go(i) {
      st.step = i; st.been.add(i); st.pick = st.side = st.words = null; st.open = -1; st.at = -1; draw();
      const r = desk.getBoundingClientRect(); if (r.top < -40 || r.top > innerHeight - 200) desk.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    }

    /* the pens */
    const same = (s, a, z) => s[0] === a && s[1] === z;
    function markRun(a, z) {
      const P = penOf(st.pen);
      if (P.how === 'rep') { const w = norm(W[a].w); st.rep = st.rep.includes(w) ? st.rep.filter(x => x !== w) : [...st.rep, w]; }
      else if (P.how === 'pair') {
        if (!st.side) st.side = [a, z];
        else { if (!(a <= st.side[1] && z >= st.side[0])) st.pairs.push({ pen: P.k, a: st.side, b: [a, z] }); st.side = null; }
      } else {
        const had = st.spans.find(s => s.pen === P.k && same([s.a, s.z], a, z));
        st.spans = st.spans.filter(s => s !== had && !(s.pen === P.k && s.a <= z && s.z >= a));
        if (!had) st.spans.push({ pen: P.k, a, z });
      }
    }
    function press(k) {
      const P = penOf(st.pen);
      if (P.how === 'rep' || P.how === 'word') {
        const on = P.how === 'word' && st.spans.find(s => s.pen === P.k && k >= s.a && k <= s.z);
        if (on) st.spans = st.spans.filter(s => s !== on); else markRun(k, k);
      } else {
        const list = P.how === 'pair' ? st.pairs : st.spans;
        const on = st.pick == null && !st.side && list.find(s => s.pen === P.k && (P.how === 'pair' ? [s.a, s.b].some(q => k >= q[0] && k <= q[1]) : k >= s.a && k <= s.z));
        if (on) { if (P.how === 'pair') st.pairs = st.pairs.filter(s => s !== on); else st.spans = st.spans.filter(s => s !== on); }
        else if (st.pick == null) st.pick = k;
        else { const a = Math.min(st.pick, k), z = Math.max(st.pick, k); st.pick = null; markRun(a, z); }
      }
      chrome(); paint();
    }
    // under a mouse, a drag across words marks the phrase
    let from = -1, to = -1, dragged = false;
    const wordAt = e => { const t = e.target.closest && e.target.closest('.t'); return t && pass.contains(t) ? +t.dataset.k : -1; };
    pass.addEventListener('pointerdown', e => { dragged = false; from = e.pointerType === 'mouse' && e.button === 0 && ['mark', 'ask'].includes(STEPS[st.step].k) ? wordAt(e) : -1; to = from; });
    pass.addEventListener('pointermove', e => {
      if (from < 0 || !(e.buttons & 1)) return;
      const k = wordAt(e); if (k < 0 || k === to) return;
      to = k; dragged = true; getSelection().removeAllRanges(); pass.classList.add('running');
      const a = Math.min(from, to), z = Math.max(from, to); $$('.t', pass).forEach(x => x.classList.toggle('pick', +x.dataset.k >= a && +x.dataset.k <= z));
    });
    addEventListener('pointerup', () => {
      pass.classList.remove('running');
      if (from < 0 || !dragged) { from = -1; return; }
      const a = Math.min(from, to), z = Math.max(from, to); from = -1;
      if (STEPS[st.step].k === 'ask') askWords(a, z); else { st.pick = null; if (penOf(st.pen).how !== 'rep') markRun(a, z); chrome(); paint(); }
      setTimeout(() => { dragged = false; }, 0);
    });
    function askWords(a, z) { const x = verseAt(a); st.v = x.v; st.words = [a, Math.min(z, x.z - 1)]; draw(); }

    /* a joining word's jobs */
    function chooser(k) {
      const b = $(`[data-j="${k}"]`, pass), w = W[k].w.toLowerCase();
      $$('.jobs', pass).forEach(e => e.remove()); $$('.glow', pass).forEach(e => e.classList.remove('glow')); $$('.j', pass).forEach(e => e.setAttribute('aria-expanded', 'false')); pass.style.minHeight = '';
      st.open = k; if (k < 0) return;
      b.setAttribute('aria-expanded', 'true');
      const x = verseAt(k), a = k === x.a ? V[V.indexOf(x) - 1].a : x.a, z = x.z; $$('.t', pass).forEach(e => { if (+e.dataset.k >= a && +e.dataset.k < z) e.classList.add('glow'); });
      const rows = [...JOBS].sort((p, q) => (q.w === w) - (p.w === w)), cur = st.jobs[k];
      pass.insertAdjacentHTML('beforeend', `<div class="jobs" role="dialog" aria-label="What does “${esc(w)}” do here?"><h4>${esc(w)}…</h4>${rows.map(J => `<button type="button" class="job j-${J.k}" data-job="${J.k}" aria-pressed="${cur === J.k}"><b${J.w === w ? ' class="said"' : ''}>${J.w}</b> <span>${J.also}</span><small>${J.h}</small></button>`).join('')}${cur ? '<button type="button" class="clear" data-job="">Clear</button>' : ''}</div>`);
      const p = $('.jobs', pass), pb = pass.getBoundingClientRect(), r = b.getBoundingClientRect();
      const left = Math.max(12, Math.min(r.left - pb.left - 12, pb.width - p.offsetWidth - 12)), top = r.bottom - pb.top + 12;
      p.style.left = `${left}px`; p.style.top = `${top}px`; pass.style.minHeight = `${top + p.offsetHeight + 24}px`;
      $('.job', p).focus({ preventScroll: true });
      const pr = p.getBoundingClientRect(); if (pr.bottom > innerHeight - 10) scrollBy({ top: Math.min(pr.bottom - innerHeight + 24, r.top - 90), behavior: still ? 'auto' : 'smooth' });
    }

    desk.addEventListener('click', e => {
      const t = e.target, b = s => t.closest(s); let x;
      if (dragged) return;
      if ((x = b('button[data-step]'))) { const n = +x.dataset.step, inTabs = !!b('.steps'); go(n); const f = inTabs ? $(`[data-step="${n}"]`, tabs) : null; if (f) f.focus({ preventScroll: true }); return; }
      if (b('[data-next]')) {
        if (st.step < STEPS.length - 1) { go(st.step + 1); $('[data-next]', foot).focus({ preventScroll: true }); } else $('#mean').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      if (b('[data-again]')) { st = fresh(); draw(); return; }
      if ((x = b('[data-pen]'))) { st.pen = x.dataset.pen; st.pick = st.side = null; chrome(); paint(); const f = $(`[data-pen="${st.pen}"]`, side); if (f) f.focus({ preventScroll: true }); return; }
      if (b('[data-pens]')) { st.all = !st.all; chrome(); $('[data-pens]', side).focus({ preventScroll: true }); return; }
      if (b('[data-hide]')) { st.hide = !st.hide; chrome(); paint(); $('[data-hide]', side).focus({ preventScroll: true }); return; }
      if ((x = b('[data-job]'))) {
        const k = st.open; if (x.dataset.job) st.jobs[k] = x.dataset.job; else delete st.jobs[k];
        st.open = -1; const done = () => { draw(); const f = $(`[data-j="${k}"]`, pass); if (f) f.focus({ preventScroll: true }); };
        if (document.startViewTransition && !still) document.startViewTransition(done); else done(); return;
      }
      if ((x = b('[data-j]'))) { const k = +x.dataset.j; chooser(st.open === k ? -1 : k); return; }
      if (st.open >= 0 && !b('.jobs')) { chooser(-1); }
      if ((x = b('[data-cut]'))) { const i = +x.dataset.cut; if (st.cuts.has(i)) st.cuts.delete(i); else st.cuts.add(i); page(); const f = $(`[data-name="${i}"]`, pass); if (f && st.cuts.has(i) && !touch) f.focus({ preventScroll: true }); return; }
      if ((x = b('[data-ask]'))) { st.asked.push({ v: st.v, q: x.dataset.ask }); st.words = null; draw(); $('#ask-q').focus({ preventScroll: true }); return; }
      if ((x = b('[data-fill]'))) { const q = $('#ask-q'); q.value = x.dataset.fill; q.focus({ preventScroll: true }); q.setSelectionRange(+x.dataset.at, +x.dataset.at); return; }
      if ((x = b('[data-unask]'))) { st.asked.splice(+x.dataset.unask, 1); draw(); return; }
      if ((x = b('[data-av]')) && x.dataset.av) { st.v = +x.dataset.av; st.words = null; draw(); return; }
      const k = wordAt(e), s = STEPS[st.step].k;
      if (k >= 0 && (s === 'mark' || s === 'shape')) press(k);
      else if (k >= 0 && s === 'ask') askWords(k, k);
      else if (s === 'ask' && (x = b('.av'))) { st.v = +x.dataset.v; st.words = null; draw(); }
    });
    desk.addEventListener('submit', e => { e.preventDefault(); const q = $('#ask-q').value.trim().replace(/\s+/g, ' '); if (!q) return; st.asked.push({ v: st.v, q: /[?]$/.test(q) ? q : `${q}?` }); st.words = null; draw(); $('#ask-q').focus({ preventScroll: true }); });
    desk.addEventListener('input', e => { const n = e.target.dataset.name; if (n != null) st.names[n] = e.target.value; });
    desk.addEventListener('keydown', e => {
      if (e.key === 'Escape' && st.open >= 0) { const k = st.open; chooser(-1); $(`[data-j="${k}"]`, pass).focus(); return; }
      if (e.target !== pass || !['mark', 'shape', 'ask'].includes(STEPS[st.step].k)) return;
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const ks = $$('.t', pass).map(x => +x.dataset.k);
      if (d) { e.preventDefault(); const i = ks.indexOf(st.at); st.at = ks[Math.max(0, Math.min(ks.length - 1, i < 0 ? 0 : i + d))]; paint(); $('#pass-at').textContent = bare(W[st.at].w); }
      else if ((e.key === 'Enter' || e.key === ' ') && st.at >= 0) { e.preventDefault(); if (STEPS[st.step].k === 'ask') { askWords(st.at, st.at); pass.focus({ preventScroll: true }); } else press(st.at); }
    });
    pass.addEventListener('focus', paint); pass.addEventListener('blur', paint);
    let wide = 0; new ResizeObserver(([r]) => { if (Math.abs(r.contentRect.width - wide) > 1) { wide = r.contentRect.width; threads(); } }).observe(pass);
    if (document.fonts) document.fonts.ready.then(threads);
    draw();
  }

  /* ---------- the word card: John 1:1 and Genesis 1:1, as Solomon's card has them ---------- */
  const tryBox = $('#words');
  if (tryBox) near(tryBox, () => get('words.json').then(D => {
    const card = $('#card'), verse = $('#try-verse'), hint = $('#try-hint');
    const WHERE = { john: ['John 1:1', 'grc', 'ltr', '“In the beginning was the Word, and the Word was with God, and the Word was God.”', 'The English on top, with John’s Greek under each word. An arrow marks a word English adds.'], gen: ['Genesis 1:1', 'he', 'rtl', '“In the beginning God created the heavens and the earth.”', 'The English on top, with the Hebrew under each word. An arrow marks a word English adds.'] };
    const FAM = { ubs: ['Scholars', 'sch'], as: ['Anglican', 'ang'] };
    const fam = k => `<span class="fam-chip f-${FAM[k][1]}">${FAM[k][0]}</span>`;
    let on = 'john', at = 4;
    const row = () => {
      const [ref, lang, dir, text, h] = WHERE[on];
      verse.innerHTML = `${text}<span class="ref">${ref}</span>`; hint.textContent = h;
      tryBox.setAttribute('aria-label', `${ref}, word by word`);
      tryBox.innerHTML = D[on].row.map(r => (Array.isArray(r) ? `<span class="w add"><b>${esc(r[0])}</b><small aria-hidden="true">→</small></span>` : (w => `<button type="button" class="w" data-i="${r}" aria-pressed="false"><b>${esc(w.e)}</b><small lang="${lang}" dir="${dir}">${esc(w.g)}</small><span class="snd">${esc(w.s)}</span><span class="num">${esc(w.x)}</span><span class="code">${esc(w.c)}</span></button>`)(D[on].w[r]))).join('');
    };
    const bars = x => { return `<div class="use">${x.bars.map(([n, bs]) => `<div style="flex:${bs.length}"><div class="ub">${bs.map(([b, c, h]) => `<button type="button" class="b${c ? '' : ' no'}${b === (on === 'john' ? 'John' : 'Genesis') ? ' here' : ''}" style="--h:${h}px" data-say="${esc(b)} · ${c === 1 ? 'once' : `${c.toLocaleString('en-US')} times`}" aria-label="${esc(b)}: ${c}"${c ? '' : ' disabled'}></button>`).join('')}</div><span>${esc(n)}</span></div>`).join('')}</div>`; };
    const show = i => {
      at = i; const N = D[on].w.length, w = D[on].w[i], x = D[on].x[w.x], [ref, lang, dir] = WHERE[on], o = `lang="${lang}" dir="${dir}"`;
      $$('.w', tryBox).forEach(b => b.setAttribute && b.dataset.i && b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
      const say = w.q ? w.q : '';
      card.innerHTML = `<div class="c-top"><button type="button" class="ib" data-go="-1"${i ? '' : ' disabled'} aria-label="The word before">${CHEV}</button><span>${ref} · word ${i + 1} of ${N}</span><button type="button" class="ib nx" data-go="1"${i < N - 1 ? '' : ' disabled'} aria-label="The next word">${CHEV}</button></div>
        <div class="c-b">${w.e !== '·' ? `<p class="c-en">“${esc(w.e.replace(/[.,]$/, ''))}”</p>` : ''}
        <p class="c-l"><span ${o}>${esc(x.l)}</span><span class="c-y">${esc(x.y)}</span></p><p class="c-n">Strong’s ${esc(w.x)}</p>
        <div class="c-m">${w.u && on === 'john' ? '<span class="k">Here it means</span>' : ''}${w.m ? `<b>${esc(w.m)}</b>` : ''}${say ? `<p>${esc(say)}</p>` : ''}${w.u ? `<span class="who">UBS Dictionary of ${on === 'john' ? 'New Testament Greek' : 'Biblical Hebrew'} ${fam('ubs')}</span>` : ''}</div>
        ${w.map ? `<div class="c-s"><span class="k"><span ${o}>${esc(x.l)}</span> can mean</span><div class="c-map">${w.map.map(m => `<span${m === w.m ? ' class="lead"' : ''}>${esc(m)}</span>`).join('')}</div></div>` : ''}
        ${w.as ? `<div class="c-s"><span class="k">Another dictionary on this word here</span><p>${esc(w.as)}</p><span class="who">Abbott-Smith ${fam('as')}</span></div>` : ''}
        ${w.also ? `<div class="c-s"><span class="k">John uses it this way in</span><p class="c-also">${w.also.map(esc).join(' · ')}</p></div>` : ''}
        ${w.gram ? `<div class="c-s"><span class="k">In this verse</span><p class="c-g"><span ${o}>${esc(w.g)}</span> ${esc(w.gram)} <i>${esc(w.c)}</i></p></div>` : ''}
        ${w.note ? `<p class="c-note">${esc(w.note)}</p>` : ''}
        <div class="c-s"><span class="k">Where it’s used</span><p class="c-say" aria-live="polite">${esc(x.say[0])}</p>${bars(x)}<div class="c-near">${x.near.map(n => `<span>${esc(n)}</span>`).join('')}</div>${x.say[1] ? `<p class="c-say">${esc(x.say[1])}</p>` : ''}</div></div>`;
      $('.c-b', card).scrollTop = 0;
    };
    const pick = v => { on = v; $$('[data-try]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.try === v))); row(); show(4); };
    tryBox.addEventListener('click', e => {
      const b = e.target.closest('button.w'); if (!b) return; show(+b.dataset.i);
      const c = card.getBoundingClientRect(); if (c.top > innerHeight - 120) card.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    });
    card.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) { const d = +g.dataset.go; show(at + d); const f = $(`[data-go="${d}"]`, card); (f.disabled ? $(`[data-go="${-d}"]`, card) : f).focus({ preventScroll: true }); return; }
      const b = e.target.closest('[data-say]'); if (b) sayBar(b);
    });
    const sayBar = b => { $$('.b.on', card).forEach(x => x.classList.remove('on')); b.classList.add('on'); $('.c-say', card).textContent = b.dataset.say; };
    card.addEventListener('pointerover', e => { const b = e.target.closest('[data-say]'); if (b && e.pointerType === 'mouse' && !b.disabled) sayBar(b); });
    card.addEventListener('pointerout', e => { const b = e.target.closest('[data-say]'); if (b && e.pointerType === 'mouse') { b.classList.remove('on'); $('.c-say', card).textContent = D[on].x[D[on].w[at].x].say[0]; } });
    $$('[data-try]').forEach(b => b.addEventListener('click', () => pick(b.dataset.try)));
    $$('[data-row]').forEach(b => b.addEventListener('click', () => { const y = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(y)); tryBox.classList.toggle(b.dataset.row, y); }));
    pick('john');
  }).catch(e => console.error(e)));

  /* ---------- today's reading: the four plans, any day of the year ---------- */
  const plan = $('#planner');
  if (plan) near(plan, () => get('plans.json').then(D => {
    const PLANS = {
      mcheyne: { n: 'M’Cheyne’s calendar', by: 'M’Cheyne’s Bible Reading Calendar · Robert Murray M’Cheyne, 1842', f: ['4 chapters, about 20 minutes: 2 with your family, 2 on your own', 'The Old Testament once, the New Testament and the Psalms twice', 'January 1. Join on today’s date', 'A Catch up list of the days you missed'] },
      chronological: { n: 'Chronological plan', by: 'The Bible in the order it happened · Archbishop Ussher’s traditional dates', f: ['About 3 chapters, about 15 minutes: the psalms in David’s story, the four Gospels side by side', 'The whole Bible once. Christians date some books differently', 'January 1. Join on today’s date', 'A Catch up list of the days you missed'] },
      horner: { n: 'Horner’s ten lists', by: 'Grant Horner’s Bible-Reading System · Grant Horner, The Master’s University', f: ['10 chapters, about 50 minutes, or 5 a day, about 25', 'Each list at its own pace: Proverbs every month, the Gospels four times', 'Any day. Already on it? Start at your day', 'Nothing lost: each list’s bookmark waits'] },
      me: { n: 'Morning and Evening', by: 'C. H. Spurgeon', f: ['A verse and a page on it, morning and evening, about 5 minutes each', 'Not a read-through: 732 short readings, in his own words', 'Today’s date, every year', 'Nothing to catch up'] },
    };
    const ROWS = ['Each day', 'In a year', 'Starts', 'Miss a day'], KIND = ['With your family', 'With your family', 'On your own', 'On your own'];
    const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12), now = day0(new Date()), first = new Date(2027, 0, 1, 12);
    const start = now < first ? first : now, add = n => new Date(start.getFullYear(), start.getMonth(), start.getDate() + n, 12);
    const isToday = d => +d === +now;
    const st = { p: 'chronological', off: 0, h: 1, done: {} };
    const pics = $$('[data-plan]', plan), out = $('.today', plan);
    const chap = (books, n) => { const all = books.reduce((s, b) => s + b[1], 0); let i = (n - 1) % all; for (const [b, c] of books) { if (i < c) return [`${b} ${i + 1}`, (n - 1) % all + 1, all]; i -= c; } };
    function draw(keep) {
      const P = PLANS[st.p], H = st.p === 'horner', d = add(st.off), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const key = H ? `h${st.h}` : `${st.p}${md}`, done = st.done[key] || (st.done[key] = new Set());
      let items;
      if (H) items = D.horner.map(([n, c, b]) => { const [t, i, all] = chap(b, st.h); return { t, k: n, c, s: `${i} of ${all}` }; });
      else if (st.p === 'me') items = D.me[md].map((t, i) => ({ t, k: i ? 'Evening' : 'Morning' }));
      else { const r = D[st.p][md] || (st.p === 'mcheyne' ? D.mcheyne['02-28'] : []); items = r.map((t, i) => ({ t, k: st.p === 'mcheyne' ? KIND[i] : '' })); }
      const label = H ? `Day ${st.h}` : d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      pics.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plan === st.p)));
      const n = items.filter((x, i) => done.has(i)).length;
      out.innerHTML = `<div class="td-h"><span class="k">${!H && isToday(d) ? 'Today’s reading' : 'The reading for'}</span><div class="td-d"><button type="button" class="ib" data-day="-1"${H && st.h < 2 ? ' disabled' : ''} aria-label="The day before">${CHEV}</button><h3 aria-live="polite">${label}</h3><button type="button" class="ib nx" data-day="1" aria-label="The next day">${CHEV}</button></div></div>
        <ul class="td-l${H ? ' ten' : ''}${items.length > 4 ? ' many' : ''}">${items.map((x, i) => `<li${x.c ? ` style="--c:${x.c}"` : ''}><button type="button" class="chk" role="checkbox" aria-checked="${done.has(i)}" data-chk="${i}" aria-label="${esc(x.t)} read">${CHECK}</button><span><b>${esc(x.t)}</b>${x.k ? `<small>${esc(x.k)}${x.s ? ` · ${x.s}` : ''}</small>` : ''}</span></li>`).join('') || '<li class="none">No reading today.</li>'}</ul>
        <p class="td-n" aria-live="polite">${items.length ? (n === items.length ? (st.p === 'me' ? 'Both read.' : 'All of it read.') : n ? `${n} of ${items.length} read` : `${Tap} a circle when you’ve read it.`) : ''}</p>
        <div class="td-f"><p class="td-by"><b>${esc(P.n)}</b>${esc(P.by)}</p><dl>${ROWS.map((r, i) => `<div><dt>${r}</dt><dd>${esc(P.f[i])}</dd></div>`).join('')}</dl></div>`;
      if (keep) { const f = $(keep, out); if (f) (f.disabled ? $('[data-day="1"]', out) : f).focus({ preventScroll: true }); }
    }
    plan.addEventListener('click', e => {
      let b = e.target.closest('[data-plan]'); if (b) { st.p = b.dataset.plan; draw(); return; }
      b = e.target.closest('[data-day]'); if (b) { const n = +b.dataset.day; if (st.p === 'horner') st.h += n; else st.off += n; draw(`[data-day="${n}"]`); return; }
      b = e.target.closest('[data-chk]'); if (b) { const i = +b.dataset.chk, d = add(st.off), k = st.p === 'horner' ? `h${st.h}` : `${st.p}${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; const s = st.done[k]; if (s.has(i)) s.delete(i); else s.add(i); draw(`[data-chk="${i}"]`); }
    });
    draw();
  }).catch(e => console.error(e)));
})();
