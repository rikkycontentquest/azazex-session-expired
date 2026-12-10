import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Your session has expired, please log in again. So has the password you were about to reset it with.";

const root = dirname(fileURLToPath(import.meta.url));

// Root copy: line.txt next to main.ts
const rootLine = join(root, "line.txt");
writeFileSync(rootLine, LINE + "\n", { mode: 0o644 });
chmodSync(rootLine, 0o644);

// Output copy: /output/line.txt, world-readable
mkdirSync(join(root, "output"), { recursive: true });
const outLine = join(root, "output", "line.txt");
writeFileSync(outLine, LINE + "\n", { mode: 0o644 });
chmodSync(outLine, 0o644);

// Exactly one line to stdout
process.stdout.write(LINE + "\n");
