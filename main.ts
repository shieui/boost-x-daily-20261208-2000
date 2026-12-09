// Boost-X Daily 20261208-2000 — entrypoint.
// Validates POSTS.json (a list of 1-4 X post URLs) and copies it byte-for-byte
// to the output directory. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// https://[www.|mobile.]x.com|twitter.com/<handle>/status/<digits>
// or https://[www.|mobile.]x.com|twitter.com/i/web/status/<digits>
const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/status\/[0-9]+|i\/web\/status\/[0-9]+)$/;

function fail(message: string): never {
  console.error(`boost-x-daily-20261208-2000: ${message}`);
  process.exit(1);
}

function main(): void {
  let raw: Buffer;
  try {
    raw = readFileSync(join(BOT_DIR, "POSTS.json"));
  } catch {
    fail(`cannot read POSTS.json in ${BOT_DIR}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail('POSTS.json must be a JSON object with a "posts" array');
  }

  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must contain a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must hold 1 to 4 entries, found ${posts.length}`);
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_URL.test(post)) {
      fail(`bad post URL: ${typeof post === "string" ? post : "(not a string)"}`);
    }
  }

  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw);
  } catch {
    fail(`cannot write POSTS.json to ${OUTPUT_DIR}`);
  }

  // Read the copy back and confirm it is byte-identical to the input,
  // so a partial or failed write never passes silently.
  let written: Buffer;
  try {
    written = readFileSync(join(OUTPUT_DIR, "POSTS.json"));
  } catch {
    fail(`cannot read back POSTS.json from ${OUTPUT_DIR}`);
  }
  if (!written.equals(raw)) {
    fail("written POSTS.json differs from the input");
  }
}

main();
