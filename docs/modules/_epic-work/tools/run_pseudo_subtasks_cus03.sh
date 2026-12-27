#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CUS-03. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
ST=docs/modules/CUS/stories/EPIC-CUS-03-learning-stages/stories.json
STH=docs/modules/CUS/stories/EPIC-CUS-03-learning-stages/STORIES-EPIC-CUS-03-learning-stages-v0.1.html
PS=docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CUS/subtasks/EPIC-CUS-03
python $T/pseudo_cus03_notes.py
python $T/build_pseudo_cus03.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cus03_notes.json
python -I "$T/plt01_check_pseudo_allfiles.py" --root . --lld-dir docs/modules/CUS/lld/EPIC-CUS-03 --files $PS | tail -8
python -I "$T/plt01_check_owasp_allfiles.py" --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cus03.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cus03_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in 001 002 003 004 005 006 007 008 009 010 011 012; do
  fe=""; case $n in 008|009|010|011) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CUS03-$n-v0.1.md --lld $LLD --stories $ST --story US-CUS03-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-CUS03-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
