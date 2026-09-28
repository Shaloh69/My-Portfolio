// PostToolUse hook: run Prettier on edited *.ts, *.tsx, *.css and *.md files.
// Never blocks: skips silently until Prettier is installed (Phase 3).
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { extname, join } from "node:path";

const EXTENSIONS = new Set([".ts", ".tsx", ".css", ".md"]);
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

const file = input?.tool_input?.file_path;
if (!file || !EXTENSIONS.has(extname(file).toLowerCase()) || !existsSync(file)) process.exit(0);
if (/[\\/](node_modules|\.next|\.vercel)[\\/]/.test(file)) process.exit(0);

const bin = join(root, "node_modules", ".bin", process.platform === "win32" ? "prettier.cmd" : "prettier");
if (!existsSync(bin)) process.exit(0);

spawnSync(bin, ["--write", "--log-level", "warn", file], { cwd: root, stdio: "ignore", shell: process.platform === "win32" });
process.exit(0);
