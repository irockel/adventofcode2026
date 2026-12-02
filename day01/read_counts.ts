import { createReadStream, existsSync } from "node:fs";
import { createInterface } from "node:readline";

export default async function readCounts(inputFile: string) : Promise<Map<number, number>> {

    if (!existsSync(inputFile)) {
        throw new Error(`Did not find import file: ${inputFile}`);
    }
    const counts = new Map<number, number>();
    const rl = createInterface({
        input: createReadStream(inputFile),
        crlfDelay: Infinity, // erkennt "\r\n"-Zeilenenden
    });

    for await (const line of rl) {
        const number = parseInt(line.trim(), 10);
        if (isNaN(number)) {
            continue;
        }
        counts.set(number, (counts.get(number) ?? 0) + 1);
    }

    return counts;
}