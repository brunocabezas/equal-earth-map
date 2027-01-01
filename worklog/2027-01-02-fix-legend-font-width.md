# fix/legend-font-width

- **Goal:** the legend card keeps one size while the page loads (#44). Same for the map canvas in Arabic, found with the same test. Also, `check:dist` fails on script errors, as the shared guidelines now ask (dev-guidelines#19).
- **Status:** ready for review

## Decisions

- 2027-01-02: the card's text column was `28ch`. A `ch` is the width of a 0 in the current font, so the column narrowed when Source Sans 3 arrived. It is now `12.5rem`, which keeps the English line breaks.
- 2027-01-02: the card itself is at least `15rem` wide, enough for the longest row in every language but Russian. Without that, Portuguese still moved, because a row label set the width there.
- 2027-01-02: a system font (Arial, Liberation Sans, or Roboto) scaled to Source Sans 3's widths stands in until the web font arrives. This steadies all Latin text, not only the legend.
- 2027-01-02: Russian uses system fonts only. The web font has no Cyrillic, so mixing it in gave two typefaces in one line and a card that changed width. Arabic and Chinese already worked this way.
- 2027-01-02: the two canvases are full size from the stylesheet. They started at 300 x 150 and grew when the script ran. In a right-to-left page that moves their starting edge, which counts as a layout shift.
- 2027-01-02: tried `text-wrap: balance` with a wider column instead of a minimum card width. It broke the English text in worse places.
- 2027-01-02: script errors are caught in the browser run that `check:a11y` already does, so there is no new script and no extra time. It also fails on any of the site's own files that is missing or doesn't load.

## Done

Web font delayed by 1.2 s, card width before and after it arrives:

|                    | master        | this branch   |
| ------------------ | ------------- | ------------- |
| English, 1280px    | 248 → 229.5   | 240 → 240     |
| Portuguese, 1280px | 259.5 → 238.8 | 240 → 240     |
| Russian, 1280px    | 248 → 241.5   | 244.7 → 244.7 |
| English, 375px     | 250 → 221     | 220.7 → 220.6 |
| Arabic CLS, 1280px | 1.42          | 0.001         |
| Arabic CLS, 375px  | 0.17          | 0             |

- `check:dist` names the error and its file when a page breaks.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 axe checks).
- Seven languages at 1280, 800, 375, and 320px: height and line count never change, and the highest CLS is 0.005.
- Legend at rest and inside the Greenland card, in English, Portuguese, Russian, and Arabic at 1280, 725, 375, and 320px: no overflow and no page scroll. Inside the card and on phones, sizes are the same as before.
- Both stand-in fonts on this machine: Liberation Sans, which has Arial's widths, and Roboto, which Android uses. With Roboto the English card on a phone changes by 1.6px, and nothing else moves.
- Not tested on a real phone, a Mac, or Windows.
- The script-error check fails on four copies broken on purpose: an empty D3 bundle, a missing coasts file, an unhandled rejection, and a missing stylesheet. Accessibility rules alone passed the first three. Two full runs on the good build had no false alarms.

## Open questions / follow-ups

- None.
