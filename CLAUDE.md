# aka-vs-residenceinn-yield — repo context

A focused, **Lighthouse-only, cross-property** yield-discipline diagnostic for
hospitality acquisitions diligence. It asks one question:

> AKA White House already has a yield verdict (ANTI_YIELDS, 61% flat). Do the
> DC Residence Inns yield any differently — i.e. is AKA's flatness a **segment
> characteristic** (extended-stay guests book far ahead, rate-insensitive) or
> an **operator gap** (the segment supports dynamic yielding and AKA isn't
> doing it)?

The dashboard (`index.html`) renders the comparison across 5 properties:
AKA White House + 4 DC Residence Inns (Downtown, Dupont Circle, Foggy Bottom,
National Mall).

## Data source (single source of truth)

One Lighthouse Rate Insight export: **Brand.com, LOS=1, 366-day forward window**.
The export is selected by **column identity + Overview metadata, never by
filename** — the source drop folder mixes San Francisco, Hawaii, DC-luxury,
Park Central NY, and Booking.com / LOS-3 / LOS-7 look-alikes that share the
column layout. Selection predicate (`lighthouse_ri_parser.select_canonical_file`):

- Rates sheet has an exact `AKA White House` column **and** ≥1 `Residence Inn` column, **and**
- Overview sheet declares `channel == Brand.com` **and** `LOS == 1`.

Multiple byte-equivalent duplicates of the one shop exist; the parser picks one
canonical file deterministically and parses only that. `Park Central Hotel New
York` (the Lighthouse account's own-hotel anchor), `My OTB`, and `Market OTB`
are dropped at the parser layer. `Market demand` is kept (powers Rule 1).

## Metrics (verdict gate = Rule 1 + Rule 2; flatness is diagnostic only)

- **Rule 1 — demand correlation.** Pearson r of (nightly rate, Market demand %).
  Threshold r > 0.30. Market demand is Lighthouse-populated for only ~60 forward
  dates, so the effective n is ~50–60, not 366.
- **Rule 2 — DOW variance.** Per ISO week (max−min)/mean, 4-week rolling mean,
  reported median. Threshold > 0.10.
- **Flatness %.** Share of available dates within 5% of the property's own
  trailing 30-day rolling median. Reported, not gated. NB: a different construct
  than the AKA build's plateau-run detector that produced the 61% figure — the
  two are reconciled at Gate 1 (AKA computes ~54% here, inside ±15pp of 61%).

Verdict: DYNAMIC (both rules pass) · PARTIALLY_DYNAMIC (one) · STATIC (neither).

## AKA's row is carried, not recomputed

The AKA verdict-table row displays **ANTI_YIELDS / 61% flat** from the existing
AKA multi-channel RM dashboard. It is *not* recomputed from this single-channel
slice (on which AKA alone computes to PARTIALLY_DYNAMIC). The computed-this-dataset
values are retained in `data.js` under `computed_this_dataset` for transparency
and the Gate-1 reconciliation.

## Pipeline

```
py -3 build_data.py     # select + parse → CSV; anchor-validate 3 cells; Gate-1; emit data.js
py -3 redeploy.py       # rebuild data.js + selective-stage + commit + push (deploy)
py -3 scripts/screenshot_dashboard.py verification/full.png   # headless render check
```

## Verification gates (must hold before deploy)

- **Anchor validation:** 3 random (property, date) cells re-read from the source
  workbook must match within $0.50 — zero mismatches.
- **Gate-1 stop checks** (in `build_data.py`): any property demand r > 0.7 →
  stop; AKA computed flatness off 61% by > 15pp → stop.
- **Gate-2:** dashboard boots (`window.__DASHBOARD_BOOTED__`), every scatter
  panel has dots, verdict color coding correct.

## Push policy

**Selective staging only. Never `git add .` or `git add -A`.** Stage explicitly
named files. `redeploy.py` stages only `data.js` + `data/residenceinn_rates.csv`
on a data refresh. Source/analytics/HTML changes are staged by name when changed.
`verification/*.png` and `__pycache__/` are not committed.
