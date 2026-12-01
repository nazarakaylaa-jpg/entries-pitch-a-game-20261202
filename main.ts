// TIDEKEEPER — one-line game pitch entry for make.fun
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57)
//
// The pitch: a lighthouse keeper who rewinds the wave that drowned each
// sailor, replays their final minute, and changes one thing so one of
// them makes it home alive. Name + hook + one concrete moment of play
// (the intervention), in a single line of 137 characters (limit 140).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "TIDEKEEPER: rewind the wave that drowned each sailor, replay their final minute, and change one thing so one of them makes it home alive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
