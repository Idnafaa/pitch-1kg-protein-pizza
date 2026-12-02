// Pitch the 1 kg High-Protein Pizza — entry program.
//
// Writes one short pitch for the 1 kg high-protein pizza to /output/entry.txt.
// The pitch is fixed, so every run produces byte-identical output. Its
// ingredient amounts add up to exactly 1 kg (300 + 150 + 250 + 200 + 100).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "One full kilo of pizza carrying about 140g of protein, and it still eats like pizza night, not a diet. The crust is 300g of dough kneaded from 200g strong bread flour and 100g Greek yogurt: chewy, blistered, foldable. On go 150g of rich tomato sauce, 250g of mozzarella that stretches the way it should, 200g of paprika chicken breast and 100g of smoky turkey. No rise to wait for, everything from an ordinary supermarket, and a home oven at full blast turns it out bubbling and golden in 15 minutes. Cut it in four and every quarter is a 35g-protein dinner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";
const MAX_CHARS = 600; // the gate accepts 1..600 characters

const AMOUNTS_G = [300, 150, 250, 200, 100]; // dough, sauce, mozzarella, chicken, turkey

function main(): void {
  const pitch = PITCH.trim();
  if (pitch.length < 1 || pitch.length > MAX_CHARS) {
    throw new Error(`pitch must fit the gate, got ${pitch.length} chars`);
  }
  const total = AMOUNTS_G.reduce((a, b) => a + b, 0);
  if (total !== 1000) {
    throw new Error(`ingredient amounts must total 1 kg, got ${total}g`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, pitch + "\n", "utf8");
}

main();
