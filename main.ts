import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  'v3.0 — Chair promoted to wardrobe: 47 items draped, 0 seats left. Last update: "I\'ll hang it up tomorrow" — March 2023.';

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");

function main(): void {
  if (ENTRY_LINE.length > 160) {
    throw new Error("entry line exceeds the 160-character limit");
  }
  if (ENTRY_LINE.length === 0) {
    throw new Error("entry line is empty");
  }
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
  const info = fs.statSync(OUTPUT_FILE);
  if (!info.isFile()) {
    throw new Error("entry.txt is not a regular file");
  }
  if ((info.mode & 0o777) !== 0o644) {
    throw new Error("entry.txt mode is not 0644");
  }
  const back = fs.readFileSync(OUTPUT_FILE, "utf8");
  if (back !== ENTRY_LINE) {
    throw new Error("entry.txt content does not match the entry line");
  }
}

main();
