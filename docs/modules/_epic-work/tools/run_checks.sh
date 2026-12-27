#!/bin/sh
# usage: run_checks.sh NN   (NN = 01..04)
cd "D:/Saurabh Verma/COE/Dealer-LMS-Training" || exit 1
S="D:/Saurabh Verma/NewPresales/Skills/Project-Skills/create-epic-lld"; T=docs/modules/_epic-work/tools
D=$(ls -d docs/modules/CNT/lld/EPIC-CNT-$1); M=$(ls $D/*.md | sed 's/\.md$//'); J=$(ls docs/modules/CNT/stories/EPIC-CNT-$1-*/stories.json)
python -I -X utf8 "$S/scripts/check_owasp.py" --lld $M.md --stories $J --require | tail -3
python -I -X utf8 $T/check_lld_cnt.py $M.md $J | tail -4
python -I -X utf8 "$S/scripts/render_md.py" $M.md --out $M.html --title "$2" --subtitle "Epic low-level design, pass 1" | tail -1
