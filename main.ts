// Kitchen Perfumery: The Inspired-by Santal 33 Formula — make.fun text entry.
// Writes the entry text to /output/entry.txt (OUTPUT_PATH overrides),
// and best-effort beside this script too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT = "Kitchen Santal (original, inspired by Santal 33 — not Le Labo's formula)\n10 g concentrate:\nTop: cardamom oil 0.30 g, bergamot FCF 0.20 g\nHeart: iris butter 0.60 g, violet leaf absolute 0.15 g, papyrus (cyperus) oil 0.35 g\nBase: sandalwood oil 2.20 g, Polysantol 1.80 g, Iso E Super 2.00 g, ambroxan 0.90 g, Atlas cedarwood 0.90 g, leather accord (Suederal) 0.60 g\nDilution: 1.8 g concentrate + 8.2 g perfumer's alcohol (96% ethanol) = 10 g at 18% (eau de parfum strength).\nMix base, then heart, then top in a glass vial; rest the concentrate 48 hours, add the alcohol, cap and shake. Macerate 3-4 weeks in a dark cupboard, shaking daily for the first week; chill and paper-filter if it clouds.\nPatch test: dab a drop inside the elbow, wait 24 hours, and do not wear it if redness or itching appears. Keep off broken skin, check each material's supplier IFRA limit before scaling up; flammable until dry.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(TEXT);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, TEXT + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, TEXT + "\n", "utf8");
  } catch {
    // Best effort only; the /output copy above is the deliverable.
  }
  console.log(TEXT);
  console.log(`(${TEXT.length} characters)`);
}

main();
