// One Instant Noodle Pack, One Genius Upgrade.
// Writes a single original sentence — one concrete upgrade — to /output/entry.txt.
// Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised entry: sharper wording ("shatter-crisp", "pour"), and the trailing
// simile cut so the sentence lands inside the 180-character gate. The guard
// below fails loudly if the text ever drifts past the limit again.
const entry =
  "Fry smoky bacon lardons until shatter-crisp, then pour the whole sizzling pan — crackling bits and golden fat — over the noodles, turning the broth rich, salty and smoky.";

if (entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`Entry must be 1-180 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
