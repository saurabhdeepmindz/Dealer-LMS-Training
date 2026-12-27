#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-TNT-01. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
ST=docs/modules/TNT/stories/EPIC-TNT-01-tenant-onboarding-lifecycle/stories.json
STH=docs/modules/TNT/stories/EPIC-TNT-01-tenant-onboarding-lifecycle/STORIES-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.html
PS=docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/TNT/subtasks/EPIC-TNT-01
python $T/pseudo_tnt01_notes.py
python $T/build_pseudo_tnt01.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_tnt01_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/TNT/lld/EPIC-TNT-01 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_tnt01.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_tnt01_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 11); do
  fe=""; case $n in 009|010|011) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-TNT01-$n-v0.1.md --lld $LLD --stories $ST --story US-TNT01-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-TNT01-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
