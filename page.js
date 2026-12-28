// Puts settings.js on the page and makes the buttons fluid.
(() => {
  const h1 = document.querySelector('h1'), about = document.querySelector('.about p'), nav = document.querySelector('.buttons');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fluidButton = a => {
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, running = false;
    const spring = () => {
      vx = (vx + (tx - x) * .12) * .78; vy = (vy + (ty - y) * .12) * .78; x += vx; y += vy;
      const speed = Math.min(.12, Math.hypot(vx, vy) * .02), wide = Math.abs(vx) > Math.abs(vy) ? 1 : -1;
      a.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${1 + speed * wide},${1 - speed * wide})`;
      running = Math.abs(vx) + Math.abs(vy) + Math.abs(tx - x) + Math.abs(ty - y) > .05;
      if (running) requestAnimationFrame(spring); else if (!tx && !ty) a.style.transform = '';
    };
    const go = () => { if (!running) { running = true; requestAnimationFrame(spring); } };
    const pour = power => window.fluid?.burst(a.getBoundingClientRect(), power);
    a.addEventListener('pointerenter', () => pour(1));
    a.addEventListener('focus', () => pour(1));
    a.addEventListener('pointerdown', () => pour(2));
    if (calm) return;
    a.addEventListener('pointermove', e => {
      const r = a.getBoundingClientRect();
      tx = (e.clientX - r.left + x - r.width / 2) * .22; ty = (e.clientY - r.top + y - r.height / 2) * .35; go();
    });
    a.addEventListener('pointerleave', () => { tx = ty = 0; go(); });
  };

  window.render = () => {
    const s = window.SITE, words = s.name.trim().split(/\s+/);
    document.title = s.name;
    h1.setAttribute('aria-label', s.name);
    h1.style.setProperty('--letters', Math.max(4, ...words.map(w => w.length)));
    h1.style.setProperty('--lines', Math.max(2, words.length));
    h1.replaceChildren(...words.map(w => Object.assign(document.createElement('span'), {textContent: w})));
    about.textContent = s.about;
    nav.replaceChildren(...s.links.map(l => {
      const a = Object.assign(document.createElement('a'), {textContent: l.label, href: l.url});
      if (l.main) a.className = 'main';
      fluidButton(a);
      return a;
    }));
    for (const k in s.colors) document.documentElement.style.setProperty('--' + k, s.colors[k]);
    document.querySelector('meta[name=theme-color]').content = s.colors.background;
    renderMenu();
    window.fluid?.refresh();
  };

  if (new URLSearchParams(location.search).has('edit') || window.PREVIEW) {
    if (window.PREVIEW) return addEventListener('load', () => window.startEditor());
    document.head.append(Object.assign(document.createElement('script'), {src: 'editor.js', onload: () => window.startEditor()}));
  }
})();
render();
