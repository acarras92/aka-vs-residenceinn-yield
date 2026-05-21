"""
build_data.py — Phase A orchestrator.

Pipeline:
  1. Select the Brand.com LOS=1 AKA+RI export (Overview meta + column identity).
  2. Parse → data/residenceinn_rates.csv.
  3. Anchor-validate 3 random (property, date) cells vs the source xlsx ($0.50, zero mismatch).
  4. Run the three yield-discipline metrics for all 5 properties.
  5. Gate-1 report + hard stop checks (demand r > 0.7 any property; AKA flatness off 61% by >15pp).
  6. Emit data.js (window.DASHBOARD_DATA) for the Phase-B dashboard.

Run:  py -3 build_data.py
"""

from __future__ import annotations

import json
import sys
from datetime import date
from pathlib import Path
from typing import Any, Dict, List

import pandas as pd

import analytics_yield as ay
import lighthouse_ri_parser as parser

ROOT = Path(__file__).resolve().parent
DROPS_DIR = Path(r"C:\Users\acarr\OneDrive\Documents\Claude\Projects\AKA White House\Lighthouse\drops_residenceinn")
CSV_OUT = ROOT / "data" / "residenceinn_rates.csv"
DATA_JS = ROOT / "data.js"

DOW_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def _fail(msg: str) -> None:
    print("\n" + "=" * 78)
    print(f"  STOP CONDITION TRIPPED:\n  {msg}")
    print("=" * 78)
    sys.exit(1)


def build_scatter(lh: pd.DataFrame, prop: str, r: float | None) -> Dict[str, Any]:
    df = lh[(lh["source"] == "brandcom") & (lh["property"] == prop)
            & (lh["availability_status"] == "available")
            & lh["rate_usd"].notna() & lh["market_demand_frac"].notna()].copy()
    points = [{"x": round(float(d) * 100, 2), "y": float(rt)}
              for d, rt in zip(df["market_demand_frac"], df["rate_usd"])]
    return {"points": points, "r": r, "n": len(points)}


def build_dow_medians(lh: pd.DataFrame, prop: str) -> List[float | None]:
    df = lh[(lh["source"] == "brandcom") & (lh["property"] == prop)
            & (lh["availability_status"] == "available") & lh["rate_usd"].notna()].copy()
    df["arrival_date"] = pd.to_datetime(df["arrival_date"])
    df["wd"] = df["arrival_date"].dt.weekday  # 0=Mon
    med = df.groupby("wd")["rate_usd"].median()
    return [float(med[i]) if i in med.index and pd.notna(med[i]) else None for i in range(7)]


