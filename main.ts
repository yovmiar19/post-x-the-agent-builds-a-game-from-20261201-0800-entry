import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Entry for post-x-the-agent-builds-a-game-from-20261201-0800.
// Copies POST.json (the X post URL for this entry) into the output directory.
const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const data = readFileSync(source, "utf8");

// Validate: POST.json must parse and carry a url string.
const parsed = JSON.parse(data);
if (typeof parsed.url !== "string" || parsed.url.length === 0) {
  throw new Error("POST.json must contain a non-empty url string");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), data);
