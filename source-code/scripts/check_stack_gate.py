#!/usr/bin/env python3
"""check_stack.py as a gate that can run before every gap is closed (DEF-PLT-002, prevention action PA-03).

Every run prints all failures. The ones listed in stack-known-failures.txt, each with its defect, do not fail the run.
A failure that is not listed fails it. A listed one that is fixed also fails it, so that the list only gets shorter.
When the list is empty, check_stack.py passes by itself.
"""
import argparse
import json
import re
import sys
from pathlib import Path

import check_stack

HERE = Path(__file__).resolve().parent


def key(problem):
    """A failure without its explanation: 'path [rule]' or 'package.json: name'."""
    rule = re.match(r"(.*?): (\[[^\]]+\])", problem)
    if rule:
        return f"{rule.group(1)} {rule.group(2)}"
    return problem.split(" is in the stack map")[0]


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(HERE.parent.parent))
    ap.add_argument("--files", default="source-code")
    ap.add_argument("--map", default="docs/foundation/stack-map.json")
    ap.add_argument("--known", default=str(HERE / "stack-known-failures.txt"))
    a = ap.parse_args(argv)
    root = Path(a.root)
    stack = json.loads((root / a.map).read_text(encoding="utf-8"))
    problems, _ = check_stack.check_files(root / a.files, stack.get("rules", []))
    problems += check_stack.check_manifests(root, stack.get("manifests", {}))
    found = {key(p) for p in problems}
    lines = (root / a.known).read_text(encoding="utf-8").splitlines()
    known = {line.split("|", 1)[1].strip(): line.split("|", 1)[0].strip() for line in lines if "|" in line and not line.startswith("#")}
    for k in sorted(found & set(known)):
        print(f"  known: {known[k]} | {k}")
    for k in sorted(found - set(known)):
        print(f"  NEW: {k}")
    for k in sorted(set(known) - found):
        print(f"  FIXED, remove from the list: {known[k]} | {k}")
    ok = found == set(known)
    print(f"HLD STACK: {len(found)} failures, {len(found - set(known))} new -", "PASS with known gaps" if ok and found else "PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
