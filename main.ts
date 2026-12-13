import { mkdirSync, writeFileSync } from "node:fs";

// One line, spoken by the fridge light: the leftover, the mumbled excuse,
// who gets blamed at breakfast, and what the light actually saw all night.
const line =
  "Cold lasagna, mumbling 'just checking it's still good' — you'll blame the dog at breakfast, but I've watched you check it four times since midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
