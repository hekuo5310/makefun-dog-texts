// Cheese for the Shoe — entry for u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: lowercase dog voice, cheese ransom as the closer.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'human. the bowl is empty. this is not a drill. also i buried your left shoe for safekeeping and will reveal the location for cheese.';
// Brief caps the dog's text at 160 characters.
const cap = 160;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
