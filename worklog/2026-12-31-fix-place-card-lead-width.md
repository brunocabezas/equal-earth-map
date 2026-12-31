# fix/place-card-lead-width

- **Goal:** Let the place-card decoder use the full card width, and stop repeating the compare-off restore chip inside an open place card.
- **Status:** ready for review

## Decisions

- 2026-12-31: Desktop rest legend keeps the 28ch lead wrap. Inside a place card the lead uses the full card width.
- 2026-12-31: With Mercator off, the restore chip stays on the rest legend only. An open place card already explains size, and the night-bar switch turns the stripes back on.

## Done

- Country and city cards no longer wrap the decoder in a narrow column with empty space on the right.
- With comparison off, an open place card ends at the size sentence and measures. Closing the card brings the rest restore chip back.

## Verification

- `bun run check` and `bun run build` pass.
- Brazil card checked at 320, 375, 721, and 1280, plus Arabic and French. City card checked at 320 and 1280.
- Compare-off checked for Brazil, Greenland, Paris, rest legend, close-to-rest, and turning the Mercator switch back on.

## Open questions / follow-ups

- None.
