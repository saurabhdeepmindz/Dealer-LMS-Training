#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-PLT-02. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
ST=docs/modules/PLT/stories/EPIC-PLT-02-foundation-rollout-monitoring/stories.json
STH=docs/modules/PLT/stories/EPIC-PLT-02-foundation-rollout-monitoring/STORIES-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.html
PS=docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/PLT/subtasks/EPIC-PLT-02
python $T/pseudo_plt02_notes.py
python $T/build_pseudo_plt02.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_plt02_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/PLT/lld/EPIC-PLT-02 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_plt02.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_plt02_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 12); do
  fe=""; case $n in NONE) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-PLT02-$n-v0.1.md --lld $LLD --stories $ST --story US-PLT02-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-PLT02-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
