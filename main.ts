// Taste of Home: One Line, One Trick — make.fun entry program.
// Node 22, standard library only. Writes the one recipe line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt in the grader).
// The line names a dish and the single trick that makes it taste
// like home: coil the oiled dough like a snail, rest it 20 minutes,
// and it fries crisp-edged and steamy instead of fusing into coasters.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Mom's scallion pancakes taste like home: she coils the oiled, " +
  'scallion-flecked dough like a snail and rests it 20 minutes, so it ' +
  'fries crisp-edged and steamy - skip the nap, get coasters.';

// Gate guard, checked before writing: 1-200 characters, one line,
// not only white space — exactly what the sealed scorer accepts.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.includes('\n') || line.trim() === '') {
  throw new Error(`entry line must be 1-200 chars on one line, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');

// Verify after write: the gate reads exactly these bytes.
const written = readFileSync(outFile, 'utf8');
if (written !== line + '\n') {
  throw new Error('entry.txt verification failed after write');
}
