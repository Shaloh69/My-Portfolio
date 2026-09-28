---
name: visual-pass
description: Section 5.2 implementation pass for one portfolio section — screenshots at 3 viewports × 3 modes, compare to PLAN.md, console + axe checks, real-input interaction tests, fix loop (max 3), preview check and visual-reviewer handoff. Invoke as /visual-pass <section>.
argument-hint: <section>
---

Run the implementation pass for section **$ARGUMENTS**.

1. **Server.** Reuse a running `pnpm dev` if one answers on http://localhost:3000; otherwise start it in the background.
2. **Screenshots.** With Playwright MCP, capture the section at 390×844, 768×1024 and 1440×900 in three modes:
   - Game mode (default).
   - Classic mode (navbar toggle, or `localStorage` mode key set before load).
   - Reduced motion (emulate `prefers-reduced-motion: reduce`).
   Wait for `data-ready="true"`, disable animations for the capture, save to `docs/screens/$ARGUMENTS/<mode>-<width>-v<N>.png`. View at most 2 images at a time.
3. **Compare** against the section spec in `docs/PLAN.md`, the chosen reference screenshots, goals G1–G9 and rules 1.8–1.9.
4. **Health.** `browser_console_messages` must show 0 errors or warnings. Run axe (`pnpm test:e2e -- tests/e2e/a11y.spec.ts` or inject axe) with 0 serious/critical.
5. **Real input.** Tab order + visible focus ring; loader skip with Esc; terminal commands; game keys move pieces only while the game is focused and page scroll works after exit; Konami code; tap targets ≥ 44 px; no horizontal scroll.
6. **Fix loop.** List differences under the section in `docs/PROGRESS.md`, fix, and re-run from step 2. **Maximum 3 iterations**, then stop and report what is still open.
7. **Preview.** Run `pnpm verify`, commit, push the branch, then run `/preview-check`. Hand off to the `visual-reviewer` subagent with the preview URL and section name.
8. **Record.** Fill the section's Definition of Done table in `docs/PROGRESS.md` with evidence (screenshot paths, test summary, Lighthouse scores, reviewer verdict). Delete older `v<N>` screenshots.

Mark the section Done only if every Definition of Done item has evidence. Otherwise leave it "In progress" and list the failing items.
