import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const line =
  "Your session has expired, your unsaved masterpiece is gone, and your password is forgotten - log in again to lose it all again, but officially this time.";

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
