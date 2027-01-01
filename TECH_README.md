# Equal Earth Map: technical README

How the project is built, run, and published. For what it is and why, see the [README](README.md).

Interactive Equal Earth world atlas at [equalearthatlas.com](https://equalearthatlas.com/). Static HTML, CSS, and TypeScript, with no client framework. Shared rules live in [`AGENTS.md`](AGENTS.md).

## Run

```bash
bun install
bun run serve
```

That bundles D3 and TopoJSON into `vendor/`, compiles `src/` into `dist/`, writes the language and country pages, joins the page's scripts into `dist/atlas.js`, hashes the CSS and JS filenames, then serves the site on port 8777. Open http://127.0.0.1:8777/

```bash
bun run check        # Prettier, ESLint, TypeScript
bun run build        # vendor files, TypeScript, generated pages, downloads, joined and hashed JS, hashed CSS
bun run check:dist   # after a build: page weight, CSP, WCAG 2.2 AA with axe, and script errors
```

`check:dist` and `readme:images` need `CHROME` set to a Chrome or Chromium binary. On some Linux systems Chrome also needs `CHROME_ARGS=--no-sandbox`.

Enable the commit hooks once per clone:

```bash
git config core.hooksPath .githooks
```

Work on a topic branch, not `master`. Branch names are `type/short-kebab-description`.

## URLs

- `/` English home. `/es/`, `/fr/`, `/pt/`, `/ar/`, `/zh/`, `/ru/` the other languages.
- `/country/<slug>/` and `/<lang>/country/<slug>/` one country. The slug is the English name, lowercased, with accents removed.
- View options stay in the query: `compare`, `center`, `on`, `off`, `about=open`.
- Old `?lang=` and `?country=` links redirect to the matching path.
- `/data/countries.csv`, `/data/countries.json`, and `/data/countries/<slug>.json` are the country figures.

`scripts/build-pages.mjs` writes those pages and files from `index.html` and `data/countries-50m.json`. They are generated, not committed. It also writes `dist/sizes.js`, the same figures for the place cards and the stripes.

## Data

- Equal Earth projection by Bojan Šavrič, Tom Patterson, and Bernhard Jenny
- Vectors: Natural Earth 1:50 million, in `data/`
- Political wall map by Tom Patterson, public domain, `maps/political.jpg`
- Physical wall map: BMZ German edition, `maps/physical.jpg`

Country names stay in English until translated place data exists. The CSV and JSON files use those English names.

## README pictures

The pictures in the README are taken from the running site:

```bash
bun run build && bun run serve
CHROME=/path/to/chrome bun run readme:images
```

Take them again when the map, the place card, or the Download menu changes how they look.

## Version in About

The deploy writes the live tag and commit into `version.js` when a release publishes the site, then joins the scripts again. About shows both. That file is not committed with a new stamp. A push to `master` does not deploy.

Locally it shows `local`.

## Deploy

Publishing a GitHub release (`vX.Y.Z` on `master`) deploys to production. A manual workflow run redeploys a version tag. GitHub Pages has one production URL, so a branch has no separate preview host.

## Analytics

Visit counts use [GoatCounter](https://www.goatcounter.com/) (no cookies). The site name is `equal-earth-map`.

Optional PostHog: set `posthogKey` in `src/site-config.ts`.
