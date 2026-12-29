// Writes the words from settings.js into each page's HTML, so search engines, link previews and AI tools can read them without running scripts.
// page.js replaces this text with the designed page. Run after changing settings.js: node build.mjs
import {readFileSync, writeFileSync} from 'node:fs';
const window = {};
new Function('window', readFileSync('settings.js', 'utf8'))(window);
const s = window.SITE, home = 'https://sacredholes.com';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const p = t => `<p>${esc(t)}</p>`, head = (n, x) => `<h${n}>${esc(x.line1)} ${esc(x.line2)}</h${n}>`, list = items => `<ul>\n${items.map(t => `<li>${t}</li>`).join('\n')}\n</ul>`;
const link = d => `<a href="${esc(d.url)}">${esc(d.title)}</a>: ${esc(d.text)}`;
const g = s.game, l = s.lab, f = s.finds;
const pages = {
  home: ['index.html', '/', [head(1, s.home), p(s.home.text), `<p><a href="${esc(s.home.buttonUrl)}">${esc(s.home.button)}</a></p>`, list(s.home.doors.map(link))]],
  peek: ['peek/index.html', '/peek/', [head(1, s.peek), p(s.peek.text), p(s.peek.begin)]],
  game: ['game/index.html', '/game/', [head(1, g), p(g.text), `<img src="${esc(g.image)}" alt="${esc(g.alt)}">`, head(2, g.controls), p(g.controls.text), list(g.controls.items.map(x => `${esc(x.key)}: ${esc(x.does)}`)), head(2, g.status), p(g.status.text)]],
  lab: ['lab/index.html', '/lab/', [head(1, l), p(l.text), head(2, l.services), p(l.services.text), ...l.services.items.map(x => `<h3>${esc(x.title)}</h3>\n${p(x.text)}`), head(2, l.process), p(l.process.text), list(l.process.items.map(x => `${esc(x.title)}: ${esc(x.text)}`)), head(2, l.closed), p(l.closed.text)]],
  finds: ['finds/index.html', '/finds/', [head(1, f), p(f.text), list(f.items.map(x => `${esc(x.title)} (${esc(x.kind)})`)), head(2, f.posts), p(f.posts.text), list(f.posts.items.map(x => `<a href="${esc(x.url)}">${esc(x.title)}</a>`)), head(2, f.shops), p(f.shops.text), list(f.shops.items.map(x => `<a href="${esc(x.url)}">${esc(x.title)}</a>`))]]
};
const swap = (html, find, put) => { if (!find.test(html)) throw Error('Not found: ' + find); return html.replace(find, () => put); };
for (const [file, path, words] of Object.values(pages)) {
  let html = readFileSync(file, 'utf8');
  html = swap(html, /<main id="page">[\s\S]*?<\/main>/, `<main id="page">\n${words.join('\n')}\n</main>`);
  html = swap(html, /<nav class="menu" aria-label="Main">[\s\S]*?<\/nav>/, `<nav class="menu" aria-label="Main">${s.menu.map(m => `<a href="${esc(m.url)}">${esc(m.label)}</a>`).join(' ')}</nav>`);
  if (html.includes('class="notice"')) html = swap(html, /<p class="notice" role="note">[\s\S]*?<\/p>/, `<p class="notice" role="note">${esc(l.notice)}</p>`);
  if (!html.includes('rel="canonical"')) html = swap(html, /<meta property="og:title"/, `<link rel="canonical" href="${home + path}">\n<meta property="og:url" content="${home + path}">\n<meta property="og:title"`);
  writeFileSync(file, html);
}
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${home}/sitemap.xml\n`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(pages).map(([, path]) => `<url><loc>${home + path}</loc></url>`).join('\n')}\n</urlset>\n`);
