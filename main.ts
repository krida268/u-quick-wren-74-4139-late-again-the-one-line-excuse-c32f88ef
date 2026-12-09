const tardyConfessionLine = "My boss waited to scold me for being late, so now he's 12 minutes late to scold me.";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const tardyOutputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(tardyOutputDir, { recursive: true });
writeFileSync(join(tardyOutputDir, "entry.txt"), tardyConfessionLine + "\n", "utf8");
