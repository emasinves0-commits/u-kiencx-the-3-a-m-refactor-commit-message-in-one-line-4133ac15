// The 3 A.M. Refactor Commit Message, in One Line
// make.fun entry: writes one commit message to /output/entry.txt

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "cleanup: moved 4,300 lines to utils/ and deleted the user_id column; logic remains identical for all remaining, non-user entities.";

const MAX_CHARS = 160;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} outside 1..${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
const OUT_FILE = `${OUT_DIR}/entry.txt`;
writeFileSync(OUT_FILE, ENTRY, "utf8");
chmodSync(OUT_FILE, 0o644);
