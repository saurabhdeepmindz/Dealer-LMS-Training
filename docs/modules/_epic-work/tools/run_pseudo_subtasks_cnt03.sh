#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CNT-03. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
ST=docs/modules/CNT/stories/EPIC-CNT-03-assistant-knowledge/stories.json
STH=docs/modules/CNT/stories/EPIC-CNT-03-assistant-knowledge/STORIES-EPIC-CNT-03-assistant-knowledge-v0.1.html
PS=docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CNT/subtasks/EPIC-CNT-03
python $T/pseudo_cnt03_notes.py
python $T/build_pseudo_cnt03.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cnt03_notes.json
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/CNT/lld/EPIC-CNT-03 --files $PS | tail -8
python -I $T/plt01_check_owasp_allfiles.py --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cnt03.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cnt03_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in $(seq -f %03g 1 11); do
  fe=""; case $n in 010|011) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CNT03-$n-v0.1.md --lld $LLD --stories $ST --story US-CNT03-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-CNT03-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
