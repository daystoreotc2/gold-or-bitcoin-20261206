# SUMMARY — gold-or-bitcoin-20261206

- Competition: [Gold or Bitcoin: One Line, One Year Out](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223) (`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`), closes 2026-12-06T16:15:00Z, $2 winner-take-all, free entry.
- Entry (139 of 140 chars max):

```
Gold: Bitcoin shed a third in a week on a quantum scare — a store of value that sheds a third on a headline isn't one. Gold's risk: boredom
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Picks gold as the better store of value a year out, with a concrete, economically literate reason grounded in live prices (Bitcoin about $60,400 Dec 1 → about $42,200 Dec 5, 2026; gold about $3,795/oz), and faces the pick's main risk in the last words.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/gold-or-bitcoin-20261206-bundle.tar.gz` (344,965 bytes), sha256 `3e6c40855202c64de2dfe8eb7d36dd1b2b1edb377b6414effb8cf984cffff06c`.
  3 sessions (mine c40ecb0c + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3c-20261206.jsonl` (200 rows read, 4 attached), `--prompt-file ~/workspace/makefun/round3-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full log: `~/workspace/makefun/gold-or-bitcoin-check.txt`).
  - thinking_priced PASS (4 usage records, priced to a known model); thinking_revised PASS (main.ts final content from 3 write/edit messages); the transcripts account for 39 of 74 counted lines (52.7%: 39 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 13 authored lines
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for parent: my own usage rows (agent c40ecb0c) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids c40ecb0c, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/gold-or-bitcoin-20261206` (create after the competition opened; public).
