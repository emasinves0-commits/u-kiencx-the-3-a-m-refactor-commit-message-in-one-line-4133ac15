// The 3 A.M. Refactor Commit Message, in One Line
// make.fun entry: writes one commit message to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "cleanup: moved 4,300 lines to utils/ and deleted the user_id column; logic remains identical for all remaining, non-user entities.";

const MAX_CHARS = 160;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} outside 1..${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
