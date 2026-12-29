"""The front-end lint as a gate that runs before every error is fixed (DEF-CUS-034, prevention action PA-04).

Today's errors are a committed count per file and rule (lint-baseline.json). One more error fails, and so does one fewer
until the count is lowered with --lower, so a count never climbs back. ESLint runs with --no-inline-config: a comment
cannot hide a new error. --lower only lowers; a count is never raised.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent


def eslint_report(root):
    """The JSON report of ESLint in `root`; ESLint exits 1 when it finds errors, which is not a failure to run."""
    eslint = root / "node_modules" / "eslint" / "bin" / "eslint.js"
    node = shutil.which("node")
    if not node or not eslint.is_file():
        return ""
    done = subprocess.run([node, str(eslint), ".", "--no-inline-config", "-f", "json"], cwd=root, capture_output=True, encoding="utf-8")
    return done.stdout if done.returncode in (0, 1) else ""


def errors(report, root):
    found = Counter()
    for entry in report:
        name = os.path.relpath(Path(entry["filePath"]).resolve(), root).replace(os.sep, "/")
        for message in entry["messages"]:
            if message["severity"] == 2:
                found[f"{name}|{message.get('ruleId') or 'parse'}"] += 1
    return found


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("root", help="the folder ESLint runs in")
    ap.add_argument("--baseline", default=str(HERE / "lint-baseline.json"))
    ap.add_argument("--report", help="read this ESLint JSON report instead of running ESLint")
    ap.add_argument("--lower", action="store_true", help="write the counts that fell")
    a = ap.parse_args(argv)
    root = Path(a.root).resolve()
    try:
        text = Path(a.report).read_text(encoding="utf-8") if a.report else eslint_report(root)
        found = errors(json.loads(text), root)
    except (ValueError, OSError, KeyError, TypeError):
        print("LINT: NOT CHECKED (ESLint did not give a report) - FAIL")
        return 1
    known = json.loads(Path(a.baseline).read_text(encoding="utf-8"))
    new = sorted(k for k in found if found[k] > known.get(k, 0))
    fixed = sorted(k for k in known if found[k] < known[k])
    for k in new:
        print(f"  NEW: {k} ({known.get(k, 0)} -> {found[k]})")
    if a.lower and fixed:
        lowered = {k: min(n, found[k]) for k, n in sorted(known.items()) if found[k]}
        Path(a.baseline).write_text(json.dumps(lowered, indent=1) + "\n", encoding="utf-8")
        fixed = []
    for k in fixed:
        print(f"  FIXED: {k} ({known[k]} -> {found[k]}), lower the count: check_lint_gate.py --lower")
    failed = bool(new or fixed)
    counted = "errors" if new else "known errors"
    print(f"LINT: {sum(found.values())} {counted}, {len(new)} new - {'FAIL' if failed else 'PASS'}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
