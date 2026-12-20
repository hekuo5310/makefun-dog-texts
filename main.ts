// Cheese for the Shoe — the text your dog would send.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Lowercase dog voice, empty-bowl emergency first, then the buried
// shoe held for a cheese ransom as the closer.
const entry =
  'human. the bowl is empty. this is not a drill. also i buried your ' +
  'left shoe for safekeeping and will reveal the location for cheese.';

// Draft notes: the empty bowl comes first because that is the
// dog's actual emergency, and the buried shoe only appears once
// attention is secured. Cheese as ransom keeps the negotiation in
// dog economics rather than human apology.
// Brief cap: at most 160 characters.
const cap = 160;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
