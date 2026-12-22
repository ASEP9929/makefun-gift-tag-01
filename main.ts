import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "To: Dad — From: The Fridge Light. I saw the midnight cake raid, so I gift-wrapped the evidence: your fork.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
