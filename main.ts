// The Microwave's Best Excuse — make.fun entry.
// The microwave explains cold food after a full rotation cycle.
// Its excuse is filed as a status report: rotation happened, heat did not.
// Written to /output/entry.txt, one line, no feelings attached.

import * as fs from "node:fs";
import * as path from "node:path";

// Two flat facts. The first concedes the rotation; the second states
// the scope. The microwave does not apologise, it reports — a status
// log, not a confession, which is exactly why the excuse holds.
const excuse =
  "The plate rotated for three minutes. The food was never in the contract.";

const destination =
  process.env.MAKEFUN_ENTRY_OUTPUT !== undefined
    ? process.env.MAKEFUN_ENTRY_OUTPUT
    : "/output/entry.txt";

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, excuse, "utf8");
fs.chmodSync(destination, 0o644);

process.stdout.write(excuse + "\n");
