# Landing prototype: Spark Orbit (gold + teal)

Standalone, no-build prototype of the Qulixlabs landing experience. It is a design reference for the
Next.js site in this repo, not part of the app build.

Run it: open `index.html` in a browser, or `npx serve landing-prototype`.
Reset the once-per-session intro: clear `sessionStorage` (key `qulix-intro-seen`) and reload.

## Files
- `index.html`: markup, the `#qx` logo symbol, the intro layer, boot script that sets `intro-on` / `intro-skip`.
- `styles.css`: tokens in `:root` (`--gold`, `--signal` teal), layout, cards, approach, logo animation.
- `app.js`: content (`SITE`, `COLLECTIONS`), SVG card visuals (`V`), carousels, detail panel, hero neural
  field (`heroBackground`), opening particle animation (`runIntro`), lifecycle section (`renderApproach`).
- `logo-concepts-orbit-ai.html`: the three AI treatments of the Orbit Q mark that led to Spark Orbit.

## Design decisions
- Charcoal `#050505`, gold `#C9A55C`, ivory text. Teal `#6FE3D2` is the single cool accent and only means
  "the AI is live": the orbiting spark, its trail, signals on links, data-flow dashes on cards.
- Logo is "Spark Orbit": a Q ring with a smaller X. The `.first-run` class (added to `#heroQx` when the
  opening plays) makes the spark lap the ring once, touch the X where the Q's tail crosses it, and a pulse
  runs down the X so the two right-hand ends glow a single time. Later visits just orbit.
- Copy follows the real Qulixlabs services. "Products" are labelled "Exploring", contact details are
  placeholders, and nothing claims achievements, partners or stats.
- Reduced motion is respected everywhere (static mark, no intro motion).

## Porting to the Next.js site
The site already has the gold theme and an orbit intro (`src/components/layout/intro.tsx`). To port:
swap the logo in `src/components/brand/logo.tsx` for the `#qx` symbol, add the `.hero-spark` markup and CSS
from here to the hero, and add the teal `--signal` token to `src/app/globals.css`.
