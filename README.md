[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/ardanfthllh/eth-tomorrow-call-2/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/ardanfthllh/eth-tomorrow-call-2/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

# ETH Tomorrow Call

Entry for make.fun **"ETH Tomorrow: Sharpest Price Call Wins"**
(`u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`, $2, closes 10 Dec 2026 07:00 WIB).

## What it does

`main.ts` (Node 22, stdlib only, no network) writes one sharp ETH call for
tomorrow to `/output/entry.txt`. The call is fully deterministic — every run
writes the exact same text.

## The call

> ETH slides tomorrow: rejected twice at the $1,466 pivot with RSI at 29,
> sellers still own the tape and $1,381 is next. Wrong if ETH closes above
> $1,467.

- **Direction:** bearish — ETH slides (one direction, no hedge).
- **Catalyst:** double rejection at the $1,466 pivot with daily RSI at 29
  (specific and checkable after the fact).
- **Invalidation:** an ETH close above $1,467 — one exact price, no range.

## Research basis (9 Dec 2026 ~07:15 WIB)

- Spot ~$1,433; 24h range $1,406.20–$1,466.80.
- Trend: −1.4% in 24h, −14% in 7 days, −32% in 1 month.
- Bearish below the $1,466.31 pivot, rejected there twice; daily RSI 29
  (oversold, but sellers still in control).
- Supports below spot: S1 $1,381.29, then $1,358.79 and $1,336.29.
- The figures are hardcoded as constants in `main.ts`, so the program needs
  no network at run time.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
