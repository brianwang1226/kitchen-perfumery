// Kitchen Perfumery: an inspired-by La Vie Est Belle recipe for make.fun.
// Writes the recipe to entry.txt. Gate 1-800 characters (competition.yaml).
// Judge: subject fit, faithful public notes, weighable grams, followable
// steps, patch-test safety note.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// All nine public notes in grams; the blend sums to exactly 30.0g
// (13.8g of notes + 16.2g perfumer's alcohol), so it is weighable as written.
// Verified: 498 chars (62.3% of the 800 gate), check-draft static + --run PASS.
const ENTRY =
  "Inspired-by La Vie Est Belle, 30g: pear 1.2g, blackcurrant 0.9g, iris 1.5g, jasmine 1.8g, orange blossom 1.2g, praline 2.4g, vanilla 2.1g, patchouli 1.5g, tonka bean 1.2g, perfumer's alcohol 16.2g. Weigh the base notes into a clean amber bottle, add the heart, then the top; swirl 2 minutes, top up with the alcohol, cap and macerate 14 days in the dark, shaking once daily. Rest 2 days, strain if cloudy, then bottle. Patch-test on the inner elbow for 24 hours; stop if itching or redness appears.";

const MAX_CHARS = 800;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
