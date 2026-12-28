# sacredholes.com

- `settings.js`: the menu on every page, and the front page's words, buttons, links, colors and motion settings. Start here.
- https://sacredholes.com/?edit: the same settings as a live panel. Copy the result into `settings.js`.
- `index.html`: the front page's shell.
- `menu.js`, `menu.css`: the top menu. A new page needs both, plus `settings.js` and `<nav class="menu">`.
- `front.css`: the front page's styling.
- `page.js`, `editor.js`: put the settings on the page, and run the edit panel.
- `swarm.js`, `swarm.css`: the cursors that rebuild the front page as you scroll. Any element with `data-layer="text|drag|box|image|line"` gets built; the `swarm` settings turn it off or change the crowd.
- `crest.js`: the 3D DNA helix in the hero.
- `front.notice` in `settings.js`: the yellow demo bar. Keep it until a licensed clinician and secure booking are in place.
- `figures.js`: the small DNA, heartbeat and dividing-cell drawings.
- `art/`: microscope pictures from Wellcome Collection, CC BY 4.0. That license needs the credit line under each picture (`credit` in `settings.js`) to stay.
- `game/index.html`: page 2, at sacredholes.com/game/: the game, then the goods. It uses the same styling and scripts as the front page. Its words and products are under `page2` in `settings.js`.
- `art/goods.svg`: the product drawings. A product's `drawing` is the name of one of its symbols.

The game itself lives in https://github.com/daniel38016/sacred-holes and is played at https://daniel38016.github.io/sacred-holes/
