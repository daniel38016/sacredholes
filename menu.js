// Builds the tabs from settings.js. The marker starts where it was on the last page and flows to this one.
window.renderMenu = () => {
  const nav = document.querySelector('.menu'), mark = document.createElement('i');
  const here = location.pathname.replace(/index\.html$/, '');
  const links = window.SITE.menu.map(m => {
    const a = Object.assign(document.createElement('a'), {textContent: m.label, href: m.url});
    if (a.origin === location.origin && a.pathname === here) a.setAttribute('aria-current', 'page');
    a.onpointerenter = a.onfocus = () => go(a);
    return a;
  });
  let from;
  try { from = JSON.parse(sessionStorage.getItem('tab')); } catch {}
  const go = to => { links.forEach(a => a.classList.toggle('lit', a === to)); window.liquid.drop(mark, to, from); };
  const rest = () => {
    const now = links.find(a => a.hasAttribute('aria-current'));
    go(now);
    if (now) try { sessionStorage.setItem('tab', JSON.stringify({l: now.offsetLeft, r: now.offsetLeft + now.offsetWidth})); } catch {}
  };
  nav.onpointerleave = rest;
  nav.onfocusout = e => { if (!nav.contains(e.relatedTarget)) rest(); };
  nav.replaceChildren(mark, ...links);
  rest();
  document.fonts.ready.then(rest);
  window.onresize = rest;
};
