import { mkdirSync, writeFileSync } from "node:fs";

// One word for home Wi-Fi: the harder you struggle to connect, the deeper you sink.
const WORD = "Quicksand";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", WORD, "utf8");
}

main();
