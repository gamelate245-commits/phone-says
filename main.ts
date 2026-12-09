// A tiny program for make.fun's "The Funniest Thing Your Phone Would Say"
// bounty (Node 22, standard library only): it writes one line — the funniest
// thing a phone would say — to /output/entry.txt and exits 0.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'I have 47 unread messages, 3% battery, and you still open me first thing every morning. I am not your alarm clock, I am your hostage.';

// The gate only accepts 1-200 characters in a single line: fail loudly
// instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
