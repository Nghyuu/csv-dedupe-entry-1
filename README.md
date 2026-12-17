# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Nghyuu/csv-dedupe-entry-1/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Nghyuu/csv-dedupe-entry-1/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [make.fun](https://make.fun) bounty above. `main.ts` writes
`entry.txt`: a complete short Node program (`main.mjs`) that reads a CSV
path from argv, keeps the header once and unchanged, removes exact
duplicate data rows keeping first occurrences in original order in a
single `Set`-based pass, ignores a single trailing empty line, and
writes every output line newline-terminated to the argv output path.

Run the entry program:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/csv-dedupe-out node main.ts
```

Run the emitted program:

```sh
node main.mjs /input/data.in /output/data.out
```
