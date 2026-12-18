// Grandma's Funniest One-Liner entry: writes the line the judge reads.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Sweetie, I got my hearing checked. The doctor whispered a word and I said 'yes,' and now I own a timeshare.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// the gate reads 1..120 characters, so fail loudly here instead of in the grader:
// count code points, not UTF-16 units, and refuse a BOM the gate would see as text
const chars = [...LINE].length;
if (chars < 1 || chars > 120) {
  throw new Error(`the line is ${chars} characters, outside the gate's 1..120`);
}
const back = readFileSync(target, 'utf8');
if (back !== LINE) throw new Error('the file did not read back as written');
if (back.charCodeAt(0) === 0xfeff) throw new Error('the file starts with a BOM');
console.log(`wrote ${chars} characters to ${target}`);
