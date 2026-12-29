// The 3D crest in the hero: a glossy blue DNA double helix in orbit rings, with glowing orbs. Drawn by one WebGL2 shader.
(() => {
  const canvas = document.getElementById('crest');
  if (!canvas) return;
  const gl = canvas.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power'});
  if (!gl) return canvas.parentElement.remove();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VS = `#version 300 es
  in vec2 p; out vec2 v; void main(){ v = p; gl_Position = vec4(p,0,1); }`;
  const FS = `#version 300 es
  precision highp float; in vec2 v; out vec4 o; uniform float t, px;
  mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
  float ring(vec3 p, float R, float r){ return length(vec2(length(p.xz)-R, p.y))-r; }
  // Two strands and their rungs, twisting around y.
  const float R = .4, TWIST = 3.3, STEP = .19;
  float strands(vec3 p){
    p.xz *= rot(-p.y*TWIST);
    float d = min(length(p.xz-vec2(R,0.)), length(p.xz+vec2(R,0.)))-.095;
    return max(d*.6, abs(p.y)-1.62);
  }
  float rungs(vec3 p){
    float n = clamp(round(p.y/STEP), -8., 8.);
    p.xz *= rot(-n*STEP*TWIST); p.y -= n*STEP;
    return max(length(p.yz)-.036, abs(p.x)-R);
  }
  vec3 orbit(float a, float R){ return vec3(cos(a)*R, 0., sin(a)*R); }
  vec2 orbs(vec3 a, vec3 b){
    float d = length(a-orbit(t*.7,.98))-.16;
    d = min(d, length(a-orbit(t*.7+2.4,.98))-.12);
    d = min(d, length(b-orbit(-t*.55+1.,1.02))-.17);
    d = min(d, length(b-orbit(-t*.55+3.6,1.02))-.13);
    return vec2(d, 1.);
  }
  // x = blue solid, y = orbs
  vec2 map(vec3 p){
    vec3 a = p, b = p; a.yz *= rot(.95); a.xy *= rot(.5); b.yz *= rot(-.8); b.xy *= rot(-.62);
    float d = min(min(strands(p), rungs(p)), min(ring(a,.98,.085), ring(b,1.02,.085)));
    return vec2(d, orbs(a,b).x);
  }
  vec3 normal(vec3 p){ vec2 e = vec2(.0015,0.);
    return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x, map(p+e.yxy).x-map(p-e.yxy).x, map(p+e.yyx).x-map(p-e.yyx).x)); }
  void main(){
    vec3 ro = vec3(0.,0.,5.2), rd = normalize(vec3(v*.36,-1.));
    float y = t*.45; mat2 ry = rot(y), rx = rot(.16*sin(t*.4)-.12);
    ro.yz *= rx; rd.yz *= rx; ro.xz *= ry; rd.xz *= ry;
    float z = 3.2, near = 9.; int hit = 0; vec3 p; float edge = 9.;
    for (int i=0;i<80;i++){ p = ro+rd*z; vec2 m = map(p); near = min(near, m.y); edge = min(edge, m.x);
      if (m.y < .003){ hit = 2; break; } if (m.x < .002){ hit = 1; break; }
      z += min(m.x,m.y)*.9; if (z > 7.4) break; }
    vec3 c = vec3(0.); float a = 0.;
    if (hit == 1){
      vec3 n = normal(p), l = normalize(vec3(-.5,.8,.7)), k = normalize(vec3(.8,-.1,.4));
      l.xz *= ry; k.xz *= ry; vec3 r = reflect(rd,n);
      float f = pow(1.-max(dot(n,-rd),0.),3.), dif = max(dot(n,l),0.);
      c = mix(vec3(.015,.07,.26), vec3(.10,.40,.98), dif*.85+.12);
      if (rungs(p) < strands(p) && rungs(p) < .01) {
        vec3 u = p; float k = clamp(round(p.y/STEP), -8., 8.); u.xz *= rot(-k*STEP*TWIST);
        bool flip = mod(k, 2.) > .5;
        c = ((u.x > 0.) == flip ? vec3(1.,.62,.14) : vec3(.62,.86,1.))*(.3+.75*dif);
      }
      c += vec3(.75,.88,1.)*pow(max(dot(r,l),0.),42.)*1.1 + vec3(.35,.62,1.)*pow(max(dot(r,k),0.),14.)*.45 + f*vec3(.35,.6,1.)*.6;
      c += vec3(.12,.2,.34)*smoothstep(.1,.5,r.y);
      vec2 m = map(p); c += vec3(1.,.55,.08)*exp(-m.y*7.)*.9; a = 1.;
    } else if (hit == 2){ c = mix(vec3(1.,.62,.06), vec3(1.,.93,.62), smoothstep(.0,.5,.5+.5*sin(p.y*3.+t))); a = 1.; }
    if (hit == 0){ a = 1.-clamp(edge/px,0.,1.); c = vec3(.08,.27,.72)*a; }
    if (hit != 2){ float g = exp(-max(near,0.)*9.)*.55; c += vec3(1.,.55,.08)*g; a = max(a, g*.75); }
    o = vec4(min(c,1.), a);
  }`;
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return canvas.parentElement.remove(); }
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(p, 'p');
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(p, 't'), pixel = gl.getUniformLocation(p, 'px');

  // Slow machines get a coarser crest instead of a slow page.
  let quality = 1, slow = 0, last = 0, clock = 0, visible = true, running = false;
  const draw = () => {
    const size = Math.max(64, Math.round(Math.min(canvas.clientWidth, canvas.clientHeight) * 1.5 * quality));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
    gl.uniform1f(time, clock + 5.6);
    gl.uniform1f(pixel, 3.6 / size);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = now => {
    if (!visible) { running = false; return; }
    requestAnimationFrame(loop);
    const gap = now - last;
    if (gap < 30) return;
    last = now;
    if (gap < 1000) {
      clock += Math.min(.05, gap / 1000) * (window.SITE.swarm?.crest ?? 1);
      slow = gap > 60 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 12 && quality > .3) { quality *= .7; slow = 0; }
    }
    draw();
  };
  const go = () => { if (!still && !running) { running = true; requestAnimationFrame(loop); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) go(); }).observe(canvas);
  new ResizeObserver(draw).observe(canvas);
})();
