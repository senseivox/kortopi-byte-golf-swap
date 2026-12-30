import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputFileName = readdirSync(inputDirectory)[0];
const inputFilePath = join(inputDirectory, inputFileName);

const outputFileName = inputFileName.replace(/\.in$/, ".out");
const outputFilePath = join(outputDirectory, outputFileName);

const text = readFileSync(inputFilePath, "utf8");
const swappedText = text.replace(/([^\n])([^\n])/gu, "$2$1");

writeFileSync(outputFilePath, swappedText, "utf8");
