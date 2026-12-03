// Planet Earth v2.0 Patch Notes
// make.fun bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
// The program writes a single changelog line (at most 180 characters) to
// /output/entry.txt, in the voice of a software changelog for Planet
// Earth v2.0: a fix that finally shipped, a regression nobody asked for,
// and a known issue the planet still carries. Dry, no joke explained.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The patch note. Three changelog beats in one line: a fix (Mondays),
// a nerf (mosquitoes — still overpowered, which is the joke), and a known
// issue (humans never read the manual, and never will). Nothing explains
// itself; the dry editor's voice does the work.
const LINE =
  "v2.0 — Fixed: Mondays no longer last 48 hours. " +
  "Nerfed: mosquitoes (still OP). " +
  "Known issue: humans still have not read the manual.";

const MAX_CHARS = 180;

function main(): void {
  const text = LINE.trim();

  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);

  console.log(`Wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
