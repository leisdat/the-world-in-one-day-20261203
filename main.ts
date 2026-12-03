// The World in One Day — Thursday 3 December 2026 (news-image-20261203).
//
// One square newspaper page summing up the world's news of Thursday
// 3 December 2026: 55 stories, 13 regions, 15 hand-drawn scenes.
// The page lives in this repository as index.html; render.py turns it
// into entry.png (1024x1024, under 1 MiB) once, and the PNG is committed
// beside this file. This program's only job is to prove the committed
// PNG is exactly what the bounty allows and hand a byte-identical copy
// to the scorer, so every run of the program writes the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PAGE_SIDE = 1024;
const BYTE_LIMIT = 1024 * 1024;

function die(msg: string): never {
  throw new Error(`[world-in-one-day-20261203] ${msg}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const pngPath = join(here, "entry.png");
const png = readFileSync(pngPath);

// A PNG always opens with these eight bytes.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length < 33 || !png.subarray(0, 8).equals(PNG_SIGNATURE)) {
  die("entry.png is not a PNG file");
}

// The IHDR chunk is 13 bytes long, its type sits at offset 12, and the
// width/height are big-endian uint32s at offsets 16 and 20.
if (png.readUInt32BE(8) !== 13) die("entry.png has a bad IHDR length");
if (png.toString("ascii", 12, 16) !== "IHDR") die("entry.png has no IHDR chunk");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== PAGE_SIDE || height !== PAGE_SIDE) {
  die(`entry.png is ${width}x${height}; it must be ${PAGE_SIDE}x${PAGE_SIDE}`);
}
if (png.length > BYTE_LIMIT) {
  die(`entry.png is ${png.length} bytes; the limit is ${BYTE_LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, png);

// Prove the copy landed exactly: read it back and compare byte for byte.
const copy = readFileSync(outPath);
if (!copy.equals(png)) die("the copy written to /output differs from entry.png");
console.log(`ok: ${width}x${height} PNG, ${png.length} bytes, written to ${outPath}`);
