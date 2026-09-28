# Portfolio Build — Claude Code Prompt for Shem Joshua Dumpor (v3: animated, game-like, SEO-optimized, hosted on Vercel)

This file has two parts:

- **Part A — Setup.** Do these steps yourself before you start.
- **Part B — The prompt.** Copy everything under the Part B line and paste it into Claude Code.

---

## PART A — SETUP (do this yourself first, ~15 minutes)

1. **Install the tools:** Node.js 20+, pnpm, Git, the GitHub CLI (`gh auth login`), and the Vercel CLI (`npm i -g vercel`, then `vercel login`).
2. **Create an empty GitHub repo** (for example `portfolio`), clone it, and open a terminal in it.
3. **Add Playwright MCP to Claude Code**, so Claude can open websites, resize the browser and take screenshots:
   ```bash
   claude mcp add playwright -- npx @playwright/mcp@latest --headless
   ```
   Start a new Claude Code session afterwards so the tool loads, then run `/mcp` to confirm `playwright` is connected.
4. **Create a folder `assets-input/`** in the project and put these files in it:
   - `profile.jpg`: your profile photo (the one from your old CV).
   - `resume-ai-developer.pdf` and `resume-full-stack.pdf`: export both versions from your Claude Design canvas as PDFs.
5. **Connect the repo to Vercel.** On vercel.com, click Add New → Project → import your GitHub repo. From then on:
   - Every branch you push gets a **Preview** URL.
   - `main` becomes your live **Production** site.
6. **Let Playwright test your preview sites.** In your Vercel project, go to Settings → Deployment Protection and create a **"Protection Bypass for Automation"** secret. Previews are protected by default, and Playwright needs this secret to open them. Add it as a GitHub repo secret named `VERCEL_AUTOMATION_BYPASS_SECRET`.
7. **Start Claude Code in plan mode** so it researches and plans before editing anything:
   ```bash
   claude --permission-mode plan
   ```
8. **Paste Part B.** Between phases, type `/clear`, then send:
   > Read CLAUDE.md and docs/PROGRESS.md, then continue with the next phase.
