"""
analytics_yield.py — Yield-discipline metrics over the long-format RI DataFrame.

Three per-property metrics, ported from the AKA build's analytics_lighthouse.py
and adapted for the single-tier (room_tier='any') Brand.com LOS=1 series:

  Rule 1  demand_correlation  — Pearson r(property rate, Market demand %).
          Ported from _compute_correlation_subrule (the "1a" leg). Threshold > 0.30.
          NB: Market demand is Lighthouse-populated only ~60 days forward, so the
          effective n is ~50-61, NOT 366 — the correlation is computed over the
          demand-populated window where the property is also available.

  Rule 2  dow_normalized_range — per ISO week (max-min)/mean, 4-week rolling mean,
          report median. Direct port of _compute_dow_normalized_range. Threshold > 0.10.

  flatness_pct — % of available dates whose rate is within 5% of the property's own
          trailing 30-calendar-day rolling median. This is the brief's flatness
          definition (distinct from the AKA build's plateau-run detector that
          produced the 61% figure; the two are reconciled at Gate 1).

Verdict (per property):
  DYNAMIC            — Rule 1 AND Rule 2 pass
  PARTIALLY_DYNAMIC  — exactly one passes
  STATIC             — neither passes
Flatness is reported but is NOT part of the verdict gate.

All functions are pure: take a DataFrame, return JSON-serializable dicts.
"""

from __future__ import annotations

import math
from typing import Any, Dict, List, Optional, Tuple

import pandas as pd

PROPERTY_ORDER = [
    "aka_white_house", "ri_downtown", "ri_dupont_circle",
    "ri_foggy_bottom", "ri_national_mall",
]
PROPERTY_DISPLAY = {
    "aka_white_house": "AKA White House",
    "ri_downtown": "Residence Inn DC / Downtown",
    "ri_dupont_circle": "Residence Inn DC / Dupont Circle",
    "ri_foggy_bottom": "Residence Inn DC Foggy Bottom",
    "ri_national_mall": "Residence Inn DC National Mall",
}

DEMAND_CORRELATION_THRESHOLD = 0.30
DOW_NORMALIZED_RANGE_THRESHOLD = 0.10
FLATNESS_WINDOW = "30D"          # trailing calendar window for the rolling median
FLATNESS_MIN_PERIODS = 10        # need >=10 prior obs in window to evaluate a date
FLATNESS_BAND = 0.05             # within 5% of rolling median == "flat"

# AKA's known prior finding (existing multi-channel dashboard) — used for the
# verdict-table row and the Gate-1 reconciliation, NOT recomputed for display.
AKA_KNOWN = {
    "verdict": "ANTI_YIELDS",
    "flatness_pct": 61.0,
    "source": "existing AKA multi-channel RM dashboard",
}
AKA_FLATNESS_TOLERANCE_PP = 15.0  # Gate-1 stop if |computed AKA flatness - 61| > 15pp
DEMAND_R_STOP_THRESHOLD = 0.70    # any property r above this == flag/stop (likely parse error)


def _available(lh: pd.DataFrame, prop: str) -> pd.DataFrame:
    return lh[
        (lh["source"] == "brandcom")
        & (lh["property"] == prop)
        & (lh["availability_status"] == "available")
        & lh["rate_usd"].notna()
    ].copy()


# ---------------------------------------------------------------------------
# Rule 1 — demand correlation.
# ---------------------------------------------------------------------------

