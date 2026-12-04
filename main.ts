import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name of the final boss: "The Quiet Apocalypse"
// One to three words, original, epic when spoken aloud, and it hints at
// scale without explaining itself.
const ENTRY = "The Quiet Apocalypse";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-60
// characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 60 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}
if (ENTRY.split(/\s+/).length > 3) {
  throw new Error("entry must be one to three words");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
