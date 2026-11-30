// One-Line Tech Roast — make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
// A single-line roast of tech/AI, written deterministically to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, not only whitespace.
//
// The line roasts AI customer-support chatbots: the setup promises human help,
// the snap is that the "human" just puts you on hold — the same failure,
// one rung up the ladder. Specific, surprising, short, and it reads cleanly
// out loud with a clean final beat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I told the chatbot I was lonely. It escalated me to a human, who put me on hold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): 1-160 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails gate: ${ENTRY.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
