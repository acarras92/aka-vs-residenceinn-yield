"""
lighthouse_ri_parser.py — Parse the AKA-vs-Residence-Inn Lighthouse export.

Selects the Brand.com LOS=1 export from the drops folder by COLUMN IDENTITY +
Overview metadata (NOT filename), then parses its Rates sheet to a long-format
CSV with one row per (arrival_date, property).

File-selection contract (the drops folder is a minefield of look-alikes —
San Francisco, Hawaii, DC-luxury, Park Central NY, and LOS 3/7 / Booking.com
shops all share or partly share the column layout):

    A file is selected iff ALL hold:
      - has a "Rates" sheet,
      - its Rates header row contains an exact "AKA White House" column,
      - it contains at least one "Residence Inn" column,
      - its Overview sheet declares channel == Brand.com AND LOS == 1.

    Multiple byte-equivalent duplicates of the one Brand.com LOS=1 shop exist
    (the scraper re-saved under default download names). We pick ONE canonical
    file deterministically and parse only that — never concat duplicates.

Schema (residenceinn_rates.csv columns):
    as_of_date, arrival_date, dow, source, room_tier, property,
    rate_usd, availability_status, los_restriction, market_demand_frac

Drops at parser layer:
    - "Park Central Hotel New York" (Lighthouse account's own hotel / NY anchor),
    - "My OTB" and "Market OTB" metadata columns.
Keeps "Market demand" → market_demand_frac (powers Rule 1).

Cell sentinel + Excel-serial-date logic mirrors the proven AKA
lighthouse_parser.py (sibling AKA White House project).
"""

from __future__ import annotations

import argparse
import logging
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import openpyxl
import pandas as pd

logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(message)s")
log = logging.getLogger("lighthouse_ri_parser")

# ---------------------------------------------------------------------------
# Taxonomy — mapped on the ACTUAL header strings in the export (note the
# commas / irregular spacing; these differ from the brief's idealized names).
# ---------------------------------------------------------------------------

PROPERTY_SLUG: Dict[str, str] = {
    "AKA White House": "aka_white_house",
    "Residence Inn Washington, DC/ Downtown": "ri_downtown",
    "Residence Inn Washington, DC / Dupont Circle": "ri_dupont_circle",
    "Residence Inn Washington, DC Foggy Bottom": "ri_foggy_bottom",
    "Residence Inn by Marriott Washington, DC National Mall": "ri_national_mall",
}
SUBJECT_PROPERTY = "aka_white_house"
PROPERTY_ORDER = [
    "aka_white_house", "ri_downtown", "ri_dupont_circle",
    "ri_foggy_bottom", "ri_national_mall",
]
DROP_PROPERTY_HEADERS = {"Park Central Hotel New York", "My OTB", "Market OTB"}

# Cell sentinels (case-insensitive unless noted).
SOLD_OUT_VALUES = {"sold out"}
NO_FLEX_VALUES = {"no flex"}
ROOM_NA_VALUES = {"room n/a", "room na"}
NOT_LOADED_VALUES = {"--"}                 # rate not yet loaded; distinct from sold_out
THIRD_PARTY_ONLY_VALUES = {"3rd party only"}
ONE_GUEST_ONLY_VALUES = {"1 guest only"}
LOS_RE = re.compile(r"^LOS(\d+)$", re.IGNORECASE)

EXCEL_HEADER_ROW = 4          # pandas header= (0-indexed); data starts row 5
DATE_ORIGIN = "1899-12-30"

DAY_HEADER = "Day"
DATE_HEADER = "Date"
MY_OTB_HEADER = "My OTB"
MARKET_OTB_HEADER = "Market OTB"
MARKET_DEMAND_HEADER = "Market demand"
METADATA_HEADERS = {DAY_HEADER, DATE_HEADER, MY_OTB_HEADER, MARKET_OTB_HEADER, MARKET_DEMAND_HEADER}

CHANNEL_TOKENS = [
    ("Brand.com", "brandcom"), ("Booking.com", "bookingcom"),
    ("Expedia", "expedia"), ("Priceline", "priceline"),
]

