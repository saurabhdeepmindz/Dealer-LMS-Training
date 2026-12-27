#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-TNT-02. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
ST=docs/modules/TNT/stories/EPIC-TNT-02-models-limits-metering/stories.json
STH=docs/modules/TNT/stories/EPIC-TNT-02-models-limits-metering/STORIES-EPIC-TNT-02-models-limits-metering-v0.1.html
PS=docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/TNT/subtasks/EPIC-TNT-02
python $T/pseudo_tnt02_notes.py
python $T/build_pseudo_tnt02.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_tnt02_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/TNT/lld/EPIC-TNT-02 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_tnt02.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_tnt02_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 13); do
  fe=""; case $n in 011|012|013) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-TNT02-$n-v0.1.md --lld $LLD --stories $ST --story US-TNT02-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-TNT02-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
