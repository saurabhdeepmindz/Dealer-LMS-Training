#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CUS-02. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
ST=docs/modules/CUS/stories/EPIC-CUS-02-session-menu-states/stories.json
STH=docs/modules/CUS/stories/EPIC-CUS-02-session-menu-states/STORIES-EPIC-CUS-02-session-menu-states-v0.1.html
PS=docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CUS/subtasks/EPIC-CUS-02
python $T/pseudo_cus02_notes.py
python $T/build_pseudo_cus02.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cus02_notes.json
python -I "$T/plt01_check_pseudo_allfiles.py" --root . --lld-dir docs/modules/CUS/lld/EPIC-CUS-02 --files $PS | tail -8
python -I "$T/plt01_check_owasp_allfiles.py" --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cus02.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cus02_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in 001 002 003 004 005 006 007 008 009 010 011; do
  fe=""; case $n in 007|008|009|010|011) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CUS02-$n-v0.1.md --lld $LLD --stories $ST --story US-CUS02-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-CUS02-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
