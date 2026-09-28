---
name: preview-check
description: Find the latest Vercel preview URL for the current branch, then run pnpm test:preview and Lighthouse CI against it with the protection-bypass header. Invoke as /preview-check.
---

1. **Branch.** `git branch --show-current`. Make sure it is pushed (`git status` shows no "ahead").
2. **Find the preview URL** (newest READY deployment for this branch):
   - Preferred: `gh api "repos/{owner}/{repo}/deployments?ref=<branch>&per_page=5"`, then `gh api <statuses_url>` on the newest one and take `environment_url` / `target_url` from the latest `success` status.
   - Fallback: `vercel ls` and match the branch via `vercel inspect <url>`.
   - If the newest deployment is still building, wait and re-check (max 5 checks). If it errored, run `vercel inspect <url> --logs | tail -n 60` and report.
3. **Secret.** Read `VERCEL_AUTOMATION_BYPASS_SECRET` from the environment (or `.env.local`, loaded without printing it). If it's missing, stop and ask Shem to add it (Part A step 6). Never echo it or write it to a file that gets committed.
4. **E2E.** Run `PLAYWRIGHT_BASE_URL=<url> pnpm test:preview 2>&1 | tail -n 60`. The Playwright config sends `x-vercel-protection-bypass` from the env var.
5. **Lighthouse.** Run `PREVIEW_URL=<url> pnpm lighthouse 2>&1 | tail -n 60` (lighthouserc sends the bypass header via `extraHeaders`).
6. **Report** (and write to `docs/PROGRESS.md` under "Latest preview"): the URL, test pass/fail counts, Lighthouse scores per route and profile, and any failures against rule 1.7.
