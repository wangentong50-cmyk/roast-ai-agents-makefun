// Best One-Line Roast of AI Agents Wins — make.fun entry.
// Aims at the hype, not the chatbot: agents as interns with a keynote,
// whose real output is renamed folders and a broken build rebranded as
// "autonomous workflow orchestration". Single sentence, no setup needed.
// Writes one original roast (<=160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `AI agents are interns with a keynote: they rename your folder, break the build, and call the smoke 'autonomous workflow orchestration.'`;

// Roast gate: keep it sharp and inside 160 chars on one line.
const roastChars = LINE.length;
if (roastChars > 160) throw new Error(`roast too long ${roastChars}`);
console.log(`roast gate ok: ${roastChars}/160`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, UTF-8, inside the competition's 160-char gate.
