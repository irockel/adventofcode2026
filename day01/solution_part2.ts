// Day 1 — find the 3 most common IDs and multiply them.
//
// Java → TypeScript:
//   Files.lines() + try-with-resources BufferedReader
//   ≈ createReadStream + readline (async Iterator, mit for await)
import readCounts from "./read_counts.ts";

const counts = await readCounts("input.txt");

const entries = [...counts.entries()];
entries.sort((a, b) => a[1] - b[1]);
const least3 = entries.slice(0, 3).map(([id]) => id);

console.log(least3[0] * least3[1] * least3[2]);
