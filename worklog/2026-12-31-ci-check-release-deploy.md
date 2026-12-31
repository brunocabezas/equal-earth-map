# ci/check-release-deploy

- **Goal:** check every push, and publish the live site only from a GitHub release.
- **Status:** ready for review

## Decisions

- 2026-12-31: keep bun in CI; this repo already builds with bun.
- 2026-12-31: GitHub Pages has one production URL, so a manual run deploys a version tag only.

## Done

- Added `check.yml` on every push: `bun run check` and `bun run build`.
- Replaced deploy-on-master-push with `deploy.yml` on a published release.

## Verification

- `bun run check` and `bun run build` pass locally.

## Open questions / follow-ups

- `check:dist` (size and axe) after this job exists.
- After this merges, publish a release to put later merges on trueearthmap.com.
