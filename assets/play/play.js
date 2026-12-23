/* Story in order on the page. Each story is already on the page with its pictures in order; this mixes them up to put back.
   Nothing is saved or sent. A miss is "Not quite", and after two the next picture gets a gold edge. */
(() => {
  const root = document.getElementById('pl');
  if (!root) return;
  const make = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const button = (text, cls, go) => {
    const b = make('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', go);
    return b;
  };
  const stories = [...root.querySelectorAll('.pl-story')].map(el => ({
    el,
    name: el.querySelector('h3').textContent,
    ref: el.querySelector('.ref').textContent,
    pages: [...el.querySelectorAll('li')].map(li => ({
      li,
      src: li.querySelector('img').getAttribute('src'),
      sound: li.dataset.sound,
      few: li.hasAttribute('data-few'),
      words: li.querySelector('p').textContent,
    })),
  }));
  const levels = stories.some(s => s.pages.some(p => !p.few));
  let at = 0, few = true, pages = [], order = [], n = 0, miss = 0, hint = false;

  const top = make('div', 'pl-row');
  top.setAttribute('role', 'group');
  top.setAttribute('aria-label', 'Choose a story');
  const picks = stories.map((s, i) => top.appendChild(button(s.name, '', () => start(i))));
  const size = make('div', 'pl-row');
  size.setAttribute('role', 'group');
  size.setAttribute('aria-label', 'How many pictures');
  const sizes = [['3 pictures', true], ['More pictures', false]].map(([t, f]) => {
    const b = size.appendChild(button(t, '', () => { few = f; start(at); }));
    b.dataset.few = f ? '1' : '';
    return b;
  });
  const ask = make('div', 'pl-q'), q = ask.appendChild(make('b'));
  const show = ask.appendChild(button('Show me', '', () => { hint = true; draw(); say('This one comes next. It has a gold edge.'); }));
  const slots = make('ol', 'pl-slots'), tray = make('ul', 'pl-tray');
  slots.setAttribute('aria-label', 'The story, in order');
  tray.setAttribute('aria-label', 'The pictures, mixed up');
  const msg = make('p', 'pl-msg'), line = make('p', 'pl-line');
  msg.setAttribute('aria-live', 'polite');
  const after = make('div', 'pl-row');
  const again = after.appendChild(button('Play it again', '', () => start(at, true)));
  after.appendChild(button('Next story', 'pl-go', () => start((at + 1) % stories.length, true)));
  const paper = make('div', 'pl-row');
  paper.appendChild(button('Print this story’s cards', '', print));
  root.prepend(top, ...(levels ? [size] : []), ask, slots, tray, msg, line);
  root.querySelector('.pl-by').before(after, paper);

  const voice = new Audio();
  voice.preload = 'none';
  const hear = p => { voice.pause(); voice.src = p.sound; voice.play().catch(() => {}); line.textContent = p.words; };
  const say = t => { msg.textContent = t; };

  // each page of the whole story can be heard too
  for (const s of stories) for (const p of s.pages) p.li.lastElementChild.appendChild(button('Hear it', 'pl-hear', () => hear(p)));

  function mix(len) {
    const a = [...Array(len).keys()];
    do {
      for (let i = len - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
    } while (a.every((x, i) => x === i));
    return a;
  }
  function start(i, move) {
    voice.pause();
    at = i;
    pages = stories[i].pages.filter(p => !few || p.few);
    order = mix(pages.length);
    n = miss = 0;
    hint = false;
    say('');
    line.textContent = '';
    draw();
    if (move) { root.scrollIntoView({ block: 'start' }); const b = tray.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
  }
  function pick(j) {
    if (j !== n) {
      if (++miss >= 2) hint = true;
      draw();
      say(hint ? 'This one comes next. It has a gold edge.' : 'Not quite. Try again?');
      const li = tray.children[order.indexOf(j)];
      li.classList.add('no');
      li.querySelector('button').focus({ preventScroll: true });
      return;
    }
    const p = pages[n++];
    miss = 0;
    hint = false;
    draw();
    if (n < pages.length) {
      say('That’s it!');
      line.textContent = p.words;
      const b = tray.querySelector('li:not(.gone) button');
      if (b) b.focus({ preventScroll: true });
    } else {
      say('Now read it together.');
      line.textContent = '';
      again.focus({ preventScroll: true });
    }
  }
  function img(p, alt) {
    const im = new Image();
    im.src = p.src;
    im.alt = alt;
    im.width = 640;
    im.height = 360;
    return im;
  }
  function draw() {
    const done = n >= pages.length;
    picks.forEach((b, i) => b.setAttribute('aria-pressed', i === at));
    sizes.forEach(b => b.setAttribute('aria-pressed', !!b.dataset.few === few));
    root.dataset.n = pages.length;
    root.style.setProperty('--n', Math.min(pages.length, 6));
    q.textContent = done ? 'You put the story in order!' : n ? 'What happens next?' : 'Which picture comes first?';
    show.hidden = done || hint;
    slots.replaceChildren(...pages.map((p, i) => {
      const li = make('li', i < n ? 'got' : i === n ? 'next' : '', i < n ? undefined : i + 1);
      if (i < n) li.append(img(p, `Picture ${i + 1}`));
      return li;
    }));
    tray.replaceChildren(...order.map(j => {
      const li = make('li', `${j < n ? 'gone' : ''}${hint && j === n ? ' hint' : ''}`), p = pages[j];
      const b = li.appendChild(button('', 'pl-pic', () => pick(j)));
      b.append(img(p, p.words));
      li.append(button('Hear it', 'pl-hear', () => hear(p)));
      return li;
    }));
    tray.hidden = line.hidden = done;
    slots.hidden = done;
    stories.forEach((s, i) => {
      s.el.hidden = !(done && i === at);
      s.pages.forEach(p => { p.li.hidden = few && !p.few; });
    });
    after.hidden = !done;
  }

  function print() {
    const s = stories[at], old = document.querySelector('.pl-cards');
    if (old) old.remove();
    const box = make('div', 'pl-cards');
    box.append(make('h2', '', s.name), make('p', '', 'Cut along the dotted lines, mix the cards up, and put the story in order.'));
    const cut = box.appendChild(make('div', `pl-cut${pages.length < 4 ? ' few' : ''}`));
    const pics = mix(pages.length).map(j => cut.appendChild(img(pages[j], '')));
    const tell = box.appendChild(make('div', 'pl-tell'));
    tell.append(make('h2', '', `${s.name}, in order`), make('p', '', `A Bible story from ${s.ref}`));
    const ol = tell.appendChild(make('ol'));
    for (const p of pages) ol.append(make('li', '', p.words));
    tell.append(make('small', '', `${root.querySelector('.pl-by').textContent} Cards from solomonbible.com, free to copy under the same licenses.`));
    document.querySelector('main').append(box);
    document.documentElement.classList.add('pl-print');
    Promise.all(pics.map(i => i.decode().catch(() => {}))).then(() => window.print());
  }
  addEventListener('afterprint', () => document.documentElement.classList.remove('pl-print'));

  start(0);
  root.classList.add('on');
})();
