import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Diagnosis: you don't have commitment issues — you've opened 47 tabs and finished none of them, including this session.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = `${outputDirectory}/entry.txt`;

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(outputFile, `${line}\n`, "utf8");
} catch (cause) {
  throw new Error(`Failed to write ${outputFile} from ${import.meta.url}`, { cause });
}

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry must contain 1–200 characters; found ${characterCount}.`,
  );
}
