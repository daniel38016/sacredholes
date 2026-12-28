// The swarm: cursors that rebuild the page as you scroll. It works on every element marked data-layer
// (see page.js). The page is complete without it, so ×, reduced motion or an error just leave a normal page.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const BLUE = '#1f7bff', RED = '#ff2b2b';
  const COLORS = ['#22d3ff', '#3b82ff', '#a259ff', '#ff5fc4', '#ff4545', '#2fdc6e', '#ffd21f', '#ff8a1f'];
  const LETTERS = ['B', 'R', 'M', 'G', 'L'];
  const DISMISSED = 'swarm-dismissed:' + location.pathname;
  const ARROW = new Path2D('M0 0L4.6 15.5L7.7 8.6L14.8 6.1Z');
  const PLUS = new Path2D('M-6.5 0H6.5M0-6.5V6.5');
  const BEAM = new Path2D('M-3.5-8Q0-8 0-5.5Q0-8 3.5-8M0-6V6M-3.5 8Q0 8 0 5.5Q0 8 3.5 8');
  const CHEVRON = new Path2D('M-4-4.5L2 0L-4 4.5');

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const ease = x => 1 - (1 - x) ** 3;
  const near = (a, b, t) => a + (b - a) * t;
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const recall = () => { try { return sessionStorage.getItem(DISMISSED); } catch { return null; } };
  const remember = on => { try { on ? sessionStorage.setItem(DISMISSED, '1') : sessionStorage.removeItem(DISMISSED); } catch {} };

  let run = null;

  function begin() {
    const settings = window.SITE.swarm || {};
    const canvas = make('canvas'), g = canvas.getContext('2d');
    const root = make('div', {id: 'swarm'}, canvas);
    root.setAttribute('aria-hidden', 'true');
    let W = 0, H = 0, frame = 0, last = 0, clock = 0, spent = 0, scroll = scrollY, sweepAt = 0, leaving = false, complete = false, touring = false;
    let speed = 1;

    // ---- layers ----
    const layers = [...document.querySelectorAll('[data-layer]')].map(el => ({
      el, kind: el.dataset.layer, fx: el.closest('[data-fx]')?.dataset.fx || '', state: 'wait', t: 0, p: 0, crew: []
    }));
    for (const l of layers) l.el.classList.add('sw-wait');
    let active = [];
    const built = () => layers.reduce((n, l) => n + (l.state === 'done'), 0);

    // Text boxes hug their words, not the full column.
    const box = l => {
      let r = l.el.getBoundingClientRect();
      if (l.kind === 'text') { const q = document.createRange(); q.selectNodeContents(l.el); r = q.getBoundingClientRect(); }
      const pad = l.kind === 'text' || l.kind === 'drag' ? 4 : 0;
      return {x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2};
    };
    const restore = l => {
      const {el} = l;
      if (l.words !== undefined && l.typed) el.textContent = l.words;
      l.typed = null;
      el.classList.remove('sw-wait');
      el.style.translate = el.style.clipPath = '';
    };
    const settle = l => {
      restore(l);
      l.state = 'done';
      for (const a of l.crew) a.job = null;
      l.crew = [];
    };

    // ---- cursors ----
    const phone = innerWidth < 760;
    const total = Math.round(clamp(+settings.agents || 44, 4, 120) * (phone ? .5 : 1));
    const outside = () => {
      const side = Math.floor(Math.random() * 4);
      return side === 0 ? [-40, rand(0, H)] : side === 1 ? [W + 40, rand(0, H)] : side === 2 ? [rand(0, W), -40] : [rand(0, W), H + 40];
    };
    const agents = Array.from({length: total}, (_, i) => ({
      i, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, color: COLORS[i % COLORS.length], shape: 'arrow', job: null, home: true,
      next: 0, pull: rand(70, 130), marks: [], since: 0
    }));
    // Spare cursors mostly crowd around whatever is being built.
    const wander = (a, wait = rand(.5, 1.7)) => {
      a.tx = rand(.03, .97) * W; a.ty = rand(.06, .92) * H; a.next = clock + wait;
      if (active.length && Math.random() < .7) {
        const b = box(pick(active));
        a.tx = clamp(rand(b.x - 70, b.x + b.w + 70), 0, W); a.ty = clamp(rand(b.y - 50, b.y + b.h + 50), 0, H);
      }
    };
    const perch = (a, b) => {
      const k = Math.random(), side = Math.floor(Math.random() * 4);
      a.tx = side < 2 ? b.x + b.w * k : b.x + (side === 2 ? 0 : b.w);
      a.ty = side < 2 ? b.y + (side ? b.h : 0) : b.y + b.h * k;
      a.next = clock + rand(.25, .6);
    };
    const fly = (a, dt) => {
      const rate = a.lead ? 260 : a.pull, drag = a.lead ? 24 : Math.sqrt(a.pull) * 1.25;
      a.vx += ((a.tx - a.x) * rate - a.vx * drag) * dt;
      a.vy += ((a.ty - a.y) * rate - a.vy * drag) * dt;
      const v = Math.hypot(a.vx, a.vy), top = 3200;
      if (v > top) { a.vx *= top / v; a.vy *= top / v; }
      a.x += a.vx * dt; a.y += a.vy * dt;
      a.since += Math.min(v, top) * dt;
      if (a.since > 9) {
        a.since = 0;
        a.marks.push({x: a.x, y: a.y, at: clock, turn: Math.atan2(a.vy, a.vx), plus: a.shape === 'plus'});
        if (a.marks.length > 11) a.marks.shift();
      }
      while (a.marks.length && clock - a.marks[0].at > .34) a.marks.shift();
    };

    // ---- choosing work ----
    const effects = [];
    const startLayer = l => {
      const free = agents.filter(a => !a.job);
      if (!free.length) return false;
      const b = box(l), distance = a => Math.hypot(a.x - b.x, a.y - b.y);
      free.sort((a, c) => distance(a) - distance(c));
      const size = l.kind === 'image' ? 5 : l.kind === 'text' ? 3 : 2;
      const lead = free.splice(Math.floor(rand(0, Math.min(6, free.length))), 1)[0];
      const crew = [lead, ...free.slice(0, agents.length < 25 ? 1 : size - 1)];
      crew.forEach((a, i) => { a.job = l; a.lead = !i; a.home = false; a.next = 0; a.shape = i ? pick(['arrow', 'arrow', 'plus']) : 'plus'; });
      l.crew = crew; l.state = 'fly'; l.t = 0;
      l.red = l.kind === 'drag' && !!l.el.closest('.menu');
      const angle = rand(0, 6.28), far = rand(50, 120);
      l.from = [Math.cos(angle) * far, Math.sin(angle) * far * .7];
      active.push(l);
      return true;
    };
    const sweep = () => {
      const room = clamp(Math.round(agents.length / 3), 4, 16);
      let waiting = 0;
      for (const l of layers) {
        if (l.state !== 'wait') continue;
        const r = l.el.getBoundingClientRect();
        if (!r.width && !r.height) { settle(l); continue; }
        if (r.bottom < 0) { settle(l); continue; }
        if (r.top > H * .94) continue;
        if (active.length < room && startLayer(l)) continue;
        waiting++;
      }
      return waiting;
    };

    // ---- building one layer ----
    const caret = l => {
      const node = l.typed?.[0], n = node?.length || 0, b = box(l);
      if (!n) return {x: b.x + 4, y: b.y + 4, h: Math.min(b.h - 8, 40)};
      const q = document.createRange(); q.setStart(node, n - 1); q.setEnd(node, n);
      const rs = q.getClientRects(), r = rs[rs.length - 1];
      return r ? {x: r.right, y: r.top, h: r.height} : {x: b.x, y: b.y, h: 20};
    };
    const type = (l, p) => {
      if (!l.typed) {
        l.words = l.el.textContent;
        const rest = make('span', {className: 'sw-rest', textContent: l.words}), node = document.createTextNode('');
        l.el.replaceChildren(node, rest);
        l.typed = [node, rest];
        l.el.classList.remove('sw-wait');
      }
      const n = Math.round(l.words.length * p);
      if (l.typed[0].length !== n) { l.typed[0].data = l.words.slice(0, n); l.typed[1].textContent = l.words.slice(n); }
    };
    const flashWord = l => {
      const node = l.el.firstChild, words = [...l.words.matchAll(/\S{5,}/g)];
      if (node?.nodeType !== 3 || !words.length || Math.random() < .35) return;
      const at = Math.floor(rand(0, words.length)), first = words[at], end = words[Math.min(words.length - 1, at + 1)];
      const q = document.createRange(); q.setStart(node, first.index); q.setEnd(node, end.index + end[0].length);
      effects.push({type: 'words', range: q, t: 0, life: .55});
    };
    const finish = l => {
      settle(l);
      if (l.kind === 'text') flashWord(l);
      if (l.kind === 'line' && box(l).w > W * .9) effects.push({type: 'guide', el: l.el, t: 0, life: .9});
      const before = l.el.previousElementSibling;
      if ('measure' in l.el.dataset && before && 'measure' in before.dataset) effects.push({type: 'gap', a: before, b: l.el, t: 0, life: 1});
    };
    const work = (l, dt) => {
      l.t += dt;
      const lead = l.crew[0], b = box(l);
      if (b.y + b.h < -60) return settle(l);
      const lasts = {fly: .7, draw: l.kind === 'image' ? .5 : l.kind === 'line' ? .45 : .24,
        fill: l.kind === 'text' ? clamp(l.el.textContent.length / 95, .3, 1.25) : l.kind === 'image' ? .75 : l.kind === 'drag' ? .42 : .3, hold: .3}[l.state];
      l.p = clamp(l.t / lasts, 0, 1);
      if (l.state === 'fly') {
        [lead.tx, lead.ty] = [b.x, b.y];
        if (Math.hypot(lead.x - b.x, lead.y - b.y) < 14 || l.p === 1) {
          l.state = l.kind === 'drag' ? 'fill' : 'draw'; l.t = 0;
          lead.shape = l.kind === 'drag' ? 'arrow' : 'plus';
        }
      } else if (l.state === 'draw') {
        const k = ease(l.p);
        [lead.tx, lead.ty] = [b.x + b.w * k, b.y + b.h * k];
        if (l.p === 1) {
          l.t = 0; l.state = l.kind === 'line' ? 'hold' : 'fill';
          if (l.kind === 'line') l.el.classList.remove('sw-wait');
          lead.shape = l.kind === 'text' ? 'beam' : 'arrow';
        }
      } else if (l.state === 'fill') {
        if (l.kind === 'text') { type(l, l.p); const c = caret(l); l.caret = c; [lead.tx, lead.ty] = [c.x + 7, c.y + c.h * .75]; }
        else if (l.kind === 'drag') {
          const k = 1 - ease(l.p);
          l.el.classList.remove('sw-wait');
          l.el.style.translate = `${l.from[0] * k}px ${l.from[1] * k}px`;
          [lead.tx, lead.ty] = [b.x + b.w * .6, b.y + b.h * .6];
        } else {
          l.el.classList.remove('sw-wait');
          l.el.style.clipPath = `inset(0 0 ${(1 - ease(l.p)) * 100}% 0)`;
          [lead.tx, lead.ty] = [b.x + b.w, b.y + b.h];
        }
        if (l.p === 1) { restore(l); l.state = 'hold'; l.t = 0; lead.shape = 'arrow'; }
      } else if (l.p === 1) return finish(l);
      for (const a of l.crew.slice(1)) if (clock > a.next) perch(a, b);
    };

    // ---- drawing ----
    const FONT = '600 10px ui-monospace,Menlo,Consolas,monospace';
    const tag = (words, x, y, color = BLUE) => {
      g.font = FONT; const w = g.measureText(words).width + 9;
      g.fillStyle = color; g.fillRect(Math.round(x - w / 2), Math.round(y), w, 15);
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(words, x, y + 8);
    };
    const outline = (b, color, handles) => {
      g.strokeStyle = color; g.lineWidth = 1.5; g.strokeRect(b.x, b.y, b.w, b.h);
      if (!handles) return;
      g.fillStyle = '#fff'; g.lineWidth = 1;
      const xs = b.w > 160 ? [0, .5, 1] : [0, 1], ys = b.h > 160 ? [0, .5, 1] : [0, 1];
      for (const i of xs) for (const j of ys) {
        if (i === .5 && j === .5) continue;
        g.fillRect(b.x + b.w * i - 3, b.y + b.h * j - 3, 6, 6); g.strokeRect(b.x + b.w * i - 3, b.y + b.h * j - 3, 6, 6);
      }
    };
    const placeholder = (b, full, from) => {
      g.save(); g.beginPath(); g.rect(b.x, b.y + b.h * from, b.w, b.h * (1 - from)); g.clip();
      g.fillStyle = 'rgba(120,128,138,.5)'; g.fillRect(b.x, b.y, b.w, b.h);
      if (full.h > 120 && b.w > 60 && b.h > 60) {
        const x = b.x + b.w / 2 - 14, y = b.y + b.h / 2 - 11;
        g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.5; g.strokeRect(x, y, 28, 22);
        g.beginPath(); g.arc(x + 8, y + 7, 2.4, 0, 7); g.moveTo(x + 2, y + 20); g.lineTo(x + 11, y + 12); g.lineTo(x + 16, y + 16); g.lineTo(x + 21, y + 9); g.lineTo(x + 27, y + 16); g.stroke();
      }
      g.restore();
    };
    const ghosts = (l, b) => {
      const css = getComputedStyle(l.el), words = l.el.innerText.trim();
      g.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`; g.letterSpacing = css.letterSpacing;
      g.fillStyle = css.color; g.textAlign = 'left'; g.textBaseline = 'middle';
      const now = 1 - ease(l.p);
      for (let i = 1; i <= 4; i++) {
        const k = 1 - ease(clamp(l.p - i * .09, 0, 1));
        g.globalAlpha = .42 * (1 - i / 5) * Math.min(1, now * 5);
        g.fillText(words, b.x + 4 + l.from[0] * (k - now) + (parseFloat(css.paddingLeft) || 0), b.y + b.h / 2 + l.from[1] * (k - now));
      }
      g.globalAlpha = 1; g.letterSpacing = '0px';
    };
    const drawLayer = l => {
      if (l.state === 'fly') return;
      const full = box(l), k = l.state === 'draw' ? ease(l.p) : 1;
      const b = {x: full.x, y: full.y, w: full.w * k, h: full.h * k}, color = l.red ? RED : BLUE;
      g.globalAlpha = l.state === 'hold' ? 1 - Math.max(0, l.p - .6) * 2.2 : 1;
      if (l.kind === 'line') {
        g.strokeStyle = color; g.lineWidth = 1.5; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + b.w, b.y); g.stroke();
        g.fillStyle = '#fff'; g.fillRect(b.x - 3, b.y - 3, 6, 6); g.fillRect(b.x + b.w - 3, b.y - 3, 6, 6);
      } else {
        if ((l.kind === 'image' || l.kind === 'box') && l.state !== 'hold') placeholder(b, full, l.state === 'fill' ? ease(l.p) : 0);
        if (l.kind === 'image') {
          g.strokeStyle = BLUE; g.lineWidth = 1; g.setLineDash([2, 3]); g.beginPath();
          for (const x of [b.x, b.x + b.w]) { g.moveTo(x, 0); g.lineTo(x, H); }
          for (const y of [b.y, b.y + b.h]) { g.moveTo(0, y); g.lineTo(W, y); }
          g.stroke(); g.setLineDash([]);
        }
        if (l.kind === 'drag' && l.state === 'fill') ghosts(l, b);
        outline(b, color, true);
      }
      tag(`${Math.round(b.w)} × ${Math.round(l.kind === 'line' ? 1 : b.h)}`, b.x + b.w / 2, b.y + b.h + 6, color);
      if (l.kind === 'text' && l.state === 'fill' && l.caret) { g.fillStyle = '#fff'; g.fillRect(l.caret.x + 1, l.caret.y + 1, 2, l.caret.h - 2); }
      g.globalAlpha = 1;
    };
    const drawEffect = (e, dt) => {
      e.t += dt;
      const p = e.t / e.life, fade = Math.min(1, (1 - p) * 3);
      if (p >= 1) return false;
      g.globalAlpha = fade;
      if (e.type === 'words') {
        g.fillStyle = 'rgba(31,123,255,.5)';
        const covered = document.querySelector('.top').offsetHeight;
        for (const r of e.range.getClientRects()) if (r.top > covered) g.fillRect(r.left, r.top, r.width, r.height);
      } else if (e.type === 'guide') {
        const y = e.el.getBoundingClientRect().top;
        g.fillStyle = BLUE; g.fillRect(0, y - 1, W, 2);
      } else {
        const a = e.a.getBoundingClientRect(), b = e.b.getBoundingClientRect(), gap = b.left - a.right;
        if (gap > 0 && Math.abs(a.top - b.top) < 4) {
          g.strokeStyle = RED; g.lineWidth = 1.5;
          for (const r of [a, b]) g.strokeRect(r.left - 4, r.top - 3, r.width + 8, r.height + 6);
          const y = a.top + a.height / 2;
          g.beginPath(); g.moveTo(a.right + 4, y); g.lineTo(b.left - 4, y); g.stroke();
          tag(String(Math.round(gap)), a.right + gap / 2, y - 7, RED);
        }
      }
      g.globalAlpha = 1;
      return true;
    };
    // Rulers, margin line and crop marks fade in while a section that asks for them is being built.
    const scene = {ruler: 0, margin: 0, crop: 0};
    const cropped = document.querySelector('[data-fx~=crop]');
    const drawScene = dt => {
      for (const k in scene) scene[k] = clamp(scene[k] + (active.some(l => l.fx.split(' ').includes(k)) ? dt * 5 : -dt * 1.2), 0, 1);
      if (scene.margin) {
        const x = (document.querySelector('[data-fx~=margin] .eyebrow')?.getBoundingClientRect().left ?? 0) - 9;
        g.globalAlpha = scene.margin; g.fillStyle = RED; g.fillRect(x, 0, 2, H * ease(scene.margin));
      }
      if (scene.crop && cropped) {
        const r = cropped.getBoundingClientRect(), i = 18, n = 26, l = r.left + i, t = r.top + i, R = r.right - i, B = r.bottom - i;
        g.globalAlpha = scene.crop; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath();
        for (const [x, y, sx, sy] of [[l, t, 1, 1], [R, t, -1, 1], [l, B, 1, -1], [R, B, -1, -1]]) { g.moveTo(x + n * sx, y); g.lineTo(x, y); g.lineTo(x, y + n * sy); }
        g.stroke();
      }
      if (scene.ruler) {
        g.globalAlpha = scene.ruler; g.fillStyle = '#17191c'; g.fillRect(0, 0, W, 18);
        g.font = '9px ui-monospace,Menlo,Consolas,monospace'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillStyle = 'rgba(31,123,255,.75)';
        for (const l of active) if (l.kind === 'image' && l.state !== 'fly') { const b = box(l); g.fillRect(b.x, 0, b.w, 18); }
        g.fillStyle = '#aab1ba';
        for (let x = 0; x < W; x += 10) { const big = x % 100 === 0; g.fillRect(x, big ? 5 : 14, 1, big ? 13 : 4); if (big) g.fillText(String(x), x + 4, 3); }
      }
      g.globalAlpha = 1;
    };
    const glyph = (shape, x, y, color) => {
      g.save(); g.translate(x, y); g.lineJoin = g.lineCap = 'round';
      if (shape === 'arrow') { g.fillStyle = color; g.fill(ARROW); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.stroke(ARROW); }
      else { const path = shape === 'plus' ? PLUS : BEAM; g.strokeStyle = '#fff'; g.lineWidth = 3.6; g.stroke(path); g.strokeStyle = color; g.lineWidth = 1.8; g.stroke(path); }
      g.restore();
    };
    const drawAgents = () => {
      const trails = settings.trails ?? 1;
      if (trails) for (const a of agents) {
        g.strokeStyle = a.color; g.lineWidth = 2; g.lineCap = 'round';
        for (const m of a.marks) {
          g.globalAlpha = clamp((1 - (clock - m.at) / .34) * .8 * trails, 0, 1);
          g.save(); g.translate(m.x + 5, m.y + 6); if (m.plus) g.scale(.75, .75); else g.rotate(m.turn); g.stroke(m.plus ? PLUS : CHEVRON); g.restore();
        }
      }
      g.globalAlpha = 1;
      for (const a of agents) if (a.x > -30 && a.x < W + 30 && a.y > -30 && a.y < H + 30) glyph(a.shape, a.x, a.y, a.color);
    };

    // ---- the pill ----
    const status = make('span'), fill = make('i'), faces = make('span', {className: 'faces', hidden: true});
    LETTERS.forEach((x, i) => { const f = make('i', {textContent: x}); f.style.background = COLORS[(i * 2 + 3) % COLORS.length]; faces.append(f); });
    faces.setAttribute('aria-hidden', 'true');
    const button = (words, onclick, className = '') => make('button', {type: 'button', textContent: words, onclick, className});
    const tour = button('Tour', () => setTour(!touring));
    tour.title = 'Scroll through the page while it is rebuilt';
    const pace = button('1×', () => { speed = speed === 4 ? 1 : speed * 2; pace.textContent = speed + '×'; });
    pace.setAttribute('aria-label', 'Speed');
    const live = button('Go live', () => leave(), 'live'), again = button('Replay', () => start());
    live.hidden = again.hidden = true;
    const close = button('×', () => stop(true), 'x');
    close.setAttribute('aria-label', 'Close and show the finished page');
    const pill = make('div', {className: 'sw-pill'}, faces, status, make('span', {className: 'bar'}, fill), tour, pace, live, again, close);
    pill.setAttribute('role', 'group'); pill.setAttribute('aria-label', 'Page rebuild');
    const setTour = on => { touring = on; tourY = scrollY; tour.textContent = on ? 'Stop' : 'Tour'; };
    let tourY = 0, wrote = '';
    const report = () => {
      const n = built(), out = agents.filter(a => !a.home).length;
      let words;
      if (complete) words = `Rebuilt by ${total} agents in ${spent.toFixed(1)}s`;
      else if (clock < SCAN) words = 'Scanning page…';
      else words = innerWidth < 520 ? `${n} / ${layers.length} layers` : `${out} agents | ${n} / ${layers.length} layers`;
      if (words !== wrote) status.textContent = wrote = words;
      faces.hidden = complete || clock < SCAN;
      fill.style.transform = `scaleX(${n / layers.length})`;
      tour.hidden = pace.hidden = complete; live.hidden = again.hidden = !complete;
    };

    // ---- opening: blank page, one tile, cursors coming in ----
    const SCAN = 1.25;
    const brand = document.querySelector('.brand svg'), brandLayer = layers.find(l => l.el.contains(brand));
    const tile = brand?.cloneNode(true);
    if (tile) { tile.setAttribute('class', 'tile'); root.append(tile); }
    const opening = () => {
      if (!tile?.isConnected) return;
      const r = brand.getBoundingClientRect(), k = ease(clamp((clock - SCAN) / .5, 0, 1));
      const scale = near(1.5, r.width / tile.clientWidth || 1, k), half = tile.clientWidth * .75;
      tile.style.transform = `translate(${near(W / 2 - half, r.left, k)}px,${near(H / 2 - half, r.top, k)}px) scale(${scale})`;
      if (k === 1 && (!brandLayer || brandLayer.state === 'done')) tile.remove();
    };

    // ---- main loop ----
    const resize = () => {
      W = innerWidth; H = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const tick = now => {
      frame = requestAnimationFrame(tick);
      const real = Math.min(.05, (now - last) / 1000 || .016); last = now;
      const dt = real * speed * clamp(+settings.speed || 1, .25, 4);
      clock += dt;

      // Cursors belong to the page a little, so scrolling leaves them behind and they swarm back.
      const moved = scrollY - scroll; scroll = scrollY;
      if (moved) for (const a of agents) if (!a.home) { a.y = clamp(a.y - moved * .7, -60, H + 60); if (!a.job) a.next = Math.min(a.next, clock + rand(0, .4)); }

      let waiting = 0;
      if (clock > SCAN && !leaving) {
        if (clock > sweepAt) { waiting = sweep(); sweepAt = clock + .07; run.waiting = waiting; }
        waiting = run.waiting;
        const hurry = 1 + Math.min(1.5, waiting / 30);
        for (const l of active) work(l, dt * hurry);
        active = active.filter(l => l.state !== 'done');
        if (active.length) spent += real;
        if (!complete && built() === layers.length) { complete = true; setTour(false); }
      }
      if (touring && !leaving) {
        if (waiting + active.length < 9) tourY += 330 * dt;
        scrollTo({top: tourY, behavior: 'instant'});
        if (tourY > document.documentElement.scrollHeight - H + 40) setTour(false);
      }

      const busy = active.length || waiting || clock < SCAN + .3;
      agents.forEach((a, i) => {
        if (leaving) { if (!a.exit) { a.exit = true; a.job = null; a.lead = false; [a.tx, a.ty] = outside(); } }
        else if (!a.job) {
          a.lead = false;
          if (a.shape === 'beam') a.shape = 'arrow';
          if (busy && a.home && clock > i / total * .9) { a.home = false; [a.x, a.y] = outside(); wander(a); }
          else if (!busy && !a.home && i >= Math.max(6, total * .25) && clock > a.next) { a.home = true; [a.tx, a.ty] = outside(); }
          else if (!a.home && clock > a.next) wander(a, busy ? rand(.4, 1.2) : rand(1.2, 3.5));
        }
        for (let left = dt; left > 0; left -= .016) fly(a, Math.min(.016, left));
      });

      g.clearRect(0, 0, W, H);
      opening();
      drawScene(dt);
      for (const l of active) drawLayer(l);
      for (let i = effects.length; i--;) if (!drawEffect(effects[i], dt)) effects.splice(i, 1);
      drawAgents();
      report();
    };

    // Anyone who takes over the scroll, or tabs to something unbuilt, wins straight away.
    const takeOver = e => { if (touring && !pill.contains(e.target)) setTour(false); };
    const onKey = e => { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) takeOver(e); };
    const onFocus = e => { const l = layers.find(x => x.el === e.target); if (l && l.state !== 'done') { settle(l); active = active.filter(x => x !== l); } };
    const listen = way => {
      window[way]('resize', resize); window[way]('wheel', takeOver, {passive: true}); window[way]('touchmove', takeOver, {passive: true});
      window[way]('pointerdown', takeOver); window[way]('keydown', onKey); document[way]('focusin', onFocus);
    };
    const end = () => { cancelAnimationFrame(frame); listen('removeEventListener'); for (const l of layers) if (l.state !== 'done') settle(l); root.remove(); pill.remove(); };
    const leave = () => { leaving = true; remember(true); pill.classList.add('bye'); run.timer = setTimeout(() => stop(true), 900); };

    resize();
    for (const a of agents) { [a.x, a.y] = outside(); a.tx = a.x; a.ty = a.y; }
    listen('addEventListener');
    document.body.append(root, pill);
    if (document.activeElement && document.activeElement !== document.body) onFocus({target: document.activeElement});
    run = {end, waiting: 0, timer: 0};
    report();
    frame = requestAnimationFrame(tick);
  }

  const stop = keep => { if (!run) return; clearTimeout(run.timer); run.end(); run = null; if (keep) remember(true); };
  const start = () => { stop(false); remember(false); scrollTo({top: 0, behavior: 'instant'}); begin(); };
  // The edit panel redraws the page on every keystroke, so a redraw shows the finished page.
  window.swarm = {start, stop, refresh: () => stop(false)};

  const editing = new URLSearchParams(location.search).has('edit') || window.PREVIEW;
  if (window.SITE.swarm?.on && !editing && !recall()) begin();
})();
