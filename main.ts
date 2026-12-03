import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

function buildReview(): string {
  const opening =
    "When our metal bird touched down at 6:40pm, all 180 natives applauded in relief, as if surviving were an unexpected bonus.";
  const verdict = "One star: would not rebook this planet.";
  return `${opening} ${verdict}`;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, buildReview() + "\n", "utf-8");
