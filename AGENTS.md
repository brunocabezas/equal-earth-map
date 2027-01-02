# Equal Earth Map

Interactive Equal Earth world atlas at https://equalearthatlas.com/. Equal Earth is the home view; Mercator is a comparison overlay. Static HTML/CSS/TypeScript, no client framework. Serve with `bun run serve` on port 8777.

## Shared guidelines

This project follows the shared guidelines in `dev-guidelines`: how work moves through git, and what a public web app must meet. Read them before the first change in a session. This file wins where the two disagree.

@~/code/dev-guidelines/WORKFLOW.md

@~/code/dev-guidelines/WEBAPP.md

On another machine, in a cloud session, or with another agent, read them at https://github.com/brunocabezas/dev-guidelines.

- Default branch: `master`. Every task gets a `<type>/<slug>` branch from it; never commit to it directly. Hooks live in `.githooks/`: run `git config core.hooksPath .githooks` once per clone.
- Check command, run before every commit: `bun run check`. Then `bun run build`. Before committing a change to the pages, also `bun run check:dist`.
- Local server: `bun run serve` or `bun run dev` (port 8777). `bun run build` bundles D3 and TopoJSON into `vendor/` and the page's own scripts into `dist/atlas.js`.
- To-do list: GitHub issues on `brunocabezas/equal-earth-map`. Open follow-ups from a worklog go there, and finished ones come out, in the same PR.
- Commit scopes: `map` (canvas, projection, layers, search), `chrome` (top bar, legend, place card, menus), `i18n`, `seo`, `data` (Natural Earth files), `about`, `docs`, `ci`. Leave the scope out only when a change really spans the repo.

## This repo

Two worktrees exist so two agents can work at once, each on a different branch:

- `code/equal-earth-map`
- `code/equal-earth-map-ts`

Stay in the workspace this session was opened in. Do not edit files, run the app, or issue git commands in the sibling directory. Do not check out a branch that another worktree already has (`git worktree list`). Create a new topic branch instead. Do not move, remove, or prune worktrees to resolve a collision.

Layout floor is **320px**. Compact chrome, overlay legend, menus, and place cards must stay fully visible there: no overflow under zoom, no clipped labels, no horizontal page scroll. Check 320px when changing layout or copy.

UI chrome, About, and metadata switch among English, Spanish, French, Portuguese, Arabic, Chinese, and Russian. Country and city names stay in English until translated place data exists. Visit counts use GoatCounter with no cookies.

## Exceptions to WEBAPP.md

- **Canvas atlas.** The map is drawn in the browser. With JavaScript off the interactive globe cannot run. About text and wall-map downloads still need a readable fallback.
- **D3.** A slim D3 build (geo, zoom, selection) plus TopoJSON draws Equal Earth and Mercator. About 26 KB gzipped together.
- **Web fonts.** Source Sans 3 and Source Serif 4, self-hosted WOFF2, about 78 KB for the Latin files. `DESIGN.md` locks those faces. `check:size` allows 85 KB.
- **First view.** After the preview countries, the atlas loads Natural Earth 1:50 million coasts (about 225 KB gzipped) so outlines stay accurate. With Save-Data on, they wait for the first zoom. Size figures come from the build, not from the browser. Places load when search opens or the cities or labels layer is on (about 30 KB gzipped). Lakes and rivers load only when those layers are on. First-view data is about 285 KB gzipped, over the 150 KB budget, because the 1:50 million coasts are part of it.
- **Generated pages.** `bun run build` writes language homes, one page per country, and the country CSV/JSON files. Those outputs stay out of git; CI and deploy generate them.
- **GitHub Pages.** The site is already live there. The host cannot set `_headers`. HTML is cached for 10 minutes. There is one production URL, so a branch has no separate preview host. The Content Security Policy is in a `<meta>` tag. Browsers ignore `frame-ancestors` in a meta tag, and the host cannot send `X-Frame-Options`. GoatCounter (`gc.zgo.at` and `equal-earth-map.goatcounter.com`) is the analytics origin. Build writes hashed CSS and JS names; the host still will not send a one-year cache.
- **Place card buttons.** Copy link, Copy JSON, and Download JSON are icons at every width, without their words from `48em` up: with them the card covered up to 39% of the map. The words are tooltips and stay in the HTML for screen readers. On touch the icons take a tap 44px high but only 32 to 38px wide, not 44px. With 44px each they stood 16px apart, which looked loose and pushed the icons under most names at 320px.
- **Phone Download.** The guideline wants a Download button on the first screen. On a phone that menu is not ready, so the header button stays off below `45.0625em`. Country CSV and JSON sit in About, which the info button opens. Wide screens keep the header Download menu.
