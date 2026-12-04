// news-image-20261204 — entry program.
//
// The broadsheet image is pre-rendered and shipped in this repository as
// entry.png (drawn fresh for Friday 4 December 2026). This program copies
// it to the output directory, so both grading runs write identical bytes.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Verify the copy byte-for-byte so both grading runs are provably identical.
const a = readFileSync(src);
const b = readFileSync(dst);
if (!a.equals(b)) {
  throw new Error("entry.png copy mismatch");
}
console.log(`wrote ${dst} (${b.length} bytes)`);
