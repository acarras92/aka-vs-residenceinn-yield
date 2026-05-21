# Extended-Stay Yield Discipline — AKA vs DC Residence Inns

A single-page diligence dashboard that answers one investment-committee question:

> AKA White House already has a yield verdict — **ANTI_YIELDS, 61% flat,
> demand correlation near zero.** Do the DC Residence Inns yield any differently?

- If the Residence Inns are **equally flat**, weak revenue management is a
  *segment characteristic* (extended-stay guests book far ahead and are rate-
  insensitive) — and a post-acquisition yield strategy faces structural limits.
- If the Residence Inns **yield dynamically while AKA is flat**, that's an
  *operator gap* — AKA is leaving money on the table relative to what the
  segment demonstrably supports.

**Live:** https://acarras92.github.io/aka-vs-residenceinn-yield/

## Finding

The Residence Inns are materially more dynamic than AKA on the two structural axes:

| Property | Verdict | Flatness % | Demand r | DOW variance |
|---|---|--:|--:|--:|
| AKA White House *(existing finding)* | **ANTI_YIELDS** | 61.0 | ≈0 | 0.16 |
| Residence Inn DC / Downtown | **DYNAMIC** | 22.7 | +0.36 | 0.46 |
| Residence Inn DC / Dupont Circle | PARTIALLY_DYNAMIC | 24.7 | +0.24 | 0.43 |
| Residence Inn DC Foggy Bottom | **DYNAMIC** | 21.8 | +0.46 | 0.31 |
| Residence Inn DC National Mall | PARTIALLY_DYNAMIC | 28.8 | +0.29 | 0.32 |

The extended-stay segment **can** support dynamic yielding (the Residence Inns
do it), and AKA is comparatively anchored — pointing to an **operator gap, not a
segment ceiling.** Nuance from the day-of-week panel: AKA *does* run a weekend
premium (median Sat ≈ $563 vs Mon–Thu ≈ $293), so its "anti-yields" label is
specifically about **calendar plateaus and weekday flatness**, not a total
absence of yielding.

## Data

One Lighthouse Rate Insight export — **Brand.com, LOS=1, 366 arrival dates
(2026-05-20 → 2027-05-20)** — selected by **column identity + Overview metadata,
not filename** (the source folder mixes SF / Hawaii / DC-luxury / Park Central /
Booking.com / LOS-3/7 look-alikes). `Park Central Hotel New York`, `My OTB`, and
`Market OTB` are dropped at the parser layer; `Market demand` is kept.

## Methodology

| Metric | Definition | Threshold |
|---|---|---|
| **Rule 1 — demand correlation** | Pearson r(nightly rate, Market demand %) over the demand-populated window (~50–60 dates; Lighthouse populates Market demand ~60 days forward) | r > 0.30 |
| **Rule 2 — DOW variance** | per ISO week (max−min)/mean, 4-week rolling mean, median | > 0.10 |
| **Flatness %** | % of available dates within 5% of own trailing 30-day rolling median (reported, not gated) | — |

**Verdict:** DYNAMIC (Rule 1 ∧ Rule 2) · PARTIALLY_DYNAMIC (one) · STATIC (neither).

AKA's row carries its **known** verdict (ANTI_YIELDS, 61%) from the existing
multi-channel RM dashboard; it is not recomputed from this single-channel slice.
Methodology ported from the AKA build's `analytics_lighthouse.py`.

## Dashboard sections

1. **Verdict comparison table** (headline) — one row per property, color-coded.
2. **Demand-correlation scatter** — 5 small multiples, rate vs Market demand, trend line + r.
3. **DOW heatmap** — median rate by day of week, 5 properties × Mon–Sun.
4. **Flatness % bar** — horizontal bars, AKA's 61% vs the Residence Inns, 10% "highly dynamic" reference line.

## Rebuild / deploy

```bash
py -3 build_data.py        # select + parse export, anchor-validate, Gate-1 checks, emit data.js
py -3 redeploy.py          # rebuild + selective-stage + commit + push to GitHub Pages
py -3 scripts/screenshot_dashboard.py verification/full.png   # headless render check
```

`build_data.py` runs the verification gates inline: 3-cell anchor validation
($0.50 tolerance, zero mismatches) and hard stops if any property's demand r > 0.7
or AKA's computed flatness drifts > 15pp from the known 61%.

## Layout

```
lighthouse_ri_parser.py   # export selection + parse → long-format CSV + anchor validation
analytics_yield.py        # demand_correlation, dow_normalized_range, flatness_pct, verdict
build_data.py             # orchestrator: parse → validate → Gate 1 → emit data.js
index.html · dashboard.js # 4-section dashboard (Chart.js 4.4.1, dark theme)
data/residenceinn_rates.csv · data.js
redeploy.py               # selective-staging deploy
scripts/                  # headless screenshot harnesses
```

Built with Lighthouse Rate Insight (institutional, 365-day forward rate-shop).
