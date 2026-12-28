// Small animated drawings for the front page: <canvas data-figure="dna|pulse|cell">.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BLUE = '#3f8cff', PALE = '#9fd0ff', GOLD = '#ffb02e', RED = '#ff5a52';
  const TAU = Math.PI * 2;

  const dna = (g, w, h, t) => {
    const mid = h / 2, tall = h * .36, wave = Math.max(120, h * 1.35), gap = 11;
    const at = x => x / wave * TAU + t * .9;
    for (let x = gap / 2; x < w; x += gap) {
      const a = at(x), y = Math.sin(a) * tall, i = Math.round(x / gap);
      g.globalAlpha = .35 + .5 * Math.abs(Math.sin(a)); g.lineWidth = 2;
      g.strokeStyle = i % 2 ? GOLD : PALE; g.beginPath(); g.moveTo(x, mid + y); g.lineTo(x, mid); g.stroke();
      g.strokeStyle = i % 2 ? PALE : GOLD; g.beginPath(); g.moveTo(x, mid); g.lineTo(x, mid - y); g.stroke();
    }
    // Short pieces, so the strand nearer to you is brighter and thicker and passes in front.
    const pieces = [];
    for (let x = 0; x < w; x += 4) for (const side of [0, Math.PI]) pieces.push({x, side, z: Math.cos(at(x) + side)});
    pieces.sort((a, b) => a.z - b.z);
    g.strokeStyle = BLUE;
    for (const {x, side, z} of pieces) {
      g.globalAlpha = .5 + .25 * (z + 1); g.lineWidth = 3 + 1.4 * z;
      g.beginPath(); g.moveTo(x, mid + Math.sin(at(x) + side) * tall); g.lineTo(x + 4.5, mid + Math.sin(at(x + 4.5) + side) * tall); g.stroke();
    }
  };

  const bump = (x, c, s) => Math.exp(-(((x - c) / s) ** 2));
  const beat = x => .13 * bump(x, .2, .035) - .12 * bump(x, .335, .012) + bump(x, .37, .014) - .27 * bump(x, .405, .014) + .24 * bump(x, .62, .055);
  const pulse = (g, w, h, t) => {
    const base = h * .66, tall = h * .54, wide = 170, head = still ? w : (t * 75) % (w + 60);
    g.globalAlpha = .13; g.strokeStyle = PALE; g.lineWidth = 1; g.beginPath();
    for (let x = .5; x < w; x += 17) { g.moveTo(x, 0); g.lineTo(x, h); }
    for (let y = .5; y < h; y += 17) { g.moveTo(0, y); g.lineTo(w, y); }
    g.stroke();
    const y = x => base - tall * beat((x / wide) % 1);
    g.strokeStyle = RED; g.lineWidth = 2.25;
    for (let x = 0; x < w; x += 2) {
      const behind = (head - x + w + 60) % (w + 60);
      g.globalAlpha = still ? .9 : Math.max(0, 1 - behind / (w + 30)) * .85 + .12;
      g.beginPath(); g.moveTo(x, y(x)); g.lineTo(x + 2.3, y(x + 2.3)); g.stroke();
    }
    if (still || head > w) return;
    g.fillStyle = '#fff'; g.globalAlpha = 1; g.beginPath(); g.arc(head, y(head), 3, 0, TAU); g.fill();
  };

  // The outline is a Cassini oval, which pinches in the middle like a cell dividing in two.
  const cell = (g, w, h, t) => {
    const p = .5 - .5 * Math.cos(t * .5 + 1.9), size = h * .42, a = size * 1.02 * p, b = Math.max(size * (1 - .06 * p), a * 1.012);
    g.translate(w / 2, h / 2); g.rotate(-.12);
    const edge = k => {
      g.beginPath();
      for (let i = 0; i <= 120; i++) {
        const q = i / 120 * TAU, r = Math.sqrt(a * a * Math.cos(2 * q) + Math.sqrt(Math.max(0, b ** 4 - a ** 4 * Math.sin(2 * q) ** 2))) * k;
        g.lineTo(Math.cos(q) * r, Math.sin(q) * r);
      }
      g.closePath();
    };
    edge(1); g.globalAlpha = .14; g.fillStyle = BLUE; g.fill(); g.globalAlpha = .95; g.strokeStyle = BLUE; g.lineWidth = 2.5; g.stroke();
    edge(.9); g.globalAlpha = .3; g.strokeStyle = PALE; g.lineWidth = 1; g.stroke();
    const apart = a * .92;
    g.globalAlpha = .4 * p; g.strokeStyle = PALE;
    for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(-apart, 0); g.quadraticCurveTo(0, i * size * .13 * (1 - p * .7), apart, 0); g.stroke(); }
    g.lineWidth = 3.5;
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
      const y = (i - 2.5) * size * .17, x = side * (apart + size * .07 - Math.abs(i - 2.5) * size * .035 * p), lean = Math.sin(i * 2.4 + t * .6) * 2;
      g.globalAlpha = .95; g.strokeStyle = i % 2 ? GOLD : RED;
      g.beginPath(); g.moveTo(x - side * 5, y - 4 + lean); g.quadraticCurveTo(x + side * 4, y, x - side * 5, y + 4 - lean); g.stroke();
    }
  };

  const kinds = {dna, pulse, cell};
  let list = [], clock = 3, last = 0, running = false;
  const paint = f => {
    const w = f.canvas.clientWidth, h = f.canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (!w || !h) return;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (f.canvas.width !== W || f.canvas.height !== H) { f.canvas.width = W; f.canvas.height = H; }
    f.g.setTransform(dpr, 0, 0, dpr, 0, 0); f.g.clearRect(0, 0, w, h);
    f.g.save(); f.g.lineCap = f.g.lineJoin = 'round'; f.draw(f.g, w, h, clock); f.g.restore();
  };
  const loop = now => {
    const seen = list.filter(f => f.visible);
    if (!seen.length) { running = false; return; }
    requestAnimationFrame(loop);
    if (now - last < 30) return;
    clock += Math.min(.05, (now - last) / 1000) * (window.SITE.swarm?.crest ?? 1);
    last = now;
    seen.forEach(paint);
  };
  const seen = new IntersectionObserver(entries => {
    for (const e of entries) { const f = list.find(x => x.canvas === e.target); if (f) f.visible = e.isIntersecting; }
    if (!still && !running && list.some(f => f.visible)) { running = true; requestAnimationFrame(loop); }
  });
  const sized = new ResizeObserver(entries => { for (const e of entries) { const f = list.find(x => x.canvas === e.target); if (f) paint(f); } });
  const refresh = () => {
    seen.disconnect(); sized.disconnect();
    list = [...document.querySelectorAll('[data-figure]')].filter(c => Object.hasOwn(kinds, c.dataset.figure))
      .map(canvas => ({canvas, g: canvas.getContext('2d'), draw: kinds[canvas.dataset.figure], visible: false}));
    for (const f of list) { seen.observe(f.canvas); sized.observe(f.canvas); }
  };
  window.figures = {refresh};
  refresh();
})();
