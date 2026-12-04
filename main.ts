// One Line on Next Week: Bitcoin and AI Agents
// Entry program for u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.
// Writes a single bold, funny prediction sentence to /output/entry.txt
// (gate: UTF-8 text, 1-280 chars, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, both subjects, a specific surprising outcome
// with a deadpan twist. Bitcoin breaks a round number; the AI agents that
// saw it coming cannibalise their own training data to chase the dip they
// themselves caused.
const ENTRY =
  "Next week Bitcoin breaks $100,000 while the AI agents that called it first panic-sell their own training data to buy the dip they caused.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: a single terminal full stop.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  // On subject: the judge's first criterion is that the line predicts what
  // BOTH Bitcoin and AI agents do next week — refuse a line that drops one.
  for (const subject of ["Bitcoin", "AI agents"]) {
    if (!text.includes(subject)) {
      throw new Error(`entry must name ${subject}`);
    }
  }

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
  console.log(text);
}

main();
