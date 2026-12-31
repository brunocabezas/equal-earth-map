# fix/seo-meta-copy

- **Goal:** keep every language title at 60 characters or fewer and every description between 110 and 160, and allow large image previews.
- **Status:** ready for review

## Decisions

- 2026-12-31: crawlers still see the English HTML. Language URLs stay a later task. The strings still need to fit when the UI switches language.

## Done

- Shortened Spanish, French, and Portuguese titles.
- Shortened Spanish, French, Portuguese, and Russian descriptions.
- Lengthened the Chinese description.
- Home robots meta is `index, follow, max-image-preview:large`.

## Verification

- Character counts: titles ≤ 60, descriptions 110–160 in all seven languages.
- `bun run check` passes.

## Open questions / follow-ups

- Pre-rendered language URLs, so crawlers see each language.
