#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CNT-04. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
ST=docs/modules/CNT/stories/EPIC-CNT-04-answer-videos/stories.json
STH=docs/modules/CNT/stories/EPIC-CNT-04-answer-videos/STORIES-EPIC-CNT-04-answer-videos-v0.1.html
PS=docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CNT/subtasks/EPIC-CNT-04
python $T/pseudo_cnt04_notes.py
python $T/build_pseudo_cnt04.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cnt04_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/CNT/lld/EPIC-CNT-04 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cnt04.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cnt04_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 9); do
  fe=""; case $n in 010|011|012|013|014) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CNT04-$n-v0.1.md --lld $LLD --stories $ST --story US-CNT04-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-CNT04-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
