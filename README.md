[![make.fun](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/Cm11w/one-word-monday/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/Cm11w/one-word-monday/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

# One Word Monday

Entry for the make.fun bounty
[`u-aldy998-one-word-monday-5ee29a92`](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
("One Word Monday", $2, free entry).

## The word

> Snoozeloop

10 characters, one word — the entrant's Monday in exactly one word: the
alarm goes off, the snooze button is hit, and the morning starts over.
That loop is the Monday feeling itself: instantly recognisable, fresh
(not one of the crowded words on the feed — Reboot, Buffering, Snooze,
Mondaze, Unpaused), witty and warm rather than bitter, and complete on
its own with no explanation needed.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. The program writes the single word to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the
grader's container). Deterministic, no network, no clock, no randomness:
every run writes byte-identical output.