OUTPUT_COLUMNS = [
    "as_of_date", "arrival_date", "dow", "source", "room_tier", "property",
    "rate_usd", "availability_status", "los_restriction", "market_demand_frac",
]


@dataclass
class ShopMeta:
    channel: Optional[str]
    los: Optional[int]
    text: str


# ---------------------------------------------------------------------------
# Cell / date helpers.
# ---------------------------------------------------------------------------

def _to_date(v) -> Optional[pd.Timestamp]:
    if v is None:
        return None
    if isinstance(v, pd.Timestamp):
        return None if pd.isna(v) else v
    if isinstance(v, (int, float)):
        if pd.isna(v) or v == 0:
            return None
        return pd.to_datetime(v, unit="D", origin=DATE_ORIGIN)
    try:
        d = pd.to_datetime(v)
        return None if pd.isna(d) else d
    except (ValueError, TypeError):
        return None


def _to_float_or_none(v) -> Optional[float]:
    if v is None or (isinstance(v, float) and pd.isna(v)):
        return None
    try:
        return float(v)
    except (ValueError, TypeError):
        return None


def _normalize_cell(raw) -> Tuple[Optional[float], str, Optional[int]]:
    """Map a raw cell → (rate_usd, availability_status, los_restriction)."""
    if raw is None or (isinstance(raw, float) and pd.isna(raw)):
        return None, "blank", None
    if isinstance(raw, (int, float)):
        if raw == 0:
            return None, "blank", None
        return float(raw), "available", None
    if isinstance(raw, str):
        s = raw.strip()
        if not s:
            return None, "blank", None
        sl = s.lower()
        if sl in SOLD_OUT_VALUES:
            return None, "sold_out", None
        if sl in NO_FLEX_VALUES:
            return None, "no_flex", None
        if sl in ROOM_NA_VALUES:
            return None, "room_na", None
        if s in NOT_LOADED_VALUES:
            return None, "not_loaded", None
        if sl in THIRD_PARTY_ONLY_VALUES:
            return None, "third_party_only", None
        if sl in ONE_GUEST_ONLY_VALUES:
            return None, "one_guest_only", None
        m = LOS_RE.match(s)
        if m:
            return None, "los_restricted", int(m.group(1))
        return None, f"unknown_sentinel:{s}", None
    return None, f"unknown_sentinel:{raw!r}", None


# ---------------------------------------------------------------------------
# File selection — Overview metadata + column identity.
# ---------------------------------------------------------------------------

def read_shop_meta(path: Path) -> ShopMeta:
    """Scan the Overview sheet's top rows for channel + LOS (authoritative)."""
    ov = pd.read_excel(path, sheet_name="Overview", header=None, engine="openpyxl", nrows=3)
    text = " ".join(str(c) for c in ov.values.flatten() if not (isinstance(c, float) and pd.isna(c)))
    los = None
    m = re.search(r"LOS\s*(\d+)", text, re.IGNORECASE)
    if m:
        los = int(m.group(1))
    channel = next((slug for tok, slug in CHANNEL_TOKENS if tok in text), None)
    return ShopMeta(channel=channel, los=los, text=text)


def _rates_headers(path: Path) -> List[str]:
    df0 = pd.read_excel(path, sheet_name="Rates", header=EXCEL_HEADER_ROW, engine="openpyxl", nrows=0)
    return [str(c) for c in df0.columns]


