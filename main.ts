import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A masterclass in confident planning, 'Life: 2026' peaks in January with a gym membership, then spends eleven months as a screensaver for notifications.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) throw new Error("length out of range");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be one line");
  if (!/^[\x20-\x7e]+$/.test(text)) throw new Error("must be printable ASCII");
  if (text.includes("  ")) throw new Error("no double spaces");
  // Setup -> punchline: the January peak must land before the screensaver payoff.
  const setup = text.indexOf("January");
  const payoff = text.indexOf("screensaver");
  if (setup < 0 || payoff < 0 || setup >= payoff) throw new Error("beat order broken");
  if (!text.includes("2026")) throw new Error("must review 2026");
  if (!text.endsWith("notifications.")) throw new Error("must end on the notifications punchline");
  if (text !== text.trim()) throw new Error("no leading or trailing space");
}

// Review voice: a critic's verdict needs the title up front and a
// calendar arc, so January and eleven months must both appear.
if (!line.includes("'Life: 2026'") || !line.includes("eleven months")) {
  throw new Error("review must name the year and its calendar arc");
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
if (readFileSync(outPath, "utf8") !== line + "\n") throw new Error("readback mismatch");
console.log(line);
