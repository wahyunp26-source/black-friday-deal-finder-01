[![Rank](https://make.fun/badge/black-friday-deal-finder-01/wahyunp26-source/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/wahyunp26-source/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHunt — Black Friday 2026 deal finder

An entry for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01):
**Build the best real Black Friday deal finder**.

DealHunt is a static deal-finder site holding **50 Black Friday 2026 deals that were found and
checked on Black Friday itself, Friday 27 November 2026**, at 11 stores (Amazon, Best Buy,
Walmart, Target, Newegg, Costco, Nike, adidas, Hoka, Shokz, eBay). Every deal shows its product,
its store, a link to the product at that store, the sale price, the usual price, and when the
price was checked and where it was read.

## The "Really a deal?" signal

Each deal carries a verdict worked out from the two prices on its card:

- 🔥 **REAL DEAL** — 45% or more off the usual price
- 👍 **GOOD DEAL** — 30%+ off, or 20%+ off that still saves $100 or more
- 🤷 **MEH** — a shallower cut: a routine price wearing a sale costume

The rule lives in `app/verdict.js`, deliberately simple enough for any shopper to re-check from
the card. The board can be filtered to real deals only.

## What the site does

- Search across titles, stores and categories
- Filter by category, by store, and by discount tier (30% / 45% / 60% off)
- Sort by biggest % off, biggest $ saved, or lowest price
- A page per deal with the verdict explained and the evidence for it
- A live countdown to the end of Cyber Monday
- Works on desktop and phone; runs from static files with no network request

## Layout of this repository

- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and
  `screenshots/` into `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json` with the vendored library
- `vendor/makefun-frontend.ts` — the make.fun frontend library, copied from the bounty kit unchanged
- `app/` — the site itself: `index.html`, `style.css`, `data.js` (the checked deals), `verdict.js`
  (the deal signal), `format.js` (display helpers), `views.js` (rendering), `main.js` (routing,
  filters, countdown)
- `screenshots/` — renders of the site: the board and a deal page, on desktop and on a phone
- `shots.json` — which view each screenshot was taken of
- `serve.ts` — a tiny local server for previewing (`node serve.ts`, then open
  http://localhost:8080)

## Run it

```sh
node serve.ts            # preview the site locally
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # produce the hand-in in out/
```

## License

MIT — see `LICENSE`.
