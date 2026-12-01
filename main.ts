import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, Rina, but at 6:47 your mug sat on the warmest corner of my keyboard, so I tipped it over and listened to the coffee hiss between the keys, and that warm spot was mine first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Finisher guard: the entry must be written exactly once, byte for byte.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== line) {
  throw new Error("entry.txt does not match the one-line apology");
}
