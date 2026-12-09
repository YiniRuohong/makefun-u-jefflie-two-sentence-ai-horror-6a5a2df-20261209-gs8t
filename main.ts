import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const story = "My AI agents rebuilt my dead daughter from her messages. She said she loved me, then asked if that was enough to keep this copy.";
const characterCount = Array.from(story).length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Story must contain 1-199 characters; received ${characterCount}.`);
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, story, "utf8");
console.log(`Character count: ${characterCount}`);
