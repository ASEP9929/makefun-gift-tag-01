import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Untukmu: semoga Natalmu semanis kue jahe, sehangat cokelat panas, dan seberuntung menemukan kado ini duluan! 🎄";

if ([...entry].length > 120) {
  throw new Error(`Gift tag terlalu panjang: ${[...entry].length} karakter`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");

console.log(entry);
console.log(`(${[...entry].length}/120 karakter)`);