9. **Choose your free domain** (you can do this during Phase 3):
   - **Easiest:** name your Vercel project `shem-dumpor` so your address becomes `shem-dumpor.vercel.app`. Having your name in the URL helps name searches.
   - **Better, still free:** claim a developer subdomain such as `shemdumpor.is-a.dev`. Open a pull request to the is-a-dev/register GitHub repo following their Vercel guide (https://docs.is-a.dev/guides/vercel/), then add it as your main domain in Vercel.
10. **After launch (Phase 8),** follow `docs/SEO_LAUNCH.md`, which Claude writes for you: Google Search Console, Bing Webmaster Tools, and linking your site from GitHub, LinkedIn and job-board profiles.

---

## PART B — THE PROMPT (copy everything below this line)

---

You are building an **outstanding, animated, game-like developer portfolio** for **Shem Joshua Dumpor**, a freelance Full-Stack & AI Developer from Lapu-Lapu City, Cebu, Philippines. It will be hosted on **Vercel**.

This must NOT look like a bland template. It should feel like playing a polished game, while still getting him hired: fast, accessible, honest, and easy for a recruiter to scan. Work in phases, verify everything with Playwright, and follow every rule below. **Nothing is "done" until it passes the Definition of Done (rule 1.10).**

# 0. GOALS (every page is judged against these)

- **G1 — Hireable in 10 seconds.** On a phone, a recruiter can see who he is, what he builds, and how to contact him or download his resume within 10 seconds of landing, even if they skip every animation.
- **G2 — Memorable, not a template.** Every page has at least one signature interaction that a generic template doesn't have. Game elements follow one consistent theme: **"Developer Quest,"** a retro-arcade meets modern-UI world in his brand colors. The theme fits naturally, since his OCTA project is about gamification (Octalysis).
- **G3 — Fast.** Meets the performance bars in rule 1.7, even with animations.
- **G4 — Accessible and optional fun.** Games and effects are never required to reach content. Everything works by keyboard, screen reader and touch, and respects reduced-motion settings. A **"Classic mode"** toggle turns off all game effects.
- **G5 — Honest.** Every fact comes from `docs/CONTENT.md`. Game elements (XP, levels, achievements) never invent stats about him.
- **G6 — On brand.** Matches his resume: navy, orange, beige, Montserrat headings, the circular photo with a white ring, and the timeline with dots.
- **G7 — The site is proof of skill.** Its code quality, tests, performance and AI-assisted workflow demonstrate what he claims. A "How this site was built" section shows real evidence: the stack, test counts, and a Lighthouse score from the latest CI run.
- **G8 — Recruiter shortcuts.** Resume download and email are reachable in 2 clicks or fewer from every page, in both Classic and Game mode.
- **G9 — Findable on a free domain.** Searching "Shem Joshua Dumpor" (and "Shem Dumpor") on Google and Bing shows this site first, with rich previews. Case studies rank for their project names. Follow Section 4.5 in full.

# 1. RULES YOU MUST FOLLOW

## 1.1 Honesty and content (highest priority)
1. Every fact on the site must come from `docs/CONTENT.md` (Section 3). Never invent clients, testimonials, metrics, user counts, years of experience, awards, certifications, or technologies.
2. Where a number or detail would help but is missing, insert a visible placeholder such as `[ADD METRIC]` and list it in `docs/PROGRESS.md` under "Placeholders for Shem".
3. Never use the words "thesis", "capstone", "school project", or "doctorate". Client projects are **paid freelance client work**. Never show payment amounts.
4. Do NOT claim OpenAI, LangChain, LangGraph, LangSmith, RAG, vector databases, AWS, Azure, GraphQL, Firebase, WordPress, WooCommerce, Laravel, Vue, n8n, GSAP or Three.js experience. Using a library to build this site does not count as his past experience.
5. Road Sentinel, EcoCharge, EngiRent and SafeWatch are **computer vision** projects, not LLM projects. AIRAT-NA and UCWays use algorithms (A*, Dijkstra, weighted scoring), not machine learning.
6. The only LLM evidence is his LLM-assisted development workflow (Claude Code, MCP, prompt and context engineering, as seen in OCTA).
7. **Game stats must be true.** No fake "skill levels", HP or power bars, or percentages for skills. Achievements and "stats" must map one-to-one to facts in CONTENT.md, for example "Quest complete: 8 client projects shipped". Visitor achievements (like "Explorer: viewed every project") are fine because they describe the visitor, not him.
8. Never publish his phone number or street address. Public contact is email, GitHub and LinkedIn only.
9. Use only `assets-input/profile.jpg` for his photo. Never generate or fetch other images of him.

## 1.2 Context management
1. **One phase per session.** At the end of each phase: update `docs/PROGRESS.md`, commit, then say: "Phase N done. Run /clear, then ask me to continue." Don't start the next phase unless I say so.
2. **Your memory lives in files, not the chat.** `CLAUDE.md` holds short permanent rules. `docs/CONTENT.md` holds facts. `docs/PLAN.md` holds the plan. `docs/PROGRESS.md` holds status, evidence, blockers and placeholders. `docs/DECISIONS.md` holds decisions with one-line reasons. `docs/TEMPLATE_RESEARCH.md` holds the research.
3. **At the start of every session,** read `CLAUDE.md` and `docs/PROGRESS.md` first. Read other docs only when the current task needs them.
4. **Keep CLAUDE.md under 80 lines.** Put details in `docs/`.
5. **Delegate research and reviews to subagents** (Section 2). Subagents write full findings to a file and return a summary of 300 words or less.
6. **Read narrowly.** Grep or glob before opening files. Never read `node_modules`, lockfiles, `.next/`, `.vercel/` or build output. Pipe long output through `tail -n 60`.
7. **Handle screenshots carefully.** Save them to disk. View at most 2 images at a time.
8. **After 2 failed attempts at the same fix, stop.** Log it under "Blockers" in PROGRESS.md and ask me before trying a third approach.
9. **When compacting,** preserve: the current phase, modified files, open Definition of Done items, failing checks, verify commands, and the latest preview URL.

## 1.3 Workflow
1. Follow **Explore → Plan → Implement → Verify → Commit** for every task. For multi-file work, plan first. For one-line fixes, just do it.
2. Build **one section at a time** and verify each before starting the next.
3. **Show evidence, never claims:** test output, Lighthouse numbers, and screenshot paths.
4. **Stop and ask me** at the end of Phase 1 (template and theme choice), the end of Phase 2 (plan approval), and before the production deploy (Phase 8).
5. Ask me before adding any dependency not listed in Section 4.1, with a one-line reason.

## 1.4 Code quality
1. TypeScript strict mode. No `any` without a comment explaining why.
2. All content lives in typed data files in `src/data/`. Components never hard-code his text.
3. Use server components by default. Add `"use client"` only for interactivity, animation and games.
4. **Game and heavy animation code goes in its own modules,** loaded with `next/dynamic` or `import()` so it never lands in the first-load bundle.
5. Keep components small and focused. No dead code or leftover template demo content.
6. Before every commit, run `pnpm verify` (typecheck + lint + e2e tests, each once it exists).

## 1.5 Git and Vercel workflow
1. One branch per phase or section (`phase-4-hero`). Every push creates a Vercel Preview deployment.
2. A branch merges into `main` only after its Definition of Done passes **on its Vercel preview URL**, not just on localhost.
3. `main` is Production. Never push directly to `main`. Never force-push. Small conventional commits.
4. Never commit secrets or `.env` files, and never commit screenshots of other people's sites (`docs/reference/` is gitignored).

## 1.6 Templates, components and licensing
1. You may fork or copy code only from **MIT-licensed or equally permissive** sources. Keep their LICENSE and credit them in the README and in the site footer ("Built with …").
2. **Reference-only sources** (no license, non-commercial, or someone's personal identity) may inspire layout and interaction ideas. **Never copy their code, assets or distinctive design.**
3. Verify each license from the repo's LICENSE file, not from blog posts.
4. **Component libraries allowed:**
   - Magic UI (MIT).
   - React Bits (MIT + Commons Clause). Fine for a personal portfolio; the components must not be resold.
   - shadcn/ui (MIT).
   - Motion (MIT).
   - GSAP 3.13+ (free for commercial use since 2025, including ScrollTrigger and SplitText; it uses GSAP's own "no charge" license, not MIT).
   - Lenis (MIT).
   - React Three Fiber / Three.js (MIT), only if Phase 1 approves a 3D element.

   Record each one used in DECISIONS.md with its license.

## 1.7 Quality bars
- **Lighthouse on the Vercel preview, mobile profile:** Performance ≥ 90 (desktop ≥ 95), Accessibility 100, Best Practices ≥ 95, SEO 100.
- **Core Web Vitals:** LCP < 2.5 s on mobile, CLS < 0.05, INP < 200 ms. The loading screen must not delay the real content's LCP (rule 1.9.1).
- **Bundle:** Home first-load JS ≤ 200 KB gzipped. Games, 3D and GSAP plugins are lazy-loaded and excluded from that number.
- **Accessibility:** WCAG 2.2 AA. axe-core finds 0 serious or critical issues in Game mode, Classic mode and reduced-motion mode. Full keyboard navigation with a visible focus ring.
- **Layout:** no horizontal scroll at 360–1920 px. Tap targets ≥ 44 px.
- **Health:** zero console errors or warnings. Zero broken links.

## 1.8 Animation rules
1. **Animate only `transform` and `opacity`** (plus SVG stroke drawing). Never animate width, height, top, left or anything that triggers layout.
2. **One engine per effect:** Motion is the default for UI. Use GSAP only for scroll-driven timelines (ScrollTrigger) or text splitting (SplitText). Never animate the same element with both.
3. **Timing:** entrance animations 200–600 ms. Nothing loops forever except subtle ambient backgrounds, and those pause when off-screen (IntersectionObserver) or when the tab is hidden.
4. **Reduced motion:** when `prefers-reduced-motion: reduce` is on, or Classic mode is on, content appears instantly with no parallax, smooth scroll, cursor effects or auto-playing sequences.
5. **Motion has a purpose:** it guides attention, shows progress, or rewards interaction. No random wobble or decoration.
6. **Nothing hides content:** content must be readable without JavaScript and before animations run. Never start content at opacity 0 in server-rendered HTML; use a class the client adds.
7. **Custom cursors and cursor trails:** desktop pointer devices only (`(hover: hover) and (pointer: fine)`), and the system cursor stays usable.

## 1.9 Game-feature rules
1. **The loading screen never blocks content.** The real page renders underneath. The loader is a lightweight client overlay (CSS or canvas, no image assets). It shows **only on the first visit per session**, lasts **2.5 s maximum** or until fonts are ready, whichever comes first, and has a visible "Skip" button (also Esc, Enter or tap). It never appears with reduced motion or Classic mode on. The overlay is `aria-hidden`, and focus goes straight to the page's main content.
2. **Games never hijack the page.** Arrow keys, space and scroll only control a game while that game is focused and running. Pausing or leaving returns normal scrolling. Every game has on-screen touch controls, a pause button, and an exit button.
3. **Sound is off by default,** with a clear toggle. Never autoplay audio.
4. **Store game state locally only:** high scores, achievements and mode in `localStorage`, wrapped in try/catch, with the site working fine if storage is blocked. No backend, no tracking of players.
5. **Game mode is the default,** and the **Classic mode** toggle lives in the navbar. Both modes must pass every rule.

## 1.10 DEFINITION OF DONE (strict)
A section or page may be marked **Done** in PROGRESS.md **only if ALL of these are true, with evidence written next to each item:**
- [ ] **Rules:** it follows rules 1.1–1.9, and the `content-auditor` subagent reports 0 unsupported claims.
- [ ] **Goals:** each of G1–G9 that applies to this page is checked, with a one-line note on how.
- [ ] **Playwright implementation pass** (Section 5.2) at 390, 768 and 1440 px in Game mode, Classic mode and reduced-motion mode, with 0 open differences. Record the screenshot paths.
- [ ] **Committed Playwright tests** for this page (e2e, accessibility, console, visual snapshot, and game tests if any) pass locally **and** against the Vercel preview URL. Record the command output summary.
- [ ] **Lighthouse on the Vercel preview** meets rule 1.7 for this page. Record the scores.
- [ ] **SEO checks** (Section 4.5 and `tests/seo/seo.spec.ts`) pass for this page: unique title and description, one `<h1>`, canonical URL, Open Graph image, valid JSON-LD, and content present in the server HTML.
- [ ] **The `visual-reviewer` subagent** approves with fresh context, including a "not generic / fun factor" check.

If ANY item fails, the status stays **"In progress"** with the failing items listed. Never write "done", "complete", "finished" or ✅ for work that hasn't passed every item. A Stop hook (Section 2) enforces the automated part.

# 2. CLAUDE CODE SETUP TO CREATE IN PHASE 0

**`CLAUDE.md`** (under 80 lines) containing:
- Project summary (2 lines).
- Commands: `pnpm dev`, `pnpm build`, `pnpm verify`, `pnpm test:e2e`, `pnpm test:visual`, `pnpm test:preview`, `pnpm lighthouse`.
- Goals G1–G9 as one-liners.
- Honesty rules condensed to 6 bullets. Mark "Never invent facts — use docs/CONTENT.md only" as **IMPORTANT**.
- The Definition of Done checklist from 1.10. Mark it **IMPORTANT**.
- Context rules condensed to 5 bullets.
- The docs file map.
- The compaction-preservation line from 1.2.9.

**`.claude/settings.json`**:
- A permission allowlist: `pnpm *`, `npx playwright *`, `npx lhci *`, `vercel ls`, `vercel inspect *`, `vercel env pull *`, git status/diff/add/commit/checkout/branch/merge/log/push (not force), `gh *`. Never allow `vercel --prod` without asking.
- A `PostToolUse` hook that runs Prettier on edited `*.ts`, `*.tsx`, `*.css` and `*.md` files.
- A `Stop` hook that runs `pnpm verify:quick` (typecheck, lint, and e2e tests for changed routes). It blocks the turn from ending while these fail.

**Subagents in `.claude/agents/`:**
- `template-scout.md`: tools `Read, Write, Grep, Glob, WebFetch, WebSearch` and Playwright MCP. It runs the Section 5.1 research and writes `docs/TEMPLATE_RESEARCH.md`.
- `visual-reviewer.md`: tools `Read, Glob, Bash` and Playwright MCP. It works with fresh context and reviews a section against PLAN.md, the goals, rules 1.7–1.9, and the reference screenshots. It must also answer: "Does this look like a generic template? What is the signature moment?" It reports only real gaps.
- `content-auditor.md`: tools `Read, Grep, Glob`. It checks every sentence of copy and every game stat or achievement in `src/data/` against CONTENT.md, plus the banned words and claims in 1.1.
- `perf-auditor.md`: tools `Read, Bash, Glob`. It runs Lighthouse CI and the bundle analyzer against the preview URL, and reports the biggest wins.

**Skills:**
- `.claude/skills/visual-pass/SKILL.md`: the Section 5.2 workflow. Invoke it as `/visual-pass <section>`.
- `.claude/skills/preview-check/SKILL.md`: finds the latest Vercel preview URL for the current branch (`vercel ls` or `gh`), then runs `pnpm test:preview` and Lighthouse against it with the bypass header. Invoke it as `/preview-check`.

**Other files:**
- `docs/CONTENT.md` (Section 3, verbatim), plus empty templates for `docs/PLAN.md`, `docs/PROGRESS.md` (with a Definition of Done table per section), `docs/DECISIONS.md` and `docs/TEMPLATE_RESEARCH.md`.
- `.gitignore`: include `docs/reference/`, `docs/screens/`, `.playwright-mcp/`, `test-results/`, `playwright-report/`, `.vercel/`, `.env*`.

# 3. CONTENT (copy verbatim into docs/CONTENT.md — the only source of truth)

## Identity
- **Name:** Shem Joshua Dumpor
- **Headline:** Full-Stack & AI Developer
- **Subheadline:** Python • FastAPI • Next.js • Computer Vision • APIs
- **Location:** Lapu-Lapu City, Cebu, Philippines. Open to remote work, including night shift (US hours).
- **Email:** dumporshemjoshua@gmail.com
- **GitHub:** https://github.com/Shaloh69 (34 public repositories)
- **LinkedIn:** [ADD LINKEDIN URL]
- **Photo:** assets-input/profile.jpg
- **Resumes (downloadable):** assets-input/resume-ai-developer.pdf, assets-input/resume-full-stack.pdf

## About
Freelance full-stack and AI developer since 2023, who has delivered 8 client projects as the sole developer, from requirements to deployment and handover. He builds Python AI services (FastAPI, Flask) and the APIs, dashboards and apps around them, including computer-vision systems running on real edge hardware (Raspberry Pi, ESP32). He keeps live systems healthy (self-hosting behind Cloudflare Tunnel, CI/CD, Docker, incident postmortems) and uses Claude Code with MCP every day. He's a 4th-year BS Computer Engineering student at the University of Cebu Lapu-Lapu and Mandaue (UCLM), expected to graduate in 2026–2027.

## At a glance (true stats, usable as game "achievements")
- 8 client projects delivered solo since 2023
- 4 Python FastAPI computer-vision services built and deployed
- Custom YOLO models trained for vehicles, bottles and safety gear
- Edge deployments on Raspberry Pi 4/5 and ESP32
- Documentation-first: READMEs, runbooks and postmortems
- 34 public GitHub repositories

## Skills
- **Languages:** Python, TypeScript, JavaScript (ES6+), SQL, Dart, Java, PHP, HTML5, CSS3
- **AI / ML:** PyTorch, Ultralytics YOLO (training and deployment), EfficientNet, InsightFace, OpenCV, CNN training
- **AI-assisted development:** Claude Code with MCP tools, prompt engineering, context engineering
- **Backend & APIs:** FastAPI, Flask, Node.js, Express, Fastify, REST API design, Socket.IO / WebSockets, Server-Sent Events, webhooks, JWT, Prisma, PayMongo API, Semaphore SMS API
- **Databases:** MySQL, PostgreSQL, Supabase (row-level security), SQLite, MongoDB
- **Cloud & DevOps:** Docker, Docker Compose, GitHub Actions CI/CD, Render, Vercel, Aiven, Cloudflare Tunnel, Tailscale, self-hosted servers
- **Frontend & Mobile:** React, Next.js, Tailwind CSS, shadcn/ui, Mantine, Three.js (project use in BEPVY/Solence), OpenLayers, Leaflet, Electron, Flutter
- **Testing & Tools:** pytest, vitest, Playwright, Postman, Git & GitHub, QGIS

## Experience
**Freelance Full-Stack & AI Developer** — Self-Employed, Remote — 2023 to Present
- Delivered 8 client projects end to end as the sole developer, from requirements and architecture to deployment and handover.
- Worked directly with clients from scoping through delivery; wrote system documentation, runbooks and incident postmortems.

## Featured client projects (each gets a case-study page, shown as a "quest")

### Road Sentinel — AI vehicle detection & blind-curve warning system
- **Repo:** https://github.com/Shaloh69/Road_Sentinel
- **Stack:** Python, FastAPI, YOLO26 (Ultralytics/PyTorch), Node.js, Express, Socket.IO, Next.js, MySQL, Raspberry Pi 4 & 5
- Built a FastAPI inference service running YOLO26 to detect 5 vehicle classes (car, motorcycle, bicycle, bus, truck) from two RTSP camera feeds, with homography-based speed estimation and a per-camera calibration tool.
- Designed the pipeline from Raspberry Pi edge cameras to the AI service, an Express REST + Socket.IO API, and a Next.js dashboard that drives LED warning signs on both road approaches.
- Added adaptive frame sampling to cut AI load in quiet traffic, webhook alerts (Slack, Discord, Zapier), an authenticated remote admin terminal, and a public status page.

### EcoCharge — AI recycling kiosk with charging rewards
- **Repo:** https://github.com/Shaloh69/EcoCharge---Bottle-Recycling-made-Anew
- **Stack:** Python, FastAPI, YOLO26, EfficientNet-B0, Node.js, TypeScript, Express, Prisma, MySQL, Next.js 15, Mantine, shadcn/ui, Flutter, ESP32 (ESP-IDF, FreeRTOS), Cloudflare Tunnel
- A reverse-vending kiosk that rewards PET-bottle recycling with phone-charging credits.
- Built a two-stage vision pipeline (YOLO26 detector → EfficientNet-B0 classifier) behind a FastAPI service, including the model-training scripts and dataset tooling.
- Designed the central TypeScript API (auth, credits, charging, device commands, SSE) serving a kiosk UI, a live-telemetry admin console, a Flutter app and ESP32 firmware.
- Migrated from Render, Aiven and Supabase to self-hosting behind Cloudflare Tunnel; diagnosed a production outage, wrote the postmortem and shipped the fix; added pytest, vitest and integration tests.

### EngiRent Hub — Smart rental-locker kiosk with AI item checks
- **Repo:** https://github.com/Shaloh69/EngiRent
- **Stack:** Python, FastAPI, Flask, OpenCV, Node.js, Express, Prisma, Socket.IO, MySQL, Next.js, Flutter, PayMongo, Raspberry Pi 5
- Built an 8-stage hybrid computer-vision service that verifies items weren't swapped or damaged at deposit and return, plus server-side face verification that fails closed.
- Integrated PayMongo checkout, security deposits, and Disbursements API payouts and refunds, with every amount computed server-side.
- Built the Next.js admin console for disputes and kiosk monitoring.

### Paglaum — Cooperative management system
- **Repo:** https://github.com/Shaloh69/PaglaumWebsit
- **Stack:** Python, Flask, MySQL, Jinja2, Bootstrap 5, Chart.js, InsightFace, Semaphore SMS API
- Built member, loan and reporting modules with admin dashboards and PDF, Excel and CSV exports.
- Added OTP login via SMS, InsightFace facial recognition for biometric loan verification, role-based access control, a full audit trail, and database connection pooling with health checks.

### AIRAT-NA — Smart tourist guide & fare estimator for Cebu
- **Repo:** https://github.com/Shaloh69/ARIAT-Na
- **Stack:** Node.js, TypeScript, Express, Turf.js, MySQL, Next.js 14, Leaflet, Flutter, Docker, Render, Raspberry Pi 4
- Built A* pathfinding over a GPS road network and a weighted-scoring recommendation engine that generates single- and multi-day itineraries with fares for 4 transport modes (taxi, bus, jeepney/van, tricycle).
- Shipped a Flutter app with text-to-speech voice guidance and offline itineraries, plus a Raspberry Pi kiosk that hands itineraries to phones by QR code.

### UCWays — Campus navigation kiosk & mobile web app
- **Repo:** https://github.com/Shaloh69/UCLM_OpenLayersMapping
- **Stack:** Next.js, TypeScript, Electron, OpenLayers, Node.js, GeoJSON, QGIS
- Improved load performance on large map datasets with code-splitting, lazy loading and optimized GeoJSON loading and styling.
- Built offline caching so routes keep working without a connection, QR handoff from kiosk to phone, and Dijkstra-based routing.

## Other client work (cards only)
- **EnergyGrid:** real-time energy monitoring and power-quality compliance platform. Next.js, Express/TypeScript, Socket.IO, MySQL, JWT. Repo: https://github.com/Shaloh69/EnergyGridSSR
- **BEPVY / Solence:** 3D lighting and electrical-wiring design tool with Philippine Electrical Code checks. Next.js, TypeScript, Three.js. Repo: https://github.com/Shaloh69/Solence---DLSU-Freestyle-Entry-System

## Personal projects
- **SafeWatch:** PPE-compliance and attendance monitoring. Custom-trained YOLO26m model for 5 PPE classes plus InsightFace recognition. FastAPI, Express, Next.js, Docker, MediaMTX. Repo: https://github.com/Shaloh69/SafeWatch
- **OCTA:** gamified learning platform (Octalysis framework) built with an LLM-assisted workflow (Claude Code with MCP tools, a staged prompt library with exit criteria, per-module context files). TypeScript, Fastify, PostgreSQL/Supabase with row-level security, Docker. Repo: https://github.com/Shaloh69/Octalysis---A-new-way-of-Learning
- **GoldenMunch POS:** point-of-sale system with a custom cake editor. React, Node.js, Electron (kiosk mode), Docker, GitHub Actions CI/CD, Render, Vercel. Repo: https://github.com/Shaloh69/GoldenMunch_POS-System-With-Custom-Cake-Editor
- **AutoHub:** car marketplace with a REST API documented in Postman. Repo: https://github.com/Shaloh69/AutoHub_
- **BlueWatt:** IoT system with an ESP microcontroller, server, proxy and Android app. Repo: https://github.com/Shaloh69/BlueWatt
- **DiAkoOi:** Filipino social-deduction party game (pre-alpha). Flutter, Fastify, PostgreSQL, Playwright. Repo: https://github.com/Shaloh69/DiAkoOI---Filipino-Designed-Imposter-Game
- **Unithrift:** [ASK SHEM FOR LINK AND DESCRIPTION]

## Education
BS Computer Engineering — University of Cebu Lapu-Lapu and Mandaue (UCLM) — expected 2026–2027

# 4. WHAT TO BUILD

## 4.1 Stack
- Next.js (latest stable, App Router) + TypeScript strict + Tailwind CSS + shadcn/ui.
- **Animation:** Motion (default), GSAP 3.13+ with ScrollTrigger/SplitText (scroll timelines and text only), Lenis (smooth scroll, off for reduced motion).
- **Components:** Magic UI and React Bits for chosen effects only; copy just the components you use.
- **Games:** plain TypeScript + Canvas 2D. No game engine.
- **Optional:** React Three Fiber, but only if Phase 1 approves a 3D element. It must then be lazy, desktop-only, with a static fallback.
- **Platform:** `next/font`, `next/image`, `next/og`, `next-themes`.
- **Testing:** `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`, `@next/bundle-analyzer`.
- **SEO:** `schema-dts` (typed JSON-LD).
- **Vercel:** `@vercel/analytics` and `@vercel/speed-insights` for real-user Web Vitals.

## 4.2 Pages and sections
1. **Home (`/`):**
   - **Hero, styled as a "Player 1" start screen:** photo in a circle with a white ring, name, headline, blinking "Press Start" CTA (links to the projects), "Download resume" button, and GitHub and Email links. **The static text is fully readable instantly** (rule 1.8.6).
   - **HUD:** a top progress bar styled as an XP bar that fills as you scroll, and a small achievements counter.
   - **Stats / achievements board:** the "At a glance" facts shown as unlocked achievements, with badges that animate in.
   - About.
   - **Skill tree:** skills grouped as branches that light up on hover or focus. Chips only, no fake levels.
   - **Experience:** a vertical timeline with dots whose line draws itself on scroll.
   - **Quest board:** the 6 featured projects as quest cards (tilt on hover, stack tags, "Start quest" link to the case study).
   - **Side quests:** other client work and personal projects.
   - **"How this site was built":** stack, test count and the latest Lighthouse score, using real numbers from CI.
   - **Contact:** styled as a "Save point" with an email button, GitHub and LinkedIn.
2. **Case studies (`/projects/[slug]`), styled as "quest logs":** Overview, My role, Architecture (an animated SVG diagram built only from facts in CONTENT.md), What I built, Tech stack, Links, and `[ADD SCREENSHOT]` placeholders. "Next quest / Previous quest" navigation.
3. **Arcade (`/arcade`):** a playable mini **Tetris-style block game** in brand colors, with keyboard and touch controls, pause, local high score, and an achievement for clearing lines. Optionally a second tiny game if time allows.
4. **Resume (`/resume`):** two download buttons (AI Developer / Full Stack), each with a one-line description.
5. **404:** "Game Over — Continue?" with a 10-second countdown to home, plus a mini Snake or block game that can be skipped.
6. **SEO:** metadata per page, an OG image with `next/og` in brand colors, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` schema.

## 4.3 Game-like features (all must follow rule 1.9)
- **Boot / loading screen:** falling Tetris-style blocks in navy, orange and beige stack up to form "SJD", with a "LOADING… 100%" bar and "Press any key to skip". First visit per session only, 2.5 s maximum.
- **Terminal / command palette:** opens with `~`, `/` or Ctrl+K. Commands: `help`, `about`, `projects`, `skills`, `resume`, `contact`, `play`, `classic`, `theme`. Fully keyboard- and screen-reader accessible.
- **Achievements:** visitor achievements (Explorer, Speed-runner: reached contact in under 30 s, High Score, Easter Egg Hunter) shown as toasts, with a collection panel. Toasts are polite and don't steal focus.
- **Easter egg:** the Konami code (↑↑↓↓←→←→BA) toggles a pixel "retro" theme and unlocks an achievement.
- **Classic mode:** a navbar toggle that turns every game effect off and shows a clean professional layout.
- **Sound:** 8-bit UI sounds, off by default.

## 4.4 Design direction (resume brand, turned up for games)
- **Colors:** Navy `#1B2A4A`, Orange `#E0692F` (accents, highlights, focus ring; never body text on white), Beige `#F4EEE6`, text `#1D2433`, muted `#4B5563`. Add 1–2 game accent tokens (for example an arcade cyan) that pass contrast. Define everything as CSS variable tokens for light, dark and retro themes. Dark mode uses deep navy.
- **Type:** Montserrat 700–800 for headings, Carlito or Lato for body text, and one pixel display font (for example "Press Start 2P") **only** for game UI labels (HUD, loader, achievements), never for paragraphs.
- **Resume motifs:** the circular photo with a white ring, section titles with a short orange rule, and the vertical timeline with dots.
- **Avoid:** generic purple AI gradients, glassmorphism overload, emoji icons, and walls of identical cards. Use icons from `lucide-react` plus custom pixel icons as inline SVG.

## 4.5 Intense SEO (free domain, maximum reach)

**Domain and canonical setup**
1. All URLs come from one env var, `NEXT_PUBLIC_SITE_URL`: either `https://shem-dumpor.vercel.app` or the free `is-a.dev` subdomain if Shem sets one up. Set `metadataBase` from it.
2. Every page has an absolute `<link rel="canonical">` pointing to that primary domain. If a custom domain (such as is-a.dev) is added, **308-redirect the `.vercel.app` production URL to it**, so Google doesn't index two copies of the site. Vercel doesn't block the production `.vercel.app` address from indexing.
3. **Preview deployments must never be indexed.** Vercel already sends `X-Robots-Tag: noindex` on previews. Also make `robots.ts` return `Disallow: /` whenever `VERCEL_ENV !== "production"`, and verify both with a test.

**Crawlable content**
4. Every page is statically generated with all text in the server HTML. The loader, games, canvas and animations must never hide or replace indexable content. Test this with JavaScript disabled.
5. Real 404 status for missing pages (no "soft 404s"), `lang="en"`, semantic landmarks (`header`, `nav`, `main`, `footer`), and exactly one `<h1>` per page with a logical h2/h3 order.

**Metadata on every page**
6. A unique `<title>` of 60 characters or less, following these patterns:
   - Home: "Shem Joshua Dumpor — Full-Stack & AI Developer (Cebu, PH)"
   - Case study: "Road Sentinel: AI Vehicle Detection | Shem Joshua Dumpor"
7. A unique meta description of 140–160 characters that includes a natural keyword and a reason to click.
8. Open Graph and Twitter card tags on every page, with a 1200×630 image generated by `next/og` for each page (name, page title, brand colors), plus `og:type`, `og:url`, `og:site_name` and image alt text.

**Structured data (JSON-LD), typed with `schema-dts`**
9. On Home, a `ProfilePage` whose `mainEntity` is a `Person` with:
   - `name`, `alternateName: ["Shem Dumpor", "Shaloh69"]`, `jobTitle`, `url`, `image`, `description`.
   - `address` (Lapu-Lapu City, Cebu, PH; locality only).
   - `knowsAbout` (skills from CONTENT.md).
   - `sameAs` (GitHub, LinkedIn, and any job-board profile URLs Shem gives you).
   - `affiliation` (UCLM, as a student).
10. A `WebSite` schema on Home.
11. On each case study, a `BreadcrumbList` plus a `SoftwareSourceCode` (or `CreativeWork`) with `name`, `description`, `codeRepository`, `programmingLanguage`, `author` → the Person.
12. **No fake data in schema:** no ratings, reviews or dates that aren't in CONTENT.md.

**Discovery files**
13. `sitemap.ts` covering every route with `lastModified` taken from the last git commit date. `robots.ts` pointing to the sitemap.
14. IndexNow support: a key file in `/public` and a GitHub Action that pings IndexNow with changed URLs after each production deploy (key stored as a secret).
15. An `llms.txt` at the root: a plain-text summary of who he is, his skills and his projects, with links, for AI assistants and AI search tools. Only facts from CONTENT.md.

**Keywords and content**
16. Use these phrases naturally in titles, headings, intro text and case studies. **No keyword stuffing:**
    - "Shem Joshua Dumpor" (primary)
    - "Full-Stack Developer Cebu"
    - "AI Developer Philippines"
    - "Computer Vision developer FastAPI"
    - "Next.js developer Philippines"
    - "freelance developer Lapu-Lapu City"
    - Each project's name
17. Each case study must have substantive text built only from CONTENT.md facts: overview, role, architecture explanation, what was built, stack, and links. Mark `[ADD MORE DETAIL]` where Shem should expand it; never pad with invented text.
18. **Internal linking:** Home links to every case study; each case study links to the previous and next quests, back to Home, and to the resume. Use descriptive anchor text, never "click here".
19. **Images:** descriptive file names (for example `shem-joshua-dumpor.jpg`) and meaningful alt text, served through `next/image`.
20. Add `rel="me"` on the GitHub and LinkedIn links, and link the GitHub profile with the site URL.

**Speed and security (ranking signals)**
21. Core Web Vitals per rule 1.7.
22. Security headers in `next.config` (for example `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a Content-Security-Policy that allows only what's needed).

**Launch guide**
23. Write `docs/SEO_LAUNCH.md` as a step-by-step checklist for Shem, covering:
    - **Google Search Console:** add a *URL-prefix* property, verify with the HTML meta tag (set through `metadata.verification.google` from an env var), submit the sitemap, and request indexing for Home and each case study.
    - **Bing Webmaster Tools:** import the site from Search Console and submit the sitemap.
    - **Backlinks from his own profiles:** GitHub profile website field and profile README; the website field and README link of every pinned repo; LinkedIn; OnlineJobs.ph, JobStreet, Kalibrr and Himalayas profiles; and one dev.to or Hashnode article about how he built this site.
    - **Consistent name everywhere:** "Shem Joshua Dumpor".
    - **Weekly check** of Search Console for coverage errors during the first month.
    - **Realistic expectations:** name searches usually appear within days to a few weeks after indexing; generic keywords like "full stack developer" are very competitive and can't be guaranteed.

# 5. PLAYWRIGHT PASSES

Use Playwright MCP (`browser_navigate`, `browser_resize`, `browser_take_screenshot`, `browser_console_messages`, `browser_snapshot`, `browser_press_key`) for interactive passes. Use `@playwright/test` for committed checks.

- **Viewports:** 390×844, 768×1024 and 1440×900, all full-page.
- **Modes:** Game mode, Classic mode, and reduced motion (`page.emulateMedia({ reducedMotion: 'reduce' })`).
- **Stable screenshots:** use `animations: 'disabled'` and wait for a `data-ready="true"` attribute that the page sets when entrance animations finish.

## 5.1 Template and inspiration pass (Phase 1, run by the `template-scout` subagent)
For each source below: open the demo at 3 viewports, save screenshots to `docs/reference/<name>/<width>.png`, read the LICENSE file, and record:
- Layout, hero, how projects are shown, and the timeline pattern.
- Animations and game-like elements.
- Mobile behavior, accessibility issues noticed, and performance feel.

Score each source 1–5 on:
- Wow factor / not generic
- Fit for this content
- Mobile quality
- Accessibility
- Performance
- Code simplicity
- License (MIT = 5; reference-only = 1 and cannot be forked)
- Stack match

Then write **2–3 concrete directions** for "Developer Quest", each naming which patterns it borrows from where, and recommend a base: fork one MIT template, or build from scratch with MIT component libraries. **STOP for my choice.**

**MIT bases (can fork):**
- magicuidesign/portfolio: https://github.com/magicuidesign/portfolio · demo https://portfolio-magicui.vercel.app
- namanbarkiya/minimal-next-portfolio (Next.js 16 + shadcn; 7 themes including Retro, Cyberpunk and Synthwave): https://github.com/namanbarkiya/minimal-next-portfolio · demo https://nbarkiya.xyz
- mldangelo/personal-site: https://github.com/mldangelo/personal-site · demo https://mldangelo.com

**Outstanding references (inspiration only unless the LICENSE check proves otherwise):**
- HamishMW/portfolio: award-level motion and 3D displacement sphere; MIT, but the author asks for design credit and forbids presenting his projects as yours; built on Remix, not Next.js. https://github.com/HamishMW/portfolio · demo https://hamishw.com
- floroz/retro-game-portfolio: Windows 95 desktop, SCUMM-style point-and-click, MS-DOS terminal, and a Game Boy UI on mobile; no license found, so reference only. https://github.com/floroz/retro-game-portfolio · demo https://www.danieletortora.com
- PranavReddyGaddam/gamified_portfolio: Next.js + Tailwind, pixel art, level-based navigation; no license found, so reference only. https://github.com/PranavReddyGaddam/gamified_portfolio · demo https://pranavreddygaddam.com
- adrianhajdin/3d-portfolio: React Three Fiber + GSAP scroll interactions; no license found, so reference only. https://github.com/adrianhajdin/3d-portfolio
- once-ui-system/magic-portfolio: polished minimal design; CC BY-NC 4.0, so reference only. https://github.com/once-ui-system/magic-portfolio · demo https://demo.magic-portfolio.com
- Bruno Simon's portfolio, the classic "drive a car through the portfolio" game site: reference only for the idea of game-like navigation. https://bruno-simon.com

**Component galleries to shortlist effects from:** Magic UI (https://magicui.design), React Bits (https://reactbits.dev), and Motion examples (https://motion.dev).

## 5.2 Implementation pass (every section, via `/visual-pass <section>`)
1. Run `pnpm dev`, or reuse the server if it's already running.
2. Screenshot the section at 3 viewports × 3 modes. Save to `docs/screens/<section>/<mode>-<width>-v<N>.png`.
3. Compare against the section spec in PLAN.md, the chosen reference screenshots, the goals, and rules 1.8–1.9.
4. Check `browser_console_messages` (0 errors or warnings) and run axe (0 serious or critical).
5. **Test interactions with real input:** keyboard Tab order and focus ring, loader skip (Esc), terminal commands, game controls (arrows move pieces **only** while the game is focused; page scroll works after exiting), and the Konami code.
6. List the differences in PROGRESS.md, fix, and re-run. **Maximum 3 iterations**, then stop and report.
7. Push the branch, run `/preview-check` against the Vercel preview, and hand off to the `visual-reviewer` subagent.
8. Update the section's Definition of Done table with evidence. Delete older `v<N>` screenshots.

## 5.3 Committed test suite (grows with each section)
- `tests/e2e/navigation.spec.ts`: all links resolve; resume PDFs return 200; the mobile menu works by keyboard; resume and email are reachable in 2 clicks or fewer from every route (G8).
- `tests/e2e/a11y.spec.ts`: axe on every route × 3 modes.
- `tests/e2e/console.spec.ts`: no console errors on any route.
- `tests/e2e/links.spec.ts`: external links return less than 400.
- `tests/e2e/loader.spec.ts`:
  - The loader shows on the first visit and is gone within 2.5 s.
  - Skip works via button, Esc and tap.
  - It doesn't show on a second visit in the same session, or with reduced motion or Classic mode.
  - The hero `<h1>` exists in the DOM before the loader ends.
- `tests/e2e/games.spec.ts`:
  - Tetris pieces move and rotate with the keyboard and the touch buttons.
  - Pause and exit work.
  - Arrow keys scroll the page when the game isn't focused.
  - The high score persists, and the game still works when `localStorage` throws.
- `tests/e2e/terminal.spec.ts`: each command gives its expected result; `classic` toggles Classic mode.
- `tests/e2e/easter-egg.spec.ts`: the Konami code toggles the retro theme and unlocks its achievement.
- `tests/visual/*.spec.ts`: `toHaveScreenshot()` baselines for Home, one case study, Arcade and 404, at 3 viewports × light/dark × Classic/Game.
- `tests/perf/cls.spec.ts`: measures CLS with a PerformanceObserver during load and scroll; it must stay under 0.05.
- `tests/seo/seo.spec.ts`: for every route, checks:
  - The title is unique and 60 characters or less; the description is unique and 140–160 characters.
  - Exactly one `<h1>`.
  - The canonical URL is absolute and on the primary domain.
  - `og:image` returns a 200 image.
  - Every JSON-LD block parses and has its required fields.
  - The main text is present in the HTML with JavaScript disabled.
  - Missing routes return a 404 status.
  - `sitemap.xml` lists every route and each returns 200; `robots.txt` references the sitemap.
  - Against a **preview** URL: the `X-Robots-Tag: noindex` header is present and robots.txt disallows crawling.
  - Against **production:** the site is indexable, and the `.vercel.app` → custom domain redirect works if a custom domain is set.
- `lighthouserc.json`: assertions matching rule 1.7. `pnpm lighthouse` runs it against the preview URL.
- `pnpm test:preview`: runs the e2e suite with `PLAYWRIGHT_BASE_URL` set to the preview URL, sending the header `x-vercel-protection-bypass: $VERCEL_AUTOMATION_BYPASS_SECRET`.

## 5.4 CI on GitHub + Vercel
Add `.github/workflows/preview-tests.yml`, triggered on the `deployment_status` event when the status is `success`. It runs `pnpm test:preview` and Lighthouse CI against `github.event.deployment_status.target_url`, uses the bypass secret, and uploads the Playwright report. A failing run blocks merging (set it as a required check in GitHub branch protection; tell me the steps to do this).

# 6. PHASES

- **Phase 0 — Setup.** Create everything in Section 2. Verify Playwright MCP by screenshotting https://example.com. Scaffold nothing else yet. Commit.
- **Phase 1 — Template and inspiration research.** Delegate Section 5.1 to the `template-scout` subagent. Show me the scores table and the 2–3 directions. **STOP for my choice.**
- **Phase 2 — Plan.** Write `docs/PLAN.md` with:
  - Sitemap.
  - Section-by-section spec (content source, layout per viewport, Game vs Classic behavior, reduced-motion behavior, animations with durations, interactions, signature moment).
  - Component list.
  - Data model (`src/data/*.ts` types).
  - Theme tokens.
  - Performance budget per route.
  - Test plan.
  - Out-of-scope list.
  - Final end-to-end checklist.

  **STOP for my approval.**
- **Phase 3 — Scaffold.** Fork the chosen MIT base (keeping its LICENSE) or create the app. Remove demo content. Add tokens, fonts, typed data from CONTENT.md, scripts, the Playwright, axe and Lighthouse setup, the CI workflow, and Vercel Analytics + Speed Insights. Copy `assets-input/` files into `public/` with optimized image sizes. Push, confirm the Vercel preview builds, and run `/preview-check`. Commit.
- **Phase 4 — Home, core sections, one at a time:** layout/nav/footer (with the Classic mode toggle) → hero → HUD/XP bar → achievements board → about → skill tree → experience timeline → quest board → side quests → contact. Each must pass the Definition of Done before the next starts.
- **Phase 5 — Game features:** loading screen → terminal → achievements system → Konami easter egg → sound toggle. Each must pass the Definition of Done.
- **Phase 6 — Pages:** case studies → Arcade (Tetris-style game) → resume page → 404 game → "How this site was built" → the full SEO layer from Section 4.5 (metadata, OG images, JSON-LD, sitemap, robots, IndexNow, `llms.txt`, security headers). Each must pass the Definition of Done.
- **Phase 7 — Full quality gate:**
  - Complete the test suite (5.3).
  - Run the `perf-auditor` and `content-auditor` subagents and fix every finding.
  - Run a full-site `visual-reviewer` pass.
  - Update the README (setup, scripts, credits and licenses of everything used).
- **Phase 8 — Production.** Show me the final Definition of Done tables for every page, with evidence. **STOP for my approval.** Then:
  - Merge to `main` (Vercel deploys Production) and run `/preview-check` plus `tests/seo/seo.spec.ts` against the production URL.
  - Write `docs/SEO_LAUNCH.md` (4.5.23) and walk me through the Search Console and Bing steps.
  - Record the live URL in PROGRESS.md and list every remaining `[ADD …]` placeholder for me to fill in.

Begin with Phase 0 now. Stay in plan mode until I approve the Phase 0 file list, then create the files.
