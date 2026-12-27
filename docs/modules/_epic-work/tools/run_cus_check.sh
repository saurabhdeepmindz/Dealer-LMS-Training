#!/bin/bash
# usage: run_cus_check.sh <epic folder name>
cd "D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/CUS"
F="$1"; D="stories/$F"
mkdir -p "$D/images"; cp -f epics/$F/images/* "$D/images/"
python -I "D:/Saurabh Verma/NewPresales/Skills/Project-Skills/create-user-stories/scripts/check_stories.py" "$D/stories.json" "epics/$F/epic.json" --images-dir "$D" --require-security
python -I "D:/Saurabh Verma/NewPresales/Skills/Project-Skills/create-user-stories/scripts/render_stories.py" "$D/stories.json" --out-dir "$D"
ls "$D"
