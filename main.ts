// One-Sentence Moon Restaurant Review — make.fun entry.
//
// The entry is a single sentence: a dry two-star verdict on the Moon as a
// restaurant, built around one comic idea — the bill is itemised in
// oxygen and costs more than the flight there, while the Earthrise over
// table twelve is the one redeeming glory. The program below writes that
// sentence verbatim to /output/entry.txt.
//
// Pure Node 22, standard library only. Deterministic: no randomness, no
// clock, no network. Running `node main.ts` twice produces byte-identical
// output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself. Exactly one sentence, 229 characters, UTF-8.
const REVIEW =
  "Two stars: the tasting menu was grey dust on grey dust, the bill came " +
  "itemised in oxygen and cost more than the flight here, yet the " +
  "Earthrise over table twelve was the finest view in the solar system " +
  "\u2014 book it, but skip dessert.";

// Gate limits from the competition brief.
const MIN_CHARS = 1;
const MAX_CHARS = 240;
const OUTPUT_PATH = "/output/entry.txt";

// A valid entry is one sentence: a single terminal full stop, no other
// sentence-ending punctuation, and non-whitespace content inside the limit.
function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) return false;
  if (trimmed !== text.trim()) return false;
  const stops = trimmed.match(/\./g) ?? [];
  return stops.length === 1 && trimmed.endsWith(".");
}

function writeEntry(): void {
  if (!isOneSentence(REVIEW)) {
    throw new Error(
      `Entry failed validation: ${[...REVIEW].length} chars, ` +
        `expected one sentence of ${MIN_CHARS}-${MAX_CHARS} chars.`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW + "\n", { encoding: "utf8" });
}

writeEntry();
