"""Capture per-section PNG crops for Gate-2 visual verification."""
from __future__ import annotations
import sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

SECTIONS = {
    "sec-1-rate-strip": "verification/s1_rate_strip.png",
    "sec-2-verdict": "verification/s2_verdict.png",
    "sec-3-scatter": "verification/s3_scatter.png",
    "sec-4-dow": "verification/s4_dow.png",
    "sec-5-flatness": "verification/s5_flatness.png",
    "sec-6-explorer": "verification/s6_explorer.png",
}

def main() -> int:
    index_url = Path("index.html").resolve().as_uri()
    issues: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1480, "height": 1100}, device_scale_factor=2)
        page.on("pageerror", lambda e: issues.append(f"[pageerror] {e}"))
        page.on("console", lambda m: issues.append(f"[console.{m.type}] {m.text}")
                if m.type in ("error", "warning") else None)
        page.goto(index_url, wait_until="networkidle")
        page.wait_for_function("window.__DASHBOARD_BOOTED__ === true", timeout=20000)
        time.sleep(1.0)
        for sel, out in SECTIONS.items():
            Path(out).parent.mkdir(parents=True, exist_ok=True)
            page.locator(f"#{sel}").screenshot(path=out)
            print(f"saved {out}")
        browser.close()
    if issues:
        print("--- console issues ---")
        for e in issues[:50]:
            print(" ", e)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
