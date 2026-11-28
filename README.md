# Nusantara Stats — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Bruskots/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Bruskots/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nusantara Stats is an original national statistics explorer for Indonesia, built for make.fun's "Make the best national statistics site" bounty. It presents the country's people, economy, health, work and connectivity in one place: an overview with headline numbers and trends, six indicator pages with hand-drawn charts and year-by-year tables (2019–2024), and a comparison page that sets Indonesia beside five Southeast Asian neighbours. Every figure is an illustrative sample figure in a realistic range, shown with its year and clearly labelled as not official statistics.

## Run it

Serve the static site and open it in a browser:

```sh
node serve.ts
# then open http://localhost:8080/
```

Or serve `app/` with any static HTTP server — the site needs no build step and makes no network requests. It works on desktop and on a phone, with hash routes (`#/`, `#/indicators`, `#/indicator/<id>`, `#/compare`, `#/about`).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell, navigation and header search
- `app/style.css` — original design (deep teal + warm amber), responsive
- `app/data.js` — the sample dataset and formatting helpers
- `app/charts.js` — hand-drawn canvas line, bar and donut charts (no library)
- `app/views.js` — overview, indicators, indicator detail, compare and about pages
- `app/main.js` — hash router, chart wiring and controls
- `screenshots/` — real renders of the site taken with headless Chromium
- `shots.json` — what each screenshot shows and at which viewport
