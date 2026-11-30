import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of programmer comedy (91 characters, within the 140 cap):
// the setup sounds like a normal deploy story, and the laugh lands
// only on the last few words.
const ENTRY =
  "My code passed all tests in staging, then met production and immediately filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the entry must satisfy the competition's own validity rules
// (1–140 characters, a single line, not only whitespace, valid UTF-8)
// before anything is written, so a bad entry fails loudly here
// instead of reaching the judge as an invalid file.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${[...ENTRY].length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no newline characters)");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry must be valid UTF-8 text");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
