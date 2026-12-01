# PROGRESS

> Read this and CLAUDE.md at the start of every session. A section is **Done** only when every Definition of Done row has evidence (CLAUDE.md, rule 1.10).

## Current phase
**Phase 0 — Setup: In progress.** All Section 2 files exist. Playwright MCP registered 2026-09-29 (`claude mcp list` → `playwright ✓ Connected`); only the example.com screenshot check is left, and it needs a fresh session.

## Phase status
| Phase | Status | Branch | Notes |
|---|---|---|---|
| 0 Setup | In progress | `phase-0-setup` | MCP registered + connected; example.com screenshot still open (needs restart) |
| 1 Template research | Not started | | STOP for Shem's choice |
| 2 Plan | Not started | | STOP for approval |
| 3 Scaffold | Not started | | |
| 4 Home sections | Not started | | |
| 5 Game features | Not started | | |
| 6 Pages + SEO | Not started | | |
| 7 Quality gate | Not started | | |
| 8 Production | Not started | | STOP before deploy |

## Latest preview
- URL: _none yet_
- Tests: — · Lighthouse: —

## Blockers
- **Playwright MCP tools not loaded in the current session.** Server added 2026-09-29 (local scope, `C:\Users\Shaloh\.claude.json`); health check passes; Chrome and `ms-playwright/chromium-1234` are installed. Restart Claude Code, confirm with `/mcp`, then screenshot https://example.com to `docs/screens/phase0-example.png` to close Phase 0. Two reloads did not help; likely the VS Code extension keys the project path differently (e.g. `d:/…`). Fix: `claude mcp add --scope user playwright -- npx @playwright/mcp@latest --headless`, then restart VS Code.
- **GitHub repo empty.** Remote added 2026-09-29: `origin` → https://github.com/Shaloh69/My-Portfolio.git (public, empty). Needs a one-time push of `main` (Shem's OK) before PRs work.
- **`assets-input/` missing:** `profile.jpg`, `resume-ai-developer.pdf`, `resume-full-stack.pdf`. (Needed by Phase 3.)
- **Vercel project + `VERCEL_AUTOMATION_BYPASS_SECRET`** not set up (Part A steps 5–6). (Needed by Phase 3.)

Resolved 2026-09-29: **Vercel CLI auth.** `vercel login` fails on this PC (non-ASCII computer name → ByteString header error), so auth uses a user-level `VERCEL_TOKEN` env var instead; `vercel whoami` → `dumporshemjoshua-6932`.
Resolved 2026-09-29: **GitHub CLI auth.** `gh auth status` → logged in as `Shaloh69`, HTTPS, scopes `repo`, `workflow`.

## Placeholders for Shem
- `[ADD LINKEDIN URL]` — docs/CONTENT.md › Identity
- `[ASK SHEM FOR LINK AND DESCRIPTION]` — Unithrift, docs/CONTENT.md › Personal projects

## Definition of Done tables
> Status values: Not started · In progress (list failing items) · Done (only when every row has evidence).

### Layout / nav / footer (Classic toggle)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Hero (Player 1 start screen)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### HUD / XP bar
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Achievements board
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### About
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Skill tree
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Experience timeline
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Quest board
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Side quests
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Contact (Save point)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Loading screen
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Terminal / command palette
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Achievements system
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Konami easter egg
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Sound toggle
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Case studies (/projects/[slug])
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Arcade (/arcade)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### Resume (/resume)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### 404 game
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### How this site was built
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |

### SEO layer (4.5)
Status: Not started
| DoD item | Pass? | Evidence |
|---|---|---|
| Rules 1.1–1.9 + content-auditor 0 unsupported claims | | |
| Goals G1–G9 (applicable, one line each) | | |
| Playwright pass 390/768/1440 × Game/Classic/reduced (0 open diffs) | | |
| Committed tests pass locally + on preview | | |
| Lighthouse on preview meets rule 1.7 | | |
| SEO checks (4.5 + seo.spec.ts) | | |
| visual-reviewer approval (incl. not-generic / fun factor) | | |