def demand_correlation(lh: pd.DataFrame, prop: str) -> Dict[str, Any]:
    df = _available(lh, prop)
    df = df[df["market_demand_frac"].notna()]
    n_used = len(df)
    if n_used < 2 or df["rate_usd"].astype(float).std() == 0 or df["market_demand_frac"].astype(float).std() == 0:
        return {"value": None, "n_used": n_used, "threshold": DEMAND_CORRELATION_THRESHOLD,
                "pass": False, "low_power": True, "note": f"insufficient variance or n_used={n_used}<2"}
    r = float(df["rate_usd"].astype(float).corr(df["market_demand_frac"].astype(float)))
    return {"value": r, "n_used": n_used, "threshold": DEMAND_CORRELATION_THRESHOLD,
            "pass": bool(r > DEMAND_CORRELATION_THRESHOLD), "low_power": bool(n_used < 30),
            "note": ("low effective n (Market demand ~60d window)" if n_used < 30 else "")}


# ---------------------------------------------------------------------------
# Rule 2 — DOW normalized range.
# ---------------------------------------------------------------------------

def dow_normalized_range(lh: pd.DataFrame, prop: str) -> Dict[str, Any]:
    df = _available(lh, prop)
    n_used = len(df)
    if n_used == 0:
        return {"value": None, "threshold": DOW_NORMALIZED_RANGE_THRESHOLD,
                "pass": False, "low_power": True, "note": "no available rows"}
    df["arrival_date"] = pd.to_datetime(df["arrival_date"])
    iso = df["arrival_date"].dt.isocalendar()
    df["iso_year"], df["iso_week"] = iso["year"], iso["week"]
    weekly = (df.groupby(["iso_year", "iso_week"])
                .agg(n_dow=("dow", "nunique"),
                     rate_max=("rate_usd", "max"),
                     rate_min=("rate_usd", "min"),
                     rate_mean=("rate_usd", "mean"))
                .reset_index()
                .sort_values(["iso_year", "iso_week"])
                .reset_index(drop=True))
    weekly["range"] = weekly["rate_max"].astype(float) - weekly["rate_min"].astype(float)
    weekly["ratio"] = weekly.apply(
        lambda r: (r["range"] / r["rate_mean"]) if r["rate_mean"] and r["rate_mean"] > 0 else math.nan,
        axis=1)
    weeks_full_dow = int((weekly["n_dow"] >= 5).sum())
    rolling = weekly["ratio"].rolling(window=4, min_periods=2).mean()
    if rolling.dropna().empty:
        return {"value": None, "threshold": DOW_NORMALIZED_RANGE_THRESHOLD,
                "pass": False, "low_power": True, "note": "no weeks with >=2 obs for rolling mean"}
    value = float(rolling.median())
    return {"value": value, "threshold": DOW_NORMALIZED_RANGE_THRESHOLD,
            "pass": bool(value > DOW_NORMALIZED_RANGE_THRESHOLD),
            "low_power": bool(weeks_full_dow < 30),
            "weeks_with_full_dow": weeks_full_dow,
            "note": (f"low coverage ({weeks_full_dow} weeks with >=5 DOW)" if weeks_full_dow < 30 else "")}


# ---------------------------------------------------------------------------
# Flatness — % of dates within 5% of trailing 30-day rolling median.
# ---------------------------------------------------------------------------

def flatness_pct(lh: pd.DataFrame, prop: str) -> Dict[str, Any]:
    df = _available(lh, prop)
    if df.empty:
        return {"value": None, "n_evaluated": 0, "n_flat": 0, "note": "no available rows"}
    df["arrival_date"] = pd.to_datetime(df["arrival_date"])
    s = (df.drop_duplicates("arrival_date")
            .set_index("arrival_date")["rate_usd"].astype(float)
            .sort_index())
    roll_med = s.rolling(FLATNESS_WINDOW, min_periods=FLATNESS_MIN_PERIODS).median()
    evaluable = roll_med.notna() & (roll_med > 0)
    rel = (s - roll_med).abs() / roll_med
    flat = evaluable & (rel <= FLATNESS_BAND)
    n_eval = int(evaluable.sum())
    n_flat = int(flat.sum())
    pct = (100.0 * n_flat / n_eval) if n_eval else None
    return {"value": pct, "n_evaluated": n_eval, "n_flat": n_flat,
            "n_available": int(len(s)),
            "note": f"trailing {FLATNESS_WINDOW} median, within {int(FLATNESS_BAND*100)}%, min_periods={FLATNESS_MIN_PERIODS}"}