def select_canonical_file(drops_dir: Path) -> Path:
    """Return the single Brand.com LOS=1 AKA+RI export. Raise (stop) if none."""
    files = sorted(p for p in drops_dir.glob("*.xlsx") if p.is_file())
    if not files:
        raise FileNotFoundError(f"No .xlsx files in {drops_dir}")

    matches: List[Path] = []
    for f in files:
        try:
            xl = pd.ExcelFile(f, engine="openpyxl")
            if "Rates" not in xl.sheet_names:
                continue
            cols = _rates_headers(f)
        except Exception as ex:  # noqa: BLE001 — skip unreadable files, keep scanning
            log.warning("skip %s (unreadable: %s)", f.name, ex)
            continue
        has_aka = any(c.strip() == "AKA White House" for c in cols)
        has_ri = any("Residence Inn" in c for c in cols)
        if not (has_aka and has_ri):
            continue
        meta = read_shop_meta(f)
        if meta.channel == "brandcom" and meta.los == 1:
            matches.append(f)
            log.info("MATCH  %s  (Brand.com, LOS 1, AKA+RI)", f.name)

    if not matches:
        listing = "\n".join(f"  - {p.name}" for p in files)
        raise FileNotFoundError(
            "STOP: no Brand.com LOS=1 file containing 'AKA White House' + a "
            f"'Residence Inn' column found in {drops_dir}.\nFolder contents:\n{listing}"
        )

    # Deterministic canonical pick among byte-equivalent duplicates.
    def rank(p: Path) -> tuple:
        n = p.name.lower()
        return (0 if ("residenceinn" in n and "los1" in n) else
                1 if "residenceinn" in n else 2, p.name)

    canonical = sorted(matches, key=rank)[0]
    if len(matches) > 1:
        log.info("%d Brand.com LOS=1 duplicates found; using canonical: %s",
                 len(matches), canonical.name)
    return canonical


# ---------------------------------------------------------------------------
# Parse.
# ---------------------------------------------------------------------------

def parse_file(path: Path) -> pd.DataFrame:
    """Parse one Brand.com LOS=1 export → long-format DataFrame."""
    meta = read_shop_meta(path)
    if not (meta.channel == "brandcom" and meta.los == 1):
        raise ValueError(f"{path.name}: not Brand.com LOS=1 (channel={meta.channel}, los={meta.los}).")

    # as_of_date from filename date token if present, else the min arrival - is not reliable;
    # default to None and fill from first arrival's pull date convention (file is a 2026-05-20 pull).
    m_asof = re.search(r"(\d{4}-\d{2}-\d{2})", path.name)
    as_of = pd.to_datetime(m_asof.group(1)).date() if m_asof else None

    df = pd.read_excel(path, sheet_name="Rates", header=EXCEL_HEADER_ROW, engine="openpyxl")
    headers = [str(c) for c in df.columns]
    if MARKET_DEMAND_HEADER not in headers:
        raise ValueError(f"STOP: {path.name} missing 'Market demand' column — Rule 1 cannot run.")
    if DATE_HEADER not in headers:
        raise ValueError(f"{path.name}: missing 'Date' column.")

    property_columns = [
        h for h in headers
        if PROPERTY_SLUG.get(h.strip()) is not None and h not in DROP_PROPERTY_HEADERS
    ]
    park_central_seen = any(h == "Park Central Hotel New York" for h in headers)
    if not park_central_seen:
        log.warning("%s: 'Park Central Hotel New York' not among columns — drop invariant unconfirmed.", path.name)

    md_col = next(c for c in df.columns if str(c).strip() == MARKET_DEMAND_HEADER)
    date_col = next(c for c in df.columns if str(c).strip() == DATE_HEADER)
    day_col = next((c for c in df.columns if str(c).strip() == DAY_HEADER), None)

    records: List[dict] = []
    truncated = 0
    if as_of is None:
        as_of = _to_date(df[date_col].iloc[0])
        as_of = as_of.date() if as_of is not None else None

    for _, row in df.iterrows():
        arrival = _to_date(row[date_col])
        if arrival is None:
            truncated += 1
            continue
        dow_raw = row.get(day_col) if day_col is not None else None
        dow = dow_raw.strip() if isinstance(dow_raw, str) else arrival.strftime("%a")
        market_demand_frac = _to_float_or_none(row[md_col])
        for header in property_columns:
            slug = PROPERTY_SLUG[header.strip()]
            rate_usd, status, los = _normalize_cell(row[header])
            records.append({
                "as_of_date": as_of,
                "arrival_date": arrival.date(),
                "dow": dow,
                "source": "brandcom",
                "room_tier": "any",
                "property": slug,
                "rate_usd": rate_usd,
                "availability_status": status,
                "los_restriction": los,
                "market_demand_frac": market_demand_frac,
            })

    out = pd.DataFrame.from_records(records, columns=OUTPUT_COLUMNS)
    out["rate_usd"] = pd.to_numeric(out["rate_usd"], errors="coerce").astype("Float64")
    out["market_demand_frac"] = pd.to_numeric(out["market_demand_frac"], errors="coerce").astype("Float64")
    out["los_restriction"] = pd.to_numeric(out["los_restriction"], errors="coerce").astype("Int64")

    # Invariants.
    props = set(out["property"].unique())
    assert "park_central" not in props and "Park Central Hotel New York" not in props, \
        "Park Central leaked into output — drop invariant violated."
    unexpected = props - set(PROPERTY_ORDER)
    assert not unexpected, f"unexpected properties: {unexpected}"

    log.info("%s: parsed %d rows, %d properties, %d arrival dates (%d trailing rows skipped).",
             path.name, len(out), out["property"].nunique(),
             out["arrival_date"].nunique(), truncated)
    return out


