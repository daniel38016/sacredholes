# sacredholes.com

Five pages, each one shell plus shared scripts:

- `index.html` (Home), `peek/` (Peek, the daily puzzle), `game/` (Game), `lab/` (Lab, the pathology demo), `finds/` (Finds, the wall of objects).
- `settings.js`: every word, tab, color and motion setting. Start here.
- Add `?edit` to any page's address for the same settings as a live panel. Copy the result into `settings.js`.
- `page.js`: puts the settings on each page, and runs the filter, shuffle and keep on Finds.
- `liquid.js`: the dark liquid surface, the edges that ripple, and the marker behind the tabs. `motion.flow` in `settings.js` sets how lively it is; `motion.liquid: false` turns the surface off.
- `enter.js`: opens each page as a hole where you tapped, and sends old addresses to their new page.
- `peek.js`: the daily puzzle. Objects come from `finds.items` in `settings.js`; `like` lists three lookalikes for the wrong answers. Every object has its turn before any repeats, so more photos means more days. Adding or removing an object changes the running order, including today's.
- `swarm.js`, `swarm.css`: the cursors that build the headline on the first page of a visit. `swarm` in `settings.js`.
- `crest.js`, `figures.js`: the 3D helix and the small lab drawings.
- `front.css`, `menu.css`: the styling.
- `lab.notice` in `settings.js`: the yellow demo bar. Keep it until a licensed clinician and secure booking are in place.
- `finds.shops` in `settings.js`: plain links to items in real shops. No tracking or affiliate codes.
- `art/finds/`: the 35 object photos. `art/game-street.webp`: a frame from the game.

- `build.mjs`: run `node build.mjs` after changing `settings.js`. It copies the words into the HTML for search engines and AI tools, and writes `robots.txt` and `sitemap.xml`.

Visitors who ask their device for less motion get a still page.