# ---------------------------------------------------------------------------
# Verdict + per-property roll-up.
# ---------------------------------------------------------------------------

def classify(rule1_pass: bool, rule2_pass: bool) -> str:
    n = int(bool(rule1_pass)) + int(bool(rule2_pass))
    return "DYNAMIC" if n == 2 else "STATIC" if n == 0 else "PARTIALLY_DYNAMIC"


def compute_property(lh: pd.DataFrame, prop: str) -> Dict[str, Any]:
    df = _available(lh, prop)
    r1 = demand_correlation(lh, prop)
    r2 = dow_normalized_range(lh, prop)
    flat = flatness_pct(lh, prop)
    rates = df["rate_usd"].astype(float)
    return {
        "property": prop,
        "display": PROPERTY_DISPLAY[prop],
        "n_available": int(len(df)),
        "mean_rate_usd": float(rates.mean()) if len(rates) else None,
        "demand_r": r1["value"],
        "demand_r_pass": r1["pass"],
        "demand_n": r1["n_used"],
        "dow_variance": r2["value"],
        "dow_variance_pass": r2["pass"],
        "flatness_pct": flat["value"],
        "flatness_n_evaluated": flat["n_evaluated"],
        "verdict": classify(r1["pass"], r2["pass"]),
    }


def compute_all(lh: pd.DataFrame) -> List[Dict[str, Any]]:
    return [compute_property(lh, p) for p in PROPERTY_ORDER]


# ===========================================================================
# Section 1 — forward-year rate strip (flatness scorecard + quarterly panels).
# Ported from the AKA build's analytics_lighthouse.py: detect_plateaus,
# compute_compset_rate_lines(_by_quarter), compute_compset_flat_stretches,
# compute_flatness_scorecard. The scorecard uses the PLATEAU-RUN definition
# (>=10 consecutive days within 5% day-over-day) — distinct from the 30-day
# rolling-median flatness_pct above (Section 5). One detect_plateaus() helper
# powers both the scorecard and the on-chart flat-stretch annotations.
# ===========================================================================

PLATEAU_MIN_LENGTH_DAYS = 10
PLATEAU_MAX_DOD_PCT = 0.05  # day-over-day fractional change


def _compset_available(lh: pd.DataFrame) -> pd.DataFrame:
    """Brand.com any-tier available BAR rows (the cross-property rate series)."""
    return lh[
        (lh["source"] == "brandcom")
        & (lh["room_tier"] == "any")
        & (lh["availability_status"] == "available")
        & lh["rate_usd"].notna()
    ].copy()


def detect_plateaus(
    rate_series_by_date: pd.Series,
    min_length_days: int = PLATEAU_MIN_LENGTH_DAYS,
    max_dod_pct: float = PLATEAU_MAX_DOD_PCT,
) -> List[Tuple[pd.Timestamp, pd.Timestamp, float]]:
    """Detect contiguous plateau windows on a date-indexed rate series.

    A plateau is >=min_length_days consecutive arrival dates where the
    day-over-day fractional rate change stays under max_dod_pct (5% default).
    Calendar gaps within the run (sold_out / not_loaded days where the rate is
    missing) do NOT break the plateau. A run qualifies when BOTH the calendar
    span AND the available-observation count meet min_length_days.

    Returns [(start_date, end_date, plateau_median_usd), ...] chronologically.
    Verbatim port of aka-white-house-rate-shop/analytics_lighthouse.py.
    """
    if rate_series_by_date is None or rate_series_by_date.empty:
        return []
    s = rate_series_by_date.dropna().sort_index()
    if s.empty:
        return []
    rates = s.values
    dates = s.index
    n = len(rates)
    out: List[Tuple[pd.Timestamp, pd.Timestamp, float]] = []
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            prev_rate = rates[j - 1]
            curr_rate = rates[j]
            if prev_rate == 0:
                break
            if abs(curr_rate - prev_rate) / abs(prev_rate) >= max_dod_pct:
                break
            j += 1
        n_obs = j - i
        first_date = dates[i]
        last_date = dates[j - 1]
        days_span = (last_date - first_date).days + 1
        if n_obs >= min_length_days and days_span >= min_length_days:
            median_rate = float(pd.Series(rates[i:j]).median())
            out.append((first_date, last_date, median_rate))
        i = max(j, i + 1)
    return out


