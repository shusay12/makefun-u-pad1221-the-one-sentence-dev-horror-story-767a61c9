// The One-Sentence Dev Horror Story — entry v3 (final)
// Chose the rm -rf angle over the database-gone angle: it names two iconic
// nightmares at once (rm -rf in the wrong folder + no backup), sets it on a
// Friday night, and lands the scare with the runbook deleted too — the
// instructions for fixing it are part of what was destroyed.
// Writes a single one-sentence horror story (<= 200 chars) to /output/entry.txt.
// Stdlib only, no network, no reads outside this file.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "On Friday night I ran rm -rf in the wrong folder, deleting production, the backups, and the runbook that explained how to restore them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
