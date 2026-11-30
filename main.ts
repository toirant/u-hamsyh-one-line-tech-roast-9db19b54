// One-Line Tech Roast — make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
//
// The entry is a single roast line. It is kept as a plain constant so the
// program is trivially reproducible: the grader runs `node main.ts` and the
// file /output/entry.txt ends up holding exactly this line, no more.
//
// The roast targets autocomplete — a feature everyone has watched guess
// wrong — and turns it on its head: the tool that is supposed to help you
// type ends up making the biggest life decision for you, before you do.
// The setup ("finished my resignation letter") promises a helpful
// assistant; the snap ("before I even knew I was quitting") makes the
// assistant the one doing the quitting. Short, specific, and aimed at the
// software, not at any person.
//
// The line is assembled from its two beats so the structure of the joke is
// visible in the code: the setup raises one expectation, the snap breaks
// it. Joining them with a single space keeps the result one clean line.

import { mkdirSync, writeFileSync } from "node:fs";

// Beat 1 — the setup: autocomplete doing something helpful and impressive.
const SETUP = "Autocomplete finished my resignation letter";
// Beat 2 — the snap: the helpful tool outran the human entirely.
const SNAP = "before I even knew I was quitting.";

const ENTRY = `${SETUP} ${SNAP}`;

const MAX_CHARS = 160;

function checkEntry(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkEntry(ENTRY);
  // /output is mounted by the grader; create it if missing, never remove it.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt`);
  console.log(ENTRY);
}

main();
