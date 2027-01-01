# Equal Earth Map

Interactive, zoomable Equal Earth world map. Countries and continents keep their true relative sizes, unlike Mercator web maps.

Live site: https://trueearthmap.com/

## What you can do

- **Interactive atlas** — Natural Earth 1:50 million vectors in the Equal Earth projection, with pan/zoom, search, layers, and a Mercator comparison.
- **Wall maps** — original Patterson political map and BMZ physical map, available as downloads.

## Git workflow

Work on a topic branch, not `master`. Name branches `type/short-kebab-description`.

| Prefix     | Use                                             |
| ---------- | ----------------------------------------------- |
| `feat`     | New user-facing behavior                        |
| `fix`      | Bug fix                                         |
| `data`     | Dataset or content changes                      |
| `refactor` | Code change with no behaviour change            |
| `perf`     | Faster or lighter, same behaviour               |
| `docs`     | README, AGENTS, worklog                         |
| `build`    | Dependencies, bundler, compile setup            |
| `ci`       | GitHub Actions, deploy config                   |
| `chore`    | Tooling and housekeeping that fits nowhere else |

Examples: `feat/topbar-filters`, `fix/always-overlay`, `chore/unvendor-cursor-skills`.

Two worktrees exist so two agents can work on the same repo without sharing a directory:

- `code/equal-earth-map`
- `code/equal-earth-map-ts`

Each session stays in the workspace it was opened in, on its own branch. Git will not check out the same branch in both worktrees.

Cursor agents pick this up from `.cursor/rules/git-workflow.mdc` in every session. Shared project rules live in [`AGENTS.md`](AGENTS.md).

Enable the commit hooks once per clone:

```bash
git config core.hooksPath .githooks
```

## Run locally

```bash
bun install
bun run serve
```

That installs D3 and TopoJSON from npm, copies their minified files into `vendor/` (gitignored), compiles TypeScript from `src/` into `dist/`, then serves the site. Open http://127.0.0.1:8777/

`bun run check` format-checks, lints, and type-checks without emitting files. `bun run check:dist` checks the built site’s weight, Content Security Policy, and WCAG 2.2 AA with axe. npm works the same way if you prefer it.

## Version in About

GitHub Pages writes the live tag and commit into `version.js` when a release publishes the site. About shows both, so they match what GitHub actually shipped. That file is not committed with a new stamp. A push to `master` does not deploy.

Locally it shows `local`. There is no git hook.

## Data

- Equal Earth projection by Bojan Šavrič, Tom Patterson, and Bernhard Jenny
- Political wall map by Tom Patterson (public domain)
- Physical wall map: BMZ German edition
- Vectors: [Natural Earth](https://www.naturalearthdata.com/)

## Analytics

Visit counts use [GoatCounter](https://www.goatcounter.com/) (no cookies). Create a site named `equal-earth-map`, then open https://equal-earth-map.goatcounter.com/ to see visitors.

Optional PostHog: set `posthogKey` in `src/site-config.ts`.
