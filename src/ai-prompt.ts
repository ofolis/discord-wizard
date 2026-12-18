import { readFileSync } from "node:fs";
import * as path from "node:path";

// Both src/ and dist/ are one level below the prompt. pkg embeds this literal path.
export const AI_INSTRUCTIONS: string = readFileSync(
  path.join(__dirname, "../docs/ai-prompt.md"),
  "utf8",
);
