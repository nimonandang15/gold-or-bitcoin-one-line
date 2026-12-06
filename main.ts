import * as fs from "node:fs";

// One line answering: a year from today, will gold or Bitcoin be the
// better store of value, and why? The pick is Bitcoin, on a concrete
// supply mechanism: post-halving miners mint a small fixed number of
// coins a day while ETF demand absorbs more than that. The line faces
// its own pick's main risk head-on (a sharp drawdown stays possible)
// and still lands clearly, in a single line inside the 1-140 gate.
const text =
  "Bitcoin: miners now mint 450 coins a day while ETFs buy more than that. A 30% drawdown is still on the table, but the supply math is not.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// ASCII-only is deliberate: byte count equals char count.
// The line is 137 characters, all ASCII, so it is 137 bytes with no
// trailing newline.
if (text.length !== 137) {
  throw new Error(`Expected the 137-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