def write_csv(df: pd.DataFrame, out_path: Path) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(out_path, index=False)
    log.info("Wrote %d rows × %d cols → %s", df.shape[0], df.shape[1], out_path)


# ---------------------------------------------------------------------------
# Anchor validation (Rule 3 of the rollout SKILL: hand-confirm cells vs source).
# ---------------------------------------------------------------------------

def anchor_validate(df: pd.DataFrame, source_xlsx: Path, n: int = 3, seed: int = 42,
                    tol_usd: float = 0.50) -> List[dict]:
    """Pick n random `available` (property, date) cells; re-read from source xlsx;
    confirm rate matches within tol_usd. Returns a list of result dicts."""
    available = df[(df["availability_status"] == "available") & df["rate_usd"].notna()]
    sample = available.sample(n=min(n, len(available)), random_state=seed)

    wb = openpyxl.load_workbook(source_xlsx, data_only=True, read_only=True)
    ws = wb["Rates"]
    header_cells = [c.value for c in ws[EXCEL_HEADER_ROW + 1]]  # openpyxl 1-indexed
    header_to_col = {(str(h).strip() if h is not None else None): i + 1
                     for i, h in enumerate(header_cells)}
    date_col = header_to_col.get(DATE_HEADER)
    prop_to_col = {PROPERTY_SLUG[h]: idx for h, idx in header_to_col.items()
                   if isinstance(h, str) and h in PROPERTY_SLUG}

    date_to_row: Dict[object, int] = {}
    for r in range(EXCEL_HEADER_ROW + 2, ws.max_row + 1):
        d = _to_date(ws.cell(row=r, column=date_col).value)
        if d is not None:
            date_to_row[d.date()] = r

    results: List[dict] = []
    for _, prow in sample.iterrows():
        prop, arrival, parsed = prow["property"], prow["arrival_date"], float(prow["rate_usd"])
        excel_row = date_to_row.get(arrival)
        src = ws.cell(row=excel_row, column=prop_to_col[prop]).value if excel_row else None
        ok = isinstance(src, (int, float)) and abs(float(src) - parsed) <= tol_usd
        results.append({"property": prop, "arrival_date": str(arrival),
                        "parsed_usd": parsed, "source_usd": src, "match": bool(ok)})
    wb.close()
    return results


# ---------------------------------------------------------------------------
# CLI.
# ---------------------------------------------------------------------------

def main() -> None:
    ap = argparse.ArgumentParser(description="Parse the AKA-vs-Residence-Inn Brand.com LOS=1 Lighthouse export.")
    ap.add_argument("--drops-dir", type=Path,
                    default=Path(r"C:\Users\acarr\OneDrive\Documents\Claude\Projects\AKA White House\Lighthouse\drops_residenceinn"))
    ap.add_argument("--out", type=Path, default=Path("data/residenceinn_rates.csv"))
    args = ap.parse_args()

    canonical = select_canonical_file(args.drops_dir)
    df = parse_file(canonical)
    write_csv(df, args.out)
    print(df["availability_status"].value_counts().to_string())


if __name__ == "__main__":
    main()
