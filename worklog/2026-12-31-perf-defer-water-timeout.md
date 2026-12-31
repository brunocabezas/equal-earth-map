# perf/defer-water-timeout

- **Goal:** stop lakes and rivers from loading on first visit, and fail a hung data request instead of spinning forever.
- **Status:** ready for review

## Decisions

- 2026-12-31: 15 second timeout on every map data fetch.
- 2026-12-31: lakes and rivers load when those layers turn on, including from a shared URL.

## Done

- Map JSON uses `fetch` with `AbortSignal.timeout`.
- Lakes and rivers wait until Lakes or Rivers is on.

## Verification

- `bun run check` passes.
- Headless Chrome first visit requested preview, 50m countries, and places; lakes and rivers stayed off the network.
- `?on=lakes` requested both lakes and rivers.

## Open questions / follow-ups

- Load only the active language file, to cut `i18n.js`.
