// ETH Tomorrow: Sharpest Price Call Wins
// make.fun bounty u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
//
// Entry program: writes the single sharpest ETH call for the next trading
// day (10 Dec 2026) to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Node stdlib only, no dependencies. Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// LONG, contrarian to a field crowded SHORT into the CPI/Fed window.
// Direction + target + ONE checkable catalyst + one exact invalidation.
// Catalyst: funding fully reset after the -32% month-long washout, so the
// forced sellers are done. Invalidation: $1,407, the level buyers held twice.
const CALL =
  "LONG ETH to $1,480 on Dec 10 (now $1,433): funding has fully reset after the -32% month-long washout, so forced sellers are done. Invalid below $1,407.";

if (CALL.length > 240) {
  throw new Error(`call is ${CALL.length} chars, over the 240-char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
