# chore/old-verification-tag

- **Goal:** remove the Search Console verification tag left over from trueearthmap.com.
- **Status:** ready for review

## Decisions

- 2027-01-02: no tag replaces it. Both domains are verified in Search Console by a DNS TXT record, and equalearthatlas.com has a different code from the one in the tag.
- 2027-01-02: both TXT records stay, trueearthmap.com's at Cloudflare and equalearthatlas.com's at GoDaddy. Without them, Search Console can drop access to the property.

## Done

- Removed the `google-site-verification` meta tag from `index.html`, and with it from the language and country pages built from that file.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- No built page contains the tag.
- Both domains still return their `google-site-verification` TXT record.

## Open questions / follow-ups

- None.
