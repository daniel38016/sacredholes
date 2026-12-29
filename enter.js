// Runs before the page paints: old addresses move to their new page, and the new page opens as a hole where you tapped.
(() => {
  const moved = {'/#services': '/lab/#services', '/#reviews': '/lab/#services', '/#process': '/lab/#process', '/#contact': '/lab/', '/game/#goods': '/finds/', '/game/#source': '/finds/'}[location.pathname + location.hash];
  if (moved) return location.replace(moved);
  try {
    const [x, y] = JSON.parse(sessionStorage.getItem('fall'));
    document.documentElement.style.setProperty('--fall-x', x + 'px');
    document.documentElement.style.setProperty('--fall-y', y + 'px');
    sessionStorage.removeItem('fall');
  } catch {}
  addEventListener('click', e => {
    if (!e.target.closest?.('a[href^="/"]')) return;
    const r = e.target.closest('a').getBoundingClientRect(), keyed = !e.clientX && !e.clientY;
    try { sessionStorage.setItem('fall', JSON.stringify(keyed ? [r.x + r.width / 2, r.y + r.height / 2] : [e.clientX, e.clientY])); } catch {}
  });
})();
