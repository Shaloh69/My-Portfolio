# DECISIONS

> One line per decision: date — decision — reason. Record every library used with its license.

## Decisions
- 2026-09-29 — Hooks are Node scripts (`.claude/hooks/*.mjs`) — the dev machine is Windows; Node runs the same everywhere.
- 2026-09-29 — Format and Stop hooks skip until `package.json`/Prettier exist — otherwise the Stop hook would block every turn in Phases 0–2.
- 2026-09-29 — Stop hook skips when no code files are uncommitted, and allows the stop after 3 consecutive failures — `pnpm verify` already gates commits; avoids an endless loop (rule 1.2.8: log a Blocker instead).
- 2026-09-29 — Initial commit on `main`, Phase 0 work on `phase-0-setup` — a new repo needs a base commit; rule 1.5 forbids direct pushes to `main`.
- 2026-09-29 — Pushing to `main`, force-pushing and reading `.env*` are denied in `.claude/settings.json`; `vercel --prod` always asks — rules 1.5 and 1.3.

## Libraries and licenses
| Library | Version | License | Used for | Source verified (LICENSE file URL) |
|---|---|---|---|---|
