// Entry program: emits the judged CSV dedupe program as entry.txt.
// The judged text is a complete standalone Node program (main.mjs):
// argv[2] is the input CSV path, argv[3] the output path. It keeps
// the header once and unchanged, then the first occurrence of each
// exact data row in original order.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const judged = `// CSV dedupe: header once, first occurrence of each data row, in order.
// Single linear pass; Set duplicate checks are O(1).
import { readFileSync, writeFileSync } from 'node:fs';
const [inp, out] = process.argv.slice(2);
const lines = readFileSync(inp, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // trailing newline is not a row
// Ignore one blank trailing line; earlier blank lines are real rows.
if (lines.length > 1 && (lines.at(-1) === '' || lines.at(-1) === '\\r')) lines.pop();
const seen = new Set(), kept = [];
for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  if (line.endsWith('\\r')) line = line.slice(0, -1); // tolerate CRLF
  if (i === 0) { kept.push(line); continue; } // header unchanged
  if (!seen.has(line)) { seen.add(line); kept.push(line); }
}
writeFileSync(out, kept.length ? kept.join('\\n') + '\\n' : ''); // empty in, empty out
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own the output directory; a failed chmod there
  // must not fail the entry, so this stays best-effort.
}
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, judged, "utf8");
chmodSync(entryPath, 0o644);
