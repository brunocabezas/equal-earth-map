# docs/agent-workflow

- **Goal:** link the shared guidelines, record this project's exceptions, and add the commit hook, PR template, and worklog.
- **Status:** ready for review

## Decisions

- 2026-12-31: `AGENTS.md` is the project file; `CLAUDE.md` imports it so Claude Code loads the same rules.
- 2026-12-31: skip `DATA-SOURCES.md`. The atlas draws Natural Earth in bulk.
- 2026-12-31: keep `master`, bun, GitHub Pages, worktrees, and the 320px floor in the project file.

## Done

- Linked `WORKFLOW.md` and `WEBAPP.md` from `AGENTS.md`, with exceptions.
- Added `commit-msg` and `pre-push` hooks, a PR template, and this worklog.
- Documented enabling hooks once per clone in the README.

## Verification

- Hook script: a conventional subject and a merge subject pass; a missing type, a capitalised subject, a trailing period, an 80-character line, and a missing blank second line fail.
- Pre-push script refuses `refs/heads/master`.

## Open questions / follow-ups

- Check CI on every push, and deploy on a GitHub release: separate branch.
- Size and axe checks (`check:dist`) after CI exists.
