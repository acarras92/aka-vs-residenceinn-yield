"""
Re-deploy the dashboard after a fresh Lighthouse pull.

Usage:
  py -3 redeploy.py                 # rebuild data.js from the current source export + push
  py -3 redeploy.py --no-push       # rebuild + commit only
  py -3 redeploy.py --message "..."  # custom commit message

What it does:
  1. Runs build_data.py to regenerate data/residenceinn_rates.csv + data.js
     (re-selects the Brand.com LOS=1 AKA+RI export by Overview metadata + column identity).
  2. SELECTIVELY stages data.js + data/residenceinn_rates.csv (never `git add .`).
  3. Commits + pushes to origin/main.
  4. Prints the live URL.

Assumes:
  - Authenticated with `gh` (gh auth status).
  - Repo exists at github.com/acarras92/aka-vs-residenceinn-yield.
  - GitHub Pages enabled on main branch / root.
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from datetime import datetime
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
LIVE_URL = "https://acarras92.github.io/aka-vs-residenceinn-yield/"

# Selective staging — explicit allowlist of the files a data refresh touches.
# Never `git add .` / `git add -A` (repo push policy).
STAGE_FILES = ["data.js", "data/residenceinn_rates.csv"]


def run(cmd, **kw):
    print(f"[redeploy] $ {' '.join(cmd) if isinstance(cmd, list) else cmd}")
    return subprocess.run(cmd, cwd=REPO_ROOT, check=True, shell=isinstance(cmd, str), **kw)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--message", default=None, help="Optional commit message")
    ap.add_argument("--no-push", action="store_true", help="Skip git push")
    args = ap.parse_args()

    # Regenerate the data payload (runs anchor validation + Gate-1 stop checks internally).
    run([sys.executable, str(REPO_ROOT / "build_data.py")])

    # Selective staging only.
    run(["git", "add", *STAGE_FILES])

    status = subprocess.run(["git", "status", "--porcelain"], cwd=REPO_ROOT,
                            capture_output=True, text=True)
    if not status.stdout.strip():
        print("[redeploy] No changes to commit. Already up to date.")
        print(f"[redeploy] Live: {LIVE_URL}")
        return

    msg = args.message or f"Refresh yield-discipline data — {datetime.now().strftime('%Y-%m-%d %H:%M')}"
    run(["git", "commit", "-m", msg])

    if not args.no_push:
        run(["git", "push", "origin", "main"])
        print(f"[redeploy] Pushed. Live URL: {LIVE_URL}")
        print("[redeploy] GitHub Pages typically rebuilds in 30-90 seconds.")
    else:
        print("[redeploy] Skipped push (use git push origin main when ready).")


if __name__ == "__main__":
    main()
