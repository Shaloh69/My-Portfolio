// Stop hook: run `pnpm verify:quick` and block the turn from ending while it fails (exit 2).
// Skips when there is no package.json / verify:quick script yet (Phases 0–2),
// and when no code files have uncommitted changes (pnpm verify already ran before the commit).
// After 3 consecutive blocked stops it lets the turn end so the failure is logged as a Blocker (rule 1.2.8).
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const stateDir = join(root, ".claude", ".state");
const counterFile = join(stateDir, "verify-quick-failures");
const MAX_BLOCKS = 3;

const pkgPath = join(root, "package.json");
if (!existsSync(pkgPath)) process.exit(0);
try {
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  if (!pkg?.scripts?.["verify:quick"]) process.exit(0);
} catch {
  process.exit(0);
}

const status = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" });
const changedCode = (status.stdout ?? "")
  .split("\n")
  .some((line) => /\.(tsx?|jsx?|mjs|css|json)$/i.test(line.trim()) && !/package-lock|pnpm-lock/.test(line));
if (!changedCode) {
  rmSync(counterFile, { force: true });
  process.exit(0);
}

const run = spawnSync("pnpm", ["verify:quick"], {
  cwd: root,
  encoding: "utf8",
  shell: process.platform === "win32",
  maxBuffer: 20 * 1024 * 1024,
});

if (run.status === 0) {
  rmSync(counterFile, { force: true });
  process.exit(0);
}

let failures = 0;
try {
  failures = Number(readFileSync(counterFile, "utf8")) || 0;
} catch {}
failures += 1;

const tail = `${run.stdout ?? ""}\n${run.stderr ?? ""}`.trim().split("\n").slice(-60).join("\n");

if (failures > MAX_BLOCKS) {
  rmSync(counterFile, { force: true });
  console.log(
    JSON.stringify({
      systemMessage: `pnpm verify:quick still failing after ${MAX_BLOCKS} attempts — log it under Blockers in docs/PROGRESS.md.`,
    }),
  );
  process.exit(0);
}

mkdirSync(stateDir, { recursive: true });
writeFileSync(counterFile, String(failures));
console.error(`pnpm verify:quick failed (attempt ${failures}/${MAX_BLOCKS}). Fix before ending the turn:\n${tail}`);
process.exit(2);
