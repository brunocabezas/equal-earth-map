# ci/chrome-close-hang

- **Goal:** the scripts that open Chrome always end, and leave nothing running.
- **Status:** ready for review

## Decisions

- 2027-01-02: `close()` waits for the Chrome process to end, not for its answer to `Browser.close`. Chrome can end before it answers, and then the script waited forever.
- 2027-01-02: if Chrome is still running 10 seconds after being asked to close, it is killed. It usually takes less than one second.
- 2027-01-02: same fix as in politicos-discolos (#21 there).

## Done

- `close()` in `scripts/lib/chrome.mjs` no longer hangs. It also works if Chrome had already ended by itself.

## Verification

- 40 real opens and closes: the old script hung in 1, the new one in 0, the slowest in 0.8 seconds.
- With Chrome's answer blocked, the old one hangs every time and the new one ends in 0.2 seconds. With the request to close blocked too, the new one ends in 10.
- `bun run check`, `bun run build` and `bun run check:dist` pass.

## Open questions / follow-ups

- None.
