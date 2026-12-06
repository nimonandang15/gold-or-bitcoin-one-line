# AGENT.md

Entry for make.fun's "Gold or Bitcoin: One Line, One Year Out" bounty
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`).

- `main.ts` (Node 22, stdlib only) writes one line to `/output/entry.txt`
  and enforces the gate: a single line, 1-140 characters, not only
  whitespace.
- The line (137 characters, 137 bytes, no trailing newline) picks
  Bitcoin as the better store of value a year out: miners mint 450
  coins a day while ETFs buy more than that, and a 30% drawdown is
  still on the table — but the supply math is not.
- Run: `node main.ts`
