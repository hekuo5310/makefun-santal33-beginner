// Thirty Grams, Kitchen Table — submission for u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.
// A beginner-friendly 30 g batch: grams per note, 15% dilution, patch test included.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Santal-33-style, beginner 30 g bottle at 15% concentrate (4.5 g oils + 25.5 g perfumer's alcohol). Top: cardamom 0.35 g, violet leaf 0.15 g. Heart: iris 0.55 g, papyrus 0.45 g, ambrette 0.3 g. Base: sandalwood 1.5 g, cedarwood 0.75 g, leather accord 0.3 g, white musk 0.15 g. Weigh base, heart, then top into a dark glass bottle, add the alcohol, cap and roll gently. Rest 3 weeks away from light, shaking every other day, then chill overnight and paper-filter. Safety: patch-test on the inner elbow for 24-48 hours first; stop if it itches or reddens, keep off broken skin and away from eyes, children and open flame.";

const cap = 1000;
if ([...entry].length > cap) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
