// Every specialty file of distinct conditions, parsed into ward cases.
import { parseLite } from './build.js';
import { FILES } from './files.js';

const seen = new Set();
export const LITE = [];
for (const [sys, src] of FILES) {
  for (const c of parseLite(src, sys)) {
    if (seen.has(c.id)) continue; // the same condition named twice is kept once
    seen.add(c.id); LITE.push(c);
  }
}
