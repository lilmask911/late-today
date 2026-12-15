// Funniest reason for running late today, filed from the hallway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LATE_REASON =
  "My left shoe was missing, so I interrogated the right one. It knew nothing. Neither do I.";

function verifyLate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`late line must be 1-160 chars, got ${text.length}`);
  }
}

verifyLate(LATE_REASON);

const hallwayDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(hallwayDir, { recursive: true });
writeFileSync(join(hallwayDir, "entry.txt"), LATE_REASON + "\n", "utf8");
// Repeat the alibi; the right shoe still pleads the fifth.
console.log(`late reason logged (${LATE_REASON.length} chars)`);
console.log(LATE_REASON);
