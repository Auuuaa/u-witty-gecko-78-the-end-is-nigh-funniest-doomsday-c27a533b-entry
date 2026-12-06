import { mkdirSync, writeFileSync } from "node:fs";

// One line: a doomsday date plus a short funny reason, nothing else.
const prediction =
  "March 14, 2031: the world ends when the last person who knows how to fix the office printer finally retires, and nobody can print the apocalypse survival guide.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
