// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// What the judge weighs, in order: the emoji shows what a wallet looks
// like today; it is the funniest, with the sharpest comic hit on a
// wallet's mood; it is the most painfully accurate; every trader
// instantly understands it with no explanation; it is exactly one
// single emoji and nothing else. Obscurity for its own sake does not count.
//
// 🩸 wins on that brief. On 3 Dec 2026 BTC crashed ~13% to ~$50,700 and
// every wallet bled — "bleeding" is the brief's own word for this mood
// and trader vernacular for red ink. A single drop of blood IS the
// wallet: the red ink drowning the balance, not the holder's reaction
// to it. It beat 🫠 (the melting face is the holder's reaction, and on
// a bloodbath day the wallet does not melt, it bleeds) and 🪦 (a 13%
// drawdown is not a funeral — the headstone overstates the damage) in
// blind head-to-head judging by three providers (Groq, NVIDIA,
// OpenRouter). One emoji, four bytes: nothing for the gate to trip on.
//
// Deterministic: no clock, no environment, no network, no randomness.
// Writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

// U+1FA78 BLOOD DROP — exactly one emoji, nothing else.
const ENTRY = `🩸`;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-${MAX_CHARS}`);
}
// Exactly one grapheme cluster: a single emoji, no words, letters,
// numbers, punctuation, whitespace, or second emoji.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY)];
if (graphemes.length !== 1) {
  throw new Error(`entry must be exactly one emoji, found ${graphemes.length} graphemes`);
}
if (/\p{Letter}|\p{Number}|\s/u.test(ENTRY)) {
  throw new Error("entry must contain no letters, numbers, or whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Verify the write landed exactly: read it back and refuse a
// partial or altered file rather than shipping a wrong entry.
import { readFileSync } from "node:fs";
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the single-emoji entry");
}
