// Real-time fluid behind the front page. Move the pointer and ink washes off the letters of the name.
(() => {
  const canvas = document.getElementById('fluid-canvas');
  const title = document.querySelector('h1');
  const gl = canvas.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'low-power'});
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return canvas.remove();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Colors from settings.js, squared so the inks stay rich where they pile up.
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const ink = name => rgb(window.SITE.colors[name]).map(c => c * c);
  const dial = name => +window.SITE.fluid[name];
  const times = (c, n) => c.map(x => x * n);

  const VS = `#version 300 es
  in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0,1); }`;
  const HEAD = `#version 300 es
  precision highp float; in vec2 v; out vec4 o; uniform vec2 px;
  uniform sampler2D a, b;`;
  const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = body => {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, HEAD + body));
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n);
    }
    return {p, u};
  };

  // a = field to move, b = velocity in screen heights per second
  const advect = program(`uniform float dt, fade, ratio;
    void main(){ vec2 c = v - dt*texture(b,v).xy/vec2(ratio,1.); o = texture(a,c)/(1.+fade*dt); }`);
  const splat = program(`uniform vec2 at; uniform vec3 add; uniform float r, ratio;
    void main(){ vec2 d = (v-at)*vec2(ratio,1.); o = vec4(texture(a,v).xyz + add*exp(-dot(d,d)/r), 1.); }`);
  const curl = program(`void main(){
    o = vec4(texture(a,v+vec2(px.x,0.)).y - texture(a,v-vec2(px.x,0.)).y
           - texture(a,v+vec2(0.,px.y)).x + texture(a,v-vec2(0.,px.y)).x); }`);
  const swirl = program(`uniform float dt, amount;
    void main(){
      float l=abs(texture(b,v-vec2(px.x,0.)).x), r=abs(texture(b,v+vec2(px.x,0.)).x);
      float d=abs(texture(b,v-vec2(0.,px.y)).x), t=abs(texture(b,v+vec2(0.,px.y)).x);
      vec2 f = vec2(t-d, l-r); f *= amount*texture(b,v).x/(length(f)+1e-4);
      o = vec4(clamp(texture(a,v).xy + f*dt, -3., 3.),0.,1.); }`);
  const diverge = program(`void main(){
    float l=texture(a,v-vec2(px.x,0.)).x, r=texture(a,v+vec2(px.x,0.)).x;
    float d=texture(a,v-vec2(0.,px.y)).y, t=texture(a,v+vec2(0.,px.y)).y; vec2 c=texture(a,v).xy;
    if(v.x<px.x) l=-c.x; if(v.x>1.-px.x) r=-c.x; if(v.y<px.y) d=-c.y; if(v.y>1.-px.y) t=-c.y;
    o = vec4(.5*(r-l+t-d)); }`);
  const pressure = program(`void main(){
    o = vec4((texture(a,v-vec2(px.x,0.)).x+texture(a,v+vec2(px.x,0.)).x
      +texture(a,v-vec2(0.,px.y)).x+texture(a,v+vec2(0.,px.y)).x-texture(b,v).x)*.25); }`);
  const project = program(`void main(){
    vec2 g = vec2(texture(b,v+vec2(px.x,0.)).x-texture(b,v-vec2(px.x,0.)).x,
                  texture(b,v+vec2(0.,px.y)).x-texture(b,v-vec2(0.,px.y)).x);
    o = vec4(texture(a,v).xy-.5*g,0.,1.); }`);
  // b = the name, drawn as a mask; ink seeps out of it
  const seep = program(`uniform float dt, w; uniform vec3 one, two;
    void main(){ vec3 ink = mix(one, two, smoothstep(.05,.75,v.x+.12*sin(w+v.y*7.)));
      o = vec4(texture(a,v).rgb + ink*texture(b,v).r*dt, 1.); }`);
  const show = program(`uniform vec3 back; void main(){
    vec3 d = texture(a,v).rgb, e = 1.-exp(-d*1.15); float m = max(e.r,max(e.g,e.b));
    vec3 c = mix(back, e/max(m,1e-4), .74*m);
    float n = fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
    o = vec4(c+(n-.5)/255.,1.); }`);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = () => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  };
  const target = (w, h) => {
    const t = texture();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return {t, f, w, h};
  };
  const pair = (w, h) => ({a: target(w, h), b: target(w, h), swap() { [this.a, this.b] = [this.b, this.a]; }});
  const drop = f => { gl.deleteTexture(f.t); gl.deleteFramebuffer(f.f); };

  let vel, dye, prs, div, crl, mask, ratio, W = 0, H = 0;
  const run = (prog, out, a, b, uniforms = {}) => {
    gl.useProgram(prog.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.f : null);
    gl.viewport(0, 0, out ? out.w : canvas.width, out ? out.h : canvas.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a); gl.uniform1i(prog.u.a, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b || a); gl.uniform1i(prog.u.b, 1);
    if (prog.u.px) gl.uniform2f(prog.u.px, 1 / vel.a.w, 1 / vel.a.h);
    for (const k in uniforms) {
      const x = uniforms[k];
      Array.isArray(x) ? gl['uniform' + x.length + 'fv'](prog.u[k], x) : gl.uniform1f(prog.u[k], x);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Draw the headline's words exactly where the page put them.
  const drawMask = () => {
    const c = document.createElement('canvas'), s = Math.min(1, 1024 / innerWidth);
    c.width = Math.round(innerWidth * s); c.height = Math.round(innerHeight * s);
    const g = c.getContext('2d'), css = getComputedStyle(title);
    g.scale(s, s); g.fillStyle = '#fff'; g.textBaseline = 'middle';
    g.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    g.letterSpacing = css.letterSpacing;
    for (const word of title.querySelectorAll('span')) {
      const r = word.getBoundingClientRect();
      g.fillText(word.textContent, r.left, r.top + r.height / 2);
    }
    mask ||= texture();
    gl.bindTexture(gl.TEXTURE_2D, mask);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  };
  const resize = () => {
    if (innerWidth === W && innerHeight === H) return;
    W = innerWidth; H = innerHeight; ratio = W / H;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const size = n => ratio > 1 ? [Math.round(n * ratio), n] : [n, Math.round(n / ratio)];
    if (vel) [vel.a, vel.b, dye.a, dye.b, prs.a, prs.b, div, crl].forEach(drop);
    vel = pair(...size(128)); prs = pair(...size(128)); div = target(...size(128)); crl = target(...size(128));
    dye = pair(...size(512));
    drawMask();
  };

  const push = (x, y, dx, dy, r = .004) => { run(splat, vel.b, vel.a.t, null, {at: [x, y], add: [dx, dy, 0], r, ratio}); vel.swap(); };
  const tint = (x, y, rgb, r = .003) => { run(splat, dye.b, dye.a.t, null, {at: [x, y], add: rgb, r, ratio}); dye.swap(); };

  let clock = 0;
  const step = dt => {
    clock += dt;
    // a slow current, so the page is alive before anyone touches it
    const x = .5 + .42 * Math.sin(clock * .31), y = .56 + .3 * Math.sin(clock * .47 + 1);
    const go = .9 * dt * dial('current');
    push(x, y, Math.cos(clock * .31) * go, Math.cos(clock * .47 + 1) * go, .02);
    tint(x, y, times(ink('water'), 1.35 * dt * dial('current')), .012);

    run(curl, crl, vel.a.t);
    run(swirl, vel.b, vel.a.t, crl.t, {dt, amount: 5 * dial('swirl')}); vel.swap();
    run(diverge, div, vel.a.t);
    for (let i = 0; i < 18; i++) { run(pressure, prs.b, prs.a.t, div.t); prs.swap(); }
    run(project, vel.b, vel.a.t, prs.a.t); vel.swap();
    run(advect, vel.b, vel.a.t, vel.a.t, {dt, fade: .45, ratio}); vel.swap();
    run(seep, dye.b, dye.a.t, mask, {dt: dt * .8 * dial('ink'), w: clock * .4, one: ink('ink'), two: ink('ink2')}); dye.swap();
    run(advect, dye.b, dye.a.t, vel.a.t, {dt, fade: .55 / Math.max(.15, dial('linger')), ratio}); dye.swap();
  };
  const draw = () => run(show, null, dye.a.t, null, {back: rgb(window.SITE.colors.background)});

  let last = null;
  addEventListener('pointermove', e => {
    if (still) return;
    const x = e.clientX / W, y = 1 - e.clientY / H, now = performance.now();
    if (last && now - last.now < 120) {
      const dx = (x - last.x) * ratio, dy = y - last.y, far = Math.min(1, Math.hypot(dx, dy) * 14);
      const f = 9 * dial('touch');
      push(x, y, dx * f, dy * f);
      tint(x, y, times(ink('water'), .22 * far * dial('touch')));
    }
    last = {x, y, now};
  }, {passive: true});
  addEventListener('pointerdown', e => {
    if (still) return;
    const x = e.clientX / W, y = 1 - e.clientY / H;
    for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; push(x + Math.cos(t) * .03 / ratio, y + Math.sin(t) * .03, Math.cos(t) * .8, Math.sin(t) * .8, .002); }
  }, {passive: true});

  // Used by page.js: ink pours out of a button, and the drawing follows edits to the name.
  window.fluid = {
    burst(box, power) {
      if (still || !vel) return;
      const n = 7;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1), x = (box.left + box.width * k) / W, side = i % 2 ? 1 : -1;
        const y = 1 - (box.top + box.height * (side > 0 ? 0 : 1)) / H;
        push(x, y, (k - .5) * 1.1 * power, side * .5 * power, .0015);
        tint(x, y, times(ink(i % 2 ? 'ink' : 'ink2'), .55 * power), .0012);
      }
    },
    refresh() { if (vel) { drawMask(); if (still) settle(); } }
  };

  const settle = () => { for (let i = 0; i < 150; i++) step(1 / 60); draw(); };
  document.fonts.load(`700 100px "Merrow Sans"`).finally(() => {
    resize(); settle(); canvas.classList.add('on');
    addEventListener('resize', () => { const w = W, h = H; resize(); if (still && (w !== W || h !== H)) settle(); });
    if (still) return;
    let t = performance.now();
    const loop = now => { step(Math.min(.033, Math.max(.001, (now - t) / 1000))); t = now; draw(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
})();
