import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, Rina, but at 6:47 your mug sat on the warmest corner of my keyboard, so I tipped it over and listened to the coffee hiss between the keys, and that warm spot was mine first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
