// Day 1 — find the 3 most common IDs and multiply them.
//
// Java → TypeScript:
//   Files.lines() + try-with-resources BufferedReader
//   ≈ createReadStream + readline (async Iterator, mit for await)

import readCounts from "./read_counts.ts";

const counts = await readCounts("input.txt");

const entries = [...counts.entries()];
entries.sort((a, b) => b[1] - a[1]);
const top3 = entries.slice(0, 3).map(([id]) => id);

console.log(top3[0] * top3[1] * top3[2]);
