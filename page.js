// Puts settings.js on the front page and on page two (<body data-page="two">). data-layer marks each piece the swarm (swarm.js) places:
// text is typed, drag is carried in, box and image grow from a grey placeholder, line is drawn.
(() => {
  const page = document.getElementById('page'), brand = document.querySelector('.brand span'), notice = document.querySelector('.notice');
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const layer = (kind, tag, props, ...kids) => { const e = el(tag, props, ...kids); e.dataset.layer = kind; return e; };
  const text = (tag, className, words) => layer('text', tag, {className, textContent: words});
  const line = () => layer('line', 'hr');
  const two = n => String(n).padStart(2, '0');
  const heading = (tag, s) => el(tag, {}, text('span', '', s.line1), ' ', text('span', '', s.line2));
  const eyebrow = (n, words) => layer('drag', 'p', {className: 'eyebrow'}, el('b', {textContent: `[${two(n)}]`}), ' ' + words);
  const measured = list => { for (const e of list) e.dataset.measure = ''; return list; };
  const section = (id, fx, ...kids) => { const e = el('section', {id}, line(), ...kids); e.dataset.fx = fx; return e; };
  const head = (n, s) => el('div', {className: 'head'}, el('div', {}, eyebrow(n, s.eyebrow), heading('h2', s)), text('p', 'body', s.text));
  // A small animated drawing, see figures.js.
  const figure = name => {
    if (!name) return [];
    const c = el('canvas');
    c.dataset.figure = name;
    c.setAttribute('aria-hidden', 'true');
    return [layer('image', 'div', {className: 'figure'}, c)];
  };
  const picture = x => el('figure', {},
    layer('image', 'img', {src: x.image, alt: x.alt || '', width: 1440, height: 960}),
    ...(x.credit ? [el('figcaption', {}, layer('drag', 'a', {href: x.creditUrl, textContent: x.credit}))] : []));
  const crest = el('canvas', {id: 'crest'});
  crest.setAttribute('aria-hidden', 'true');

  const column = (name, links) => el('div', {}, layer('drag', 'p', {className: 'label', textContent: name}),
    ...links.map(l => layer('drag', 'a', {href: l.url, textContent: l.label})));
  const foot = (s, f) => {
    const replay = el('button', {type: 'button', textContent: 'Replay the rebuild', onclick: () => window.swarm?.start(),
      hidden: matchMedia('(prefers-reduced-motion: reduce)').matches});
    const footer = el('footer', {}, line(),
      el('div', {className: 'foot'}, el('div', {}, text('p', 'body', f.text)), column('Site', s.menu), column('More', s.front.footer.links)),
      el('div', {className: 'end'}, text('span', '', f.note), replay));
    footer.dataset.fx = '';
    return footer;
  };

  const drawing = x => {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), use = document.createElementNS(NS, 'use');
    use.setAttribute('href', '/art/goods.svg#' + x.drawing);
    svg.setAttribute('aria-hidden', 'true');
    svg.append(use);
    const box = layer('image', 'div', {className: 'drawing'}, svg);
    box.style.setProperty('--c', x.color);
    return box;
  };
  const good = (x, g) => {
    const link = x.url && layer('drag', 'a', {className: 'go', href: x.url, target: '_blank', rel: (x.paid ? 'sponsored ' : '') + 'noopener noreferrer', textContent: g.link + ' ↗'});
    if (link) link.setAttribute('aria-label', `${g.link}: ${x.title}, ${x.maker}`);
    return el('li', {}, drawing(x), text('h3', '', x.title), layer('drag', 'p', {className: 'maker', textContent: x.maker}),
      el('p', {className: 'price'}, layer('drag', 'span', {textContent: x.price}), ...(x.paid && x.url ? [layer('drag', 'span', {className: 'paid', textContent: g.paid})] : [])),
      ...(link ? [link] : []));
  };
  const pageTwo = s => {
    const {game, goods, source, footer} = s.page2, count = key => new Set(goods.items.map(x => x[key])).size;
    const stats = [['Goods', goods.items.length], ['Makers', count('maker')], ['Kinds', count('kind')], ['Games', 1]];
    const kinds = [...new Set(goods.items.map(x => x.kind))];
    return [
      el('section', {className: 'hero', id: 'top'},
        el('div', {className: 'split'},
          el('div', {}, layer('drag', 'p', {className: 'eyebrow dot', textContent: game.eyebrow}), heading('h1', game), text('p', 'body', game.text),
            el('div', {className: 'buttons'}, layer('box', 'a', {href: game.playUrl, textContent: game.play, className: 'main play'}), layer('box', 'a', {href: game.url, textContent: game.link}))),
          layer('image', 'img', {className: 'shot', src: game.image, alt: game.alt})),
        el('dl', {className: 'stats'}, line(), ...stats.map(([label, n]) => el('div', {}, layer('drag', 'dt', {textContent: label}), layer('drag', 'dd', {textContent: two(n)}))))),
      section('goods', 'margin ruler', head(1, goods), ...kinds.map(kind => el('section', {className: 'kind'}, line(),
        layer('drag', 'h3', {className: 'label orange', textContent: kind}),
        el('ul', {className: 'goods'}, ...goods.items.filter(x => x.kind === kind).map(x => good(x, goods)))))),
      section('source', 'crop', el('div', {className: 'contact'},
        el('div', {}, eyebrow(2, source.eyebrow), heading('h2', source), text('p', 'body', source.text)),
        el('div', {}, layer('box', 'a', {className: 'book', href: source.buttonUrl, textContent: source.button}), layer('drag', 'a', {className: 'go', href: source.url, textContent: source.link})))),
      foot(s, footer)];
  };

  const start = s => {
    brand.textContent = s.name;
    for (const k in s.colors) document.documentElement.style.setProperty('--' + k, s.colors[k]);
    document.querySelector('meta[name=theme-color]').content = s.colors.background;
  };
  const front = s => {
    const f = s.front;
    document.title = s.name;
    notice.textContent = f.notice;
    notice.hidden = !f.notice;

    const hero = el('section', {className: 'hero', id: 'top'},
      el('div', {className: 'split'},
        el('div', {},
          layer('drag', 'p', {className: 'eyebrow dot', textContent: f.hero.eyebrow}), heading('h1', f.hero), text('p', 'body', f.hero.text),
          el('div', {className: 'buttons'}, ...s.links.map(l => layer('box', 'a', {href: l.url, textContent: l.label, className: l.main ? 'main' : ''})))),
        layer('image', 'div', {className: 'crest'}, crest)),
      el('dl', {className: 'stats'}, line(), ...f.stats.map(x => el('div', {}, layer('drag', 'dt', {textContent: x.label}), layer('drag', 'dd', {textContent: x.value})))));

    const services = section('services', '', head(1, f.services), el('div', {className: 'columns'},
      ...f.services.items.map(x => el('article', {}, line(), ...figure(x.figure), text('h3', '', x.title), text('p', 'body', x.text)))));

    const reviews = section('reviews', 'margin ruler', head(2, f.reviews), ...f.reviews.items.map((x, i) =>
      el('article', {className: 'review'}, line(),
        el('div', {},
          el('p', {className: 'meta label'}, layer('drag', 'span', {textContent: `${x.kind} / ${two(i + 1)}`}), layer('drag', 'span', {className: 'dot', textContent: x.status})),
          layer('drag', 'p', {className: 'label orange', textContent: x.label}),
          text('h3', '', x.title), text('p', 'body', x.text),
          el('ul', {className: 'tags'}, ...measured(x.tags.map(t => layer('drag', 'li', {textContent: t})))),
          layer('drag', 'a', {className: 'go', href: x.url, textContent: x.link})),
        picture(x))));

    const process = section('process', 'margin', eyebrow(3, f.process.eyebrow), el('div', {className: 'process'},
      el('div', {}, heading('h2', f.process), text('p', 'body', f.process.text)),
      el('ol', {className: 'rows'}, ...f.process.items.map(x => el('li', {}, line(), text('span', '', x.title), text('span', '', x.text))))));

    const contact = section('contact', 'crop', el('div', {className: 'contact'},
      el('div', {}, eyebrow(4, f.contact.eyebrow), heading('h2', f.contact), text('p', 'body', f.contact.text)),
      el('div', {}, f.contact.buttonUrl
        ? layer('box', 'a', {className: 'book', href: f.contact.buttonUrl, textContent: f.contact.button})
        : layer('box', 'p', {className: 'book', textContent: f.contact.button}),
        layer('drag', 'a', {className: 'go', href: f.contact.url, textContent: f.contact.link}))));

    return [hero, services, reviews, process, contact, foot(s, f.footer)];
  };

  window.render = () => {
    const s = window.SITE;
    start(s);
    page.replaceChildren(...(document.body.dataset.page === 'two' ? pageTwo(s) : front(s)));
    renderMenu();
    for (const a of document.querySelectorAll('.menu a')) a.dataset.layer = 'drag';
    window.figures?.refresh();
    window.swarm?.refresh();
  };

  if (new URLSearchParams(location.search).has('edit') || window.PREVIEW) {
    if (window.PREVIEW) addEventListener('load', () => window.startEditor());
    else document.head.append(el('script', {src: '/editor.js', onload: () => window.startEditor()}));
  }
})();
render();
