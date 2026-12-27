#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of one later-phase epic with the generic template run_pseudo_subtasks.sh.
# Usage: bash run_pseudo_subtasks_late.sh rwd01|dlr01|int01|int02      (run from anywhere)
export PYTHONIOENCODING=utf8
# PROJECT = repository root (default: three folders above docs/modules/_epic-work/tools); SKILLS = folder that holds create-subtasks/ and create-epic-lld/ (required)
export PROJECT="${PROJECT:-$(cd "$(dirname "$0")/../../../.." && pwd)}"
export SKILLS="${SKILLS:?set SKILLS to the folder that holds create-subtasks/ and create-epic-lld/}"
T=docs/modules/_epic-work/tools
k="${1:?epic key: rwd01 dlr01 int01 int02}"
case "$k" in
  rwd01) export EPIC=EPIC-RWD-01 MODULE=RWD ;;
  dlr01) export EPIC=EPIC-DLR-01 MODULE=DLR ;;
  int01) export EPIC=EPIC-INT-01 MODULE=INT ;;
  int02) export EPIC=EPIC-INT-02 MODULE=INT ;;
  *) echo "unknown epic key $k"; exit 2 ;;
esac
export PLATFORM_LLD=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
export NOTES_PY=$T/pseudo_${k}_notes.py NOTES_JSON=$T/pseudo_${k}_notes.json DATA_JSON=$T/subtasks_${k}_data.json
[ -f "$PROJECT/$DATA_JSON" ] || unset DATA_JSON
export GENERIC_TEXT=1 FOLDER_FILE=contract.ts
bash "$PROJECT/$T/run_pseudo_subtasks.sh"
