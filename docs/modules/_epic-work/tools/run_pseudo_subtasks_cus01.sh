#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CUS-01. Run from anywhere; PROJECT = repository root.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
ST=docs/modules/CUS/stories/EPIC-CUS-01-registration-signin/stories.json
STH=docs/modules/CUS/stories/EPIC-CUS-01-registration-signin/STORIES-EPIC-CUS-01-registration-signin-v0.1.html
PS=docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CUS/subtasks/EPIC-CUS-01
python $T/pseudo_cus01_notes.py
python $T/build_pseudo_cus01.py --root . --lld $LLD --stories $ST --out $PS --platform-lld $PLT --notes $T/pseudo_cus01_notes.json
python -I "$SK/create-epic-lld/scripts/check_pseudo.py" --root . --lld-dir docs/modules/CUS/lld/EPIC-CUS-01 --files $PS | tail -8
python -I "$SK/create-epic-lld/scripts/check_owasp.py" --lld $LLD --stories $ST --require --pseudo $PS | tail -8
python $T/build_subtasks_cus01.py --root . --lld $LLD --stories $ST --stories-html $STH --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cus01_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in 001 002 003 004 005 006 007 008 009 010 011; do
  fe=""; case $n in 007|008|009|010) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CUS01-$n-v0.1.md --lld $LLD --stories $ST --story US-CUS01-$n --require-owasp $fe)
  echo "$r" | tail -n +1 | grep -v "^RESULT" | head -12
  echo "US-CUS01-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
