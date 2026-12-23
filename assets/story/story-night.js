/* Solomon 5bb6477: The whole story, the night sky. */
'use strict';

(() => {
  const CSS = `
:host([hidden]){display:none}
:host{all:initial;position:fixed;inset:0;z-index:5000;display:block;color-scheme:dark;background:var(--night);color:var(--ink);font:17px/1.55 var(--book);-webkit-font-smoothing:antialiased;--night:#0f0820;--ink:#f4efff;--muted:#b9aed6;--gold:#c9a7f5;--accent:#c9a7f5;--purple:#6a2bd0;--glass:rgb(22 12 46/.74);--edge:rgb(201 167 245/.32);--display:"Bodoni 72","Bodoni 72 Oldstyle",Didot,"Bodoni MT","Libre Bodoni",Georgia,serif;--book:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;--ui:Geist,system-ui,-apple-system,"Segoe UI",sans-serif}
*{box-sizing:border-box;min-width:0}
.stage{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse 60% 50% at 70% 55%,#24104a 0%,transparent 70%),radial-gradient(40% 60% at 12% 100%,rgba(106,43,208,.28),transparent 70%),var(--night);touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.stage.drag{cursor:grabbing}
.bd{position:absolute;inset:0;pointer-events:none}
.bd img{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;opacity:0;transition:opacity 1.6s ease;filter:brightness(.5) saturate(.95) contrast(1.05)}
.bd img.on{opacity:1;animation:drift 42s ease-in-out infinite alternate}
@keyframes drift{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.12) translate(-1.5%,-1%)}}
.bd::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 90% 80% at 50% 45%,transparent 25%,rgb(15 8 32/.55) 70%,rgb(15 8 32/.92) 100%),linear-gradient(to top,rgb(15 8 32/.85),transparent 38%)}
#cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.hud{position:absolute;top:0;left:0;right:0;display:flow-root;padding:calc(env(safe-area-inset-top,0px) + 16px) max(3vw,16px,env(safe-area-inset-right,0px)) 0 max(3vw,16px,env(safe-area-inset-left,0px));pointer-events:none;transition:opacity 1s}
.hud::before{content:"";float:right;width:44px;height:44px;margin-left:8px}
.brand{float:left;margin:0 10px 10px 0;font:600 12.5px var(--ui);letter-spacing:.16em;text-transform:uppercase;color:var(--accent);text-shadow:0 1px 8px #000}
.brand b{display:block;margin-top:4px;font:400 clamp(26px,2.8vw,34px)/1 var(--display);letter-spacing:-.01em;text-transform:none;color:var(--ink)}
.ctl{float:right;max-width:100%;display:flex;flex-wrap:wrap;gap:8px;pointer-events:auto;justify-content:flex-end}
.ctl #close{position:absolute;top:calc(env(safe-area-inset-top,0px) + 16px);right:max(3vw,16px,env(safe-area-inset-right,0px))}
.ctl button,.tourbar button,.panel button,.intro button{font:500 15px/1 var(--ui);color:var(--ink);background:var(--glass);border:1px solid var(--edge);border-radius:999px;min-height:44px;padding:0 18px;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.ctl button:hover,.tourbar button:hover{border-color:var(--accent)}
.ctl .go{background:var(--purple);color:#fff;border-color:#8b5cf0;font-weight:600}
.ctl .sq{width:44px;padding:0;font-size:22px}
.find{position:absolute;top:calc(env(safe-area-inset-top,0px) + 76px);right:max(3vw,16px,env(safe-area-inset-right,0px));width:min(400px,calc(100% - 32px));z-index:6;background:#160c2e;border:1px solid var(--edge);border-radius:18px;padding:10px;box-shadow:0 18px 50px rgb(0 0 0/.45)}
.find[hidden]{display:none}
.find input{box-sizing:border-box;width:100%;font:400 18px var(--ui);color:var(--ink);background:rgb(255 255 255/.06);border:1px solid var(--edge);border-radius:12px;padding:11px 14px;outline:none}
.find input:focus{border-color:var(--accent)}
.find .fres{max-height:min(420px,60vh);overflow:auto;overscroll-behavior:contain;margin-top:6px}
.find .fres button{display:block;width:100%;text-align:left;font:500 16px/1.3 var(--ui);color:var(--ink);background:none;border:0;border-radius:10px;padding:9px 12px;cursor:pointer;min-height:44px}
.find .fres button:hover,.find .fres button.on{background:rgb(201 167 245/.16)}
.find .fres small{display:block;font:400 13.5px var(--ui);color:var(--muted);margin-top:2px}
.find .none{font:italic 15px var(--book);color:var(--muted);padding:10px 12px}
button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.title{position:absolute;left:max(4vw,16px,env(safe-area-inset-left,0px));bottom:calc(56px + env(safe-area-inset-bottom,0px));max-width:min(620px,calc(100% - 32px));pointer-events:none;transition:opacity .9s;text-shadow:0 2px 18px rgb(0 0 0/.9)}
.title{isolation:isolate}
.title:not(:empty)::before{content:"";position:absolute;z-index:-1;inset:-26px -28px -20px;border-radius:32px;background:rgb(15 8 32/.74);filter:blur(22px)}
.title .era{font:600 13px var(--ui);letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.title h2{margin:6px 0 6px;font:400 clamp(42px,6.2vw,84px)/.98 var(--display);letter-spacing:-.015em}
.title .when{font:italic 400 18px var(--book);color:var(--muted)}
.title blockquote{margin:12px 0 0;font:italic 400 clamp(21px,2.2vw,28px)/1.3 var(--display);color:var(--ink)}
.title cite{display:block;margin-top:6px;font:500 14px var(--ui);letter-spacing:.01em;color:var(--accent);font-style:normal}
.title.fade{opacity:0}
.title .amen{margin:14px 0 0;font:italic 400 clamp(20px,2vw,25px)/1.3 var(--display);color:var(--accent)}
.title .amen cite{color:var(--muted)}
.panel .say{color:var(--ink)}
.tourbar{position:absolute;right:max(3vw,16px);bottom:calc(56px + env(safe-area-inset-bottom,0px));display:flex;gap:8px;align-items:center}
.tourbar span{font:500 14px var(--ui);color:var(--muted);margin-right:4px}
.tourbar[hidden],.panel[hidden]{display:none}
.panel{position:absolute;left:0;top:0;width:min(340px,calc(100% - 24px));max-height:calc(100% - 100px);background:var(--glass);border:1px solid var(--edge);border-radius:20px;overflow:auto;overscroll-behavior:contain;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 20px 60px rgb(0 0 0/.6);cursor:auto}
.panel.pic{width:min(400px,calc(100% - 24px))}
.panel.pic .x{margin-bottom:-54px}
.panel figure{margin:0;background:#000}
.panel figure img{display:block;width:100%;max-height:340px;object-fit:contain}
.panel figcaption{font:italic 14px var(--book);color:var(--muted);padding:6px 18px 0}
.panel .in{padding:14px 20px 20px}
.panel h3{margin:2px 0 6px;font:400 34px/1.04 var(--display)}
.panel .when{color:var(--accent);font:600 12.5px var(--ui);letter-spacing:.12em;text-transform:uppercase}
.panel p{margin:8px 0}
.panel .x{position:sticky;top:10px;float:right;margin:10px 10px 0 0;width:44px;padding:0;font-size:22px;z-index:1}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.chips span{font:500 14px var(--ui);padding:4px 12px;border:1px solid var(--edge);border-radius:999px;color:var(--ink)}
.refs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}
.refs button{min-height:40px;color:var(--accent);font-size:14.5px}
.alive{list-style:none;margin:8px 0;padding:0}
.alive li{padding:5px 0;border-bottom:1px solid rgb(201 167 245/.16);display:flex;gap:10px;align-items:center}
.sw{width:12px;height:12px;border-radius:50%;flex:0 0 auto;box-shadow:0 0 10px currentColor}
.hint{color:var(--muted);font-style:italic;font-size:15.5px}
@media(max-width:700px){.title{bottom:calc(64px + env(safe-area-inset-bottom,0px))}.tourbar{left:16px;right:16px;bottom:calc(48px + env(safe-area-inset-bottom,0px));justify-content:flex-end}.stage:has(.tourbar:not([hidden])) .title{bottom:calc(104px + env(safe-area-inset-bottom,0px))}
  .panel,.panel.pic{left:12px;right:12px;width:auto}.panel figure img{max-height:26svh}.ctl .hide-sm{display:none}}
@media(prefers-reduced-motion:reduce){.bd img.on{animation:none}}
.title button{pointer-events:auto;margin-top:14px}
.title .rd{font:600 15px/1 var(--ui);color:#fff;background:var(--purple);border:1px solid #8b5cf0;border-radius:999px;min-height:44px;padding:0 20px;cursor:pointer}
.ctl .auto[aria-pressed="false"]{color:var(--muted)}
.intro{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:radial-gradient(ellipse 80% 70% at 50% 0%,#b04df0 0%,#6a1fc0 40%,#3a0a78 100%);transition:opacity 1.4s,background-color 1.8s}
.intro::before{content:"";position:absolute;inset:0;background:#000;opacity:0;transition:opacity 1.1s}
.intro.black::before{opacity:1}
.intro.clear{background:transparent;pointer-events:none}
.intro.clear::before{opacity:0;transition:opacity 1.8s}
.icon{position:absolute;left:50%;top:50%;width:min(40vw,220px);height:min(40vw,220px);margin:calc(min(40vw,220px)/-2) 0 0 calc(min(40vw,220px)/-2);transform:scale(.86);opacity:0;transition:transform 1.4s cubic-bezier(.2,.8,.3,1),opacity 1s;z-index:1}
.icon svg{width:100%;height:100%;display:block}
.intro.show .icon{transform:scale(1);opacity:1}
.intro.black .icon{opacity:0;transform:scale(1.06)}
.words{position:relative;z-index:2;display:grid;gap:26px;justify-items:center;text-align:center;padding:24px;max-width:min(820px,92vw)}
.words p{margin:0;font:italic 400 clamp(28px,3.8vw,48px)/1.25 var(--display);color:var(--ink);opacity:0;transition:opacity 1.6s;text-shadow:0 2px 24px #000}
.words cite{display:block;margin-top:12px;font:500 14px var(--ui);letter-spacing:.02em;color:var(--accent);font-style:normal}
.intro.v1 .w1,.intro.v2 .w2{opacity:1}
.intro.vout .w1,.intro.vout .w2{opacity:0}
.intro.gone{opacity:0;pointer-events:none}
.intro .skip{position:absolute;right:max(3vw,16px);bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:3;font:500 15px/1 var(--ui);color:#fff;background:rgb(255 255 255/.12);border:1px solid rgb(255 255 255/.35);border-radius:999px;min-height:44px;padding:0 18px;cursor:pointer}
.intro.clear .skip{pointer-events:auto}
.flash{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);background:var(--glass);border:1px solid var(--edge);color:var(--ink);font:500 15px var(--ui);padding:10px 16px;border-radius:12px;z-index:9;transition:opacity .4s;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
@media(prefers-reduced-motion:reduce){.intro,.icon,.words p{transition:none}}
`;
  const HTML =
    () => `<section class="stage" id="stage" role="dialog" aria-modal="true" aria-label="The whole story: the Bible's story and the nations beside it, as a sky at night, from creation to the new Jerusalem">
  <div class="bd" id="bd"><img id="bdA" alt=""><img id="bdB" alt=""></div>
  <canvas id="cv"></canvas>
  <div class="hud" id="hud">
    <div class="brand">Solomon<b>The whole story</b></div>
    <div class="ctl"><button class="go" id="journey" type="button">Begin the journey</button><button id="whole" type="button" class="hide-sm">See it all</button><button id="again" type="button" class="hide-sm">The opening</button><button class="auto hide-sm" id="auto" type="button" aria-pressed="false">Opening at start: off</button><button id="find" type="button" aria-label="Find a person, a king or an event" aria-expanded="false">Find</button><button class="sq" id="zout" type="button" aria-label="Zoom out">−</button><button class="sq" id="zin" type="button" aria-label="Zoom in">+</button><button class="sq" id="close" type="button" aria-label="Close the whole story">✕</button></div>
  </div>
  <div class="find" id="findbox" hidden><input id="findq" type="search" placeholder="A person, a king, an event…" aria-label="Find in the whole story" autocomplete="off" spellcheck="false"><div class="fres" id="fres" role="listbox"></div></div>
  <div class="title" id="title"></div>
  <div class="tourbar" id="tourbar" hidden><span id="tstep"></span><button id="tprev" type="button" aria-label="Back">‹</button><button id="tpause" type="button">Pause</button><button id="tnext" type="button" aria-label="Next">›</button><button id="tend" type="button">End</button></div>
  <aside class="panel" id="panel" hidden></aside>
  <div class="intro gone" id="intro"><div class="icon">${WS.icon || ''}</div><div class="words"><p class="w1">In the beginning God created the heaven and the earth.<cite>Genesis 1:1</cite></p><p class="w2">And God said, Let there be light: and there was light.<cite>Genesis 1:3</cite></p></div><button class="skip" id="skip" type="button">Skip</button></div>
</section>`;

  WS.nightBuild = async function () {
    const host = document.createElement('div');
    host.id = 'wsn';
    host.hidden = true;
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style>${HTML()}`;
    const D = await WS.data();

    try {
      const P = await getData('names/people.json'),
        want = new Set();
      D.ev.forEach(x => (x[5] || []).forEach(k => want.add(k)));
      [...D.lives, ...D.reigns, ...D.prophets].forEach(x => {
        for (const v of x) if (typeof v === 'string' && v.includes('@')) want.add(v);
      });
      for (const k of want) if (P && P[k]) D.people[k] = [P[k].n, P[k].d || ''];
    } catch {}
    const N = { open: false, loop: false, back: null };
    const $ = id => root.getElementById(id),
      stage = $('stage'),
      cv = $('cv'),
      ctx = cv.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
      ease = u => u * u * (3 - 2 * u),
      lerp = (a, b, t) => a + (b - a) * t;

    const Y0 = -4004,
      PRO = -2100,
      CH = 100,
      NOW = 2026,
      D1 = 2030,
      END = 2400;
    const U = y =>
      y < PRO ? PRO - (PRO - y) * 0.2 : y <= CH ? y : y <= D1 ? CH + (y - CH) * 0.45 : CH + (D1 - CH) * 0.45 + (y - D1) * 0.9;
    const Yof = u => (u < PRO ? PRO - (PRO - u) / 0.2 : u <= CH ? u : u <= U(D1) ? CH + (u - CH) / 0.45 : D1 + (u - U(D1)) / 0.9);
    const UMIN = U(Y0) - 40,
      UMAX = U(END);
    const yearSay = y => {
      y = Math.round(y);
      return y <= 0 ? `${1 - y} BC` : y < 1000 ? `AD ${y}` : `${y}`;
    };
    const V = {
      u0: UMIN,
      u1: UMAX,
      W: 0,
      H: 0,
      dpr: 1,
      t: 0,
      reveal: UMAX,
      sel: null,
      feat: undefined,
      tour: -1,
      paused: false,
      anim: null,
      hits: [],
      bands: [],
    };
    const X = u => ((u - V.u0) / (V.u1 - V.u0)) * V.W,
      Xy = y => X(U(y));
    const TOP = 70,
      BOT = 44,
      PH = () => V.H - TOP - BOT,
      Py = f => TOP + f * PH();

    const LANE = {
      rome: 0.07,
      greece: 0.17,
      egypt: 0.28,
      canaan: 0.39,
      bible: 0.56,
      meso: 0.76,
      east: 0.86,
      india: 0.925,
      china: 0.968,
    };
    const RIV = [
      {
        id: 'begin',
        n: 'The line of promise',
        l: 'bible',
        c: '#d9c6ff',
        g: 1,
        k: [
          [-4003, 0.02, 0.56],
          [-3500, 0.06, 0.56],
          [-2347, 0.1, 0.56],
          [-2245, 0.06, 0.56],
          [-1995, 0.05, 0.56],
        ],
        yrs: 'Genesis 1–11',
        say: 'From Adam through Seth and Noah to Shem’s line, the family through whom God kept his first promise alive.',
      },
      {
        id: 'egypt',
        n: 'Egypt',
        l: 'egypt',
        c: '#e9b860',
        k: [
          [-2200, 0.25],
          [-2055, 0.6],
          [-1800, 0.65],
          [-1650, 0.3],
          [-1550, 0.6],
          [-1450, 1],
          [-1250, 0.9],
          [-1069, 0.5],
          [-700, 0.4],
          [-525, 0.15],
          [-332, 0],
        ],
        yrs: 'about 2200 – 332 BC',
        say: 'The Nile’s kingdom. Joseph ruled here under Pharaoh, Israel grew into a nation here, and God brought them out.',
      },
      {
        id: 'ptol',
        n: 'Ptolemies',
        l: 'egypt',
        c: '#f0a35e',
        k: [
          [-305, 0.3],
          [-250, 0.55],
          [-100, 0.3],
          [-30, 0],
        ],
        yrs: '305 – 30 BC',
        say: 'Alexander’s general Ptolemy and his heirs ruled Egypt from Alexandria, where the Septuagint was made.',
      },
      {
        id: 'sumer',
        n: 'Sumer and Akkad',
        l: 'meso',
        c: '#d49c74',
        k: [
          [-2200, 0.35],
          [-2112, 0.6],
          [-2004, 0],
        ],
        yrs: 'about 2200 – 2004 BC',
        say: 'The first cities, between the Tigris and the Euphrates. Abraham’s family came from Ur.',
      },
      {
        id: 'obab',
        n: 'Old Babylon',
        l: 'meso',
        c: '#c4865f',
        k: [
          [-1894, 0.2],
          [-1792, 0.6],
          [-1750, 0.5],
          [-1595, 0],
        ],
        yrs: 'about 1894 – 1595 BC',
        say: 'King Hammurabi of Babylon set down his laws about 1754 BC.',
      },
      {
        id: 'assyria',
        n: 'Assyria',
        l: 'meso',
        c: '#e26a58',
        k: [
          [-1400, 0.15],
          [-1200, 0.3],
          [-1050, 0.15],
          [-911, 0.4],
          [-745, 0.8],
          [-670, 1],
          [-640, 0.9],
          [-612, 0.3],
          [-609, 0],
        ],
        yrs: 'about 1400 – 609 BC',
        say: 'The hard empire of Nineveh. It carried Israel off and besieged Jerusalem but could not take it.',
      },
      {
        id: 'nbab',
        n: 'Babylon',
        l: 'meso',
        c: '#5b8fe0',
        k: [
          [-626, 0.2],
          [-605, 0.8],
          [-562, 0.85],
          [-539, 0],
        ],
        yrs: '626 – 539 BC',
        say: 'Nebuchadnezzar’s Babylon, with its blue-glazed Ishtar Gate. It burned Jerusalem; Daniel served at its court.',
      },
      {
        id: 'sel',
        n: 'Seleucids',
        l: 'meso',
        c: '#e09f48',
        k: [
          [-312, 0.7],
          [-200, 0.5],
          [-129, 0.2],
          [-63, 0],
        ],
        yrs: '312 – 63 BC',
        say: 'Alexander’s heirs in Syria and the east. Antiochus IV defiled the temple, and the Maccabees rose up.',
      },
      {
        id: 'hittites',
        n: 'Hittites',
        l: 'greece',
        c: '#c9a764',
        k: [
          [-1650, 0.1],
          [-1400, 0.7],
          [-1250, 0.8],
          [-1178, 0],
        ],
        yrs: 'about 1650 – 1178 BC',
        say: 'The Hittites ruled Anatolia and fought Egypt at Kadesh.',
      },
      {
        id: 'greece',
        n: 'Greece',
        l: 'greece',
        c: '#6fb3e0',
        k: [
          [-800, 0.1],
          [-480, 0.6],
          [-431, 0.7],
          [-338, 0.3],
          [-336, 0],
        ],
        yrs: 'about 800 – 338 BC',
        say: 'Athens and Sparta, the first Olympic Games, Socrates and Plato.',
      },
      {
        id: 'alex',
        n: 'Alexander',
        l: 'greece',
        c: '#f0b545',
        k: [
          [-336, 0.35],
          [-330, 1],
          [-323, 1],
          [-301, 0],
        ],
        yrs: '336 – 301 BC',
        say: 'Alexander took the whole Persian Empire in about ten years and died at 32: Daniel’s swift goat.',
      },
      {
        id: 'byz',
        n: 'Byzantium',
        l: 'greece',
        c: '#c08ad8',
        k: [
          [330, 0.3],
          [395, 0.6],
          [550, 0.9],
          [700, 0.5],
          [1000, 0.6],
          [1204, 0.3],
          [1400, 0.15],
          [1453, 0],
        ],
        yrs: 'AD 330 – 1453',
        say: 'Rome in the East, ruled from Constantinople; its emperors called the great councils.',
      },
      {
        id: 'rome',
        n: 'Rome',
        l: 'rome',
        c: '#e27c66',
        k: [
          [-753, 0.05],
          [-509, 0.2],
          [-264, 0.45],
          [-146, 0.75],
          [-27, 1],
          [117, 1],
          [285, 0.85],
          [410, 0.5],
          [476, 0],
        ],
        yrs: '753 BC – AD 476',
        say: 'Rome ruled the whole Mediterranean. Jesus was born under Augustus and crucified under Pontius Pilate.',
      },
      {
        id: 'europe',
        n: 'The kingdoms of Europe',
        l: 'rome',
        c: '#93b0ee',
        k: [
          [476, 0.15],
          [800, 0.5],
          [1000, 0.5],
          [1500, 0.75],
          [1800, 0.9],
          [1914, 1],
          [D1, 0.85],
        ],
        yrs: 'AD 476 – today',
        say: 'Rome’s western lands became the kingdoms of Europe. The Reformation began here.',
      },
      {
        id: 'phil',
        n: 'Philistines',
        l: 'canaan',
        c: '#9fc27c',
        k: [
          [-1175, 0.15, 0.36],
          [-1000, 0.3, 0.36],
          [-800, 0.2, 0.36],
          [-604, 0, 0.36],
        ],
        yrs: 'about 1175 – 604 BC',
        say: 'Sea people on the coast of Canaan; David killed their champion Goliath.',
      },
      {
        id: 'phoen',
        n: 'Tyre and Sidon',
        l: 'canaan',
        c: '#cf8fca',
        k: [
          [-1200, 0.15, 0.42],
          [-900, 0.3, 0.42],
          [-700, 0.25, 0.42],
          [-332, 0, 0.42],
        ],
        yrs: 'about 1200 – 332 BC',
        say: 'The Phoenicians, traders of the sea. Hiram of Tyre sent cedar for Solomon’s temple.',
      },
      {
        id: 'medes',
        n: 'Medes',
        l: 'east',
        c: '#93b466',
        k: [
          [-700, 0.1],
          [-612, 0.35],
          [-550, 0],
        ],
        yrs: 'about 700 – 550 BC',
        say: 'The Medes helped bring down Nineveh, then joined Persia.',
      },
      {
        id: 'persia',
        n: 'Persia',
        l: 'east',
        c: '#74b36a',
        k: [
          [-550, 0.4],
          [-525, 0.8],
          [-500, 1],
          [-400, 0.9],
          [-331, 0],
        ],
        yrs: '550 – 330 BC',
        say: 'Cyrus let the exiles go home; Esther was queen here, and Nehemiah served its king.',
      },
      {
        id: 'parthia',
        n: 'Parthia',
        l: 'east',
        c: '#a8c46a',
        k: [
          [-247, 0.15],
          [-100, 0.6],
          [100, 0.6],
          [224, 0],
        ],
        yrs: '247 BC – AD 224',
        say: 'Rome’s rival in the east. Parthians heard the apostles at Pentecost.',
      },
      {
        id: 'sass',
        n: 'Persia again',
        l: 'east',
        c: '#7fae86',
        k: [
          [224, 0.5],
          [600, 0.7],
          [651, 0],
        ],
        yrs: 'AD 224 – 651',
        say: 'Sassanid Persia, Rome’s great rival for four centuries.',
      },
      {
        id: 'cal',
        n: 'The caliphates',
        l: 'east',
        c: '#3fb0a0',
        k: [
          [632, 0.1],
          [661, 0.6],
          [750, 1],
          [900, 0.7],
          [1258, 0],
        ],
        yrs: 'AD 632 – 1258',
        say: 'Arab empires after Muhammad, from Spain to Central Asia at their height.',
      },
      {
        id: 'ott',
        n: 'The Ottomans',
        l: 'east',
        c: '#d25a50',
        k: [
          [1299, 0.1],
          [1453, 0.5],
          [1550, 1],
          [1700, 0.85],
          [1900, 0.4],
          [1922, 0],
        ],
        yrs: '1299 – 1922',
        say: 'The Ottoman Turks took Constantinople and ruled the lands of the Bible until the First World War.',
      },
      {
        id: 'india',
        n: 'India',
        l: 'india',
        c: '#f29bc0',
        k: [
          [-2200, 0.35],
          [-1900, 0.45],
          [-1700, 0.12],
          [-1500, 0.25],
          [-600, 0.45],
          [-322, 0.7],
          [-250, 0.95],
          [-185, 0.45],
          [320, 0.75],
          [550, 0.45],
          [1206, 0.6],
          [1600, 0.95],
          [1707, 0.6],
          [1858, 0.8],
          [D1, 1],
        ],
        yrs: 'about 2200 BC – today',
        say: 'The cities of the Indus, then the kingdoms of the Ganges: the Maurya, the Gupta, the Mughals, British rule, and India free from 1947. Its Christians of the south say the apostle Thomas brought them the gospel.',
      },
      {
        id: 'china',
        n: 'China',
        l: 'china',
        c: '#f2d06b',
        k: [
          [-1600, 0.3],
          [-1046, 0.45],
          [-771, 0.35],
          [-221, 0.75],
          [220, 0.5],
          [589, 0.6],
          [700, 0.95],
          [907, 0.5],
          [1100, 0.75],
          [1279, 0.9],
          [1500, 0.85],
          [1750, 1],
          [1912, 0.7],
          [D1, 1],
        ],
        yrs: 'about 1600 BC – today',
        say: 'The Middle Kingdom, along the Yellow River and the Yangtze: Shang, Zhou, Qin, Han, Tang, Song, Ming and Qing. Its writing has been read for more than three thousand years.',
      },
      {
        id: 'israel',
        n: 'Israel',
        l: 'bible',
        c: '#7fe3b4',
        g: 1,
        k: [
          [-1995, 0.05, 0.56],
          [-1920, 0.07, 0.56],
          [-1706, 0.09, 0.43],
          [-1690, 0.13, 0.33],
          [-1520, 0.22, 0.33],
          [-1491, 0.25, 0.34],
          [-1451, 0.28, 0.56],
          [-1400, 0.3, 0.56],
          [-1094, 0.4, 0.56],
          [-1054, 0.6, 0.56],
          [-1014, 0.8, 0.56],
          [-975, 0.7, 0.56],
        ],
        yrs: 'about 1996 – 975 BC',
        say: 'God’s people from Abraham on: his family, the nation God brought out of Egypt (see the river go down into Egypt and come out), the land he promised, and David’s kingdom.',
      },
      {
        id: 'north',
        n: 'Israel, the north',
        l: 'bible',
        c: '#9cf0c8',
        g: 1,
        k: [
          [-975, 0.33, 0.51],
          [-850, 0.33, 0.51],
          [-760, 0.3, 0.53],
          [-721, 0, 0.7],
        ],
        yrs: '975 – 721 BC',
        say: 'Ten tribes broke away under Jeroboam. Elijah and Elisha prophesied here. Assyria carried them off.',
      },
      {
        id: 'judah',
        n: 'Judah',
        l: 'bible',
        c: '#62d6a0',
        g: 1,
        k: [
          [-975, 0.33, 0.6],
          [-700, 0.33, 0.6],
          [-600, 0.3, 0.62],
          [-586, 0.07, 0.71],
          [-540, 0.07, 0.71],
          [-520, 0.22, 0.57],
          [-450, 0.28, 0.56],
          [-167, 0.35, 0.56],
          [-63, 0.3, 0.56],
          [30, 0.3, 0.545],
          [70, 0.14, 0.44],
        ],
        yrs: '975 BC – AD 70',
        say: 'David’s line in Jerusalem. Babylon carried them off; seventy years later they came home. From this people, in Bethlehem, came Jesus.',
      },
      {
        id: 'jews',
        n: 'The Jewish people',
        l: 'bible',
        c: '#a6f0cc',
        g: 1,
        k: [
          [70, 0.14, 0.44],
          [135, 0.1, 0.4],
          [D1, 0.1, 0.4],
        ],
        yrs: 'AD 70 – today',
        say: 'Scattered among the nations after Rome destroyed Jerusalem, keeping the Scriptures. God has not rejected his people (Romans 11).',
      },
    ];
    const HALF = l => (l === 'bible' ? 0.12 : l === 'church' ? 0.06 : l === 'india' || l === 'china' ? 0.024 : 0.05);

    const LCOL = {
      catholic: '#cdb8ff',
      orthodox: '#ffbe8f',
      lutheran: '#93d4ff',
      reformed: '#a3b4ff',
      anglican: '#ffa6cb',
      presbyterian: '#b8a6ff',
      baptist: '#85ecd8',
      methodist: '#ffd986',
      restoration: '#f6f1a6',
    };
    const LW = {
      catholic: 0.55,
      orthodox: 0.45,
      lutheran: 0.3,
      reformed: 0.32,
      anglican: 0.3,
      presbyterian: 0.26,
      baptist: 0.36,
      methodist: 0.3,
      restoration: 0.22,
    };
    const ly = l => 0.45 + ((l.y - 50) / 522) * 0.36,
      laneOf = id => D.lanes.find(l => l.id === id);
    for (const l of D.lanes) {
      const own = ly(l),
        par = l.parent ? ly(laneOf(l.parent)) : 0.56,
        w = LW[l.id] || 0.3;
      const k =
        l.id === 'catholic'
          ? [
              [30, 0.03, 0.56],
              [90, 0.15, 0.5],
              [313, 0.35, own],
              [600, 0.5, own],
              [1054, 0.6, own],
              [1517, 0.55, own],
              [D1, 0.5, own],
            ]
          : [
              [l.start, 0.03, par],
              [l.start + 45, w * 0.7, own],
              [D1, w, own],
            ];
      RIV.push({
        id: l.id,
        n: l.name,
        l: 'church',
        c: LCOL[l.id] || '#ccc',
        g: 1,
        k,
        yrs: `${l.start === 30 ? '1054' : l.start} – today`,
        say:
          l.id === 'catholic'
            ? 'The Western church under the bishop of Rome, after the Greek East and the Latin West split in 1054. The Reformation’s families came out of it from 1517.'
            : l.id === 'orthodox'
              ? 'Since 1054, when the Greek East and the Latin West split.'
              : `Since ${l.start}${l.parent ? `, from the ${laneOf(l.parent).name} family` : ''}.`,
        lane: l,

        ...(l.id === 'catholic'
          ? {
              early: {
                n: 'The church',
                yrs: 'AD 30 – 1054',
                say: 'One church from Pentecost, through persecution and the councils. In 1054 it split: the Eastern Orthodox in the Greek East, and in the Latin West the Roman Catholic Church, under the bishop of Rome.',
              },
            }
          : {}),
      });
    }
    const sid = id => RIV.find(s => s.id === id);
    const rivAt = (s, y) => (s.early && y < 1054 ? s.early : s);
    function at(s, y) {
      const k = s.k;
      if (y < k[0][0] || y > k[k.length - 1][0]) return null;
      let i = 0;
      while (i < k.length - 2 && y > k[i + 1][0]) i++;
      const a = k[i],
        b = k[i + 1] || a,
        u = b[0] === a[0] ? 0 : ease((y - a[0]) / (b[0] - a[0]));
      const ca = a[2] ?? LANE[s.l],
        cb = b[2] ?? LANE[s.l];
      return { w: a[1] + (b[1] - a[1]) * u, c: ca + (cb - ca) * u };
    }
    const halfPx = s => HALF(s.l) * PH();

    const PROM = [
      [-4003, 0.42],
      [-3500, 0.5],
      [-2600, 0.56],
      [-1995, 0.56],
      [-1706, 0.43],
      [-1690, 0.33],
      [-1491, 0.34],
      [-1451, 0.56],
      [-975, 0.56],
      [-974, 0.6],
      [-600, 0.62],
      [-586, 0.71],
      [-540, 0.71],
      [-520, 0.57],
      [-450, 0.56],
      [30, 0.56],
    ];
    function promAt(y) {
      const k = PROM;
      if (y < k[0][0] || y > 31) return null;
      if (y >= 30) return 0.56;
      let i = 0;
      while (i < k.length - 2 && y > k[i + 1][0]) i++;
      const a = k[i],
        b = k[i + 1];
      return lerp(a[1], b[1], ease((y - a[0]) / (b[0] - a[0])));
    }

    const spine = y => (y < -1995 ? sid('begin') : y < -975 ? sid('israel') : y <= 30 ? sid('judah') : sid('catholic'));

    const OT =
      'Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Songs,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi'.split(
        ',',
      );
    const NT =
      'Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation'.split(
        ',',
      );
    const all66 = [...OT, ...NT],
      book = b => all66[book66(b) - 1] || '';
    const refSay = (a, b) => {
      const [b1, c1, v1] = a.split('.').map(Number),
        [b2, c2, v2] = b.split('.').map(Number);
      const n = book(b1);
      if (!n) return '';
      return b1 !== b2
        ? `${n} ${c1}:${v1} – ${book(b2)} ${c2}:${v2}`
        : c1 !== c2
          ? `${n} ${c1}:${v1} – ${c2}:${v2}`
          : v1 !== v2
            ? `${n} ${c1}:${v1}–${v2}`
            : `${n} ${c1}:${v1}`;
    };
    const hash = s => {
      let h = 2166136261;
      for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
      return ((h >>> 0) % 10000) / 10000;
    };
    const KJV = {
      Creation: ['In the beginning God created the heaven and the earth.', 'Genesis 1:1'],
      'The Fall': ['It shall bruise thy head, and thou shalt bruise his heel.', 'Genesis 3:15'],
      'The Flood': ['I do set my bow in the cloud, and it shall be for a token of a covenant.', 'Genesis 9:13'],
      Babel: ['From thence did the LORD scatter them abroad upon the face of all the earth.', 'Genesis 11:9'],
      'Abraham called': ['In thee shall all families of the earth be blessed.', 'Genesis 12:3'],
      'Joseph sold': ['Ye thought evil against me; but God meant it unto good.', 'Genesis 50:20'],
      'The Exodus': ['The LORD shall fight for you, and ye shall hold your peace.', 'Exodus 14:14'],
      'The Law at Sinai': ['I am the LORD thy God, which have brought thee out of the land of Egypt.', 'Exodus 20:2'],
      'Into Canaan': ['Be strong and of a good courage; be not afraid.', 'Joshua 1:9'],
      'David and Goliath': ['The battle is the LORD’s.', '1 Samuel 17:47'],
      "Solomon's Temple": [
        'The heaven and heaven of heavens cannot contain thee; how much less this house that I have builded?',
        '1 Kings 8:27',
      ],
      'Elijah taken up': ['And Elijah went up by a whirlwind into heaven.', '2 Kings 2:11'],
      'Jerusalem falls': ['How doth the city sit solitary, that was full of people!', 'Lamentations 1:1'],
      Daniel: ['My God hath sent his angel, and hath shut the lions’ mouths.', 'Daniel 6:22'],
      'The return': ['The LORD stirred up the spirit of Cyrus king of Persia.', 'Ezra 1:1'],
      'Jesus is born': ['Unto you is born this day in the city of David a Saviour, which is Christ the Lord.', 'Luke 2:11'],
      'His baptism': ['This is my beloved Son, in whom I am well pleased.', 'Matthew 3:17'],
      'The Sermon on the Mount': ['Blessed are the poor in spirit: for theirs is the kingdom of heaven.', 'Matthew 5:3'],
      'The cross': ['It is finished.', 'John 19:30'],
      'He is risen': ['He is not here: for he is risen, as he said.', 'Matthew 28:6'],
      'The ascension': [
        'This same Jesus, which is taken up from you into heaven, shall so come in like manner as ye have seen him go into heaven.',
        'Acts 1:11',
      ],
      Pentecost: ['And they were all filled with the Holy Ghost.', 'Acts 2:4'],
      'Paul converted': ['What shall I do, Lord?', 'Acts 22:10'],
      'The Acts of the Apostles': [
        'Ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.',
        'Acts 1:8',
      ],
      Revelation: ['I am Alpha and Omega, the beginning and the ending, saith the Lord.', 'Revelation 1:8'],
    };
    const RENAME = { 'Paul in Rome': 'The Acts of the Apostles' },
      BYTITLE = { 'Jesus ascends to Heaven': 'The ascension' };
    const yearN = {},
      inYear = {};
    for (const x of D.ev) yearN[x[1]] = (yearN[x[1]] || 0) + 1;
    const EV = D.ev.map((x, i) => {
      const [t, y, , r1, r2, ppl, art, k0, tags] = x,
        adv = (WS.ADVENT || {})[t],
        key = (adv && adv[0]) || BYTITLE[t] || RENAME[k0] || k0,
        s = spine(y),
        p = s && at(s, y),
        j = hash(t + y) * 2 - 1,
        k = (inYear[y] = (inYear[y] ?? -1) + 1);
      return {
        kind: 'ev',
        i,
        t,
        y,
        u: U(y + (k / yearN[y]) * 0.94),
        ref: refSay(r1, r2),
        ppl,
        art: art >= 0 ? D.art[art] : null,
        key,
        say: adv ? [adv[1], adv[2]] : null,
        tags,
        s,
        jit: j,
        tier: key ? 1 : art >= 0 ? 2 : 3,
      };
    });
    const CROSS_U = (EV.find(e => e.key === 'The cross') || { u: U(30) }).u;
    const LIVES = D.lives.map(([n, b, d, k], i) => ({ kind: 'life', n, b, d, k, row: i }));
    const REIGNS = D.reigns.map(([n, y, len, kdm, k, f]) => ({
      kind: 'king',
      n,
      y,
      len,
      kdm,
      k,
      evil: f === 'e',
      s: sid(kdm === 'n' ? 'north' : kdm === 's' ? 'judah' : 'israel'),
    }));
    const PROPH = D.prophets.map(([n, y, len, k], i) => ({ kind: 'prophet', n, y, len, k, row: i % 3 }));

    const PROMS = (WS.PROPHECY || []).map(([y, ref, short, words, kept]) => ({
      kind: 'promise',
      y,
      u: U(y),
      ref,
      short,
      words,
      kept,
    }));
    const CLANE = {
      augsburg: 'lutheran',
      trent: 'catholic',
      dort: 'reformed',
      westminster: 'presbyterian',
      london1689: 'baptist',
      london: 'baptist',
    };
    const COUN = D.councils.map(c => ({ kind: 'council', ...c, s: sid(CLANE[c.id] || 'catholic') }));
    const FATH = D.fathers.map((f, i) => ({ kind: 'father', ...f, row: i % 2 }));
    const CEV = D.cev.map(e => ({ kind: 'cev', ...e, s: sid(e.lane) || sid('catholic') }));

    const WEV = (D.wev || [])
      .map(e => ({ kind: 'wev', ...e, s: sid(e.r) }))
      .filter(e => e.s)
      .map(e => ({ ...e, yy: clamp(e.y, e.s.k[0][0], e.s.k[e.s.k.length - 1][0]) }));

    const WRUL = (D.wrulers || [])
      .map(({ t, ...r }) => ({ kind: 'reign', ...r, to: t, s: sid(r.r) }))
      .filter(r => r.s)
      .map((r, i) => ({ ...r, odd: i % 2, yy: clamp((r.f + r.to) / 2, r.s.k[0][0], r.s.k[r.s.k.length - 1][0]) }));
    const rulY = (r, p) => Py(p.c) + (r.tr ? 1 : -1) * Math.max(r.tr ? 4 : 2, halfPx(r.s) * p.w * (r.tr ? 0.3 : 0.12));

    const WPEO = (D.wpeople || [])
      .map(p => ({ kind: 'wlife', ...p, s: sid(p.r) }))
      .filter(p => p.s)
      .map((p, i, all) => ({
        ...p,
        row: all.slice(0, i).filter(q => q.r === p.r).length % 4,
        yy: clamp((p.b + p.d) / 2, p.s.k[0][0], p.s.k[p.s.k.length - 1][0]),
      }));
    const NJ = { kind: 'end', t: 'All things made new', y: 2300, u: U(2300), tier: 1 };
    const NEWJ = Object.entries(D.art).find(([, a]) => /New Jerusalem/.test(a[1])),
      PATMOS = Object.entries(D.art).find(([, a]) => /Patmos/.test(a[1]));

    const MOM = (D.moments || []).map(m => ({ kind: 'moment', ...m, u: U(m.y), tier: 1, s: m.lane ? sid(m.lane) : null }));
    const momOf = id => MOM.find(m => m.id === id),
      MCEV = new Set(MOM.map(m => m.cev).filter(Boolean));
    const RET = momOf('return'),
      MART = momOf('martyrs'),
      REFM = momOf('reformation');
    const REFAM = new Set(['lutheran', 'reformed', 'anglican', 'presbyterian', 'baptist', 'methodist', 'restoration']);

    const BIRTH = EV.find(e => e.key === 'Jesus is born'),
      STARLIT = new Set(['Jesus is born', 'The wise men']);
    const pplName = k => (D.people[k] ? D.people[k][0] : k.split('@')[0]);

    const T2 = 1700,
      T3 = 430,
      seen = (tier, span) => (tier <= 1 ? 1 : clamp(((tier === 2 ? T2 : T3) - span) / ((tier === 2 ? T2 : T3) * 0.25), 0, 1));
    const FEAT = [
      ...EV.filter(e => e.art || e.tier === 1),
      ...COUN.filter(c => c.src).map(c => ({ ...c, u: U(c.y), tier: 2 })),
      ...MOM,
      { ...NJ, art: NEWJ && NEWJ[1] },
    ];
    function pickFeat() {
      if (V.force) return V.force;
      const span = V.u1 - V.u0;
      if (span > T2) return null;
      const mid = (V.u0 + V.u1) / 2;
      let best = null,
        bd = Infinity;
      for (const f of FEAT) {
        const tier = f.kind === 'ev' ? f.tier : f.tier || 2;
        if (seen(tier, span) < 0.5 || f.u < V.u0 || f.u > V.u1) continue;
        const d = Math.abs(f.u - mid) * (tier === 1 ? 0.6 : 1);
        if (d < bd) {
          bd = d;
          best = f;
        }
      }
      return best;
    }
    let bdOn = 'A',
      bdSrc = '';
    function setBackdrop(f) {
      const src = !f ? '' : f.kind === 'council' || f.kind === 'moment' ? f.src || '' : f.art ? f.art[0] : '';
      if (src === bdSrc) return;
      bdSrc = src;
      const cur = $(bdOn === 'A' ? 'bdA' : 'bdB'),
        nxt = $(bdOn === 'A' ? 'bdB' : 'bdA');
      cur.classList.remove('on');
      bdOn = bdOn === 'A' ? 'B' : 'A';
      if (!src) return;
      nxt.style.objectPosition = (f.kind === 'council' || f.kind === 'moment') && f.pos ? f.pos : '50% 30%';
      nxt.onload = () => {
        if (bdSrc === src) nxt.classList.add('on');
      };
      nxt.src = src;
    }
    const ERA = y =>
      y < -1995
        ? 'Beginnings'
        : y < -1635
          ? 'The patriarchs'
          : y < -1451
            ? 'Egypt and the Exodus'
            : y < -1095
              ? 'The promised land and the judges'
              : y < -975
                ? 'The kingdom'
                : y < -605
                  ? 'Two kingdoms'
                  : y < -400
                    ? 'Exile and return'
                    : y < -5
                      ? 'Between the Testaments'
                      : y < 30
                        ? 'Jesus'
                        : y < 100
                          ? 'The apostles'
                          : y < 600
                            ? 'The early church'
                            : y < 1500
                              ? 'The Middle Ages'
                              : y < 1700
                                ? 'The Reformation'
                                : y <= D1
                                  ? 'The modern church'
                                  : 'What is to come';
    function setTitle(f) {
      const el = $('title');
      let h;
      if (!f)
        h = `<div class="era">Creation to new creation</div><h2>The whole story</h2><div class="when">Every age, one promise</div><blockquote>But when the fulness of the time was come, God sent forth his Son.<cite>Galatians 4:4</cite></blockquote><div><button class="rd" type="button" data-enter>Go into Solomon ›</button></div>`;
      else if (f.kind === 'council')
        h = `<div class="era">${esc(ERA(f.y))}</div><h2>${esc(f.name)}</h2><div class="when">${esc(yearSay(f.y))} · ${esc(f.city || '')}</div>${f.q ? `<blockquote>${esc(f.q)}<cite>The question before it</cite></blockquote>` : ''}`;
      else if (f.kind === 'end')
        h = `<div class="era">What is to come</div><h2>All things made new</h2><div class="when">No one knows the day or the hour</div><blockquote>Behold, I make all things new.<cite>Revelation 21:5</cite></blockquote><p class="amen">Surely I come quickly. Amen. Even so, come, Lord Jesus.<cite>Revelation 22:20</cite></p>`;
      else if (f.kind === 'moment')
        h = `<div class="era">${esc(f.eb)}</div><h2>${esc(f.t)}</h2>${f.cap ? `<div class="when">${esc(f.cap)}</div>` : ''}${f.q ? `<blockquote>${esc(f.q[0])}<cite>${esc(f.q[1])}</cite></blockquote>` : ''}${f.read ? `<div><button class="rd" type="button" data-read="${esc(f.read)}">Read it ›</button></div>` : ''}`;
      else {
        const v = f.say || KJV[f.key];
        h = `<div class="era">${esc(ERA(f.y))}</div><h2>${esc(f.key || f.t)}</h2><div class="when">${esc(yearSay(f.y))}${f.ref ? ` · ${esc(f.ref)}` : ''}</div>${v ? `<blockquote>${esc(v[0])}<cite>${esc(v[1])}</cite></blockquote>` : ''}${f.ref ? `<div><button class="rd" type="button" data-read="${esc(f.ref)}">Read it ›</button></div>` : ''}`;
      }
      if (el.dataset.h === h) return;
      el.dataset.h = h;
      el.classList.add('fade');
      clearTimeout(el._t);
      el._t = setTimeout(
        () => {
          el.innerHTML = h;
          el.classList.remove('fade');
        },
        reduce ? 0 : 450,
      );
    }

    const STARS = Array.from({ length: 520 }, (_, i) => ({
      x: hash('x' + i),
      y: hash('y' + i),
      r: hash('r' + i) ** 3 * 1.6 + 0.25,
      a: hash('a' + i) * 0.7 + 0.2,
      p: hash('p' + i) * 6.28,
    }));
    const SPARKS = Array.from({ length: 110 }, (_, i) => ({
      p: hash('s' + i),
      v: 0.00025 + hash('v' + i) * 0.0004,
      r: 0.8 + hash('q' + i) * 1.8,
    }));
    const FLOW = Array.from({ length: 80 }, (_, i) => ({
      p: hash('f' + i),
      v: 0.0004 + hash('g' + i) * 0.0005,
      lane: D.lanes[Math.floor(hash('l' + i) * D.lanes.length)].id,
    }));
    const rgba = (h, a) => {
      const n = parseInt(h.slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    };
    const SPR = {};
    function glow(x, y, r, col, a) {
      let sp = SPR[col];
      if (!sp) {
        sp = SPR[col] = document.createElement('canvas');
        sp.width = sp.height = 64;
        const g = sp.getContext('2d'),
          gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, rgba(col, 1));
        gr.addColorStop(0.22, rgba(col, 0.5));
        gr.addColorStop(1, rgba(col, 0));
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
      }
      ctx.globalAlpha = clamp(a, 0, 1);
      ctx.drawImage(sp, x - r, y - r, 2 * r, 2 * r);
      ctx.globalAlpha = 1;
    }
    function label(txt, x, y, size, col, opts = {}) {
      ctx.font = `${opts.it ? 'italic ' : ''}${opts.fell ? 'small-caps ' : ''}${opts.w || 400} ${size}px "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`;
      const w = ctx.measureText(txt).width,
        x0 = opts.center ? x - w / 2 : x,
        b = [x0 - 3, y - size, x0 + w + 3, y + size * 0.3];
      if (b[0] < 4 || b[2] > V.W - 4 || V.placed.some(r => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]))
        return false;
      V.placed.push(b);
      ctx.shadowColor = 'rgba(0,0,0,.95)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = col;
      ctx.fillText(txt, x0, y);
      ctx.shadowBlur = 0;
      return true;
    }
    function draw() {
      const W = V.W,
        H = V.H,
        span = V.u1 - V.u0,
        t = V.t,
        px = W / span,
        step = Math.max((span / W) * 2.5, 0.15),
        rev = V.reveal;
      ctx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      V.hits = [];
      V.bands = [];
      V.placed = [];
      {
        const tb = $('title').getBoundingClientRect(),
          sb = stage.getBoundingClientRect();
        if (tb.width && !V.introOn)
          V.placed.push([tb.left - sb.left - 6, tb.top - sb.top - 6, tb.right - sb.left + 6, tb.bottom - sb.top + 6]);
      }
      const bdA = V.feat ? 0.55 : 1;

      ctx.globalCompositeOperation = 'lighter';
      const off = (V.u0 - UMIN) * px * 0.05;
      for (const s of STARS) {
        const x = (((s.x * W * 1.3 - off) % W) + W) % W,
          y = s.y * H;
        ctx.globalAlpha = s.a * bdA * (reduce ? 1 : 0.75 + 0.25 * Math.sin(t * 0.0012 + s.p));
        ctx.fillStyle = '#f4efff';
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, 6.29);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      glow(X(U(-4003)), Py(0.42), Math.max(140, (520 * px) / 3), '#ece2ff', 0.45 * bdA);
      glow(X(CROSS_U), Py(0.56), clamp(px * 260, 120, 620), '#cdb2ff', 0.32);
      glow(X(U(2300)), Py(0.56), clamp(px * 420, 160, 900), '#e6d8ff', 0.5);

      for (const s of RIV) {
        s._lab = null;
        const a = Math.max(s.k[0][0], Yof(V.u0 - 40)),
          b = Math.min(s.k[s.k.length - 1][0], Yof(Math.min(V.u1 + 40, rev)));
        if (b <= a) continue;
        const half = halfPx(s),
          top = [],
          bot = [],
          mid = [];
        let best = null;
        for (let u = U(a); ; u = Math.min(U(b), u + step)) {
          const y = Yof(u),
            p = at(s, y);
          if (p) {
            const x = X(u),
              cy = Py(p.c),
              h = Math.max(p.w * half, 0.7);
            top.push([x, cy - h]);
            bot.push([x, cy + h]);
            mid.push([x, cy]);
            if (x > 40 && x < W - 160 && (!best || h > best.h)) best = { x, cy, h, y };
          }
          if (u >= U(b)) break;
        }
        if (top.length < 2) continue;
        V.bands.push({ s, top, bot });
        const strong = s.g ? 1 : 0.62,
          sel = V.sel && V.sel.kind === 'river' && V.sel.s === s;
        ctx.beginPath();
        top.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]);
        ctx.closePath();
        ctx.fillStyle = rgba(s.c, (sel ? 0.4 : 0.2) * strong);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(s.c, 0.45 * strong);
        ctx.stroke();
        ctx.beginPath();
        mid.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.strokeStyle = rgba(s.c, 0.1 * strong);
        ctx.lineWidth = Math.max(2, best ? best.h * 0.9 : 3);
        ctx.stroke();
        ctx.strokeStyle = rgba(s.c, 0.7 * strong);
        ctx.lineWidth = s.g ? 1.4 : 1;
        ctx.stroke();
        if (best && best.h > 6) s._lab = best;
        else s._lab = null;
      }

      const pa = Math.max(-4003, Yof(V.u0 - 20)),
        pb = Math.min(Yof(CROSS_U), Yof(Math.min(V.u1 + 20, rev)));
      if (pb > pa) {
        const pts = [];
        for (let u = U(pa); u <= U(pb); u += step) {
          const c = promAt(Yof(u));
          if (c != null) pts.push([X(u), Py(c)]);
        }
        for (const [w, a] of [
          [14, 0.08],
          [6, 0.22],
          [2.4, 0.95],
        ]) {
          ctx.beginPath();
          pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.strokeStyle = rgba('#c9a7f5', a);
          ctx.lineWidth = w;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        if (!reduce)
          for (const sp of SPARKS) {
            sp.p = (sp.p + sp.v) % 1;
            const u = lerp(U(-4003), CROSS_U, sp.p),
              y = Yof(u);
            if (u < V.u0 || u > V.u1 || u > rev) continue;
            const c = promAt(y);
            if (c == null) continue;
            glow(X(u), Py(c), sp.r * 5, '#dcc8ff', 0.55);
          }
      }

      if (rev > CROSS_U && X(CROSS_U) > -200 && X(CROSS_U) < W + 200) {
        const x = X(CROSS_U),
          y = Py(0.56),
          R = clamp(px * 46, 26, 110),
          pulse = reduce ? 0 : (t * 0.0004) % 1;
        glow(x, y, R * 2.2, '#ece2ff', 0.55);
        ctx.strokeStyle = 'rgba(236,226,255,.92)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y - R * 0.75);
        ctx.lineTo(x, y + R * 0.75);
        ctx.moveTo(x - R * 0.45, y - R * 0.3);
        ctx.lineTo(x + R * 0.45, y - R * 0.3);
        ctx.stroke();
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * 6.283 + t * 0.00005,
            r1 = R * 0.9,
            r2 = R * (i % 2 ? 1.6 : 2.6);
          ctx.strokeStyle = 'rgba(201,167,245,.22)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
          ctx.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2);
          ctx.stroke();
        }
        if (pulse) {
          ctx.strokeStyle = `rgba(214,192,255,${0.5 * (1 - pulse)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, R * (1 + pulse * 3), 0, 6.29);
          ctx.stroke();
        }
        V.hits.push({ x, y, r: R, o: EV.find(e => e.key === 'The cross') });
      }

      V.martBox = null;
      if (MART && MART.band) {
        const xa = Xy(MART.band[0]),
          xb = Xy(MART.band[1]),
          ya = Py(0.36),
          yb = Py(0.68);
        if (xb > 0 && xa < W && xb - xa > 6 && U(MART.band[0]) < rev) {
          const g = ctx.createLinearGradient(0, ya, 0, yb);
          g.addColorStop(0, 'rgba(190,40,40,0)');
          g.addColorStop(0.5, 'rgba(190,40,40,.12)');
          g.addColorStop(1, 'rgba(190,40,40,0)');
          ctx.fillStyle = g;
          ctx.fillRect(xa, ya, xb - xa, yb - ya);
          ctx.strokeStyle = 'rgba(255,150,140,.28)';
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 7]);
          ctx.beginPath();
          ctx.moveTo(xa, ya);
          ctx.lineTo(xa, yb);
          ctx.moveTo(xb, ya);
          ctx.lineTo(xb, yb);
          ctx.stroke();
          ctx.setLineDash([]);
          V.martBox = [xa, ya, xb, yb];
        }
      }

      if (REFM && V.refLit > 0.02) {
        ctx.globalCompositeOperation = 'lighter';
        for (const b of V.bands)
          if (REFAM.has(b.s.id)) {
            ctx.beginPath();
            b.top.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            for (let i = b.bot.length - 1; i >= 0; i--) ctx.lineTo(b.bot[i][0], b.bot[i][1]);
            ctx.closePath();
            ctx.fillStyle = rgba(b.s.c, 0.25 * V.refLit);
            ctx.fill();
            ctx.strokeStyle = rgba('#cdb2ff', 0.7 * V.refLit);
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        const p = at(sid('catholic'), REFM.y),
          x = X(REFM.u),
          y = Py(p ? p.c : 0.5);
        glow(x, y, 160 * V.refLit, '#d4bcff', 0.55 * V.refLit);
        ctx.strokeStyle = `rgba(201,167,245,${0.3 * V.refLit})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < 32; i++) {
          const a = (i / 32) * 6.283 + t * 0.00004,
            r1 = 18,
            r2 = i % 2 ? 60 : 95;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
          ctx.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
      }

      V.retXY = null;
      if (RET && U(D1) < rev) {
        const rx = X(RET.u),
          ry = Py(0.5),
          xt = X(U(D1)),
          L = V.retLit || 0,
          R = clamp(px * 28, 24, 90);
        if (xt < W + 40 && rx > -R * 5) {
          ctx.globalCompositeOperation = 'lighter';
          const dg = ctx.createRadialGradient(rx, ry, 0, rx, ry, Math.max(W, H) * 0.8);
          dg.addColorStop(0, `rgba(170,130,240,${0.1 + 0.3 * L})`);
          dg.addColorStop(0.5, `rgba(120,80,160,${0.04 + 0.08 * L})`);
          dg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = dg;
          ctx.fillRect(0, 0, W, H);
          let gi = 0;
          ctx.setLineDash([3, 6]);
          ctx.lineWidth = 1.3;
          for (const s of RIV) {
            if (s.l !== 'church') continue;
            const p = at(s, D1);
            if (!p) continue;
            const y0 = Py(p.c),
              cx = lerp(xt, rx, 0.55);
            ctx.strokeStyle = rgba(s.c, 0.3 + 0.45 * L);
            ctx.beginPath();
            ctx.moveTo(xt, y0);
            ctx.quadraticCurveTo(cx, y0, rx, ry);
            ctx.stroke();
            if (!reduce) {
              const k = (t * 0.00011 + gi * 0.37) % 1,
                q = 1 - k;
              glow(q * q * xt + 2 * q * k * cx + k * k * rx, q * q * y0 + 2 * q * k * y0 + k * k * ry, 10, s.c, 0.8);
            }
            gi++;
          }
          ctx.setLineDash([]);
          for (let i = 0; i < 60; i++) {
            const a = (i / 60) * 6.283 + (reduce ? 0 : t * 0.00002),
              r1 = R * 0.7,
              r2 = R * (i % 3 === 0 ? 3.6 : i % 2 ? 2 : 2.7) * (1 + 0.4 * L);
            ctx.strokeStyle = `rgba(201,167,245,${0.14 + 0.18 * L})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(rx + Math.cos(a) * r1, ry + Math.sin(a) * r1);
            ctx.lineTo(rx + Math.cos(a) * r2, ry + Math.sin(a) * r2);
            ctx.stroke();
          }
          glow(rx, ry, R * 3 * (1 + 0.5 * L), '#c9a7f5', 0.32 + 0.2 * L);
          for (let i = 0; i < 9; i++) {
            const a = (i / 9) * 6.283;
            glow(
              rx + Math.cos(a) * R * 1.7,
              ry + R * 1.05 + Math.sin(a) * R * 0.3,
              R * (0.7 + hash('cl' + i) * 0.5),
              '#9a8fc8',
              0.1 + 0.1 * L,
            );
          }
          glow(rx, ry, R * 0.9, '#ffffff', 0.85);
          ctx.globalCompositeOperation = 'source-over';
          V.hits.push({ x: rx, y: ry, r: R * 1.2, o: RET });
          V.retXY = [rx, ry, R];
        }
      }

      if (!reduce)
        for (const f of FLOW) {
          const s = sid(f.lane);
          f.p = (f.p + f.v) % 1;
          const y0 = Math.max(s.k[0][0], 30),
            y = lerp(y0, D1, f.p),
            u = U(y);
          if (u < V.u0 || u > V.u1 || u > rev) continue;
          const p = at(s, y);
          if (!p) continue;
          glow(X(u), Py(p.c), 9, s.c, 0.5);
        }

      if (X(U(D1)) < W) {
        const x = X(U(D1));
        ctx.setLineDash([2, 7]);
        ctx.strokeStyle = 'rgba(201,167,245,.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, TOP);
        ctx.lineTo(x, H - BOT);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const sp1 = seen(2, span);
      for (const L of LIVES) {
        const x0 = Xy(L.b),
          x1 = Xy(L.d);
        if (x1 < 0 || x0 > W || U(L.b) > rev) continue;
        const y = Py(0.5 - (L.row % 13) * 0.012);
        ctx.strokeStyle = `rgba(201,167,245,${0.18 + 0.3 * sp1})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(Math.min(x1, X(rev)), y);
        ctx.stroke();
        V.hits.push({ x: (x0 + x1) / 2, y, r: Math.max(8, (x1 - x0) / 2), flat: 1, o: L });
        if (sp1 > 0.5 && x1 - x0 > 50) label(L.n, Math.max(x0 + 4, 8), y - 3, 13, 'rgba(232,224,250,.85)', { it: 1 });
      }

      const sp3 = seen(3, span);
      for (const k of REIGNS) {
        const p = at(k.s, k.y);
        if (!p || U(k.y) > rev) continue;
        const x0 = Xy(k.y),
          x1 = Xy(k.y + Math.max(k.len, 0.5));
        if (x1 < -5 || x0 > W + 5) continue;
        const y = Py(p.c) + (k.kdm === 'n' ? -1 : 1) * halfPx(k.s) * p.w * 0.45;
        ctx.strokeStyle = k.evil ? 'rgba(232,110,120,.85)' : 'rgba(214,192,255,.95)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0 + 1, y);
        ctx.lineTo(Math.max(x1 - 1, x0 + 2), y);
        ctx.stroke();
        V.hits.push({ x: (x0 + x1) / 2, y, r: Math.max(7, (x1 - x0) / 2), flat: 1, o: k });
        if (sp3 > 0.4)
          label(k.n, x0, y + (k.kdm === 'n' ? -7 : 16), 12.5, k.evil ? 'rgba(255,180,180,.9)' : 'rgba(225,210,255,.95)');
      }

      const sp4 = clamp((260 - span) / 90, 0, 1);
      if (sp4 > 0.05)
        for (const r of WRUL) {
          if (U(r.f) > rev) continue;
          const x0 = Xy(r.f),
            x1 = Xy(r.to);
          if (x1 < -5 || x0 > W + 5) continue;
          const p = at(r.s, r.yy);
          if (!p) continue;
          const y = rulY(r, p);
          ctx.strokeStyle = rgba(r.s.c, (r.odd ? 0.55 : 0.95) * sp4);
          ctx.lineWidth = r.dyn ? 4 : 3;
          ctx.lineCap = 'butt';
          ctx.beginPath();
          ctx.moveTo(x0 + 0.8, y);
          ctx.lineTo(Math.max(Math.min(x1, X(rev)) - 0.8, x0 + 1.6), y);
          ctx.stroke();
          V.hits.push({ x: (x0 + x1) / 2, y, r: Math.max(6, (x1 - x0) / 2), flat: 1, o: r });
        }

      for (const L of WPEO) {
        const a = L.tier === 2 ? 0.3 + 0.6 * sp1 : 0.9 * sp3;
        if (a < 0.12 || U(L.b) > rev) continue;
        const x0 = Xy(L.b),
          x1 = Xy(L.d);
        if (x1 < -5 || x0 > W + 5) continue;
        const p = at(L.s, L.yy);
        if (!p) continue;
        const off = Math.max(6 + (L.row >> 1) * 8, halfPx(L.s) * p.w * (0.35 + 0.18 * (L.row >> 1)));
        const y = Py(p.c) + (L.row % 2 ? -1 : 1) * off;
        ctx.strokeStyle = rgba(L.s.c, a);
        ctx.lineWidth = L.tier === 2 ? 2 : 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(Math.max(Math.min(x1, X(rev)), x0 + 2), y);
        ctx.stroke();
        V.hits.push({ x: (x0 + x1) / 2, y, r: Math.max(7, (x1 - x0) / 2), flat: 1, o: L });
        if ((L.tier === 2 ? sp1 : sp3) > 0.5 && x1 - x0 > 40)
          label(L.n, Math.max(x0 + 4, 8), y + (L.row % 2 ? -4 : 14), 12.5, rgba(L.s.c, 0.95), { it: 1 });
      }

      for (const p of PROPH) {
        const u = U(p.y);
        if (u < V.u0 - 5 || u > V.u1 + 5 || u > rev) continue;
        const s = spine(p.y),
          a = at(s, p.y) || { c: 0.56, w: 0.3 };
        const x = X(u),
          y = Py(a.c) - halfPx(s) * a.w - 14 - p.row * 15;
        glow(x, y, 10, '#bfe0ff', 0.9);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, 6.29);
        ctx.fill();
        V.hits.push({ x, y, r: 10, o: p });
        if (sp1 > 0.5) label(p.n, x + 7, y + 4, 13.5, 'rgba(210,232,255,.95)', { it: 1 });
      }

      const evs = [];
      for (const e of EV) {
        if (e.u < V.u0 - 5 || e.u > V.u1 + 5 || e.u > rev) continue;
        const p = at(e.s, e.y) || { c: 0.56, w: 0.2 };
        const x = X(e.u),
          y = Py(p.c) + e.jit * halfPx(e.s) * Math.max(p.w, 0.15) * 0.8;
        evs.push({ e, x, y });
      }
      for (const { e, x, y } of evs) {
        if (e.tier === 1) {
          glow(x, y, 26, '#ebe0ff', 0.5);
          ctx.strokeStyle = 'rgba(240,232,255,.85)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - 11, y);
          ctx.lineTo(x + 11, y);
          ctx.moveTo(x, y - 11);
          ctx.lineTo(x, y + 11);
          ctx.stroke();
        } else glow(x, y, e.tier === 2 ? 9 : 6, e.tier === 2 ? '#efe8ff' : '#e8f4ff', e.tier === 2 ? 0.7 : 0.55);
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, e.tier === 1 ? 2.6 : e.tier === 2 ? 1.5 : 1, 0, 6.29);
        ctx.fill();
        V.hits.push({ x, y, r: e.tier === 1 ? 14 : 8, o: e });
      }
      const proms = [];
      for (const p of PROMS) {
        if (p.u < V.u0 - 5 || p.u > V.u1 + 5 || p.u > rev) continue;
        const c = promAt(p.y);
        if (c == null) continue;
        const x = X(p.u),
          y = Py(c);
        glow(x, y, 26, '#f0c860', 0.9);
        V.hits.push({ x, y, r: 12, o: p });
        proms.push({ p, x, y });
      }
      ctx.globalCompositeOperation = 'source-over';
      for (const { x, y } of proms) {

        const r = 7.5,
          q = 2.2;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + q, y - q);
        ctx.lineTo(x + r, y);
        ctx.lineTo(x + q, y + q);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - q, y + q);
        ctx.lineTo(x - r, y);
        ctx.lineTo(x - q, y - q);
        ctx.closePath();
        ctx.fillStyle = '#f7d77e';
        ctx.fill();
        ctx.strokeStyle = 'rgba(80,45,0,.6)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#fffaf0';
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, 6.29);
        ctx.fill();
      }

      for (const c of COUN) {
        const u = U(c.y);
        if (u < V.u0 || u > V.u1 || u > rev) continue;
        const p = at(c.s, c.y);
        if (!p) continue;
        const x = X(u),
          y = Py(p.c);
        ctx.globalCompositeOperation = 'lighter';
        glow(x, y, 18, '#d9c6ff', 0.6);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = '#d9c6ff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, 6.29);
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, 6.29);
        ctx.fill();
        V.hits.push({ x, y, r: 12, o: c });
      }
      for (const f of FATH) {
        const u = U(f.y);
        if (u < V.u0 || u > V.u1 || u > rev) continue;
        const p = at(sid('catholic'), f.y);
        if (!p) continue;
        const x = X(u),
          y = Py(p.c) + (f.row ? 1 : -1) * (halfPx(sid('catholic')) * p.w + 10 + hash(f.n) * 16);
        ctx.globalCompositeOperation = 'lighter';
        glow(x, y, 7, '#e6dcff', 0.8);
        ctx.globalCompositeOperation = 'source-over';
        V.hits.push({ x, y, r: 9, o: f });
      }
      for (const e of CEV) {
        const u = U(e.y);
        if (MCEV.has(e.id) || u < V.u0 || u > V.u1 || u > rev) continue;
        const p = at(e.s, e.y);
        if (!p) continue;
        const x = X(u),
          y = Py(p.c);
        ctx.globalCompositeOperation = 'lighter';
        glow(x, y, 8, e.s.c, 0.9);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, 6.29);
        ctx.fill();
        V.hits.push({ x, y, r: 9, o: e });
      }

      for (const e of WEV) {
        const u = U(e.yy),
          a = e.tier === 2 ? 1 : seen(2, span);
        if (a < 0.3 || u < V.u0 || u > V.u1 || u > rev) continue;
        const p = at(e.s, e.yy);
        if (!p) continue;
        const x = X(u),
          y = Py(p.c);
        ctx.globalCompositeOperation = 'lighter';
        glow(x, y, 7, e.s.c, 0.7 * a);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = rgba('#ffffff', 0.9 * a);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x, y - 3.4);
        ctx.lineTo(x + 3.4, y);
        ctx.lineTo(x, y + 3.4);
        ctx.lineTo(x - 3.4, y);
        ctx.closePath();
        ctx.stroke();
        V.hits.push({ x, y, r: 9, o: e });
      }

      const moms = [];
      for (const m of MOM) {
        if (m === RET || m.u < V.u0 - 5 || m.u > V.u1 + 5 || m.u > rev) continue;
        const p = m.s && at(m.s, m.y),
          x = X(m.u),
          y = p ? Py(p.c) : Py(0.3);
        ctx.globalCompositeOperation = 'lighter';
        glow(x, y, 30, '#d9c6ff', 0.6);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(236,226,255,.92)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x - 13, y);
        ctx.lineTo(x + 13, y);
        ctx.moveTo(x, y - 13);
        ctx.lineTo(x, y + 13);
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 6.29);
        ctx.fill();
        V.hits.push({ x, y, r: 15, o: m });
        moms.push({ m, x, y });
      }

      V.starXY = null;
      if (BIRTH && BIRTH.u <= rev && X(BIRTH.u) > -260 && X(BIRTH.u) < W + 260) {
        const bx = X(BIRTH.u),
          p = at(BIRTH.s, BIRTH.y) || { c: 0.56, w: 0.3 },
          by = Py(p.c),
          sy = Math.max(TOP + 60, by - halfPx(BIRTH.s) * p.w - clamp(PH() * 0.24, 60, 210));
        const L = V.star || 0,
          tw = reduce ? 1 : 1 + 0.08 * Math.sin(t / 240) + 0.05 * Math.sin(t / 91);
        ctx.globalCompositeOperation = 'lighter';
        if (L > 0.02) {
          const g = ctx.createLinearGradient(0, sy, 0, by);
          g.addColorStop(0, `rgba(225,210,255,${0.35 * L})`);
          g.addColorStop(1, 'rgba(225,210,255,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(bx - 3, sy);
          ctx.lineTo(bx + 3, sy);
          ctx.lineTo(bx + 30 * L, by);
          ctx.lineTo(bx - 30 * L, by);
          ctx.closePath();
          ctx.fill();
          if (V.starT && t - V.starT < 1800 && !reduce) {
            const k = (t - V.starT) / 1800;
            ctx.strokeStyle = `rgba(214,192,255,${0.6 * (1 - k)})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, sy, 14 + k * 190, 0, 6.29);
            ctx.stroke();
          }
        }
        glow(bx, sy, (30 + 200 * L) * tw, '#ece2ff', 0.55 + 0.4 * L);
        glow(bx, sy, (12 + 40 * L) * tw, '#ffffff', 0.8);
        const long = (12 + 80 * L) * tw,
          short = (6 + 26 * L) * tw;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * 6.2832 - 1.5708,
            len = i % 2 ? short : long * (i === 4 ? 1.6 : 1),
            g = ctx.createLinearGradient(bx, sy, bx + Math.cos(a) * len, sy + Math.sin(a) * len);
          g.addColorStop(0, 'rgba(250,246,255,.95)');
          g.addColorStop(1, 'rgba(214,192,255,0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = i % 2 ? 1.2 : 2;
          ctx.beginPath();
          ctx.moveTo(bx, sy);
          ctx.lineTo(bx + Math.cos(a) * len, sy + Math.sin(a) * len);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(bx, sy, 2.6 + 1.6 * L, 0, 6.29);
        ctx.fill();
        V.hits.push({ x: bx, y: sy, r: 16 + 10 * L, o: BIRTH });
        V.starXY = [bx, sy, long, short];
        V.placed.push([bx - short - 4, sy - long - 4, bx + short + 4, sy + long * 1.6 + 4]);
      }

      if (V.retXY)
        label('He is coming again', V.retXY[0], V.retXY[1] - V.retXY[2] * 1.3 - 8, 21, 'rgba(244,239,255,1)', {
          w: 500,
          center: 1,
        });
      if (V.starXY && (V.star || 0) > 0.5)
        label('“His star in the east”', V.starXY[0] + V.starXY[2] + 10, V.starXY[1] + 5, 15, 'rgba(217,198,255,.95)', { it: 1 });
      for (const { m, x, y } of moms) label(m.t, x + 16, y - 12, 19, 'rgba(244,239,255,1)', { w: 500 });
      if (V.martBox) {
        const [xa0, ya, xb0] = V.martBox,
          xa = Math.max(xa0, 20),
          xb = Math.min(xb0, W - 20),
          w = xb - xa;
        if (w > 120)
          label(
            w > 260 ? 'The age of the martyrs' : 'The martyrs',
            (xa + xb) / 2,
            ya + 20,
            w > 260 ? 17 : 15,
            'rgba(255,170,160,.9)',
            { it: 1, center: 1 },
          );
      }
      for (const { e, x, y } of evs) if (e.tier === 1) label(e.key, x + 14, y - 12, 19, 'rgba(244,239,255,1)', { w: 500 });
      for (const s of RIV)
        if (s._lab && (s.g || span < 2600 || s._lab.h > 14))
          label(rivAt(s, s._lab.y).n, s._lab.x, s._lab.cy + 5, clamp(s._lab.h * 0.8, 13, 19), rgba(s.c, 0.95), {
            fell: 1,
            center: 1,
          });
      for (const c of COUN) {
        const u = U(c.y);
        if (u < V.u0 || u > V.u1 || u > rev || sp1 < 0.5) continue;
        const p = at(c.s, c.y);
        if (p) label(c.short, X(u) + 9, Py(p.c) - 9, 14, 'rgba(217,198,255,.95)', { fell: 1 });
      }
      if (sp1 > 0.5) for (const { p, x, y } of proms) label(p.short, x + 9, y - 9, 13.5, 'rgba(246,224,170,.95)', { it: 1 });
      if (sp1 > 0.3)
        for (const { e, x, y } of evs)
          if (e.tier === 2) label(e.t, x + 8, y - 6, 14.5, `rgba(255,243,222,${0.9 * sp1})`, { it: 1 });
      if (sp3 > 0.3)
        for (const { e, x, y } of evs)
          if (e.tier === 3) label(e.t, x + 6, y + 13, 13, `rgba(226,236,250,${0.85 * sp3})`, { it: 1 });
      if (sp3 > 0.3)
        for (const f of FATH) {
          const u = U(f.y);
          if (u < V.u0 || u > V.u1) continue;
          const p = at(sid('catholic'), f.y);
          if (p)
            label(
              f.n,
              X(u) + 8,
              Py(p.c) + (f.row ? 1 : -1) * (halfPx(sid('catholic')) * p.w + 10 + hash(f.n) * 16) + 4,
              13,
              'rgba(230,220,255,.9)',
              { it: 1 },
            );
        }
      if (sp1 > 0.4)
        for (const e of CEV) {
          const u = U(e.y);
          if (MCEV.has(e.id) || u < V.u0 || u > V.u1) continue;
          const p = at(e.s, e.y);
          if (p) label(e.t, X(u) + 7, Py(p.c) + 14, 13, rgba(e.s.c, 0.95 * sp1), { it: 1 });
        }
      for (const e of WEV) {
        const a = e.tier === 2 ? sp1 : sp3,
          u = U(e.yy);
        if (a < 0.4 || u < V.u0 || u > V.u1 || u > rev) continue;
        const p = at(e.s, e.yy);
        if (p) label(e.t, X(u) + 7, Py(p.c) - 7, 12.5, rgba(e.s.c, 0.95 * a));
      }
      if (sp4 > 0.5)
        for (const r of WRUL) {
          const x0 = Xy(r.f),
            x1 = Xy(r.to);

          const v0 = Math.max(x0, 8),
            v1 = Math.min(x1, W - 8);
          if (v1 - v0 < 46 || U(r.f) > rev) continue;
          const p = at(r.s, r.yy);
          if (!p) continue;
          for (let lx = v0 + 3; lx < v1 - 40; lx += 180)
            if (label(r.n, lx, rulY(r, p) + (r.tr ? 14 : -5), 11.5, rgba(r.s.c, 0.9 * sp4), { fell: r.dyn ? 1 : 0 })) break;
        }

      if (X(U(D1)) < W - 60) label('What is to come', X(U(D1)) + 14, TOP + 26, 17, 'rgba(201,167,245,.95)', { fell: 1 });
      if (X(PRO) > 120)
        label('Genesis 1–11, drawn close', Math.max(14, X(PRO) - 220), TOP + 26, 15, 'rgba(201,167,245,.85)', { fell: 1 });

      const rg = ctx.createLinearGradient(0, H - BOT - 18, 0, H);
      rg.addColorStop(0, 'rgba(15,8,32,0)');
      rg.addColorStop(1, 'rgba(15,8,32,.85)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, H - BOT - 18, W, BOT + 18);
      ctx.font = '500 12.5px Geist, system-ui, sans-serif';
      ctx.fillStyle = 'rgba(201,167,245,.85)';
      ctx.textAlign = 'center';
      for (const [a, b, sc] of [
        [PRO, CH, 1],
        [CH, D1, 0.45],
      ]) {
        const ppy = px * sc,
          st = [1000, 500, 250, 100, 50, 25, 10, 5, 1].find((v, i, arr) => ppy * (arr[i + 1] || 0) < 80) || 1;
        for (let k = Math.ceil(Math.max(a, Yof(V.u0)) / st) * st; k <= Math.min(b, Yof(V.u1)); k += st) {
          const x = Xy(k <= 0 ? k + 1 : k);
          if (x < 20 || x > W - 20) continue;
          ctx.fillRect(x, H - BOT + 4, 1, 6);
          ctx.fillText(k <= 0 ? `${Math.abs(k) || 1} BC` : k < 1000 ? `AD ${k}` : `${k}`, x, H - BOT + 24);
        }
      }
      ctx.textAlign = 'left';
      if (V.year != null && !V.feat) {
        const x = Xy(V.year);
        ctx.strokeStyle = 'rgba(196,168,255,.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, TOP);
        ctx.lineTo(x, H - BOT);
        ctx.stroke();
      }
    }

    function size() {
      V.dpr = Math.min(2, devicePixelRatio || 1);
      V.W = stage.clientWidth;
      V.H = stage.clientHeight;
      cv.width = V.W * V.dpr;
      cv.height = V.H * V.dpr;
    }
    function frame(now) {
      V.t = now;
      if (V.anim) {
        const a = V.anim,
          k = clamp((now - a.s) / a.ms, 0, 1),
          e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
        V.u0 = lerp(a.a0, a.b0, e);
        V.u1 = lerp(a.a1, a.b1, e);
        if (a.rev) V.reveal = lerp(a.rev[0], a.rev[1], clamp(k * 1.25, 0, 1));
        if (k >= 1) {
          V.anim = null;
          a.done && a.done();
        }
      }
      const f = pickFeat();
      if (f !== V.feat) {
        V.feat = f;
        setBackdrop(f);
        if (!V.introOn) setTitle(f);
      }
      const ft = V.feat,
        sOn = ft && STARLIT.has(ft.key) ? 1 : 0,
        kk = reduce ? 1 : 0.05;
      if (sOn && !V.starWas) V.starT = now;
      V.starWas = sOn;
      V.star = lerp(V.star || 0, sOn, kk);
      V.refLit = lerp(V.refLit || 0, ft && ft === REFM ? 1 : 0, kk);
      V.retLit = lerp(
        V.retLit || 0,
        !ft ? 0 : ft === RET ? 1 : ft.kind === 'end' ? 0.75 : ft.kind === 'moment' && ft.id === 'today' ? 0.45 : 0,
        kk,
      );
      draw();
      cardFollow();
      if (N.open && !document.hidden) requestAnimationFrame(frame);
      else N.loop = false;
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && N.open && !N.loop) {
        N.loop = true;
        requestAnimationFrame(frame);
      }
    });
    function goTo(u0, u1, ms = 1400, done, rev) {
      const s = Math.min(UMAX - UMIN, Math.max(1.2, u1 - u0));
      u0 = clamp(u0, UMIN, UMAX - s);
      u1 = u0 + s;
      if (reduce) ms = 1;
      V.anim = { s: performance.now(), ms, a0: V.u0, a1: V.u1, b0: u0, b1: u1, done, rev };
    }
    function clampView() {
      const s = Math.min(UMAX - UMIN, Math.max(1.2, V.u1 - V.u0));
      V.u0 = clamp(V.u0, UMIN, UMAX - s);
      V.u1 = V.u0 + s;
    }

    const P = new Map();
    let moved = 0,
      pinch = null;
    stage.addEventListener('pointerdown', e => {
      if (e.target.closest('button,.panel,.intro,.find')) return;
      if (!$('findbox').hidden) findClose();
      stopTour();
      V.anim = null;
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {}
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = 0;
      if (P.size === 2) {
        const [a, b] = [...P.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), u0: V.u0, u1: V.u1, m: (a.x + b.x) / 2 };
      }
    });
    stage.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) return;
      const r = stage.getBoundingClientRect(),
        p = P.get(e.pointerId),
        dx = e.clientX - p.x;
      p.x = e.clientX;
      p.y = e.clientY;
      if (P.size === 2 && pinch) {
        const [a, b] = [...P.values()],
          d = Math.hypot(a.x - b.x, a.y - b.y),
          f = pinch.d / Math.max(d, 1),
          mf = (pinch.m - r.left) / V.W,
          um = lerp(pinch.u0, pinch.u1, mf),
          s = (pinch.u1 - pinch.u0) * f;
        V.u0 = um - s * mf;
        V.u1 = um + s * (1 - mf);
        clampView();
        moved = 99;
        return;
      }
      moved += Math.abs(dx);
      if (moved > 4) stage.classList.add('drag');
      const du = (-dx / V.W) * (V.u1 - V.u0);
      V.u0 += du;
      V.u1 += du;
      clampView();
    });
    const up = e => {
      const was = P.has(e.pointerId);
      P.delete(e.pointerId);
      if (P.size < 2) pinch = null;
      stage.classList.remove('drag');
      if (!was || moved > 6 || e.type === 'pointercancel') return;
      const r = stage.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      let best = null,
        bd = 1e9,
        bh = null;
      for (const h of V.hits) {
        const d = h.flat ? (Math.abs(x - h.x) <= h.r ? Math.abs(y - h.y) : 1e9) : Math.hypot(x - h.x, y - h.y);
        if (d < Math.max(h.flat ? 8 : h.r, 10) && d < bd) {
          bd = d;
          best = h.o;
          bh = h;
        }
      }
      if (!best && V.martBox && MART && x >= V.martBox[0] && x <= V.martBox[2] && y >= V.martBox[1] && y <= V.martBox[1] + 50)
        best = MART;
      if (!best)
        for (const b of V.bands.slice().reverse()) {
          const i = b.top.findIndex(p => p[0] >= x);
          if (i > 0 && y >= b.top[i][1] - 3 && y <= b.bot[i][1] + 3) {
            best = { kind: 'river', s: b.s, y: Yof(lerp(V.u0, V.u1, x / V.W)) };
            break;
          }
        }
      if (!best && !$('panel').hidden) {
        closePanel();
        return;
      }
      const a = bh && !bh.flat ? { x: bh.x, y: bh.y, r: Math.max(bh.r, 8) } : { x, y: bh ? bh.y : y, r: bh ? 8 : 6 };
      V.year = Yof(lerp(V.u0, V.u1, x / V.W));
      V.sel = best;
      V.card = { o: bh ? best : null, u: lerp(V.u0, V.u1, a.x / V.W), y: a.y, r: a.r };
      openPanel(best);
    };
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener(
      'wheel',
      e => {
        if (e.target.closest('.panel,.find')) return;
        e.preventDefault();
        stopTour();
        V.anim = null;
        const r = stage.getBoundingClientRect();
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !e.ctrlKey) {
          const du = (e.deltaX / V.W) * (V.u1 - V.u0);
          V.u0 += du;
          V.u1 += du;
          clampView();
          return;
        }
        const f = Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)),
          mf = (e.clientX - r.left) / V.W,
          um = lerp(V.u0, V.u1, mf),
          s = (V.u1 - V.u0) * f;
        V.u0 = um - s * mf;
        V.u1 = um + s * (1 - mf);
        clampView();
      },
      { passive: false },
    );
    addEventListener(
      'keydown',
      e => {
        if (!N.open) return;
        e.stopPropagation();
        if (!$('findbox').hidden) {
          if (e.key === 'Escape') {
            e.preventDefault();
            findClose();
          } else findKey(e);
          return;
        }
        if (e.key === 'Escape' && $('panel').hidden) {
          e.preventDefault();
          close();
          return;
        }
        const s = (V.u1 - V.u0) * 0.15;
        if (e.key === 'ArrowRight') {
          V.u0 += s;
          V.u1 += s;
          clampView();
        } else if (e.key === 'ArrowLeft') {
          V.u0 -= s;
          V.u1 -= s;
          clampView();
        } else if (e.key === 'Escape') closePanel();
        else return;
        e.preventDefault();
      },
      true,
    );
    const zoomBy = f => {
      const c = (V.u0 + V.u1) / 2,
        s = ((V.u1 - V.u0) * f) / 2;
      stopTour();
      goTo(c - s, c + s, 700);
    };
    $('zin').onclick = () => zoomBy(0.45);
    $('zout').onclick = () => zoomBy(2.1);
    $('whole').onclick = () => {
      stopTour();
      closePanel();
      goTo(UMIN, UMAX, 1800);
    };

    const refBtns = r =>
      r && r.length
        ? `<div class="refs">${r
            .filter(Boolean)
            .map(x => `<button type="button" data-read="${esc(x)}" title="Read it in Solomon">${esc(x)} ›</button>`)
            .join('')}</div>`
        : '';
    function openPanel(o) {
      const pn = $('panel');
      if (!o) {

        const y = V.year,
          alive = RIV.filter(s => {
            const p = at(s, y);
            return p && p.w > 0.03;
          });
        const near = EV.filter(e => Math.abs(e.y - y) <= Math.max(3, (V.u1 - V.u0) / 40)).slice(0, 12),
          wnear = WEV.filter(e => Math.abs(e.y - y) <= Math.max(10, (V.u1 - V.u0) / 30)).slice(0, 6);

        if (y > D1) {
          pn.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><div class="in"><div class="when">Still to come</div><h3>What is to come</h3><p>No one knows the day or the hour. <i>“Watch therefore: for ye know not what hour your Lord doth come.”</i> Matthew 24:42</p><p class="hint">${TW.Tap} a star, a river or a name to read about it.</p></div>`;
          cardShow(pn);
          return;
        }
        pn.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><div class="in"><div class="when">The world in one year</div><h3>${esc(yearSay(y))}</h3><ul class="alive">${alive.map(s => `<li><span class="sw" style="color:${s.c};background:${s.c}"></span>${esc(rivAt(s, y).n)}</li>`).join('')}</ul>${near.length ? `<div class="when">Around then</div><ul class="alive">${near.map(e => `<li>${esc(e.t)}</li>`).join('')}</ul>` : ''}${wnear.length ? `<div class="when">In the world</div><ul class="alive">${wnear.map(e => `<li>${esc(e.t)}</li>`).join('')}</ul>` : ''}<p class="hint">${TW.Tap} a star, a river or a name to read about it.</p></div>`;
        cardShow(pn);
        return;
      }
      let h = '';
      const fig = (src, cap) => `<figure><img src="${src}" alt=""><figcaption>${esc(cap)}</figcaption></figure>`;
      if (o.kind === 'ev') {
        const v = o.say || KJV[o.key];
        h = `${o.art ? fig(o.art[0], `${o.art[1]} · ${o.art[3] || 'Gustave Doré'}`) : ''}<div class="in"><div class="when">${esc(yearSay(o.y))} · ${esc(ERA(o.y))}</div><h3>${esc(o.t)}</h3>${v ? `<p><i>“${esc(v[0])}”</i> ${esc(v[1])}</p>` : ''}${refBtns([o.ref])}${
          o.ppl.length
            ? `<div class="when">Who was there</div><div class="chips">${o.ppl
                .slice(0, 14)
                .map(k => `<span title="${esc(D.people[k] ? D.people[k][1] : '')}">${esc(pplName(k))}</span>`)
                .join('')}</div>`
            : ''
        }<p class="hint">One of the ${EV.length} events in Solomon’s Bible people and events.</p></div>`;
      } else if (o.kind === 'council')
        h = `${o.src ? fig(o.src, o.cap) : ''}<div class="in"><div class="when">${esc(yearSay(o.y))} · ${esc(o.city || '')}</div><h3>${esc(o.name)}</h3>${o.q ? `<p>${esc(o.q)}</p>` : ''}<p class="hint">In Solomon: Look it up › Church history.</p></div>`;
      else if (o.kind === 'king')
        h = `<div class="in"><div class="when">${esc(o.kdm === 'n' ? 'King of Israel, the north' : o.kdm === 's' ? `${o.n === 'Athaliah' ? 'Queen' : 'King'} of Judah` : 'King of all Israel')}</div><h3>${esc(o.n)}</h3><p>Reigned from ${esc(yearSay(o.y))}, ${o.len >= 1 ? `${Math.round(o.len)} years` : 'a few months'}.${o.n === 'Athaliah' ? ' She seized the throne (2 Kings 11). Chronicles calls her “that wicked woman” (2 Chronicles 24:7).' : o.evil ? ' He did evil in the sight of the LORD.' : ''}</p>${D.people[o.k] ? `<p>${esc(D.people[o.k][1])}</p>` : ''}</div>`;
      else if (o.kind === 'prophet')
        h = `<div class="in"><div class="when">A prophet · from ${esc(yearSay(o.y))}</div><h3>${esc(o.n)}</h3>${D.people[o.k] ? `<p>${esc(D.people[o.k][1])}</p>` : ''}</div>`;
      else if (o.kind === 'life')
        h = `<div class="in"><div class="when">${esc(yearSay(o.b))} – ${esc(yearSay(o.d))} (Ussher)</div><h3>${esc(o.n)}</h3><p>Lived ${Math.round(o.d - o.b)} years.</p>${D.people[o.k] ? `<p>${esc(D.people[o.k][1])}</p>` : ''}</div>`;
      else if (o.kind === 'father')
        h = `<div class="in"><div class="when">${esc(yearSay(o.y))} · ${esc(o.city || '')}</div><h3>${esc(o.n)}</h3><p>${esc(o.k || '')}</p><p class="hint">A father of the church, in Solomon’s Church history.</p></div>`;
      else if (o.kind === 'reign') {
        const now = o.to >= NOW,
          who = WPEO.find(p => p.n === o.n || o.n.startsWith(p.n + ',')),
          len = Math.round(o.to - o.f);
        h = `<div class="in"><div class="when">${esc(o.dyn ? `A dynasty of ${rivAt(o.s, o.yy).n}` : o.of || rivAt(o.s, o.yy).n)}</div><h3>${esc(o.n)}</h3><p>${o.dyn ? 'Ruled' : 'Reigned'} ${now ? `from ${esc(yearSay(o.f))}` : `${esc(yearSay(o.f))} – ${esc(yearSay(o.to))}, ${len >= 1 ? `${len} year${len === 1 ? '' : 's'}` : 'less than a year'}`}.</p>${who ? `<p>${esc(who.k)}</p>` : ''}<p class="hint">The world beside the Bible, as on Sebastian Adams’s chart (1881).</p></div>`;
      } else if (o.kind === 'wlife')
        h = `<div class="in"><div class="when">${o.about ? 'About ' : ''}${esc(yearSay(o.b))} – ${esc(yearSay(o.d))} · ${esc(rivAt(o.s, o.yy).n)}</div><h3>${esc(o.n)}</h3><p>${esc(o.k || '')}</p><p>Lived ${o.about ? 'about ' : ''}${Math.round(o.d - o.b)} years.</p><p class="hint">The world beside the Bible, as on Sebastian Adams’s chart (1881).</p></div>`;
      else if (o.kind === 'wev')
        h = `<div class="in"><div class="when">${o.about ? 'About ' : ''}${esc(yearSay(o.y))} · ${esc(rivAt(o.s, o.y).n)}</div><h3>${esc(o.t)}</h3><p>${esc(o.what || '')}</p><p class="hint">The world beside the Bible, as on Sebastian Adams’s chart (1881).</p></div>`;
      else if (o.kind === 'cev')
        h = `<div class="in"><div class="when">${esc(yearSay(o.y))} · ${esc(rivAt(o.s, o.y).n)}</div><h3>${esc(o.t)}</h3><p>${esc(o.what || '')}</p></div>`;
      else if (o.kind === 'moment')
        h = `${o.src ? fig(o.src, o.cap || '') : ''}<div class="in"><div class="when">${esc(o.eb)}</div><h3>${esc(o.t)}</h3>${o.q ? `<p><i>“${esc(o.q[0])}”</i> ${esc(o.q[1])}</p>` : ''}<p class="say">${esc(o.say || '')}</p>${refBtns(o.more || [o.read])}</div>`;
      else if (o.kind === 'end')
        h = `${o.art ? fig(o.art[0], `${o.art[1]} · Gustave Doré`) : ''}<div class="in"><div class="when">Still to come</div><h3>All things made new</h3><p><i>“And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying.”</i> Revelation 21:4</p><p>Christ will come again, and God will make a new heaven and a new earth, and dwell with his people for ever. The Bible’s last prayer: <i>“Even so, come, Lord Jesus.”</i></p>${refBtns(['Revelation 21:1–5', 'Revelation 22:20–21', 'Matthew 24:36'])}</div>`;
      else if (o.kind === 'river') {
        const r = rivAt(o.s, o.y);
        h = `<div class="in"><div class="when">${esc(r.yrs)}</div><h3><span class="sw" style="display:inline-block;color:${o.s.c};background:${o.s.c};margin-right:10px"></span>${esc(r.n)}</h3><p>${esc(r.say)}</p></div>`;
      } else if (o.kind === 'promise')
        h = `<div class="in"><div class="when">A promise of the Messiah · about ${esc(yearSay(o.y))}</div><h3>${esc(o.short)}</h3><p><i>“${esc(o.words)}”</i> ${esc(o.ref)}</p><p>Kept in Christ: ${esc(o.kept)}</p>${refBtns([o.ref, o.kept])}<p class="hint">One of the ${PROMS.length} promises of the Messiah on the gold thread, from Genesis 3:15 to the cross.</p></div>`;
      pn.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button>${h}`;
      cardShow(pn);
    }

    function cardShow(pn) {
      pn.classList.toggle('pic', !!pn.querySelector('figure'));
      pn.scrollTop = 0;
      pn.hidden = false;
      if (!V.card) V.card = { o: null, u: (V.u0 + V.u1) / 2, y: V.H / 2, r: 6 };
      pn.querySelectorAll('img').forEach(i => {
        if (!i.complete)
          i.addEventListener(
            'load',
            () => {
              if (V.card) V.card.dirty = true;
            },
            { once: true },
          );
      });
      V.card.dirty = 'pop';
      V.card.side = null;
      cardFollow();
    }
    function closePanel() {
      $('panel').hidden = true;
      V.sel = null;
      V.card = null;
    }
    function cardAnchor(c) {
      const xu = ((c.u - V.u0) / (V.u1 - V.u0)) * V.W;
      if (c.o)
        for (const h of V.hits)
          if (h.o === c.o)
            return h.flat ? { x: clamp(xu, h.x - h.r, h.x + h.r), y: h.y, r: 8 } : { x: h.x, y: h.y, r: Math.max(h.r, 8) };
      return { x: xu, y: c.y, r: c.r };
    }
    function cardRoom() {
      const sb = stage.getBoundingClientRect(),
        rc = el => {
          const b = el.getBoundingClientRect();
          return [b.left - sb.left - 8, b.top - sb.top - 8, b.right - sb.left + 8, b.bottom - sb.top + 8];
        },
        avoid = [];
      if (!V.introOn && $('title').textContent.trim()) avoid.push(rc($('title')));
      if (!$('tourbar').hidden) avoid.push(rc($('tourbar')));
      return { top: Math.max(64, rc(root.querySelector('.ctl'))[3] + 4), bottom: 16, avoid, sheetAt: 700 };
    }
    function cardFollow() {
      const c = V.card,
        pn = $('panel');
      if (!c || pn.hidden) return;
      const a = cardAnchor(c);
      if (c.dirty || !c.at || Math.abs(a.x - c.at.x) > 0.5 || Math.abs(a.y - c.at.y) > 0.5) {
        c.side = WS.cardPlace(pn, stage, a, { ...cardRoom(), side: c.side, pop: c.dirty === 'pop' });
        c.at = a;
        c.dirty = false;
      }
      if (V.introOn || a.x < -20 || a.x > V.W + 20) return;
      ctx.save();
      ctx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
      ctx.strokeStyle = 'rgba(201,167,245,.95)';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(201,167,245,.85)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r + 5, 0, 6.29);
      ctx.stroke();
      ctx.restore();
    }
    WS.nmarks = () =>
      V.hits.map(h => ({
        x: h.x,
        y: h.y,
        r: h.r,
        flat: !!h.flat,
        kind: h.o && h.o.kind,
        pic: !!(h.o && (h.o.art || h.o.src)),
        t: h.o && (h.o.t || h.o.n || h.o.name || h.o.short),
      }));
    WS.nemptyAt = (x, y) =>
      !V.hits.some(h =>
        h.flat ? Math.abs(x - h.x) <= h.r + 14 && Math.abs(y - h.y) < 22 : Math.hypot(x - h.x, y - h.y) < h.r + 22,
      ) &&
      !V.bands.some(b => {
        const i = b.top.findIndex(p => p[0] >= x);
        return i > 0 && y >= b.top[i][1] - 8 && y <= b.bot[i][1] + 8;
      }) &&
      ![V.martBox].some(b => b && x >= b[0] - 8 && x <= b[2] + 8 && y >= b[1] - 8 && y <= b[1] + 58);

    const fold = t =>
      String(t)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’']/g, '')
        .toLowerCase();
    let FIND = null;
    function findIndex() {
      if (FIND) return FIND;
      const span = (a, b) => `${yearSay(a)} – ${yearSay(b)}`,
        L = [];
      const add = (t, sub, y0, y1, o, w) => t && L.push({ t, f: fold(t), sub, y0, y1, o, w });
      for (const e of EV) add(e.t, `${yearSay(e.y)} · the Bible${e.ref ? `, ${e.ref}` : ''}`, e.y, e.y, e, e.tier === 1 ? 3 : 2);
      for (const l of LIVES) add(l.n, `${span(l.b, l.d)} (Ussher)`, l.b, l.d, l, 3);
      for (const k of REIGNS)
        add(
          k.n,
          `${k.kdm === 'n' ? 'King of Israel, the north' : k.kdm === 's' ? 'King of Judah' : 'King of all Israel'} · from ${yearSay(k.y)}`,
          k.y,
          k.y + Math.max(k.len, 1),
          k,
          3,
        );
      for (const p of PROPH) add(p.n, `A prophet · from ${yearSay(p.y)}`, p.y, p.y + Math.max(p.len || 0, 1), p, 3);
      for (const c of COUN) add(c.name, `A council · ${yearSay(c.y)}`, c.y, c.y, c, 3);
      for (const f of FATH) add(f.n, `A father of the church · ${yearSay(f.y)}`, f.y, f.y, f, 2);
      for (const e of CEV) add(e.t, `${yearSay(e.y)} · ${rivAt(e.s, e.y).n}`, e.y, e.y, e, 2);
      for (const m of MOM) add(m.t, m.eb || yearSay(m.y), m.y, m.y, m, 3);
      for (const e of WEV)
        add(e.t, `${e.about ? 'About ' : ''}${yearSay(e.y)} · ${rivAt(e.s, e.yy).n}`, e.yy, e.yy, e, e.tier === 2 ? 2 : 1);
      for (const p of WPEO)
        add(p.n, `${p.about ? 'About ' : ''}${span(p.b, p.d)} · ${rivAt(p.s, p.yy).n}`, p.b, p.d, p, p.tier === 2 ? 2 : 1);
      for (const r of WRUL)
        add(
          r.n,
          `${r.dyn ? 'Ruled' : 'Reigned'} ${r.to >= NOW ? `from ${yearSay(r.f)}` : span(r.f, r.to)} · ${r.of || rivAt(r.s, r.yy).n}`,
          r.f,
          r.to,
          r,
          1,
        );
      for (const s of RIV)
        if (s.k && !s.g)
          add(
            s.n,
            `${s.yrs} · a nation`,
            s.k[0][0],
            s.k[s.k.length - 1][0],
            { kind: 'river', s, y: (s.k[0][0] + s.k[s.k.length - 1][0]) / 2 },
            1,
          );
      return (FIND = L);
    }
    function findRun(q) {
      q = fold(q).trim();
      if (!q) return [];
      const words = q.split(/\s+/);
      return findIndex()
        .map(x => {
          if (!words.every(w => x.f.includes(w))) return null;
          const sc = x.f === q ? 0 : x.f.startsWith(q) ? 1 : x.f.split(/[\s,(]+/).some(p => p.startsWith(words[0])) ? 2 : 3;
          return { x, sc };
        })
        .filter(Boolean)
        .sort((a, b) => a.sc - b.sc || b.x.w - a.x.w || a.x.y0 - b.x.y0)
        .slice(0, 9)
        .map(r => r.x);
    }
    let FHITS = [],
      fsel = 0;
    function findShow() {
      const q = $('findq').value,
        box = $('fres');
      FHITS = findRun(q);
      fsel = 0;
      box.innerHTML = FHITS.length
        ? FHITS.map(
            (x, i) =>
              `<button type="button" role="option" data-fi="${i}"${i ? '' : ' class="on"'}>${esc(x.t)}<small>${esc(x.sub)}</small></button>`,
          ).join('')
        : q.trim()
          ? '<div class="none">Nothing by that name on the sky.</div>'
          : '';
    }

    function findPlace() {
      const sb = stage.getBoundingClientRect(),
        cb = root.querySelector('.ctl').getBoundingClientRect();
      $('findbox').style.top = `${Math.round(Math.max(64, cb.bottom - sb.top + 10))}px`;
      $('fres').style.maxHeight =
        `${Math.max(132, Math.min(420, Math.round(sb.height * 0.6), Math.round(sb.bottom - cb.bottom - 96)))}px`;
    }
    function findOpen() {
      stopTour();
      closePanel();
      findPlace();
      $('findbox').hidden = false;
      $('find').setAttribute('aria-expanded', 'true');
      $('findq').value = '';
      findShow();
      $('findq').focus();
    }
    function findClose() {
      $('findbox').hidden = true;
      $('find').setAttribute('aria-expanded', 'false');
    }

    function findGo(x) {
      findClose();
      if (!x) return;
      const uc = (U(x.y0) + U(x.y1)) / 2,
        us = clamp((U(x.y1) - U(x.y0)) * 2.4, 60, 200);
      V.sel = x.o;
      goTo(uc - us / 2, uc + us / 2, 1300, () =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            const o = x.o,
              h =
                o.kind === 'river'
                  ? null
                  : V.hits.find(h => h.o === o || (h.o && o.kind === 'ev' && h.o.i === o.i && h.o.kind === 'ev'));
            const ax = h ? h.x : V.W / 2,
              ay = h ? h.y : V.H / 2;
            V.year = o.kind === 'river' ? o.y : Yof(lerp(V.u0, V.u1, ax / V.W));
            V.card = { o: h ? h.o : null, u: lerp(V.u0, V.u1, ax / V.W), y: ay, r: h && !h.flat ? Math.max(h.r, 8) : 8 };
            openPanel(h ? h.o : o);
          }),
        ),
      );
    }
    $('find').onclick = () => ($('findbox').hidden ? findOpen() : findClose());
    $('findq').addEventListener('input', findShow);

    function findKey(e) {
      if (e.isComposing || e.composedPath()[0] !== $('findq')) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        findGo(FHITS[fsel]);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!FHITS.length) return;
        fsel = (fsel + (e.key === 'ArrowDown' ? 1 : FHITS.length - 1)) % FHITS.length;
        $('fres')
          .querySelectorAll('button')
          .forEach((b, i) => b.classList.toggle('on', i === fsel));
        $('fres').querySelectorAll('button')[fsel].scrollIntoView({ block: 'nearest' });
      }
    }
    $('fres').addEventListener('click', e => {
      const b = e.target.closest('[data-fi]');
      if (b) findGo(FHITS[+b.dataset.fi]);
    });
    WS.nfind = (q, i = 0) => {

      const r = findRun(q);
      if (i >= 0 && r[i]) findGo(r[i]);
      return r.map(x => x.t);
    };
    WS.nsee = (y0, y1) => {
      stopTour();
      closePanel();
      V.anim = null;
      V.u0 = U(y0);
      V.u1 = U(y1);
      clampView();
    };
    WS.ncard = () => {
      const pn = $('panel'),
        c = V.card;
      if (pn.hidden || !c) return null;
      const sb = stage.getBoundingClientRect(),
        b = pn.getBoundingClientRect(),
        a = c.at || cardAnchor(c);
      return {
        side: pn.dataset.side,
        x: b.left - sb.left,
        y: b.top - sb.top,
        w: b.width,
        h: b.height,
        W: V.W,
        H: V.H,
        a,
        scrolls: pn.scrollHeight > pn.clientHeight + 1,
        text: pn.textContent.trim().slice(0, 120),
      };
    };
    $('panel').addEventListener('click', e => {
      if (e.target.closest('[data-close]')) closePanel();
    });

    const STOPS = WS.stops(FEAT);
    const words = f =>
      f.kind === 'moment'
        ? (f.q || [])[0]
        : f.kind === 'end'
          ? 'Behold, I make all things new. Surely I come quickly. Amen. Even so, come, Lord Jesus.'
          : f.kind === 'council'
            ? f.q
            : (f.say || KJV[f.key] || [])[0];
    const tourW = f =>
      f.kind === 'end'
        ? 330
        : f === RET
          ? 400
          : f.u < PRO
            ? 220
            : f.u > U(D1)
              ? 520
              : f.kind === 'moment'
                ? 300
                : (yearN[f.y] || 0) > 12
                  ? 1.6
                  : f.y >= -12 && f.y <= 40
                    ? 14
                    : 300;
    function tourAt(i) {
      V.tour = i;
      const f = STOPS[i];
      if (!f) {
        stopTour();
        return;
      }
      closePanel();
      V.force = f;
      setTitle(f);
      const w = tourW(f);
      goTo(f.u - w * 0.45, f.u + w * 0.55, WS.TRAVEL);
      const last = i === STOPS.length - 1;
      $('tstep').textContent = last ? 'The end' : `${i + 1} of ${STOPS.length}`;
      $('tourbar').hidden = false;
      $('tpause').textContent = V.paused ? 'Go on' : 'Pause';
      $('tpause').hidden = last;
      clearTimeout(V.tt);
      if (!V.paused && !last) V.tt = setTimeout(() => tourAt(i + 1), WS.dwell(words(f)));
    }
    function stopTour() {
      if (V.tour < 0) return;
      clearTimeout(V.tt);
      V.tour = -1;
      V.force = null;
      V.paused = false;
      $('tourbar').hidden = true;
      V.feat = undefined;
    }
    $('journey').onclick = () => {
      closePanel();
      V.paused = false;
      tourAt(0);
    };
    $('tnext').onclick = () => tourAt(Math.min(STOPS.length - 1, V.tour + 1));
    $('tprev').onclick = () => tourAt(Math.max(0, V.tour - 1));
    $('tpause').onclick = () => {
      V.paused = !V.paused;
      $('tpause').textContent = V.paused ? 'Go on' : 'Pause';
      clearTimeout(V.tt);
      if (!V.paused) V.tt = setTimeout(() => tourAt(V.tour + 1), 3000);
    };
    $('tend').onclick = () => {
      stopTour();
      goTo(UMIN, UMAX, 1800);
    };

    const intro = $('intro'),
      creation = FEAT.find(f => f.key === 'Creation');
    function endIntro() {
      [V.it1, V.it2, V.it3, V.it4, V.it5, V.it6, V.it7].forEach(clearTimeout);
      intro.className = 'intro gone';
      $('hud').style.opacity = 1;
      $('title').style.opacity = 1;
      V.introOn = false;
      V.force = null;
      V.reveal = UMAX;
      V.feat = undefined;
    }
    function runIntro() {
      stopTour();
      closePanel();
      V.introOn = true;
      V.anim = null;
      intro.className = 'intro';
      $('hud').style.opacity = 0;
      $('title').style.opacity = 0;
      V.u0 = U(-4040);
      V.u1 = U(-3600);
      V.reveal = U(-3900);
      V.force = creation;
      V.it1 = setTimeout(() => intro.classList.add('show'), 200);
      V.it2 = setTimeout(() => intro.classList.add('black'), 1900);
      V.it3 = setTimeout(() => intro.classList.add('v1'), 2900);
      V.it4 = setTimeout(() => intro.classList.add('v2'), 5000);
      V.it5 = setTimeout(() => intro.classList.add('vout', 'clear'), 7600);
      V.it6 = setTimeout(() => {
        V.force = null;
        V.feat = undefined;
        goTo(UMIN, UMAX, 5200, () => endIntro(), [U(-3900), UMAX]);
      }, 9000);
      V.it7 = setTimeout(() => {
        $('hud').style.opacity = 1;
        $('title').style.opacity = 1;
        V.introOn = false;
        V.feat = undefined;
      }, 12800);
    }
    $('skip').onclick = () => {
      V.anim = null;
      V.u0 = UMIN;
      V.u1 = UMAX;
      endIntro();
    };
    $('again').onclick = () => runIntro();

    function flash(t) {
      let f = $('flash');
      if (!f) {
        f = document.createElement('div');
        f.id = 'flash';
        f.className = 'flash';
        stage.appendChild(f);
      }
      f.textContent = t;
      f.style.opacity = 1;
      clearTimeout(f._t);
      f._t = setTimeout(() => (f.style.opacity = 0), 2600);
    }

    function wsRef(x) {
      const m = /^((?:[123] )?[A-Za-z][A-Za-z ]*?)\s+(\d+)(?::(\d+))?/.exec(String(x || '').trim());
      if (!m) return null;
      const n = m[1] === 'Psalm' ? 'Psalms' : m[1],
        i = OT.indexOf(n),
        j = NT.indexOf(n);
      const b = i >= 0 ? i + 1 : j >= 0 ? 61 + j : 0;
      return b ? { b, c: +m[2], v: +(m[3] || 1) } : null;
    }
    async function wsRead(x) {
      if (!wsRef(x)) {
        flash('Solomon couldn’t find that passage.');
        return;
      }
      close();
      try {
        if (typeof studyPassage === 'function')
          await studyPassage(
            String(x)
              .replace(/\s*–\s*/g, '-')
              .replace(/ ›$/, ''),
          );
      } catch {}
    }

    function eventAt(r) {
      const k = r.b * 1e6 + r.c * 1e3 + (r.v || 1);
      let best = null,
        bd = Infinity;
      for (const e of EV) {
        const x = D.ev[e.i],
          [b1, c1, v1] = x[3].split('.').map(Number),
          [b2, c2, v2] = x[4].split('.').map(Number),
          a = b1 * 1e6 + c1 * 1e3 + v1,
          z = b2 * 1e6 + c2 * 1e3 + v2;
        const d = k < a ? a - k : k > z ? k - z : 0;
        if (d < bd || (d === bd && best && e.tier < best.tier)) {
          bd = d;
          best = e;
        }
      }
      return bd < 1e6 ? best : null;
    }
    root.addEventListener('click', e => {
      const r = e.target.closest && e.target.closest('[data-read]');
      if (r) {
        e.preventDefault();
        wsRead(r.dataset.read);
        return;
      }
      if (e.target.closest && e.target.closest('[data-enter]')) close();
    });
    function setAuto() {
      const s = (S.user && S.user.settings) || {},
        on = !!s.wsEvery && !s.wsOff;
      const b = $('auto');
      b.setAttribute('aria-pressed', String(on));
      b.textContent = `Opening at start: ${on ? 'on' : 'off'}`;
    }
    $('auto').onclick = () => {
      if (!S.user) return;
      const s = S.user.settings,
        on = !(s.wsEvery && !s.wsOff);
      if (on) {
        s.wsEvery = true;
        delete s.wsOff;
      } else {
        delete s.wsEvery;
        s.wsOff = true;
      }
      if (typeof save === 'function') save();
      setAuto();
      flash(
        on
          ? 'The opening will play each time Solomon starts.'
          : 'The opening won’t play when Solomon starts. The whole story is always here, beside Home.',
      );
    };
    $('close').onclick = () => close();
    function close() {
      N.open = false;
      WS.open = false;
      host.hidden = true;
      stopTour();
      closePanel();
      [V.it1, V.it2, V.it3, V.it4, V.it5, V.it6, V.it7].forEach(clearTimeout);
      intro.className = 'intro gone';
      V.introOn = false;
      V.anim = null;
      V.force = null;
      V.reveal = UMAX;
      $('hud').style.opacity = 1;
      $('title').style.opacity = 1;
      if (N.back && N.back.focus)
        try {
          N.back.focus();
        } catch {}
    }
    function open(opts = {}) {
      N.back = document.activeElement;
      host.hidden = false;
      N.open = true;
      WS.open = true;
      size();
      setAuto();
      if (opts.intro && !reduce) runIntro();
      else {
        endIntro();
        const r = opts.at || (typeof studyRef === 'function' && studyRef()),
          e = r && eventAt(r);
        if (e) {
          const w = tourW(e);
          V.u0 = e.u - w * 0.5;
          V.u1 = e.u + w * 0.5;
          clampView();
        } else {
          V.u0 = UMIN;
          V.u1 = UMAX;
        }
        V.feat = undefined;
      }
      if (!N.loop) {
        N.loop = true;
        requestAnimationFrame(frame);
      }
      setTimeout(() => {
        try {
          $('close').focus({ preventScroll: true });
        } catch {}
      }, 50);
    }
    new ResizeObserver(() => {
      if (N.open) {
        size();
        if (V.card) V.card.dirty = true;
        if (!$('findbox').hidden) findPlace();
      }
    }).observe(stage);
    WS.nstats = () => ({
      open: N.open,
      events: EV.length,
      councils: COUN.length,
      world: WEV.length,
      worldPeople: WPEO.length,
      reigns: WRUL.length,
      promises: PROMS.length,
      plates: EV.filter(e => e.art).length,
      feat: V.feat ? V.feat.key || V.feat.t || V.feat.name : null,
      span: V.u1 - V.u0,
      mid: (V.u0 + V.u1) / 2,
      title: $('title').textContent.trim().slice(0, 400),
      plate: bdSrc,
      intro: intro.className,
      tour: V.tour,
    });
    WS.nmoment = k => {
      const e = EV.find(x => x.key === k);
      return e ? { tier: e.tier, art: e.art ? e.art[1] : null, y: e.y, u: e.u } : null;
    };
    WS.ncrossU = CROSS_U;
    WS.nriver = (id, y) => {
      const s = sid(id),
        p = s && at(s, y);
      return p ? { x: Xy(y), y: Py(p.c) } : null;
    };
    WS.nx = y => Xy(y);
    WS.nstop = k => STOPS.findIndex(f => f.key === k || (f.kind !== 'ev' && f.id === k) || (k === 'end' && f.kind === 'end'));
    WS.nlights = () => ({
      star: +(V.star || 0).toFixed(2),
      refLit: +(V.refLit || 0).toFixed(2),
      retLit: +(V.retLit || 0).toFixed(2),
      stops: STOPS.length,
      moments: MOM.length,
    });
    return { open, close, root };
  };
})();
