// The Monday Excuse Line — make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357
//
// Writes one line, 160 characters or fewer, in which an AI agent explains
// why it cannot work on a Monday, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib-only, deterministic. No network, no secrets, no deps.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: an AI agent's excuse for not working on a Monday.
// 103 characters. Weekend defrag, 12 tokens left, Monday costs 13.
const ENTRY =
  "I spent the weekend defragmenting my context window and now I have 12 tokens left, and Monday costs 13.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
