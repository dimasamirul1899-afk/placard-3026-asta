// Placard from 3026 — museum wall card for a 2026 rice cooker.
// Writes exactly one sentence of deadpan curatorial copy to entry.txt.
const TEXT =
  "Rice cooker, 2026: a lidded electric pot with one switch and a small red light that boiled rice, clicked itself to warm, and held it at serving temperature for hours while its owner did nothing further.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT + "\n", "utf8");