def compute_compset_rate_lines(lh: pd.DataFrame) -> Dict[str, List[Dict[str, Any]]]:
    """Brand.com any-tier rate-by-date for each property.

    Returns {property_slug: [{arrival_date, rate_usd}, ...] sorted by date}.
    spanGaps=False is enforced at the render layer so gaps surface visually.
    """
    df = _compset_available(lh)[["property", "arrival_date", "rate_usd"]].copy()
    df = df.sort_values(["property", "arrival_date"])
    df["arrival_date"] = df["arrival_date"].astype(str)
    df["rate_usd"] = df["rate_usd"].astype(float)
    out: Dict[str, List[Dict[str, Any]]] = {p: [] for p in PROPERTY_ORDER}
    for prop, group in df.groupby("property"):
        if prop in out:
            out[prop] = group[["arrival_date", "rate_usd"]].to_dict(orient="records")
    return out


def _quarter_ranges(date_min: str, date_max: str) -> List[Tuple[str, str, str, str]]:
    """Split [date_min, date_max] into 4 contiguous quarter spans."""
    start = pd.to_datetime(date_min)
    end = pd.to_datetime(date_max)
    span_days = (end - start).days + 1  # inclusive
    bounds = [round(span_days * k / 4) for k in range(5)]  # e.g. [0, 92, 183, 274, 366]
    seasons = [
        "Summer demand window",
        "Fall shoulder season",
        "Winter / holiday season",
        "Spring season",
    ]
    ranges: List[Tuple[str, str, str, str]] = []
    for k in range(4):
        qs = start + pd.Timedelta(days=bounds[k])
        qe = start + pd.Timedelta(days=bounds[k + 1] - 1)
        ranges.append((f"Q{k + 1}", str(qs.date()), str(qe.date()), seasons[k]))
    return ranges


def compute_compset_rate_lines_by_quarter(
    lh: pd.DataFrame, date_min: str, date_max: str,
) -> Dict[str, Any]:
    """Slice the compset rate lines into 4 quarterly panels.

    Returns {quarter_label: {start, end, observation,
                             lines: {property: [{arrival_date, rate_usd}, ...]}}}.
    """
    base = compute_compset_rate_lines(lh)
    out: Dict[str, Any] = {}
    for label, start, end, observation in _quarter_ranges(date_min, date_max):
        out[label] = {
            "start": start,
            "end": end,
            "observation": observation,
            "lines": {
                p: [pt for pt in pts if start <= pt["arrival_date"] <= end]
                for p, pts in base.items()
            },
        }
    return out


def compute_flat_stretches(
    lh: pd.DataFrame, subject: str = "aka_white_house",
) -> List[Dict[str, Any]]:
    """Detect the subject's flat stretches for on-chart annotation.

    Same run-detection as detect_plateaus (>=10 consecutive available days
    within 5% day-over-day; calendar gaps don't break a run). Returns the
    fields the dashboard's _buildPanelAnnotations consumes.

    Returns [{start_date, end_date, rate, days}, ...].
    """
    df = _compset_available(lh)
    df = df[df["property"] == subject][["arrival_date", "rate_usd"]].copy()
    if df.empty:
        return []
    df["arrival_date"] = pd.to_datetime(df["arrival_date"])
    df = df.sort_values("arrival_date")
    rate_series = df.set_index("arrival_date")["rate_usd"].astype(float)
    stretches: List[Dict[str, Any]] = []
    for start, end, median_rate in detect_plateaus(rate_series):
        stretches.append({
            "start_date": str(start.date()),
            "end_date": str(end.date()),
            "rate": int(round(median_rate)),
            "days": int((end - start).days) + 1,
        })
    return stretches


