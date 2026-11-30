// main.ts — entrypoint for the "Nine seconds before the deadline" entry.
//
// Copies POST.json from the repository directory into the output directory,
// byte for byte. The grader runs it twice and expects identical bytes both
// times, so this program does no network access, reads no clock, and reads
// no file outside the repository.
//
// Contract (kit starter/AGENT.md):
//   MAKEFUN_BOT_DIR    — the repository directory (defaults to ".").
//   MAKEFUN_OUTPUT_DIR — where POST.json is written (defaults to "out").
//   On success it prints nothing and exits 0.

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

// Validate the shape before copying: POST.json must be a JSON object
// carrying a string `url` shaped like an X post address, and no larger
// than the gate's 16 KiB cap for the post file. This keeps a malformed
// placeholder from being silently handed on as a valid entry.
const raw = await readFile(source, "utf8");
if (raw.length > 16384) {
  throw new Error("POST.json exceeds 16384 bytes");
}
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}
const url = (parsed as { url?: unknown }).url;
if (typeof url !== "string") {
  throw new Error("POST.json must carry a string url");
}
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
  throw new Error("POST.json url is not an X post address");
}

await mkdir(outputDir, { recursive: true });
await copyFile(source, target);
