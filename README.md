# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/adhiejoey/makefun-eth-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/adhiejoey/makefun-eth-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the make.fun bounty **ETH Tomorrow: Sharpest Price Call Wins** ($2, deadline 10 Dec 2026 07:00 WIB). Entrants write the single sharpest call on ETH for the next trading day (10 Dec 2026), in one or two sentences, up to 240 characters: a clear direction, one key catalyst behind the move, and an exact invalidation level — a specific price at which the call is proven wrong.

## The call

> LONG ETH to $1,480 on Dec 10 (now $1,433): funding has fully reset after the -32% month-long washout, so forced sellers are done. Invalid below $1,407.

151 characters, 2 sentences. Direction: LONG to $1,480. Catalyst: funding fully reset after the -32% month-long washout (forced sellers done). Invalidation: one exact price, below $1,407.

## Price data used (verified 9 Dec 2026 ~09:10 WIB)

- ETH ~$1,433; 24h range $1,406–$1,467
- Closes: 8 Dec $1,453; 7 Dec $1,443; 6 Dec $1,432
- 7 days −13%, 30 days −32% (sharp downtrend, but bouncing off the $1,407 low, which buyers have now defended twice)
- The field is crowded SHORT into the Dec 10 CPI/Fed window — this LONG bounce call is the contrarian side of that trade

## How it runs

`main.ts` (Node, stdlib only, no dependencies) writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`):

```sh
node main.ts
```
