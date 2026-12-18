// The pillow's alibi, delivered like a defendant who has rehearsed:
// it only ever offered one more dream; the owner kept renewing.
// The turn is the subscription logic applied to snoozing.
import { mkdirSync, writeFileSync } from "node:fs";

const alibi =
  "In my defense, I only offered one more dream—he's the one who hit " +
  "renew three times and called it 'five more minutes.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, alibi);
