import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of programmer comedy (91 characters, within the 140 cap):
// the setup sounds like a normal deploy story, and the laugh lands
// only on the last few words.
const ENTRY =
  "My code passed all tests in staging, then met production and immediately filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
