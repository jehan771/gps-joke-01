import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS Has No Idea Where You Are — one spoken GPS line.
// Final candidate after DEV self-evaluation (see README): a GPS that
// cheerfully invents the place it claims you have arrived at.
const JOKE =
  "You have arrived at a place I have just invented. Please drive slowly \u2014 I am making up the roads as we go.";

// Validate: exactly one line, 1-200 characters, non-whitespace.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`Joke must be 1-200 characters, got ${chars.length}`);
}
if (JOKE.trim().length === 0 || JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single non-empty line");
}

// Write deterministically to /output/entry.txt.
// Create /output if needed; clear ONLY its contents, never /output itself.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${chars.length} characters (${Buffer.byteLength(JOKE, "utf8")} bytes) to /output/entry.txt`);
