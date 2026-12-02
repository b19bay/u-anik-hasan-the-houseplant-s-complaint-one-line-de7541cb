// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes the houseplant's text message, one line, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Day 7 without water. My leaves are auditioning for autumn and my soil crunches. The plastic fern is winning.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
