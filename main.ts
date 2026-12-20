// One Line: The Funniest Excuse for Being Late to Work
// make.fun one-line entry (Node 22, standard library only).
// Writes the entry text to /output/entry.txt; MAKEFUN_OUTPUT_DIR overrides
// the output directory when running outside the grader.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "Sorry I'm late — my GPS said 'recalculating' so many times I assumed " +
  'it was going through something and stayed for emotional support.';

// The brief caps the excuse at 160 characters; fail loudly if a future
// edit ever pushes it over, instead of handing the judge an invalid entry.
if (entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, over the 160 cap`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