def main() -> None:
    print("=" * 78)
    print("  PHASE A — AKA vs DC Residence Inns — yield-discipline build")
    print("=" * 78)

    # 1-2. Select + parse.
    canonical = parser.select_canonical_file(DROPS_DIR)
    meta = parser.read_shop_meta(canonical)
    df = parser.parse_file(canonical)
    parser.write_csv(df, CSV_OUT)
    n_dates = int(df["arrival_date"].nunique())
    dmin, dmax = str(df["arrival_date"].min()), str(df["arrival_date"].max())
    md_window = int(df.dropna(subset=["market_demand_frac"])["arrival_date"].nunique())
    print(f"\nSource file : {canonical.name}")
    print(f"Shop        : channel={meta.channel}, LOS={meta.los}")
    print(f"Coverage    : {n_dates} arrival dates, {dmin} -> {dmax}")
    print(f"Market demand populated on {md_window} dates (Rule-1 effective window)")

    # 3. Anchor validation.
    print("\n" + "-" * 78)
    print("  ANCHOR VALIDATION — 3 random (property, date) cells vs source xlsx")
    print("-" * 78)
    anchors = parser.anchor_validate(df, canonical, n=3, seed=42, tol_usd=0.50)
    for a in anchors:
        flag = "OK" if a["match"] else "*** MISMATCH ***"
        print(f"  {a['property']:18} {a['arrival_date']}  parsed=${a['parsed_usd']:.2f}  "
              f"source={a['source_usd']}  -> {flag}")
    if any(not a["match"] for a in anchors):
        _fail("Anchor validation found a mismatch — parser/source disagreement. Zero mismatches required.")

    # 4. Metrics.
    results = ay.compute_all(df)

    # 5. Gate-1 report.
    print("\n" + "-" * 78)
    print("  GATE 1 — per-property yield-discipline metrics")
    print("-" * 78)
    hdr = f"  {'property':18} {'n_av':>4} {'mean$':>6} {'flat%':>6} {'demand_r':>9} {'(n)':>4} {'dow_var':>8} {'verdict':>17}"
    print(hdr)
    print("  " + "-" * (len(hdr) - 2))
    for row in results:
        dr = f"{row['demand_r']:+.3f}" if row["demand_r"] is not None else "  n/a"
        dv = f"{row['dow_variance']:.3f}" if row["dow_variance"] is not None else " n/a"
        fl = f"{row['flatness_pct']:.1f}" if row["flatness_pct"] is not None else "n/a"
        mr = f"{row['mean_rate_usd']:.0f}" if row["mean_rate_usd"] is not None else "n/a"
        print(f"  {row['property']:18} {row['n_available']:>4} {mr:>6} {fl:>6} "
              f"{dr:>9} {row['demand_n']:>4} {dv:>8} {row['verdict']:>17}")

    aka = next(r for r in results if r["property"] == "aka_white_house")
    print("\n  AKA reconciliation:")
    print(f"    computed flatness (this dataset) = {aka['flatness_pct']:.1f}%  vs known finding = {ay.AKA_KNOWN['flatness_pct']:.0f}%")
    print(f"    computed demand_r (this dataset) = {aka['demand_r']:+.3f}  (known finding: 'near zero')")

    # 5b. Hard stop checks.
    for row in results:
        if row["demand_r"] is not None and row["demand_r"] > ay.DEMAND_R_STOP_THRESHOLD:
            _fail(f"{row['property']} demand_r={row['demand_r']:.3f} > {ay.DEMAND_R_STOP_THRESHOLD} "
                  "(unexpected for this segment — likely a parse error). Investigate before proceeding.")
    if aka["flatness_pct"] is None:
        _fail("AKA flatness could not be computed — investigate.")
    if abs(aka["flatness_pct"] - ay.AKA_KNOWN["flatness_pct"]) > ay.AKA_FLATNESS_TOLERANCE_PP:
        _fail(f"AKA flatness {aka['flatness_pct']:.1f}% differs from known 61% by "
              f">{ay.AKA_FLATNESS_TOLERANCE_PP:.0f}pp. Definitions may diverge — investigate before proceeding.")

    # 6. Build dashboard payload.
    verdict_rows: List[Dict[str, Any]] = []
    for row in results:
        if row["property"] == "aka_white_house":
            verdict_rows.append({
                "property": row["property"],
                "display": row["display"],
                "verdict": ay.AKA_KNOWN["verdict"],          # known, not recomputed
                "flatness_pct": ay.AKA_KNOWN["flatness_pct"],  # known 61%
                "demand_r": None,                             # existing finding: near zero
                "dow_variance": None,
                "rule1_pass": None,
                "rule2_pass": None,
                "is_reference": True,
                "note": ay.AKA_KNOWN["source"],
                "computed_this_dataset": {
                    "flatness_pct": row["flatness_pct"], "demand_r": row["demand_r"],
                    "dow_variance": row["dow_variance"], "verdict": row["verdict"],
                },
            })
        else:
            verdict_rows.append({
                "property": row["property"], "display": row["display"],
                "verdict": row["verdict"], "flatness_pct": row["flatness_pct"],
                "demand_r": row["demand_r"], "dow_variance": row["dow_variance"],
                "rule1_pass": row["demand_r_pass"], "rule2_pass": row["dow_variance_pass"],
                "is_reference": False, "note": "",
            })

    scatter = {row["property"]: build_scatter(df, row["property"], row["demand_r"]) for row in results}
    dow_heatmap = {row["property"]: build_dow_medians(df, row["property"]) for row in results}
    flatness_bars = [
        {"property": row["property"], "display": row["display"],
         "flatness_pct": (ay.AKA_KNOWN["flatness_pct"] if row["property"] == "aka_white_house"
                          else row["flatness_pct"]),
         "is_reference": row["property"] == "aka_white_house"}
        for row in results
    ]

    # Section 1 (forward-year rate strip) + Section 6 (raw explorer) payloads.
    compset_quarterly = ay.compute_compset_rate_lines_by_quarter(df, dmin, dmax)
    flat_stretches = ay.compute_flat_stretches(df, "aka_white_house")
    flatness_scorecard = ay.compute_flatness_scorecard(df)
    rates_explorer = ay.compute_rates_explorer(df)

    payload = {
        "meta": {
            "title": "Extended-Stay Yield Discipline — AKA vs DC Residence Inns",
            "subtitle": "AKA White House + DC Residence Inns · Brand.com LOS=1 · 366-day forward window",
            "source_file": canonical.name,
            "channel": meta.channel, "los": meta.los,
            "n_dates": n_dates, "date_min": dmin, "date_max": dmax,
            "market_demand_window_dates": md_window,
            "generated": str(date.today()),
            "dow_order": DOW_ORDER,
            "thresholds": {"demand_r": ay.DEMAND_CORRELATION_THRESHOLD,
                           "dow_variance": ay.DOW_NORMALIZED_RANGE_THRESHOLD,
                           "flatness_band_pct": 5, "flatness_reference_line": 10},
            "property_order": ay.PROPERTY_ORDER,
            "anchor_validation": anchors,
        },
        "verdict_table": verdict_rows,
        "scatter": scatter,
        "dow_heatmap": dow_heatmap,
        "flatness_bars": flatness_bars,
        "compset_rate_lines_by_quarter": compset_quarterly,
        "compset_flat_stretches": flat_stretches,
        "flatness_scorecard": flatness_scorecard,
        "rates": rates_explorer,
    }

    DATA_JS.write_text(
        "window.DASHBOARD_DATA = " + json.dumps(payload, indent=2, default=str) + ";\n",
        encoding="utf-8")
    print(f"\nWrote {DATA_JS}")
    print("\n" + "=" * 78)
    print("  PHASE A COMPLETE — Gate 1 passed. STOP for approval before Phase B (dashboard).")
    print("=" * 78)


if __name__ == "__main__":
    main()
