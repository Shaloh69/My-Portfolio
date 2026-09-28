# Shem Joshua Dumpor — Portfolio ("Developer Quest")

Animated, game-like, SEO-optimized portfolio for a freelance Full-Stack & AI Developer (Cebu, PH).
Next.js App Router + TypeScript strict + Tailwind + shadcn/ui, hosted on Vercel. Full spec: `portfolio-claude-code-prompt.md` (Part B).

## Commands (exist from Phase 3)
- `pnpm dev` — local dev server · `pnpm build` — production build
- `pnpm verify` — typecheck + lint + e2e (run before every commit) · `pnpm verify:quick` — Stop-hook subset
- `pnpm test:e2e` · `pnpm test:visual` · `pnpm test:preview` (needs `PLAYWRIGHT_BASE_URL` + bypass secret)
- `pnpm lighthouse` — Lighthouse CI against the preview URL

## Goals
- G1 Hireable in 10 s on a phone, even skipping every animation.
- G2 Memorable: one signature interaction per page, "Developer Quest" retro-arcade theme.
- G3 Fast: meets rule 1.7 bars with animations on.
- G4 Accessible, fun is optional: keyboard/SR/touch, reduced motion, Classic mode.
- G5 Honest: every fact from docs/CONTENT.md; game stats never invented.
- G6 On brand: navy/orange/beige, Montserrat, ringed circular photo, dotted timeline.
- G7 Site is proof of skill: real test counts + Lighthouse score from CI.
- G8 Resume + email ≤ 2 clicks from every page, both modes.
- G9 Findable: ranks first for "Shem Joshua Dumpor"; follow spec Section 4.5.

## Honesty rules
- **IMPORTANT: Never invent facts — use docs/CONTENT.md only.** Missing detail → visible `[ADD …]` placeholder, logged in PROGRESS.md.
- Never write "thesis", "capstone", "school project", "doctorate". Client work = paid freelance client work; no payment amounts.
- No claims of OpenAI, LangChain/Graph/Smith, RAG, vector DBs, AWS, Azure, GraphQL, Firebase, WordPress/WooCommerce, Laravel, Vue, n8n, GSAP, Three.js (Three.js only as "project use in BEPVY/Solence").
- CV projects are computer vision, not LLM; AIRAT-NA/UCWays are algorithms, not ML. Only LLM evidence = Claude Code/MCP workflow (OCTA).
- Game stats/achievements map 1:1 to CONTENT.md facts. No skill levels, HP bars or percentages.
- Public contact = email, GitHub, LinkedIn only. Photo = `assets-input/profile.jpg` only.

## Definition of Done (IMPORTANT)
**IMPORTANT:** A section is "Done" only when ALL are true, with evidence in docs/PROGRESS.md:
- [ ] Rules 1.1–1.9 followed; `content-auditor` reports 0 unsupported claims
- [ ] Applicable goals G1–G9 checked, one-line note each
- [ ] `/visual-pass`: 390/768/1440 × Game/Classic/reduced-motion, 0 open diffs, screenshot paths recorded
- [ ] Committed Playwright tests (e2e, a11y, console, visual, games) pass locally AND on the Vercel preview
- [ ] Lighthouse on the preview meets rule 1.7 (scores recorded)
- [ ] SEO checks pass (title/description, one h1, canonical, OG image, JSON-LD, server HTML)
- [ ] `visual-reviewer` approves with fresh context, incl. "not generic / fun factor"
Any failure → status stays "In progress" with failing items listed. Never write done/complete/✅ otherwise.

## Context rules
- One phase per session. End: update PROGRESS.md, commit, say "Phase N done. Run /clear, then ask me to continue."
- Start of session: read CLAUDE.md + docs/PROGRESS.md; other docs only when needed.
- Delegate research/reviews to subagents; they write to files and return ≤ 300 words.
- Read narrowly (grep/glob first); never read node_modules, lockfiles, .next/, .vercel/, build output; `| tail -n 60`.
- Screenshots to disk, view ≤ 2 at a time. After 2 failed fixes, log a Blocker and ask.

## Workflow
- Explore → Plan → Implement → Verify → Commit. One section at a time.
- Branch per phase/section (`phase-4-hero`); merge to `main` only after DoD passes on the preview URL.
- Never push to `main` directly, never force-push, never `vercel --prod` without asking. Conventional commits.
- Ask before adding dependencies not in spec Section 4.1. STOP points: end of Phase 1, end of Phase 2, before Phase 8 deploy.

## Docs map
- `docs/CONTENT.md` — facts (only source of truth)
- `docs/PLAN.md` — sitemap, section specs, tokens, budgets, test plan
- `docs/PROGRESS.md` — status, DoD evidence, blockers, placeholders
- `docs/DECISIONS.md` — decisions + one-line reasons, licenses used
- `docs/TEMPLATE_RESEARCH.md` — Phase 1 research
- `docs/SEO_LAUNCH.md` — launch checklist (Phase 8)

## Compaction
When compacting, preserve: current phase, modified files, open Definition of Done items, failing checks, verify commands, and the latest preview URL.
