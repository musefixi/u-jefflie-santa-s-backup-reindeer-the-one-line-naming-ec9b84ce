import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line, under 160 characters, naming Santa's backup reindeer.
const entry =
  "Meet Plan Bambi, Santa's backup reindeer: on standby in pajamas with a thermos, an upside-down map, and total confidence he won't be needed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
