import { mkdirSync, writeFileSync } from "node:fs";

const line = "3 a.m., behind the curtain: bit your left elbow. I regret nothing; you regret pajamas.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
