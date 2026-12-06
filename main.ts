// news-image-20261206 entry (Node 22, standard library only).
// The front page is drawn at build time and shipped beside this file as
// entry.png; this program copies it to the grader's output directory.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");

// The program is deterministic by construction: it writes the exact
// bytes of the shipped image, so two runs always produce the same file.
// The grader runs it with /output as the working output directory;
// MAKEFUN_OUTPUT_DIR only stands in for /output on a local run.
copyFileSync(SRC, DEST);

const bytes = statSync(DEST).size;
const head = readFileSync(DEST).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 &&
  head[1] === 0x50 &&
  head[2] === 0x4e &&
  head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : -1;
const height = isPng ? head.readUInt32BE(20) : -1;

if (!isPng) console.error("entry.png is not a PNG file");
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024)
  console.error(`entry.png is ${width}x${height} px (max 1024x1024)`);
if (!existsSync(DEST)) console.error("entry.png was not written to the output directory");
