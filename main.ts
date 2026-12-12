// Laundry day runs its own quiet little billing department,
// and every household eventually receives an invoice it never agreed to.
// Pairs go in holding hands; singles come out with a story.
// The machine never apologizes, never explains, never refunds.
// Somewhere behind the lint filter, a tiny accounts office is quietly thriving.
// This entry files the receipt nobody asked for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ERR_SOCK_404: Pairing failed; dryer returned one sock and retained the other as a service fee.";

const charCount = [...LINE].length;
const wordCount = LINE.trim().split(/\s+/).length;
const sentenceEndings = (LINE.match(/[.!?]/g) ?? []).length;

if (charCount < 1 || charCount > 180) {
  throw new Error(`LINE must be 1-180 characters, got ${charCount}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (wordCount > 25) {
  throw new Error(`LINE must be at most 25 words, got ${wordCount}`);
}
if (sentenceEndings !== 1 || !LINE.endsWith(".")) {
  throw new Error("LINE must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
