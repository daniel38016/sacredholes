// Builds the top menu from settings.js on every page that has <nav class="menu">.
window.renderMenu = () => {
  const nav = document.querySelector('.menu'), drop = document.createElement('i');
  const here = location.pathname.replace(/index\.html$/, '');
  for (const k in window.SITE.colors) document.documentElement.style.setProperty('--' + k, window.SITE.colors[k]);
  const links = (window.SITE.menu || []).map(m => {
    const a = Object.assign(document.createElement('a'), {textContent: m.label, href: m.url});
    if (a.origin === location.origin && a.pathname === here && !a.hash) a.setAttribute('aria-current', 'page');
    a.onpointerenter = a.onfocus = () => flow(a);
    return a;
  });
  const flow = to => {
    links.forEach(a => a.classList.toggle('lit', a === to));
    drop.hidden = !to;
    if (to) Object.assign(drop.style, {width: to.offsetWidth + 'px', height: to.offsetHeight + 'px', transform: `translate(${to.offsetLeft}px,${to.offsetTop}px)`});
  };
  const rest = () => flow(links.find(a => a.hasAttribute('aria-current')));
  nav.onpointerleave = rest;
  nav.onfocusout = e => { if (!nav.contains(e.relatedTarget)) rest(); };
  nav.hidden = !links.length;
  nav.replaceChildren(drop, ...links);
  rest();
  document.fonts.ready.then(rest);
  window.onresize = rest;
};
renderMenu();
