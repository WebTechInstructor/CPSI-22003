from __future__ import annotations

from pathlib import Path
import argparse
import shutil

ROOT = Path(__file__).resolve().parent
STAGES = ROOT / "stages"
RUNTIME = ROOT / "runtime"

parser = argparse.ArgumentParser(description="Prepare one Module 11 diagnostic state at a stable runtime URL.")
parser.add_argument("stage", choices=["baseline", "broken-update"])
args = parser.parse_args()

source = STAGES / args.stage
if RUNTIME.exists():
    shutil.rmtree(RUNTIME)
shutil.copytree(source, RUNTIME)
print(f"Prepared {args.stage} at {RUNTIME}")
print("Serve this diagnostic directory and open /runtime/ at the same URL for both stages.")
