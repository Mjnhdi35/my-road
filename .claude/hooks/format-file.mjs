// PostToolUse hook: format the file that was just written with the repository's oxfmt.
// Files outside the repository, unsupported types and oxfmt-ignored paths are skipped.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

let file;
try {
  file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;
} catch {
  process.exit(0);
}
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const bin = path.join(root, "node_modules", "oxfmt", "bin", "oxfmt");

if (!file || !existsSync(file) || !existsSync(bin)) process.exit(0);
const rel = path.relative(root, path.resolve(root, file));
if (rel.startsWith("..") || path.isAbsolute(rel)) process.exit(0);

spawnSync(process.execPath, [bin, "--no-error-on-unmatched-pattern", rel], {
  cwd: root,
  stdio: "ignore",
});
