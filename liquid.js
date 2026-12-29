// The liquid: one dark surface behind every page. Holes in it stretch toward each other, follow the pointer and open where you tap.
// [data-hole]    this element sits in a hole, so the surface forms a lip around it.
// [data-liquid]  "circle" or "tile": this element's own edge ripples when it is touched or scrolled.
// drop(box, el)  the marker behind the open tab. Its front edge runs ahead and its back edge catches up.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flow = () => window.SITE.motion?.flow ?? 1;
  const pointer = {x: 0, y: 0, vx: 0, vy: 0, on: false};
  let scrolled = 0, lastScroll = scrollY;

  // ---- edges that ripple ----
  const N = 44, skins = new Map();
  const shape = s => {
    const {offsetWidth: w, offsetHeight: h} = s.el, inset = Math.min(w, h) * .035, power = s.el.dataset.liquid === 'tile' ? 6 : 2;
    s.w = w; s.h = h;
    s.base = Array.from({length: N}, (_, i) => {
      const a = i / N * Math.PI * 2, c = Math.cos(a), d = Math.sin(a), bend = v => Math.sign(v) * Math.abs(v) ** (2 / power);
      const nx = Math.sign(c) * Math.abs(c) ** (2 - 2 / power), ny = Math.sign(d) * Math.abs(d) ** (2 - 2 / power), n = Math.hypot(nx, ny) || 1;
      return {x: w / 2 + bend(c) * (w / 2 - inset), y: h / 2 + bend(d) * (h / 2 - inset), nx: nx / n, ny: ny / n};
    });
    s.limit = inset; edge(s);
  };
  const edge = s => {
    if (!s.w) return;
    const at = i => { const b = s.base[(i + N) % N], u = Math.max(-s.limit * 4, Math.min(s.limit, s.u[(i + N) % N])); return [b.x + b.nx * u, b.y + b.ny * u]; };
    let path = '';
    for (let i = 0; i < N; i++) {
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], f = v => v.toFixed(1);
      if (!i) path = `M${f(b[0])} ${f(b[1])}`;
      path += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    s.el.style.clipPath = `path("${path}Z")`;
  };
  const poke = (s, x, y, px, py, reach = .34) => {
    const size = Math.min(s.w, s.h), wide = (size * reach) ** 2;
    s.base.forEach((b, i) => { s.v[i] += (b.nx * px + b.ny * py) * Math.exp(-((b.x - x) ** 2 + (b.y - y) ** 2) / wide) * flow(); });
    s.awake = true;
  };
  const ripple = (s, dt) => {
    let energy = 0;
    const pull = s.u.map((u, i) => (s.u[(i + 1) % N] + s.u[(i + N - 1) % N] - 2 * u) * 900 - u * 95);
    for (let i = 0; i < N; i++) {
      s.v[i] = (s.v[i] + pull[i] * dt) * Math.exp(-3.4 * dt); s.u[i] += s.v[i] * dt;
      energy += Math.abs(s.v[i]) + Math.abs(s.u[i]) * 8;
    }
    s.awake = energy > N * .6;
    if (!s.awake) { s.u.fill(0); s.v.fill(0); }
  };
  const sized = new ResizeObserver(list => { for (const e of list) { const s = skins.get(e.target); if (s) shape(s); } });
  const seen = new IntersectionObserver(list => { for (const e of list) { const s = skins.get(e.target); if (s) s.seen = e.isIntersecting; } });

  // ---- the marker behind the open tab ----
  const drops = new Map();
  const drop = (mark, to, from) => {
    if (!to?.offsetWidth) { mark.hidden = true; drops.delete(mark); return; }
    mark.hidden = false;
    const goal = {l: to.offsetLeft, r: to.offsetLeft + to.offsetWidth, y: to.offsetTop, h: to.offsetHeight};
    let d = drops.get(mark);
    if (!d) drops.set(mark, d = {l: from?.l ?? goal.l, r: from?.r ?? goal.r, vl: 0, vr: 0});
    d.goal = goal; if (still) { d.l = goal.l; d.r = goal.r; }
    d.moving = true; lay(mark, d);
  };
  const lay = (mark, d) => {
    const w = d.r - d.l, thin = Math.max(.62, Math.min(1, (d.goal.r - d.goal.l) / Math.max(w, 1)));
    Object.assign(mark.style, {width: Math.max(8, w) + 'px', height: d.goal.h * thin + 'px', transform: `translate(${d.l}px,${d.goal.y + d.goal.h * (1 - thin) / 2}px)`});
  };
  const run = (mark, d, dt) => {
    const right = d.goal.l + d.goal.r > d.l + d.r, fast = [260, 27], slow = [105, 18];
    const [kl, cl] = right ? slow : fast, [kr, cr] = right ? fast : slow;
    d.vl += ((d.goal.l - d.l) * kl - d.vl * cl) * dt; d.vr += ((d.goal.r - d.r) * kr - d.vr * cr) * dt;
    d.l += d.vl * dt; d.r += d.vr * dt;
    if (Math.abs(d.goal.l - d.l) + Math.abs(d.goal.r - d.r) < .3 && Math.abs(d.vl) + Math.abs(d.vr) < 4) { d.l = d.goal.l; d.r = d.goal.r; d.moving = false; }
    lay(mark, d);
  };

  // ---- the surface ----
  const MAX = 14, canvas = document.createElement('canvas');
  canvas.id = 'liquid'; canvas.setAttribute('aria-hidden', 'true');
  const gl = window.SITE.motion?.liquid === false ? null : canvas.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'low-power'});
  let program, at = {}, quality = .6, slow = 0, clock = 0;
  const FS = `#version 300 es
  precision highp float; out vec4 o;
  uniform vec2 size; uniform float t, scale; uniform vec3 hole[${MAX}]; uniform vec3 back, warm, light;
  float wave(vec2 p){ return sin(p.x+sin(p.y*1.3+t*.21))*sin(p.y*.9-t*.17+sin(p.x*.7)); }
  void main(){
    vec2 p = vec2(gl_FragCoord.x, size.y*scale-gl_FragCoord.y)/scale;
    vec2 q = p + 9.*vec2(wave(p*.011), wave(p.yx*.012+4.));
    float f = 0.; vec2 g = vec2(0.);
    for (int i=0;i<${MAX};i++){ vec3 h = hole[i]; if (h.z < 1.) continue;
      vec2 d = q-h.xy; float k = h.z*h.z, m = dot(d,d)+1.; f += k*k/(m*m); g -= 4.*k*k*d/(m*m*m); }
    float slope = length(g), away = (f-1.)/max(slope,1e-5);            // about how many pixels inside the rim
    vec2 n = g/max(slope,1e-6);
    float lit = dot(n, normalize(vec2(.55,.83)));
    float inside = smoothstep(-.8,.8,away);
    // Outside: a black skin that swells into a lip before each hole.
    float swell = exp(-max(-away,0.)/15.);
    vec3 c = back + light*.012*(wave(p*.006)+1.);
    c += light*(.16*swell*max(-lit,0.) + .5*pow(max(-lit,0.),7.)*exp(-pow((away+6.)/3.2,2.)));
    c *= 1.-.55*swell*max(lit,0.);
    // Inside: a wall in shadow, then embers far below that slide against the surface.
    float down = max(0.,1.-pow(max(f,1.),-.25))*60., near = exp(-down/9.);   // how far in from the rim, 60 at the middle
    float a = wave(p*.013+n*.4*near), b = wave(p.yx*.021-a*.9+7.);
    float ember = smoothstep(-.5,1.,a*.6+b*.5);
    vec3 deep = mix(back*.3, warm*.5, ember*ember) + vec3(.02,.09,.24)*smoothstep(.1,.9,-a);
    deep *= smoothstep(0.,30.,down)*.85+.15;
    deep += warm*.8*near*max(lit,0.);
    o = vec4(mix(c,deep,inside),1.);
  }`;
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const setup = () => {
    program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p,0,1); }'], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); return false; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    for (const k of ['size', 't', 'scale', 'hole', 'back', 'warm', 'light']) at[k] = gl.getUniformLocation(program, k);
    return true;
  };
  // Three drops chase the pointer, each a little lazier than the last.
  const tail = [[150, 17, 30], [62, 11, 23], [30, 8, 16]].map(([pull, drag, r]) => ({x: innerWidth * .8, y: innerHeight * .3, vx: 0, vy: 0, r: 0, full: r, pull, drag}));
  const strays = [[1, .34, 44, 0], [-.005, .93, 46, 2], [1, .8, 30, 4]];
  const taps = [];
  let anchors = [];
  const holes = () => {
    const list = anchors.map(el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, el.offsetWidth * .49]; })
      .filter(([, y, r]) => y > -r * 1.5 && y < innerHeight + r * 1.5);
    strays.forEach(([x, y, r, phase]) => list.push([innerWidth * x + Math.sin(clock * .13 + phase) * 40, innerHeight * y + Math.cos(clock * .11 + phase) * 46, r * Math.min(1, innerWidth / 1100)]));
    for (const d of tail) list.push([d.x, d.y, d.r]);
    for (const d of taps) list.push([d.x, d.y, d.r]);
    return list.slice(0, MAX);
  };
  const paint = () => {
    if (!program) return;
    const W = Math.round(innerWidth * quality), H = Math.round(innerHeight * quality), data = new Float32Array(MAX * 3), c = window.SITE.colors;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); }
    holes().forEach((h, i) => data.set(h, i * 3));
    gl.uniform2f(at.size, innerWidth, H / quality); gl.uniform1f(at.t, clock); gl.uniform1f(at.scale, quality); gl.uniform3fv(at.hole, data);
    gl.uniform3fv(at.back, rgb(c.background)); gl.uniform3fv(at.warm, rgb(c.ink)); gl.uniform3fv(at.light, rgb(c.text));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // ---- one loop for all of it ----
  let last = 0, painted = 0;
  const step = dt => {
    clock += dt * flow();
    let [x, y] = [pointer.x, pointer.y];
    for (const d of tail) {
      d.vx += ((x - d.x) * d.pull - d.vx * d.drag) * dt; d.vy += ((y - d.y) * d.pull - d.vy * d.drag) * dt;
      d.x += d.vx * dt; d.y += d.vy * dt; d.r += ((pointer.on ? d.full : 0) - d.r) * Math.min(1, dt * 5);
      x = d.x; y = d.y;
    }
    for (const d of taps) { d.age += dt; d.r = 74 * Math.sin(Math.min(1, d.age / .9) ** .55 * Math.PI) * flow(); }
    while (taps[0]?.age > .9) taps.shift();
    for (const s of skins.values()) if (s.awake && s.seen) ripple(s, dt);
    for (const [mark, d] of drops) if (d.moving) run(mark, d, dt);
  };
  const loop = now => {
    requestAnimationFrame(loop);
    const gap = Math.min(50, now - last); last = now;
    const moved = scrollY - lastScroll; lastScroll = scrollY;
    if (moved) for (const s of skins.values()) if (s.seen) poke(s, s.w / 2, moved > 0 ? s.h : 0, 0, -Math.max(-60, Math.min(60, moved)) * .9, .6);
    const awake = [...skins.values()].filter(s => s.awake && s.seen);
    for (let left = gap / 1000; left > 0; left -= 1 / 120) step(Math.min(left, 1 / 120));
    awake.forEach(edge);
    if (now - painted > 24) {
      const wait = now - painted; painted = now;
      slow = wait > 45 && wait < 400 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 14 && quality > .22) { quality *= .75; slow = 0; }
      paint();
    }
  };

  const refresh = () => {
    sized.disconnect(); seen.disconnect(); skins.clear();
    anchors = [...document.querySelectorAll('[data-hole]')];
    for (const el of document.querySelectorAll('[data-liquid]')) {
      const s = {el, u: Array(N).fill(0), v: Array(N).fill(0), seen: false, awake: false, w: 0};
      skins.set(el, s); shape(s); sized.observe(el); seen.observe(el);
      if (still) continue;
      const spot = e => { const r = el.getBoundingClientRect(); return [(e.clientX - r.x) * s.w / r.width, (e.clientY - r.y) * s.h / r.height]; };
      const host = el.closest('a,button') || el;
      host.onpointerenter = e => poke(s, ...spot(e), Math.sign(e.movementX) * 130, Math.sign(e.movementY) * 130);
      host.onpointermove = e => poke(s, ...spot(e), Math.max(-40, Math.min(40, e.movementX)) * 3.2, Math.max(-40, Math.min(40, e.movementY)) * 3.2);
      host.onpointerdown = e => { const [x, y] = spot(e); s.base.forEach((b, i) => { s.v[i] -= 190 * Math.exp(-Math.hypot(b.x - x, b.y - y) / (s.w * .5)) * flow(); }); s.awake = true; };
    }
    if (still) paint();
  };
  window.liquid = {refresh, drop};

  if (gl && setup()) document.body.prepend(canvas);
  if (still) { addEventListener('scroll', paint, {passive: true}); addEventListener('resize', paint); return; }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!pointer.on) for (const d of tail) if (d.r < 1) { d.x = e.clientX; d.y = e.clientY; }
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true;
  }, {passive: true});
  document.documentElement.addEventListener('pointerleave', () => { pointer.on = false; });
  addEventListener('pointerdown', e => { taps.push({x: e.clientX, y: e.clientY, r: 0, age: 0}); if (taps.length > 3) taps.shift(); });
  requestAnimationFrame(now => { last = painted = now; loop(now); });
})();
