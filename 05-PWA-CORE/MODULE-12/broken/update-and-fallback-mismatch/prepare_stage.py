from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parent
STAGES = ROOT / "stages"
RUNTIME = ROOT / "runtime"
ALLOWED = {"baseline", "broken-update", "repaired"}


def main() -> int:
    if len(sys.argv) != 2 or sys.argv[1] not in ALLOWED:
        print("Usage: python3 prepare_stage.py baseline|broken-update|repaired")
        return 2

    stage_name = sys.argv[1]
    source = STAGES / stage_name

    if RUNTIME.exists():
        shutil.rmtree(RUNTIME)
    shutil.copytree(source, RUNTIME)
    print(f"Prepared {stage_name} at {RUNTIME}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
