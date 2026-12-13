import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Cold lasagna again, mumbling 'just checking it's still good' — at breakfast you'll blame the dog, but I've watched you check it four times since midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
