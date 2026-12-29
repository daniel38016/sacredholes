// Puts settings.js on the page: <body data-page="home|peek|game|lab|finds">. data-layer marks the few pieces the cursors (swarm.js) build.
(() => {
  const main = document.getElementById('page'), notice = document.querySelector('.notice'), which = document.body.dataset.page;
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const layer = (kind, tag, props, ...kids) => { const e = el(tag, props, ...kids); e.dataset.layer = kind; return e; };
  const body = words => el('p', {className: 'body', textContent: words});
  const heading = (tag, s) => el(tag, {}, ...[s.line1, ' ', s.line2].map(x => x === ' ' ? x : tag === 'h1' ? layer('text', 'span', {textContent: x}) : el('span', {textContent: x})));
  const liquid = (kind, ...kids) => { const e = el('span', {className: 'skin'}, ...kids); e.dataset.liquid = kind; return e; };
  const pic = (src, alt = '', lazy) => el('img', {alt, decoding: 'async', ...(lazy ? {loading: 'lazy'} : {}), src});
  const drawing = (name, id) => { const c = el('canvas'); if (id) c.id = id; else c.dataset.figure = name; c.setAttribute('aria-hidden', 'true'); return c; };

  // Hands text to the phone's share sheet, or copies it on a computer and says so on the button.
  window.shareText = async (text, button) => {
    const label = button.dataset.label ||= button.textContent, say = t => { button.textContent = t; clearTimeout(button.timer); button.timer = setTimeout(() => { button.textContent = label; }, 2200); };
    if (navigator.share && matchMedia('(hover: none)').matches) { try { await navigator.share({text}); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text); say('Copied'); } catch { prompt('Copy this:', text); }
  };
  const go = (label, url) => el('a', {className: 'main', href: url, textContent: label});

  // A round way into another page.
  const door = (d, s, small) => {
    const found = s.finds.items, one = found[Math.floor(Math.random() * found.length)];
    const inside = {peek: () => el('span', {className: 'glimpse'}, pic('/art/finds/band-figures.webp')), game: () => pic(s.game.image), dna: () => small ? drawing('dna') : el('span', {className: 'crest'}, drawing('', 'crest')), finds: () => pic(one.image)}[d.shows];
    const a = el('a', {className: `door ${d.shows}`, href: d.url},
      liquid('circle', inside?.() || '', el('span', {className: 'words'}, el('strong', {textContent: d.title}), el('span', {textContent: d.text}))));
    a.dataset.hole = '';
    return a;
  };
  const next = s => {
    const doors = s.home.doors, i = doors.findIndex(d => d.url === `/${which}/`), d = doors[(i + 1) % doors.length];
    return el('section', {className: 'next'}, el('h2', {textContent: 'Fall further'}), door(d, s, true));
  };

  const pages = {
    home: s => {
      return [el('section', {className: 'home'}, el('div', {className: 'intro'}, heading('h1', s.home), body(s.home.text), go(s.home.button, s.home.buttonUrl)),
        el('div', {className: 'doors'}, ...s.home.doors.map(d => door(d, s))))];
    },
    peek: s => [
      el('section', {className: 'peek'}, el('div', {className: 'intro'}, heading('h1', s.peek), body(s.peek.text)), window.peek(s)),
      next(s)],
    game: s => {
      const g = s.game, shot = el('div', {className: 'shot'}, liquid('tile', pic(g.image, g.alt)));
      return [
        el('section', {className: 'hero wide'}, el('div', {}, heading('h1', g), body(g.text), layer('box', 'button', {type: 'button', className: 'main play', textContent: g.play}),
          el('div', {className: 'phone'}, body(g.phone.text), el('div', {className: 'acts'}, go(g.phone.other, '/peek/'), el('button', {type: 'button', className: 'quiet', textContent: g.phone.send, onclick() { window.shareText('https://sacredholes.com/game/', this); }})))), shot),
        el('section', {className: 'pair', id: 'controls'}, el('div', {}, heading('h2', g.controls), body(g.controls.text)),
          el('dl', {className: 'keys'}, ...g.controls.items.map(x => el('div', {}, el('dt', {}, el('kbd', {textContent: x.key})), el('dd', {textContent: x.does}))))),
        el('section', {className: 'pair'}, heading('h2', g.status), body(g.status.text)),
        next(s)];
    },
    lab: s => {
      const l = s.lab;
      return [
        el('section', {className: 'hero'}, el('div', {}, heading('h1', l), body(l.text)), el('div', {className: 'crest'}, drawing('', 'crest'))),
        el('section', {id: 'services'}, el('div', {className: 'pair'}, heading('h2', l.services), body(l.services.text)),
          el('div', {className: 'columns'}, ...l.services.items.map(x => el('article', {}, el('div', {className: 'figure'}, drawing(x.figure)), el('h3', {textContent: x.title}), body(x.text))))),
        el('section', {className: 'pair', id: 'process'}, el('div', {}, heading('h2', l.process), body(l.process.text)),
          el('ol', {className: 'rows'}, ...l.process.items.map(x => el('li', {}, el('strong', {textContent: x.title}), el('span', {textContent: x.text}))))),
        el('section', {className: 'pair'}, heading('h2', l.closed), body(l.closed.text)),
        next(s)];
    },
    finds: s => [el('section', {className: 'intro finds-intro'}, heading('h1', s.finds), body(s.finds.text)), wall(s.finds), posts(s.finds.posts), shops(s.finds.shops), next(s)]
  };

  // ---- Instagram's own embeds: the pictures stay on Instagram, with the shop's name on them ----
  const posts = o => el('section', {className: 'posts'}, el('div', {className: 'pair'}, heading('h2', o), body(o.text)),
    el('div', {className: 'reel'}, ...o.items.map(x => el('iframe', {src: x.url.replace(/\/?$/, '/embed/'), title: `${x.title} on Instagram`, loading: 'lazy', scrolling: 'no', referrerPolicy: 'strict-origin-when-cross-origin'}))));

  // Instagram tells the page how tall each post is; the row takes the tallest.
  addEventListener('message', e => {
    if (e.origin !== 'https://www.instagram.com') return;
    let d = e.data; try { if (typeof d === 'string') d = JSON.parse(d); } catch { return; }
    const row = [...document.querySelectorAll('.reel iframe')], one = row.find(f => f.contentWindow === e.source);
    if (!one || d?.type !== 'MEASURE' || !(d.details?.height > 0)) return;
    one.dataset.h = d.details.height;
    const tall = Math.min(1100, Math.max(...row.map(f => +f.dataset.h || 0)));
    row.forEach(f => { f.style.height = tall + 'px'; });
  });

  // ---- plain links to things in real shops, grouped by kind ----
  const shops = o => el('section', {className: 'shops'}, el('div', {className: 'pair'}, heading('h2', o), body(o.text)),
    el('div', {className: 'groups'}, ...[...new Set(o.items.map(x => x.kind))].map(kind => el('div', {}, el('h3', {textContent: kind}),
      el('ul', {}, ...o.items.filter(x => x.kind === kind).map(x => el('li', {}, el('a', {href: x.url, target: '_blank', rel: 'noopener'}, el('span', {textContent: x.title}), el('small', {textContent: new URL(x.url).hostname.replace(/^www\./, '')})))))))));

  // ---- the wall of finds: filter, shuffle and keep ----
  const KEY = 'kept';
  const wall = f => {
    let kept = new Set(), open = f.all, order = f.items.map((_, i) => i);
    try { kept = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch {}
    // A link from a friend ends in #k= and the names of the objects they kept.
    const id = x => x.image.split('/').pop().replace(/\.\w+$/, ''), sent = new Set((/^#k=([\w.-]+)/.exec(location.hash)?.[1] || '').split('.')), theirs = f.items.filter(x => sent.has(id(x)));
    if (theirs.length) open = f.shared;
    const count = name => name === f.shared ? theirs.length : name === f.all ? f.items.length : name === f.kept ? f.items.filter(x => kept.has(x.image)).length : f.items.filter(x => x.kind === name).length;
    const mark = el('i'), list = el('ul', {className: 'wall'}), empty = el('p', {className: 'body empty', textContent: f.empty, hidden: true});
    const tabs = [...(theirs.length ? [f.shared] : []), f.all, ...new Set(f.items.map(x => x.kind)), f.kept].map(name => {
      const b = el('button', {type: 'button', onclick: () => { open = name; show(); }}, name + ' ', el('small'));
      return {name, b};
    });
    const send = el('button', {type: 'button', className: 'shuffle', textContent: f.share, onclick() { window.shareText(`https://sacredholes.com/finds/#k=${f.items.filter(x => kept.has(x.image)).map(id).join('.')}`, this); }});
    const label = () => { for (const {name, b} of tabs) { b.lastChild.textContent = count(name); b.setAttribute('aria-pressed', name === open); b.classList.toggle('lit', name === open); } send.hidden = !count(f.kept); };
    const tiles = f.items.map(x => {
      const skin = liquid('tile', pic(x.image, '', true)), state = el('span', {className: 'state'});
      const b = el('button', {type: 'button', onclick(e) {
        const r = skin.getBoundingClientRect(), keyed = !e.clientX && !e.clientY;
        skin.style.setProperty('--x', (keyed ? 50 : (e.clientX - r.x) / r.width * 100) + '%'); skin.style.setProperty('--y', (keyed ? 50 : (e.clientY - r.y) / r.height * 100) + '%');
        kept.has(x.image) ? kept.delete(x.image) : kept.add(x.image);
        try { localStorage.setItem(KEY, JSON.stringify([...kept])); } catch {}
        paint(); label(); place();
        if (open === f.kept) show();
      }}, skin, el('span', {className: 'name'}, x.title, state));
      const paint = () => { const on = kept.has(x.image); b.setAttribute('aria-pressed', on); state.textContent = on ? 'Kept' : ''; };
      paint();
      return el('li', {}, b);
    });
    const place = () => window.liquid.drop(mark, tabs.find(t => t.name === open).b);
    const show = () => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const was = new Map([...list.children].map(t => [t, t.getBoundingClientRect()]));
      const now = order.filter(i => open === f.all || (open === f.shared ? theirs.includes(f.items[i]) : open === f.kept ? kept.has(f.items[i].image) : f.items[i].kind === open)).map(i => tiles[i]);
      now.forEach((t, i) => t.classList.toggle('big', i % 9 === 0 && now.length > 4));
      list.replaceChildren(...now);
      empty.hidden = now.length > 0;
      label(); place();
      if (calm) return;
      // Each tile glides from where it was, instead of the wall blinking.
      now.forEach((t, i) => {
        const a = was.get(t), b = t.getBoundingClientRect();
        if (b.top > innerHeight + 200 || !was.size) return;
        const from = a ? {transform: `translate(${a.x - b.x}px,${a.y - b.y}px) scale(${a.width / b.width})`, transformOrigin: '0 0'} : {transform: 'scale(.86)', opacity: 0};
        t.animate([from, {transform: 'none', opacity: 1, transformOrigin: a ? '0 0' : '50% 50%'}], {duration: 620, delay: Math.min(i, 12) * 14, fill: 'backwards', easing: 'cubic-bezier(.22,1,.3,1)'});
      });
    };
    const shuffle = el('button', {type: 'button', className: 'shuffle', textContent: f.shuffle, onclick() {
      for (let i = order.length; --i > 0;) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      show();
    }});
    const bar = el('div', {className: 'bar'}, el('div', {className: 'tabs', role: 'group', ariaLabel: 'Show'}, mark, ...tabs.map(t => t.b)), el('div', {className: 'acts'}, send, shuffle));
    ready.push(show, () => document.fonts.ready.then(place)); addEventListener('resize', place);
    const stick = () => document.body.classList.toggle('stuck', bar.getBoundingClientRect().top <= 82);
    addEventListener('scroll', stick, {passive: true}); ready.push(stick);
    return el('section', {className: 'collection'}, bar, list, empty);
  };
  let ready = [];

  const foot = s => el('footer', {}, el('span', {textContent: s.name}),
    ...(matchMedia('(prefers-reduced-motion: reduce)').matches || !s.swarm?.on ? [] : [el('button', {type: 'button', textContent: 'Replay the build', onclick: () => window.swarm?.start()})]));

  window.render = () => {
    const s = window.SITE;
    ready = [];
    for (const k in s.colors) document.documentElement.style.setProperty('--' + k, s.colors[k]);
    document.querySelector('meta[name=theme-color]').content = s.colors.background;
    document.querySelector('.brand span').textContent = s.name;
    if (notice) notice.textContent = s.lab.notice;
    main.replaceChildren(...pages[which](s), foot(s));
    renderMenu();
    ready.forEach(f => f());
    window.liquid.refresh();
    window.figures?.refresh();
    window.swarm?.refresh();
  };
  if (new URLSearchParams(location.search).has('edit')) document.head.append(el('script', {src: '/editor.js', onload: () => window.startEditor()}));
})();
render();
