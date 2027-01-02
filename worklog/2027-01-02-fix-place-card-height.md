# fix/place-card-height

- **Goal:** a shorter place card on phones: smaller round buttons, and no empty gap under them.
- **Status:** ready for review

## Decisions

- 2027-01-02: the gap was the empty line kept for "Link copied". The message now sits beside the buttons and takes no space until there is one.
- 2027-01-02: the buttons are 32px circles that still take a tap across 44px. They sit 12px apart, so the tap areas meet and don't overlap. Their icons have a thinner line.
- 2027-01-02: from `48em` the buttons keep their labels and size, and only the gap goes. In most languages there is no room beside them, so the message opens a line under them and the card grows by 22px after a copy.
- 2027-01-02: a city card no longer shows the country's buttons. The script already hid them, but `display: flex` won over the `hidden` attribute, so Tokyo opened after Russia offered Russia's file.

## Done

Russia's card, height in px:

|                 | master | this branch |
| --------------- | ------ | ----------- |
| English, 375px  | 254    | 220         |
| English, 320px  | 254    | 220         |
| Russian, 320px  | 310    | 276         |
| Arabic, 375px   | 238    | 204         |
| English, 1280px | 293    | 273         |

The gap under the buttons goes from 28px to 8px.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- Seven languages at 320, 375, and 1280px: 44px tap areas on phones, no overflow, and the card keeps its height on phones after a copy.
- Looked at the card in Pair, a city card, Russian and Arabic at 320px, and desktop after a copy.
- Not tested on a real phone.

## Open questions / follow-ups

- None.
