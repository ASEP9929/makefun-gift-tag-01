import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "To: Whoever keeps stealing my leftovers. From: The fridge light. I saw everything. Enjoy the decoy soup.";

const outputDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
