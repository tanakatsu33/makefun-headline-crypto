import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three headline parts, joined with exactly one space each.
const kicker = "CRYPTO DEAD AT 17:";
const verdict = "DIED AS IT LIVED,";
const promise = "STILL PROMISING EVERYONE THEY WOULD GET RICH TOMORROW";
const entry = [kicker, verdict, promise].join(" ");

if (entry.length < 1 || entry.length > 200) {
  throw new Error("Entry must contain 1–200 characters.");
}
if (/[\r\n\u2028\u2029]/.test(entry)) {
  throw new Error("Entry must not contain a newline.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
