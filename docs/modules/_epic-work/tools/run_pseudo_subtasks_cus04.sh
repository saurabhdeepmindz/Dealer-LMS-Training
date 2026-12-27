#!/bin/bash
# Build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of EPIC-CUS-04.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-D:/Saurabh Verma/COE/Dealer-LMS-Training}"
SK="${SKILLS:-D:/Saurabh Verma/NewPresales/Skills/Project-Skills}"
cd "$PROJECT" || exit 1
T=docs/modules/_epic-work/tools
LLD=$(ls docs/modules/CUS/lld/EPIC-CUS-04/LLD-*.md)
ST=docs/modules/CUS/stories/EPIC-CUS-04-avatar-card-window/stories.json
STH=$(ls docs/modules/CUS/stories/EPIC-CUS-04-avatar-card-window/STORIES-*.html)
PS=docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code
PLT=docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
SUB=docs/modules/CUS/subtasks/EPIC-CUS-04
NOTES=""; [ -f $T/pseudo_cus04_notes.py ] && python $T/pseudo_cus04_notes.py && NOTES="--notes $T/pseudo_cus04_notes.json"
python $T/build_pseudo_cus04.py --root . --lld "$LLD" --stories $ST --out $PS --platform-lld $PLT $NOTES
python -I $T/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/CUS/lld/EPIC-CUS-04 --files $PS | tail -6
python -I $T/plt01_check_owasp_allfiles.py --lld "$LLD" --stories $ST --require --pseudo $PS | tail -6
python $T/build_subtasks_cus04.py --root . --lld "$LLD" --stories $ST --stories-html "$STH" --pseudo $PS --out $SUB --platform-lld $PLT --data $T/subtasks_cus04_data.json --render "$SK/create-epic-lld/scripts/render_md.py"
fail=0
for n in 001 002 003 004 005 006 007 008 009 010 011 012 013 014 015 016; do
  fe=""; case $n in 008|009|010|011|012|013|014) fe="--require-hf";; esac
  r=$(python -I "$SK/create-subtasks/scripts/check_subtasks.py" --subtasks $SUB/SUBTASKS-US-CUS04-$n-v0.1.md --lld "$LLD" --stories $ST --story US-CUS04-$n --require-owasp $fe)
  echo "$r" | grep -v "^RESULT" | head -8
  echo "US-CUS04-$n: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
exit $fail
