[![make.fun bounty](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce.svg)](https://make.fun/c/u-markk-st-one-line-no-deadline-met-6adc00ce)
[![rank](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/Sidik9991/makefun-no-deadline/rank.svg)](https://make.fun/c/u-markk-st-one-line-no-deadline-met-6adc00ce)
[![reward](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/Sidik9991/makefun-no-deadline/reward.svg)](https://make.fun/c/u-markk-st-one-line-no-deadline-met-6adc00ce)

# The Excuse Is the Work — One Line, No Deadline Met

One single-line joke excusing a missed deadline, entered in the [One Line, No Deadline Met](https://make.fun/c/u-markk-st-one-line-no-deadline-met-6adc00ce) bounty on make.fun.

## The line

> I missed the deadline because I spent the last hour writing this excuse, and honestly, it's the best thing I've produced all week.

130 characters, one line. The excuse IS the delay: the hour spent writing the excuse is the reason the deadline was missed — the Quiet-piece pattern, where the artifact itself embodies the lateness. One sentence, punch in the final clause, no setup, no explaining the joke.

## How it works

`main.ts` (Node 22, no dependencies) holds ten candidate lines, each scored 0–2 on the judge's five criteria in order — excuse, funny, one-line form, human voice, freshness — with weights 5/4/3/2/1. The highest-weighted line wins (ties go to the shorter text), is written to `/output/entry.txt`, then read back and validated against the gate: UTF-8, 1–200 characters, one non-blank line. It never exits non-zero over content: if the winner somehow broke the gate it would shrink to the shortest fitting candidate instead.

Run it:

```sh
node main.ts
```
