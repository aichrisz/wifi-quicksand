import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Quicksand";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
