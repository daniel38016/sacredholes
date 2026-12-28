// The edit panel at sacredholes.com/?edit. It only changes what you see, until you save the
// result into settings.js on GitHub. A draft is kept in this browser so a refresh doesn't lose it.
window.startEditor = () => {
  const KEY = 'site-draft-4', published = JSON.stringify(window.SITE);
  const SAVE = 'https://github.com/daniel38016/sacredholes/edit/main/settings.js';
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) window.SITE = {...window.SITE, ...d}; } catch {}
  const css = document.createElement('style');
  css.textContent = `
  #edit{position:fixed;z-index:5;top:1rem;right:1rem;bottom:1rem;width:min(22rem,calc(100vw - 2rem));overflow:auto;background:#f3f6f9;color:#14202c;border-radius:12px;padding:1rem 1.1rem;font-size:.9375rem;line-height:1.35;display:flex;flex-direction:column;gap:1.1rem;color-scheme:light}
  #edit.shut{bottom:auto;width:auto;padding:.4rem .6rem}#edit.shut>:not(header){display:none}
  #edit header{display:flex;justify-content:space-between;align-items:center;gap:1rem}
  #edit fieldset{border:0;padding:0;min-width:0;display:grid;gap:.5rem}#edit legend{font-weight:700;font-size:1.0625rem;margin-bottom:.4rem}
  #edit label{display:grid;gap:.2rem}#edit .row{display:flex;justify-content:space-between;align-items:center;gap:.6rem}
  #edit input,#edit textarea{font:inherit;color:inherit;accent-color:#14202c}
  #edit input[type=text],#edit textarea{width:100%;padding:.45rem .55rem;border:1px solid #9aa8b5;border-radius:6px;background:#fff}
  #edit input[type=range]{width:55%}#edit input[type=color]{width:3.5rem;height:1.9rem;padding:0;border:1px solid #9aa8b5;border-radius:6px}
  #edit details{display:grid;gap:.5rem}#edit details>*+*{margin-top:.5rem}#edit summary{font-weight:600;cursor:pointer}#edit details details{padding-left:.7rem}
  #edit .link{display:grid;gap:.4rem;padding-bottom:.8rem;border-bottom:1px solid #cdd6de}
  #edit button,#edit .save{font:inherit;font-weight:600;color:inherit;background:#dfe6ec;border:0;border-radius:6px;padding:.45rem .7rem;cursor:pointer;text-decoration:none;text-align:center}
  #edit button:hover{background:#cbd6df}#edit .strong{background:#14202c;color:#fff}#edit .strong:hover{background:#2b3d4e}
  #edit button:disabled{opacity:.4;cursor:default}
  #edit :focus-visible{outline:3px solid #1b7fb5;outline-offset:2px}
  @media(min-width:641px){body:has(#edit:not(.shut)){padding-right:24rem}}
  @media(max-width:640px){#edit{top:auto;left:.5rem;right:.5rem;bottom:.5rem;width:auto;height:52svh}#edit.shut{left:auto;height:auto;bottom:.5rem}}`;
  document.head.append(css);

  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const text = () => '// Everything on the front page and page two, and the menu. Change it here, or open sacredholes.com/?edit and use the panel.\nwindow.SITE = '
    + JSON.stringify(window.SITE, null, 2) + ';\n';
  const changed = () => { render(); try { localStorage.setItem(KEY, JSON.stringify(window.SITE)); } catch {} };
  const field = (name, input) => el('label', {}, name, input);
  const typed = (obj, key, tag = 'input') => el(tag, {...(tag === 'input' ? {type: 'text'} : {rows: 5}), value: obj[key], oninput() { obj[key] = this.value; changed(); }});
  const panel = el('aside', {id: 'edit'}); panel.setAttribute('aria-label', 'Edit this page');

  const build = () => {
    const s = window.SITE, L = s.links, M = s.menu ||= [];
    const copy = document.body.dataset.page === 'two' ? s.page2 : s.front;
    const shut = el('button', {type: 'button', textContent: panel.classList.contains('shut') ? 'Show panel' : 'Hide', onclick() {
      this.textContent = panel.classList.toggle('shut') ? 'Show panel' : 'Hide'; }});
    const redo = f => () => { f(); changed(); build(); };
    const colors = {background: 'Background', text: 'Text', quiet: 'Second headline line', ink: 'Labels and numbers', ink2: 'Hover and focus'};
    const sliders = {agents: ['Cursors', 4, 120, 1], speed: ['Speed', .25, 4, .05], trails: ['Trails', 0, 1.25, .05], crest: ['DNA and drawings', 0, 2, .05]};
    // Every word on the front page: a field per text, a group per section, and add/move/remove for lists.
    const title = key => typeof key === 'number' ? 'Text' : ({line1: 'Headline, first line', line2: 'Headline, second line', url: 'Link', link: 'Link text', image: 'Picture file', alt: 'Picture description', credit: 'Picture credit', creditUrl: 'Picture credit link', play: 'Play button text', playUrl: 'Play button link', paid: 'Paid link', drawing: 'Drawing, a name from art/goods.svg', color: 'Drawing color', button: 'Button text', buttonUrl: 'Button link, blank for none', figure: 'Drawing: dna, pulse or cell'})[key] || key[0].toUpperCase() + key.slice(1);
    const words = (obj, key) => {
      const v = obj[key];
      if (typeof v === 'boolean') return el('label', {style: 'display:flex;align-items:center;gap:.4rem'}, el('input', {type: 'checkbox', checked: v, onchange() { obj[key] = this.checked; changed(); }}), title(key));
      if (typeof v === 'string') return field(title(key), typed(obj, key, key === 'text' ? 'textarea' : 'input'));
      if (!Array.isArray(v)) return el('details', {}, el('summary', {textContent: title(key)}), ...Object.keys(v).map(k => words(v, k)));
      return el('details', {}, el('summary', {textContent: title(key)}),
        ...v.map((item, i) => el('div', {className: 'link'}, ...(typeof item === 'string' ? [words(v, i)] : Object.keys(item).map(k => words(item, k))),
          el('div', {className: 'row'},
            el('button', {type: 'button', textContent: 'Move up', disabled: !i, onclick: redo(() => v.splice(i - 1, 0, v.splice(i, 1)[0]))}),
            el('button', {type: 'button', textContent: 'Remove', disabled: v.length < 2, onclick: redo(() => v.splice(i, 1))})))),
        el('button', {type: 'button', textContent: 'Add another', onclick: redo(() => v.push(structuredClone(v[v.length - 1])))}));
    };
    const status = el('p'); status.setAttribute('role', 'status');
    const code = el('textarea', {rows: 6, readOnly: true, hidden: true}); code.setAttribute('aria-label', 'Settings to copy');
    panel.replaceChildren(
      el('header', {}, el('strong', {textContent: 'Edit page'}), shut),
      el('fieldset', {}, el('legend', {textContent: 'Words'}), field('Name', typed(s, 'name')), ...Object.keys(copy).map(k => words(copy, k))),
      el('fieldset', {}, el('legend', {textContent: 'Top menu, on every page'}),
        ...M.map((m, i) => el('div', {className: 'link'}, field('Label', typed(m, 'label')), field('Link', typed(m, 'url')),
          el('div', {className: 'row'},
            el('button', {type: 'button', textContent: 'Move up', disabled: !i, onclick: redo(() => M.splice(i - 1, 0, M.splice(i, 1)[0]))}),
            el('button', {type: 'button', textContent: 'Remove', onclick: redo(() => M.splice(i, 1))})))),
        el('button', {type: 'button', textContent: 'Add menu link', onclick: redo(() => M.push({label: 'New link', url: 'https://'}))})),
      el('fieldset', {}, el('legend', {textContent: 'Buttons'}),
        ...L.map((l, i) => el('div', {className: 'link'}, field('Label', typed(l, 'label')), field('Link', typed(l, 'url')),
          el('div', {className: 'row'},
            el('label', {style: 'display:flex;align-items:center;gap:.4rem'}, el('input', {type: 'checkbox', checked: l.main, onchange() { l.main = this.checked; changed(); }}), 'Filled'),
            el('button', {type: 'button', textContent: 'Move up', disabled: !i, onclick: redo(() => L.splice(i - 1, 0, L.splice(i, 1)[0]))}),
            el('button', {type: 'button', textContent: 'Remove', onclick: redo(() => L.splice(i, 1))})))),
        el('button', {type: 'button', textContent: 'Add button', onclick: redo(() => L.push({label: 'New button', url: 'https://', main: false}))})),
      el('fieldset', {}, el('legend', {textContent: 'Colors'}), ...Object.keys(colors).map(k =>
        el('label', {className: 'row', style: 'display:flex'}, colors[k], el('input', {type: 'color', value: s.colors[k], oninput() { s.colors[k] = this.value; changed(); }})))),
      el('fieldset', {}, el('legend', {textContent: 'Swarm'}),
        el('label', {className: 'row', style: 'display:flex'}, 'Play when the page opens', el('input', {type: 'checkbox', checked: s.swarm.on, onchange() { s.swarm.on = this.checked; changed(); }})),
        ...Object.entries(sliders).map(([k, [name, min, max, step]]) =>
          el('label', {className: 'row', style: 'display:flex'}, name, el('input', {type: 'range', min, max, step, value: s.swarm[k], oninput() { s.swarm[k] = +this.value; changed(); }}))),
        el('button', {type: 'button', textContent: 'Play the swarm', onclick: () => window.swarm?.start()})),
      el('fieldset', {}, el('legend', {textContent: 'Save'}),
        el('p', {textContent: 'Copy your settings, open settings.js on GitHub, replace everything in it, then choose Commit changes.'}),
        el('button', {type: 'button', className: 'strong', textContent: 'Copy settings', async onclick() {
          code.value = text(); code.hidden = false; code.select();
          try { await navigator.clipboard.writeText(code.value); status.textContent = 'Copied.'; }
          catch { status.textContent = 'Press Ctrl+C to copy the selected text.'; }
        }}), code, status,
        el('a', {className: 'save', href: SAVE, target: '_blank', rel: 'noopener', textContent: 'Open settings.js on GitHub'}),
        el('button', {type: 'button', textContent: 'Undo all changes', onclick() {
          window.SITE = JSON.parse(published); render(); try { localStorage.removeItem(KEY); } catch {} build(); }})));
  };
  build(); document.body.append(panel); render();
};
