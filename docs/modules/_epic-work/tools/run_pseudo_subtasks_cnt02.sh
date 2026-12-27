#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CNT-02.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
ST=docs/modules/CNT/stories/EPIC-CNT-02-quiz-bank-import/stories.json
STH=docs/modules/CNT/stories/EPIC-CNT-02-quiz-bank-import/STORIES-EPIC-CNT-02-quiz-bank-import-v0.1.html
PS=docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CNT/subtasks/EPIC-CNT-02
python $T/pseudo_cnt02_notes.py
python $T/build_pseudo_cnt02.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cnt02_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/CNT/lld/EPIC-CNT-02 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cnt02.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cnt02_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 8); do
  fe=""; case $n in 006|007|008) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CNT02-$n-v0.1.md --lld $LLD --stories $ST --story US-CNT02-$n --require-owasp $fe)
  echo "$r" | grep -v "^RESULT" | head -12
  echo "US-CNT02-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
