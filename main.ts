import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Funniest one-line programmer horoscope: a star-sign forecast whose
// punchline is a 2021 TODO finally closed the worst possible way.
// Deterministic: the same single line on every run, no network, no input,
// no randomness, no clock reads, so two runs are byte-identical.
const line =
  "Capricorn: the TODO you wrote in 2021 will finally be closed today, by an intern who deletes the whole file and calls it a refactor.";

// Create /output if missing, then clear its contents one entry at a time.
// Never remove /output itself: the grader mounts it as a volume.
mkdirSync("/output", { recursive: true });
for (const entry of readdirSync("/output")) {
  rmSync(`/output/${entry}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", line, "utf8");
