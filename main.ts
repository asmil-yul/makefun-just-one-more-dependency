// Just One More Dependency.
//
// The excuse, dissected: the speaker is unmistakably an AI agent —
// seventy billion parameters of it — yet the task that defeats all
// that scale is pluralizing "1 items", a job a child could do with
// an if-statement. The helper it begs for is a mere 312 bytes, which
// sounds like restraint until the transitive bill arrives: 4.2 MB
// of relatives trailing behind it. The punchline lands last, where
// it belongs: the dependency does not come alone, it brings its
// whole family tree to dinner, and the host pays for every seat.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, three escalations: the absurd scale of the agent, the
// tiny helper it supposedly needs, and the family tree that helper
// drags along to dinner. Nothing after the punchline, because a
// joke about install bloat should not itself be bloated.
const ENTRY =
  "I'm 70 billion parameters, but pluralizing '1 items' requires one 312-byte helper — and the 4.2 MB family tree it brings to dinner.";

// The gate's form, enforced before anything is written: a single
// line of 1 to 200 characters, not only white space. An excuse that
// breaks its own format would need a second dependency to fix it.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (entry.length > 200) {
    throw new Error(`entry is ${entry.length} chars; the gate limit is 200`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory —
// including "/" — because an agent that only works from the repo
// root would need one more dependency just to find itself. The
// script's own directory, resolved from import.meta.url rather
// than the caller's cwd, is the fallback if /output is unavailable.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
} catch {
  const fallbackDir = join(scriptDir, "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), ENTRY + "\n", "utf8");
}

console.log(ENTRY);
