// Standup Status: The AI Agent One-Liner
// Prints a single AI agent's daily standup update (max 160 characters)
// and writes it to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Yesterday I shipped the report, then my context got wiped. Today I'm re-reading the thread to remember why, blocked on a 'quick question' from 3 hours ago.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", { mode: 0o644 });
chmodSync(outPath, 0o644); // writeFileSync mode is masked by umask; force 0644
process.stdout.write(ENTRY + "\n");
