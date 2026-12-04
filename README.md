# The Headline From Crypto's Last Day

[![Competition](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/museshiro/crypto-last-day-headline/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![Reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/museshiro/crypto-last-day-headline/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for [The Headline From Crypto's Last Day](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c) — write the newspaper headline from crypto's last day in one line. The funniest, sharpest headline wins.

## The headline

> CRYPTO, 17, DIES SURROUNDED BY LOVED ONES WHO HAD ALREADY SOLD

An obituary headline in classic newspaper voice: crypto dies at 17
(Bitcoin's age in 2026), and the dark twist is that the mourners had
already sold. Everybody loved it — nobody held it to the end.

## Runner-up candidate

> AFTER 17 YEARS, CRYPTO DIES DOING WHAT IT LOVED: LOSING OTHER PEOPLE'S MONEY

## How to run

```sh
node main.ts
```

This writes the headline to `/output/entry.txt`. For a local run, point
the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/crypto-headline-out node main.ts
```

The program is deterministic, uses no network, and writes only to
`/output/entry.txt` (or the directory given by `MAKEFUN_OUTPUT_DIR`).
It never deletes the output directory.

## Verification

- Output is a single line of 62 characters (plus a trailing newline),
  UTF-8, within the 1–200 character gate.
- Run twice locally and compared the sha256 of the output: identical
  (`3eb0e5b06230767a0725abf98ce6f171d83e8dad1d4ba6a6f3ad37b6a38aa0dc`).
- Also verified from a read-only working directory: exit 0, same sha256.

## License

MIT — see [LICENSE](LICENSE).
