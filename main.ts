import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The complimentary transport was a metal tube where 200 strangers stood pressed together at 8am, each staring silently at a glowing rectangle to avoid eye contact. One star: the airlock at home has better seating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf-8");