def compute_flatness_scorecard(lh: pd.DataFrame) -> Dict[str, Any]:
    """Per-property plateau flatness diagnostic on Brand.com any-tier BAR.

    For each property runs detect_plateaus() and reports n_observed,
    n_on_plateau, pct_flat, longest_plateau_days, and plateau_values_usd
    (median rate per plateau, sorted by plateau length desc). Port of the AKA
    build's compute_flatness_scorecard, keyed over PROPERTY_ORDER.
    """
    avail = _compset_available(lh)
    rows: List[Dict[str, Any]] = []
    for prop in PROPERTY_ORDER:
        sub = avail[avail["property"] == prop][["arrival_date", "rate_usd"]].copy()
        if sub.empty:
            rows.append({
                "property": prop, "n_observed": 0, "n_on_plateau": 0,
                "pct_flat": None, "longest_plateau_days": 0, "plateau_values_usd": [],
            })
            continue
        sub["arrival_date"] = pd.to_datetime(sub["arrival_date"])
        sub = sub.sort_values("arrival_date")
        rate_series = sub.set_index("arrival_date")["rate_usd"].astype(float)

        plateaus = detect_plateaus(rate_series)
        observed_dates = rate_series.index
        on_plateau = pd.Series(False, index=observed_dates)
        plateau_days_each: List[int] = []
        for start, end, _med in plateaus:
            on_plateau.loc[start:end] = True
            plateau_days_each.append(int((end - start).days) + 1)

        n_observed = int(len(observed_dates))
        n_on_plateau = int(on_plateau.sum())
        pct_flat = (n_on_plateau / n_observed) if n_observed else None
        longest_days = max(plateau_days_each) if plateau_days_each else 0

        plats_with_days = [
            (int((end - start).days) + 1, float(med)) for start, end, med in plateaus
        ]
        plats_with_days.sort(key=lambda t: t[0], reverse=True)
        plateau_values_usd = [med for _, med in plats_with_days]

        rows.append({
            "property": prop,
            "n_observed": n_observed,
            "n_on_plateau": n_on_plateau,
            "pct_flat": pct_flat,
            "longest_plateau_days": longest_days,
            "plateau_values_usd": plateau_values_usd,
        })
    return {"rows": rows}


# ===========================================================================
# Section 6 — raw data explorer feed (long-format per-property rate cells).
# ===========================================================================

def compute_rates_explorer(lh: pd.DataFrame) -> List[Dict[str, Any]]:
    """Long-format Brand.com LOS=1 rate cells (ALL rows, incl. sold_out /
    los_restricted with null rate). One row per arrival_date x property.

    Returns [{property, arrival_date, dow, rate_usd, availability_status}, ...]
    ordered by arrival_date then PROPERTY_ORDER.
    """
    df = lh[lh["source"] == "brandcom"].copy()
    order = {p: i for i, p in enumerate(PROPERTY_ORDER)}
    df["_p"] = df["property"].map(order)
    df["arrival_date"] = df["arrival_date"].astype(str)
    df = df.sort_values(["arrival_date", "_p"])
    out: List[Dict[str, Any]] = []
    for r in df.itertuples(index=False):
        rate = float(r.rate_usd) if pd.notna(r.rate_usd) else None
        out.append({
            "property": r.property,
            "arrival_date": r.arrival_date,
            "dow": r.dow,
            "rate_usd": rate,
            "availability_status": r.availability_status,
        })
    return out
