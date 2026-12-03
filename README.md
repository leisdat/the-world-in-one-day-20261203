[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/leisdat/the-world-in-one-day-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/leisdat/the-world-in-one-day-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# The World in One Day — Thursday 3 December 2026

One square page that sums up the world's news of **Thursday 3 December 2026**: **58 stories, 13 regions, 15 drawn scenes** — every story happened, or was first reported, on that Thursday.

## What's on the page

- A lead story (Bitcoin's crash) with the day's price move drawn as a chart: down as much as **13%** to **$50,862**, its lowest since August 2024, after the NSA and eight big tech firms urged an urgent switch to post-quantum encryption.
- A dot-matrix world map, "Where it happened", whose numbered pins match the picture numbers.
- Fourteen illustrated story cards: the Kyiv mall strike (**4** dead), Nepal declaring **3,915** flood missing dead, November as the first month ever past **2°C** above pre-industrial, the IRGC's Hormuz mine claim, Eisenkot's path to oust Netanyahu, the Gaza winter storm flooding **20,000+** tents, Jensen Huang testifying to the Senate, the Nobel Peace chair ousted for the first time in **125** years, the Kumamoto **M4.5** quake, Wednesday night's Premier League results, Dončić's **45**-point triple-double, Bad Bunny topping Spotify Wrapped a **5th** time, the UK's ransomware-payment ban, and India's delimitation package (**307** new seats).
- Forty-three more stories in the "Also on Thursday" index, each with its source.
- A UTC timeline of the day, a **date check** box listing other days' news that was deliberately left out, and a verification-label system on every illustrated story: OFFICIAL (an authority's word), CONFIRMED (2+ outlets), REPORTED (witnesses or one outlet), CLAIM (one side, unverified).

## How it is made

The page is hand-written HTML/CSS with inline SVG art (`index.html`), rendered once to a 1024×1024 PNG by `render.py` (headless Chromium, no network). `main.ts` (Node 22, standard library only) is the entry program: it checks the committed `entry.png` is a real 1024×1024 PNG under 1 MiB, then copies it to `/output/entry.png`, byte for byte, every run.

All 58 stories were checked against the day's reporting (Reuters, AP, Bloomberg, the NSA, Copernicus, the WMO, the JMA, the USGS, the NDRRMA, GOV.UK and others) before being drawn; casualty figures and claims are attributed on the page, and one side's unverified claims are labelled CLAIM. US market closes differed between outlets, so the page reports the verified intraday move (S&P −0.7%, Dow −460 at the open) and that stocks ended little changed. The Tottenham–Fulham match was still in progress at press time, so only its 20:00 UTC kick-off is listed, not a score.
