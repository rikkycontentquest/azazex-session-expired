import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Your session has expired, please log in again. So has the password you were about to reset it with.";

if (LINE.length > 199) {
  throw new Error(`line too long: ${LINE.length} > 199`);
}

// Grader mounts /output empty and writable; files must be world-readable.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
chmodSync(outDir, 0o755);
const outLine = join(outDir, "line.txt");
writeFileSync(outLine, LINE + "\n", { mode: 0o644 });
chmodSync(outLine, 0o644);

// Repo-root copy: tracked in git. In the grader /bot is read-only,
// so a failed write here is expected and must not fail the run.
const repoRoot = dirname(fileURLToPath(import.meta.url));
try {
  writeFileSync(join(repoRoot, "line.txt"), LINE + "\n", { mode: 0o644 });
} catch {
  // read-only repository (grader): skip, the tracked copy is already there
}

process.stdout.write(LINE + "\n");
