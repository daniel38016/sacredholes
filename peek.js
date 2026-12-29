// Peek: one object a day under the liquid. Tap to open a hole, then guess. The rules and words are in settings.js under "peek".
// The day comes from the visitor's own calendar, so everyone gets the same object on the same date. Nothing leaves the browser.
(() => {
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const HOLES = 5, TRIES = 2, FIRST = Date.UTC(2026, 11, 29), KEY = 'peek';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const id = x => x.image.split('/').pop().replace(/\.\w+$/, '');
  const today = () => { const d = new Date(); return Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - FIRST) / 864e5) + 1); };
  const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mix = (list, rnd) => { const a = [...list]; for (let i = a.length; --i > 0;) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Every object has its turn before any comes back.
  const pick = (items, n) => { const round = Math.floor((n - 1) / items.length), order = mix(items, random(7919 * (round + 1))); return order[(n - 1) % items.length]; };
  const choices = (items, one, seed) => {
    const rnd = random(seed * 104729), like = (one.like || '').split(' ').map(k => items.find(x => id(x) === k)).filter(x => x && x !== one);
    return mix([one, ...new Set([...like, ...mix(items.filter(x => x.kind === one.kind && x !== one), rnd), ...mix(items.filter(x => x !== one), rnd)])].slice(0, 4), rnd);
  };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };

  // ---- the board: a photo with liquid over it ----
  const FS = `#version 300 es
  precision highp float; out vec4 o; uniform float side, t; uniform vec3 hole[${HOLES + 1}]; uniform vec3 warm;
  float wave(vec2 p){ return sin(p.x+sin(p.y*1.3+t*.35))*sin(p.y*.9-t*.28+sin(p.x*.7)); }
  void main(){
    vec2 p = vec2(gl_FragCoord.x, side-gl_FragCoord.y)/side;
    vec2 q = p + .006*vec2(wave(p*11.), wave(p.yx*12.+4.));
    float f = 0.; vec2 g = vec2(0.);
    for (int i=0;i<${HOLES + 1};i++){ vec3 h = hole[i]; if (h.z < .002) continue; vec2 d = q-h.xy; float k = h.z*h.z, m = dot(d,d)+1e-5; f += k*k/(m*m); g -= 4.*k*k*d/(m*m*m); }
    float slope = length(g), away = (f-1.)/max(slope,1e-5); vec2 n = g/max(slope,1e-5);
    float lit = dot(n, normalize(vec2(.55,.83))), inside = smoothstep(-.0015,.0015,away), swell = exp(-max(-away,0.)/.03);
    float a = wave(p*5.), b = wave(p.yx*8.-a);
    vec2 e = min(p,1.-p); float rim = exp(-min(e.x,e.y)/.05), sheen = a*.6+b*.5;
    vec3 c = vec3(.05,.056,.066) + vec3(.075,.09,.115)*smoothstep(-.1,1.,sheen) + vec3(.22,.25,.3)*exp(-pow((sheen-.28)/.07,2.))*.35 + warm*.16*smoothstep(.25,1.,-a*b*2.);
    c += vec3(.12,.135,.16)*rim*smoothstep(1.3,.2,p.x+p.y) + warm*.22*rim*smoothstep(1.,1.9,p.x+p.y);
    c += vec3(.95)*(.2*swell*max(-lit,0.) + .7*pow(max(-lit,0.),6.)*exp(-pow((away+.011)/.006,2.)));
    c *= 1.-.5*swell*max(lit,0.);
    float down = max(0.,1.-pow(max(f,1.),-.25)), shade = inside*.6*exp(-down/.09)*smoothstep(-.3,1.,lit);   // the rim's shadow on the photo
    float cover = max(1.-inside, shade); o = vec4(c*(1.-inside), cover);
  }`;
  const board = (photo, warm) => {
    const under = el('canvas'), over = el('canvas'), ring = el('i', {className: 'ring'}), box = el('div', {className: 'board', tabIndex: 0}, el('span', {className: 'skin'}, under, over), ring);
    const holes = [], state = {open: 0, zoom: 0, dead: false};
    let mask, view, gl, at, ink = under.getContext('2d'), size = 0;
    try { gl = over.getContext('webgl2', {premultipliedAlpha: true, antialias: false}); } catch {}
    if (gl) {
      const program = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p,0,1); }'], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s); }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); gl = null; }
      else {
        gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
        at = Object.fromEntries(['side', 't', 'hole', 'warm'].map(k => [k, gl.getUniformLocation(program, k)]));
      }
    }
    const flat = gl ? null : over.getContext('2d') || el('canvas').getContext('2d');
    // Frame the object tightly, and closer still when it is thin, so there is little empty space to hit.
    const measure = () => {
      const G = 96, c = el('canvas', {width: G, height: G}), x = c.getContext('2d', {willReadFrequently: true}), k = G / Math.max(photo.naturalWidth, photo.naturalHeight);
      x.drawImage(photo, 0, 0, photo.naturalWidth * k, photo.naturalHeight * k);
      const px = x.getImageData(0, 0, G, G).data; let l = G, r = 0, t = G, b = 0;
      for (let i = 0; i < G * G; i++) if (px[i * 4 + 3] > 90) { const X = i % G, Y = i / G | 0; l = Math.min(l, X); r = Math.max(r, X + 1); t = Math.min(t, Y); b = Math.max(b, Y + 1); }
      const w = (r - l) / k, h = (b - t) / k, long = Math.max(w, h), short = Math.min(w, h);
      view = {cx: (l + r) / 2 / k, cy: (t + b) / 2 / k, near: Math.min(long, Math.max(short * 1.15, long * .42)), far: long * 1.16};
      const m = el('canvas', {width: 60, height: 60}), y = m.getContext('2d', {willReadFrequently: true}); place(y, 60, view.near);
      const d = y.getImageData(0, 0, 60, 60).data; mask = [];
      for (let i = 0; i < 3600; i++) if (d[i * 4 + 3] > 120) { const X = (i % 60 + .5) / 60, Y = ((i / 60 | 0) + .5) / 60; if (Math.abs(X * 2 - 1) ** 4 + Math.abs(Y * 2 - 1) ** 4 < .42) mask.push([X, Y]); }
    };
    const place = (x, side, span) => { const k = side / span; x.drawImage(photo, side / 2 - view.cx * k, side / 2 - view.cy * k, photo.naturalWidth * k, photo.naturalHeight * k); };
    const R = .088;
    let raf = 0, last = 0, clock = 0, drawn = -1;
    const draw = now => {
      raf = 0; if (state.dead || !box.isConnected) return;
      const dt = Math.min(.05, (now - last) / 1000 || 0), side = Math.round(box.clientWidth * Math.min(2, devicePixelRatio)); last = now; clock += dt;
      if (!side) return next();
      if (size !== side) { size = under.width = under.height = side; over.width = over.height = side; drawn = -1; gl?.viewport(0, 0, side, side); }
      for (const h of holes) { const goal = R; h.v += ((goal - h.r) * 210 - h.v * 15) * dt; h.r = calm() ? goal : Math.max(0, h.r + h.v * dt); }
      state.zoom = calm() ? state.open : state.zoom + (state.open - state.zoom) * Math.min(1, dt * 3.2);
      if (Math.abs(state.zoom - drawn) > .0008) { ink.fillStyle = '#f3f3f2'; ink.fillRect(0, 0, side, side); place(ink, side, view.near + (view.far - view.near) * state.zoom); drawn = state.zoom; }
      const data = new Float32Array((HOLES + 1) * 3); holes.slice(0, HOLES).forEach((h, i) => data.set([h.x, h.y, h.r], i * 3));
      if (state.zoom > .001) data.set([holes[0]?.x ?? .5, holes[0]?.y ?? .5, state.zoom * 2.4], HOLES * 3);
      if (gl) { gl.uniform1f(at.side, side); gl.uniform1f(at.t, calm() ? 0 : clock); gl.uniform3fv(at.hole, data); gl.uniform3fv(at.warm, warm); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      else { flat.globalCompositeOperation = 'source-over'; const shine = flat.createLinearGradient(0, 0, side, side); shine.addColorStop(0, '#39424f'); shine.addColorStop(.45, '#171b21'); shine.addColorStop(1, '#3a2413'); flat.fillStyle = shine; flat.fillRect(0, 0, side, side); flat.globalCompositeOperation = 'destination-out'; for (let i = 0; i < data.length; i += 3) { flat.beginPath(); flat.arc(data[i] * side, data[i + 1] * side, data[i + 2] * side, 0, 7); flat.fill(); } }
      next();
    };
    const next = () => { if (!raf) raf = requestAnimationFrame(draw); };
    // The liquid carries a hole to the nearest part of the object that isn't open yet.
    const snap = (x, y) => {
      const free = mask.filter(([a, b]) => holes.every(h => Math.hypot(a - h.x, b - h.y) > R * 1.35)); let best = [x, y], far = 9;
      for (const m of free.length ? free : mask) { const d = Math.hypot(m[0] - x, m[1] - y); if (d < far) { far = d; best = m; } }
      return far < .02 ? [x, y] : best;
    };
    measure(); next();
    return {box, ring, add: (x, y, set) => { const p = set ? [x, y] : snap(x, y); holes.push({x: p[0], y: p[1], r: 0, v: 0}); return p.map(v => +v.toFixed(3)); }, anywhere: rnd => snap(.2 + rnd() * .6, .2 + rnd() * .6), reveal: () => { state.open = 1; }, stop: () => { state.dead = true; gl?.getExtension('WEBGL_lose_context')?.loseContext(); }};
  };

  // ---- one round ----
  let live;
  window.peek = s => {
    const p = s.peek, items = s.finds.items, warm = [1, 3, 5].map(i => parseInt(s.colors.ink.slice(i, i + 2), 16) / 255);
    const root = el('div', {className: 'round'});
    const start = async practice => {
      live?.stop(); const turn = start.turn = (start.turn || 0) + 1, n = today();
      let one = pick(items, n), seed = n;
      if (practice) { const soon = [0, 1, 2].map(i => pick(items, n + i)), open = items.filter(x => !soon.includes(x) && x !== start.was); one = open[Math.floor(Math.random() * open.length)]; seed = Math.floor(Math.random() * 1e6); start.was = one; }
      const saved = read(), game = !practice && saved.now?.n === n ? saved.now : {n, holes: [], wrong: [], end: ''};
      const save = () => { if (practice) return; const v = read(); v.now = game; if (game.end) (v.past ||= {})[n] = game.end === 'won' ? game.holes.length : 0; write(v); };
      const photo = new Image(); photo.src = one.image;
      try { await photo.decode(); } catch { root.replaceChildren(el('p', {className: 'body', textContent: p.broken})); return; }
      if (turn !== start.turn) return;
      const b = live = board(photo, warm), say = el('p', {className: 'say'}), dots = el('p', {className: 'dots'}), picks = el('div', {className: 'picks'}), after = el('div', {className: 'after', hidden: true});
      say.setAttribute('role', 'status'); b.box.setAttribute('role', 'application'); b.box.setAttribute('aria-label', p.board);
      const left = () => HOLES - game.holes.length;
      const buttons = choices(items, one, seed).map(x => el('button', {type: 'button', textContent: x.title, onclick: () => guess(x)}));
      picks.append(...buttons);
      const show = () => {
        dots.replaceChildren(...Array.from({length: HOLES}, (_, i) => el('i', {className: i < game.holes.length ? 'on' : ''}))); dots.setAttribute('aria-label', `${game.holes.length} of ${HOLES} holes open`); dots.setAttribute('role', 'img');
        buttons.forEach(q => { const out = game.wrong.includes(q.textContent); q.disabled = out || !!game.end || !game.holes.length; q.classList.toggle('out', out); q.classList.toggle('right', !!game.end && q.textContent === one.title); });
        say.textContent = game.end === 'won' ? (game.holes.length === 1 ? p.one : p.won.replace('#', game.holes.length)) : game.end ? p.lost.replace('#', one.title) : game.wrong.length ? p.wrong : !game.holes.length ? p.begin : left() ? p.more : p.last;
        b.box.classList.toggle('done', !!game.end || !left());
      };
      const poke = (x, y) => { if (game.end || !left()) return; game.holes.push(b.add(x, y)); save(); show(); };
      const guess = x => {
        if (game.end || !game.holes.length) return;
        if (x === one) game.end = 'won';
        else { game.wrong.push(x.title); if (game.wrong.length >= TRIES) game.end = 'lost'; else if (left()) game.holes.push(b.add(...b.anywhere(Math.random), true)); }
        save(); show(); if (game.end) finish();
      };
      const finish = () => {
        b.reveal();
        const past = Object.values(read().past || {}), wins = past.filter(Boolean), score = game.end === 'won' ? `${game.holes.length}/${HOLES}` : `X/${HOLES}`;
        const words = `Sacred Holes Peek #${n}: ${score}\n${'⚪'.repeat(game.holes.length)}${'⚫'.repeat(HOLES - game.holes.length)}${game.end === 'won' ? '' : ' ✕'}\nhttps://sacredholes.com/peek/`;
        const share = el('button', {type: 'button', className: 'main', textContent: p.share, onclick: () => window.shareText(words, share)});
        const again = el('button', {type: 'button', className: 'quiet', textContent: p.practice, onclick: () => { start(true); root.scrollIntoView({block: 'nearest'}); }});
        const wait = el('p', {className: 'body'});
        const tick = () => { if (!wait.isConnected && wait.dataset.on) return; wait.dataset.on = 1; const d = new Date(), m = Math.max(1, Math.ceil((new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d) / 6e4)); wait.textContent = today() !== n ? p.ready : p.next.replace('#', m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`); setTimeout(tick, 2e4); };
        after.replaceChildren(...(practice ? [] : [el('p', {className: 'tally'}, `${p.played} ${past.length}`, el('span', {textContent: `${p.solved} ${wins.length}`}), ...(wins.length ? [el('span', {textContent: `${p.best} ${Math.min(...wins)} ${Math.min(...wins) === 1 ? 'hole' : 'holes'}`})] : [])), wait]), el('div', {className: 'acts'}, ...(practice ? [] : [share]), again));
        after.hidden = false; if (!practice) tick();
      };
      const spot = e => { const r = b.box.getBoundingClientRect(); return [(e.clientX - r.x) / r.width, (e.clientY - r.y) / r.height]; };
      let aim = [.5, .5]; const move = () => { b.ring.style.left = aim[0] * 100 + '%'; b.ring.style.top = aim[1] * 100 + '%'; };
      b.box.addEventListener('pointermove', e => { aim = spot(e); move(); });
      b.box.addEventListener('click', e => poke(...spot(e)));
      b.box.addEventListener('keydown', e => {
        const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
        if (d) { aim = aim.map((v, i) => Math.max(.08, Math.min(.92, v + d[i] * .06))); move(); e.preventDefault(); }
        else if (e.key === 'Enter' || e.key === ' ') { poke(...aim); e.preventDefault(); }
      });
      root.replaceChildren(b.box, el('div', {className: 'panel'}, el('p', {className: 'number', textContent: practice ? p.warm : `${p.today} #${n}`}), say, dots, picks, after));
      b.box.firstChild.dataset.liquid = 'tile'; window.liquid.refresh();
      game.holes.forEach(h => b.add(...h, true)); show(); if (game.end) finish();
    };
    start(false);
    return root;
  };
})();
