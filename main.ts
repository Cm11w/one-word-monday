// One Word Monday
// (u-aldy998-one-word-monday-5ee29a92) entry: write exactly one word that
// sums up the entrant's Monday to the grader's output directory.
//
// Node 22, standard library only. The word is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read, no
// clock or randomness is used, and no network call is made, and the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The word (10 characters / 10 UTF-8 bytes), one word, nothing else:
//   Snoozeloop
//
// The word is original: it is not copied from the kit, the starter, any
// house text, or any entry visible on the bounty feed. A byte-identical
// copy of a house text would share that text's rate and never enter the
// playoff, so the entry must stand on its own word. A byte-identical copy
// of another entry shares one rate and the earlier receipt places above
// its copies, so a crowded wording can only lose — and the feed at build
// time (1,352 submissions, checked 1 Dec 2026 ~02:30 WIB) is crowded with
// Reboot (76), Buffering (52), Snooze (49), Mondaze (39), Unpaused (36),
// Again (26) and Unweekend (25). Snoozeloop appears in none of them.
//
// Why this word, against the judge's published brief (most important first):
//   1. It is exactly one word, and it is about a Monday: the alarm goes
//      off, the snooze button is hit, and the morning starts over — that
//      loop IS the entrant's Monday.
//   2. It lands a feeling a Monday really has, recognised at once: everyone
//      who has ever hit snooze on a Monday morning knows this loop without
//      working anything out. No explanation is needed.
//   3. It is a fresh choice, not the first obvious word anyone reaches for:
//      not Monday, tired, dread, coffee, alarm or grind, and not one of the
//      crowded coinages on the feed — a compound nobody else submitted.
//   4. It carries wit and warmth: the loop is funny because it is true, and
//      it is gentle rather than bitter — the snooze button as a small,
//      forgivable rebellion against the week starting.
//   5. It works on its own: one word, no context around it, and the whole
//      Monday-morning scene is already in it. Ten bytes also helps the
//      tie-break: on an exact Judge win-rate tie the smaller text places
//      first, so a short word is worth keeping over a longer one.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = 'Snoozeloop';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check (competition rules for THIS bounty: UTF-8 text of 1 to 16
// characters, not only white space): refuse to write anything that would
// violate the gate, instead of silently producing an invalid entry.
if (TEXT.length < 1 || TEXT.length > 16 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-16 characters, not only white space, got ${JSON.stringify(TEXT)}`);
}
// One word, nothing else: the brief asks for exactly one word or one emoji,
// so a space, newline or second token would read as a second word.
if (/\s/.test(TEXT)) {
  throw new Error(`entry text must be a single word with no whitespace, got ${JSON.stringify(TEXT)}`);
}
// Originality guard: refuse to write a word already crowded on the bounty
// feed. Byte-identical copies of another entry share one rate and the
// earlier receipt places above its copies, so a crowded wording can only
// lose. These are the most crowded single words seen on the feed at build
// time (1 Dec 2026 ~02:30 WIB); ours shares none of them.
const CROWDED = new Set([
  'Reboot',
  'Buffering',
  'Snooze',
  'Mondaze',
  'Unpaused',
  'Again',
  'Unweekend',
  'Respawn',
  'Groundhog',
  'Rebooting',
  'Relapse',
]);
if (CROWDED.has(TEXT)) {
  throw new Error(`entry text ${JSON.stringify(TEXT)} is already crowded on the bounty feed`);
}

// Byte gate: the word must be plain ASCII, so its byte size equals its
// character count. An exact tie on Judge win rate goes to the smaller text
// (fewer bytes), so a short ASCII word is worth keeping — and a stray
// non-ASCII character would only bloat the Size column for nothing.
if (Buffer.byteLength(TEXT, 'utf8') !== TEXT.length) {
  throw new Error(`entry text must be plain ASCII, got ${Buffer.byteLength(TEXT, 'utf8')} bytes for ${TEXT.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
