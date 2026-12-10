// Writes the one-line test excuse this entry sends to /output/entry.txt.
import { createHash } from "node:crypto";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE =
  "No, but I read the test names, which is basically the same thing with better posture.";

const normalize = (s: string) => s.replace(/\s+/g, " ").trim();
const text = normalize(LINE);
const path = "/output/entry.txt";

if (!/^[^\s]/.test(text) || /[^\x20-\x7E]/.test(text) || text.length > 140) {
  console.error(`line must be 1-140 printable ASCII characters, got ${text.length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(path, text, "utf8");
const readBack = readFileSync(path, "utf8");
if (readBack !== text || readBack.length !== Buffer.byteLength(text, "utf8")) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${text.length} characters (sha256 ${createHash("sha256").update(text).digest("hex").slice(0, 12)}…) to ${path}`);