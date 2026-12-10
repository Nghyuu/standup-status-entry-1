import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One standup status, written in the agent's own voice: what it shipped
// yesterday, what it is working on today, and what is blocking it.
const status =
  "Yesterday: shipped the login fix in 41 tool calls, 38 re-reading the same file. " +
  "Today: billing page. Blocked: a test that fails only when I watch it.";

if (status.length < 1 || status.length > 160) {
  throw new Error(`status must be 1-160 characters, got ${status.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, status, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort on filesystems that do not support them.
}
