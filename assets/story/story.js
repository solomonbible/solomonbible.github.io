/* Solomon 5bb6477: The whole story, its data and way in. */
'use strict';
const NT_FIRST = 61;
const book66 = b => (b >= 1 && b <= 39 ? b : b >= NT_FIRST && b <= 87 ? b - 21 : 0);
const esc = s =>
  String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function wrapFn() { return false; }

const WS = { open: false };
(() => {
  const ICON = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="ws-ic" cx=".5" cy="0" r="1.1"><stop offset="0" stop-color="#c25cf5"/><stop offset=".55" stop-color="#6a1fc0"/><stop offset="1" stop-color="#3a0a78"/></radialGradient><linearGradient id="ws-pg" x1="0" x2="1"><stop offset="0" stop-color="#efe3c8"/><stop offset=".85" stop-color="#fbf6ea"/><stop offset="1" stop-color="#e2d3b2"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#ws-ic)"/><path d="M10 21c8-3.5 14.5-2.5 21 2v23c-6.5-4.5-13-5.5-21-2z" fill="url(#ws-pg)"/><path d="M54 21c-8-3.5-14.5-2.5-21 2v23c6.5-4.5 13-5.5 21-2z" fill="url(#ws-pg)"/><path d="M31.5 45c2 4.5 8.5 4 7.5 9.5-.6 3 4.5 4 8.5 3l-1-3.2c-3 1-5.2.2-4.6-2.2 1.6-5.5-3.6-6.5-6.4-9.4z" fill="#c9a8ff"/></svg>`;

  const NATIVITY = [
    "John's birth predicted",
    'Espousal of Mary',
    'The Annunciation',
    'Mary Visits Elizabeth',
    'Birth of John the Baptist',
    'An Angel Speaks to Joseph in a Dream',
    'Birth of Jesus',
    'Jesus Circumcised',
    'Temple Presentation of Jesus',
    'Wise Men Visit Herod',
    'Wise Men Visit Jesus',
    'Joseph and Mary Flee to Egypt',
    'Herod slays male children',
    'Joseph and Mary return from Egypt',
    'Joseph and Mary return to Nazareth',
    'Childhood of Jesus',
  ];
  function wsOrder(ev) {
    const at = [],
      got = [];
    ev.forEach((x, i) => {
      if (NATIVITY.includes(x[0])) {
        at.push(i);
        got.push(x);
      }
    });
    got.sort((a, b) => NATIVITY.indexOf(a[0]) - NATIVITY.indexOf(b[0]));
    const out = ev.slice();
    at.forEach((i, j) => {
      out[i] = got[j];
    });
    return out;
  }

  const ADVENT = (WS.ADVENT = {
    'Prophecies of Malachi': [
      'Malachi, the last word',
      'Behold, I will send my messenger, and he shall prepare the way before me.',
      'Malachi 3:1',
    ],
    "John's birth predicted": [
      'Gabriel comes to Zechariah',
      'Fear not, Zacharias: for thy prayer is heard; and thy wife Elisabeth shall bear thee a son, and thou shalt call his name John.',
      'Luke 1:13',
    ],
    'The Annunciation': [
      'The angel comes to Mary',
      'Behold the handmaid of the Lord; be it unto me according to thy word.',
      'Luke 1:38',
    ],
    'Birth of John the Baptist': [
      'John is born',
      'And thou, child, shalt be called the prophet of the Highest: for thou shalt go before the face of the Lord to prepare his ways.',
      'Luke 1:76',
    ],
    'An Angel Speaks to Joseph in a Dream': [
      'The angel comes to Joseph',
      'Thou shalt call his name JESUS: for he shall save his people from their sins.',
      'Matthew 1:21',
    ],
    'Wise Men Visit Jesus': [
      'The wise men',
      'Where is he that is born King of the Jews? for we have seen his star in the east, and are come to worship him.',
      'Matthew 2:2',
    ],
    'John the Baptist Begins Ministry': [
      'The voice in the wilderness',
      'Prepare ye the way of the Lord, make his paths straight.',
      'Matthew 3:3',
    ],
    "John's Witness": ['Behold the Lamb of God', 'Behold the Lamb of God, which taketh away the sin of the world.', 'John 1:29'],
    'Jesus ascends to Heaven': [
      'The ascension',
      'This same Jesus, which is taken up from you into heaven, shall so come in like manner as ye have seen him go into heaven.',
      'Acts 1:11',
    ],
    'Paul arrives at Rome': [
      'The Acts of the Apostles',
      'Ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.',
      'Acts 1:8',
    ],
    "John's vision on Patmos": [
      'The Revelation',
      'I am Alpha and Omega, the beginning and the ending, saith the Lord.',
      'Revelation 1:8',
    ],
  });

  WS.PROPHECY = [
    [
      -4003,
      'Genesis 3:15',
      'The seed of the woman',
      'I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.',
      'Galatians 4:4',
    ],
    [-1920, 'Genesis 12:3', 'All families blessed', 'In thee shall all families of the earth be blessed.', 'Galatians 3:8'],
    [
      -1689,
      'Genesis 49:10',
      'Until Shiloh come',
      'The sceptre shall not depart from Judah, nor a lawgiver from between his feet, until Shiloh come; and unto him shall the gathering of the people be.',
      'Revelation 5:5',
    ],
    [
      -1452,
      'Numbers 24:17',
      'A Star out of Jacob',
      'There shall come a Star out of Jacob, and a Sceptre shall rise out of Israel.',
      'Matthew 2:2',
    ],
    [
      -1451,
      'Deuteronomy 18:15',
      'A Prophet like Moses',
      'The LORD thy God will raise up unto thee a Prophet from the midst of thee, of thy brethren, like unto me; unto him ye shall hearken.',
      'Acts 3:22–26',
    ],
    [
      -1042,
      '2 Samuel 7:12–13',
      'David’s throne for ever',
      'I will set up thy seed after thee … and I will stablish the throne of his kingdom for ever.',
      'Luke 1:32–33',
    ],
    [
      -1023,
      'Psalm 22:16–18',
      'They pierced my hands',
      'They pierced my hands and my feet … They part my garments among them, and cast lots upon my vesture.',
      'John 19:23–24',
    ],
    [
      -1018,
      'Psalm 110:1',
      'Sit thou at my right hand',
      'The LORD said unto my Lord, Sit thou at my right hand, until I make thine enemies thy footstool.',
      'Acts 2:34–36',
    ],
    [
      -742,
      'Isaiah 7:14',
      'A virgin shall conceive',
      'Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.',
      'Matthew 1:22–23',
    ],
    [
      -740,
      'Isaiah 9:6',
      'Unto us a child is born',
      'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.',
      'Luke 2:11',
    ],
    [
      -712,
      'Isaiah 40:3',
      'The voice in the wilderness',
      'The voice of him that crieth in the wilderness, Prepare ye the way of the LORD.',
      'Matthew 3:1–3',
    ],
    [
      -710,
      'Micah 5:2',
      'Out of Bethlehem',
      'But thou, Beth-lehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.',
      'Matthew 2:5–6',
    ],
    [
      -708,
      'Isaiah 53:5',
      'Wounded for our transgressions',
      'But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.',
      '1 Peter 2:24',
    ],
    [
      -599,
      'Jeremiah 23:5',
      'A righteous Branch',
      'Behold, the days come, saith the LORD, that I will raise unto David a righteous Branch, and a King shall reign and prosper.',
      'Luke 1:31–33',
    ],
    [
      -538,
      'Daniel 9:25',
      'Messiah the Prince',
      'From the going forth of the commandment to restore and to build Jerusalem unto the Messiah the Prince …',
      'John 1:41',
    ],
    [
      -487,
      'Zechariah 9:9',
      'Thy King cometh',
      'Behold, thy King cometh unto thee: he is just, and having salvation; lowly, and riding upon an ass.',
      'Matthew 21:4–5',
    ],
    [
      -440,
      'Malachi 3:1',
      'My messenger',
      'Behold, I will send my messenger, and he shall prepare the way before me: and the Lord, whom ye seek, shall suddenly come to his temple.',
      'Mark 1:2–4',
    ],
  ];

  WS.TOUR = [
    'Creation',
    'The Fall',
    'The Flood',
    'Babel',
    'Abraham called',
    'Joseph sold',
    'The Exodus',
    'The Law at Sinai',
    'Into Canaan',
    'David and Goliath',
    "Solomon's Temple",
    'Elijah taken up',
    'Jerusalem falls',
    'Daniel',
    'The return',
    'Malachi, the last word',
    'Gabriel comes to Zechariah',
    'The angel comes to Mary',
    'Jesus is born',
    'The wise men',
    'The voice in the wilderness',
    'His baptism',
    'The Sermon on the Mount',
    'The cross',
    'He is risen',
    'The ascension',
    'Pentecost',
    'Paul converted',
    'The Acts of the Apostles',
    'The Revelation',
    'm:martyrs',
    'c:nicaea1',
    'm:reformation',
    'm:awakening',
    'm:today',
    'm:return',
    'end',
  ];
  WS.stops = FEAT =>
    WS.TOUR.map(k =>
      k === 'end'
        ? FEAT.find(f => f.kind === 'end')
        : k.startsWith('c:')
          ? FEAT.find(f => f.kind === 'council' && f.id === k.slice(2))
          : k.startsWith('m:')
            ? FEAT.find(f => f.kind === 'moment' && f.id === k.slice(2))
            : FEAT.find(f => f.key === k),
    ).filter(Boolean);

  WS.TRAVEL = 1800;
  WS.dwell = words =>
    WS.TRAVEL +
    Math.max(
      3000,
      Math.min(
        6400,
        1800 +
          String(words || '')
            .split(/\s+/)
            .filter(Boolean).length *
            160,
      ),
    );

  async function wsData() {
    const [E, ART, L, H, M, WD] = await Promise.all([
      getData('names/events.json'),
      getData('names/art.json'),
      getData('names/lives.json'),
      getData('history/history.json'),
      getData('history/story.json').catch(() => null),
      getData('history/world.json').catch(() => null),
    ]);
    const art = {};
    (ART || []).forEach((a, i) => {
      art[i] = [
        typeof nmArtURL === 'function' ? nmArtURL(a.f) : `/assets/story/data/names/art-color/${encodeURIComponent(a.f)}`,
        a.t,
        a.txt || '',
        a.by || '',
      ];
    });
    return {
      ev: wsOrder(E.ev),
      eras: E.eras,
      art,
      lives: L.lives,
      reigns: L.reigns,
      prophets: L.prophets,
      people: {},
      lanes: H.lanes,
      moments: ((M && M.moments) || []).map(m => ({
        ...m,
        ...(m.img ? { src: `/assets/story/data/${m.img.src}`, cap: m.img.cap, pos: m.img.pos || '50% 50%' } : {}),
      })),
      councils: H.councils.map(c => ({
        id: c.id,
        name: c.name,
        short: c.short,
        y: c.y,
        city: c.city,
        q: c.q,
        approx: c.approx,
        ...(c.img ? { src: `/assets/story/data/${c.img.src}`, cap: c.img.cap, pos: c.img.pos || '50% 50%' } : {}),
      })),
      fathers: H.fathers.map(f => ({ n: f.n, y: f.y, t: f.t, city: f.city, k: f.k })),
      cev: H.events.map(e => ({ id: e.id, lane: e.lane, y: e.y, t: e.t, what: e.what })),
      wev: (WD && WD.ev) || [],
      wpeople: (WD && WD.people) || [],
      wrulers: (WD && WD.rulers) || [],
    };
  }

  WS.data = wsData;
  WS.icon = ICON;

  WS.cardPlace = (pn, stage, a, o = {}) => {
    const W = stage.clientWidth,
      H = stage.clientHeight,
      T = o.top ?? 84,
      B = o.bottom ?? 16,
      m = 12,
      g = 14;
    const room = H - T - B,
      ay0 = a.y - a.r,
      ay1 = a.y + a.r,
      cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    let side, L, Tp, h;
    if (W <= (o.sheetAt ?? 760)) {

      pn.style.left = '';
      pn.style.maxHeight = `${Math.round(Math.min(room, H * 0.62))}px`;
      h = pn.offsetHeight;
      const fitsLow = ay1 + 6 <= H - B - h,
        fitsHigh = ay0 - 6 >= T + h;
      side = o.side === 'top' && fitsHigh ? 'top' : fitsLow ? 'bottom' : fitsHigh ? 'top' : null;
      if (!side) {
        const lo = H - B - ay1 - 6,
          hi = ay0 - 6 - T;
        side = lo >= hi ? 'bottom' : 'top';
        pn.style.maxHeight = `${Math.max(180, Math.round(Math.max(lo, hi)))}px`;
        h = pn.offsetHeight;
      }
      Tp = side === 'top' ? T : H - B - h;
      pn.style.top = `${Math.round(Tp)}px`;
    } else {
      pn.style.maxHeight = `${Math.round(room)}px`;
      const w = pn.offsetWidth;
      h = pn.offsetHeight;
      const vTop = cl(a.y - h * 0.3, T, H - B - h),
        hLeft = cl(a.x - w / 2, m, W - m - w);
      const C = [
        ['right', a.x + a.r + g, vTop],
        ['left', a.x - a.r - g - w, vTop],
        ['below', hLeft, ay1 + g],
        ['above', hLeft, ay0 - g - h],
      ].filter(([, x, y]) => x >= m && x + w <= W - m && y >= T && y + h <= H - B);
      const over = (x, y) =>
        (o.avoid || []).reduce(
          (s, [x0, y0, x1, y1]) =>
            s + Math.max(0, Math.min(x + w, x1) - Math.max(x, x0)) * Math.max(0, Math.min(y + h, y1) - Math.max(y, y0)),
          0,
        );
      let best = null,
        bs = Infinity;
      C.forEach(([s, x, y], i) => {
        const sc = over(x, y) + (s === o.side ? 0 : 400) + i * 50;
        if (sc < bs) {
          bs = sc;
          best = [s, x, y];
        }
      });
      if (!best) {

        const lo = H - B - ay1 - g,
          hi = ay0 - g - T;
        pn.style.maxHeight = `${Math.max(160, Math.round(Math.max(lo, hi)))}px`;
        h = pn.offsetHeight;
        best = lo >= hi ? ['below', hLeft, Math.min(ay1 + g, H - B - h)] : ['above', hLeft, Math.max(T, ay0 - g - h)];
      }
      [side, L, Tp] = best;
      pn.style.left = `${Math.round(L)}px`;
      pn.style.top = `${Math.round(Tp)}px`;
    }
    pn.dataset.side = side;
    if (o.pop && pn.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (side === 'top' || side === 'bottom')
        pn.animate(
          [
            { opacity: 0, transform: `translateY(${side === 'top' ? -28 : 28}px)` },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)' },
        );
      else {
        pn.style.transformOrigin = `${Math.round(a.x - L)}px ${Math.round(a.y - Tp)}px`;
        pn.animate(
          [
            { opacity: 0, transform: 'scale(.4)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 280, easing: 'cubic-bezier(.2,.8,.3,1)' },
        );
      }
    }
    return side;
  };

  window.wsShow = async (opts = {}) => {
    if (typeof WS.nightBuild !== 'function') return;
    if (!WS.napi) {
      if (!WS.nbuilding) WS.nbuilding = WS.nightBuild();
      WS.napi = await WS.nbuilding;
    }
    WS.napi.open(opts);
  };
  window.wsClose = () => {
    if (WS.napi) WS.napi.close();
  };

  {
    const st = document.createElement('style');
    st.textContent =
      '.md-ws{margin-left:6px}html.phone .md-ws .ws-w,.topbar.tb-fit1 .md-ws .ws-w,.topbar.tb-fit2 .md-ws .ws-w,.topbar.tb-fit3 .md-ws .ws-w,.topbar.tb-fit4 .md-ws .ws-w{display:none}html.phone .md-ws{padding:0 11px}';
    document.head.appendChild(st);
  }
  const ICON_SM =
    '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path d="M19 3v4M17 5h4"/></svg>';
  wrapFn(
    'story',
    'mdHomeBtn',
    home =>
      function (opt) {
        const h = home.apply(this, arguments);
        if (opt && opt.story === false) return h;
        return (
          h +
          `<button class="md-home md-ws" type="button" data-wsopen title="The whole story: the Bible’s story and the nations beside it, from creation to new creation">${ICON_SM}<b>The <span class="ws-w">whole </span>story</b></button>`
        );
      },
  );
  document.addEventListener(
    'click',
    e => {
      const b = e.target.closest && e.target.closest('[data-wsopen]');
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      window.wsShow({});
    },
    true,
  );

})();
