#!/bin/bash
# Template: build and check pseudo-code (S18 pass 2) and sub-tasks (S19) of ONE epic with the generic builders
# (build_pseudo.py, build_subtasks.py). Copy it, or override any variable from the environment, e.g.
#   EPIC=EPIC-CUS-06 MODULE=CUS bash run_pseudo_subtasks.sh
# Change only the variables in this block. Nothing below it names an epic, a module or a project.
export PYTHONIOENCODING=utf8
PROJECT="${PROJECT:-.}"                                   # repository root (all other paths are relative to it unless absolute)
SKILLS="${SKILLS:-}"                                      # folder that holds create-subtasks/ and create-epic-lld/ (required)
TOOLS="${TOOLS:-docs/modules/_epic-work/tools}"           # folder with the builders, the checkers and the notes scripts
EPIC="${EPIC:-EPIC-XXX-00}"                               # epic code, as in the folder names
MODULE="${MODULE:-XXX}"                                   # module folder under docs/modules
LLD_BASE="${LLD_BASE:-docs/modules/$MODULE/lld/$EPIC}"            # holds the LLD .md and receives pseudo-code/
STORIES_BASE="${STORIES_BASE:-docs/modules/$MODULE/stories}"      # holds <epic folder>/stories.json
SUBTASKS_OUT="${SUBTASKS_OUT:-docs/modules/$MODULE/subtasks/$EPIC}"
PSEUDO_OUT="${PSEUDO_OUT:-$LLD_BASE/pseudo-code}"
PLATFORM_LLD="${PLATFORM_LLD:-}"                          # LLD of the platform security baseline epic ('' = none)
NOTES_PY="${NOTES_PY:-}"                                  # script that writes the notes json ('' = none)
NOTES_JSON="${NOTES_JSON:-}"                              # notes json for build_pseudo.py ('' = none)
DATA_JSON="${DATA_JSON:-}"                                # per-card overrides for build_subtasks.py ('' = none)
HF_ROOT="${HF_ROOT:-docs/HF-Mockups/HighFidelity}"        # every sub-folder is scanned for HF-*.html pages
HF_KEYS="${HF_KEYS:-}"                                    # optional json: screen id -> HF state key
FE_PHASE="${FE_PHASE:-}"                                  # phase number for front-end sub-tasks when the LLD slice headings give none
FE_STORIES="${FE_STORIES:-auto}"                          # 'auto' = every story with "type": "FE" in stories.json, else a space-separated list of story ids
RENDER_HTML="${RENDER_HTML:-1}"                           # 1 = also write the html of every sub-task document
GENERIC_TEXT="${GENERIC_TEXT:-0}"                         # 1 = neutral wording in the sub-task rows (later-phase epics); 0 = wording of the first customer epics
FOLDER_FILE="${FOLDER_FILE:-}"                            # file name added to a file-table row that names a folder (for example contract.ts); '' = leave as written
CHECKERS="${CHECKERS:-$TOOLS}"                            # folder with plt01_check_pseudo_allfiles.py and plt01_check_owasp_allfiles.py
# ----------------------------------------------------------------------------------------------------------
[ -n "$SKILLS" ] || { echo "set SKILLS to the folder that holds create-subtasks/ and create-epic-lld/"; exit 2; }
cd "$PROJECT" || exit 1
LLD=$(ls $LLD_BASE/LLD-$EPIC-*.md | head -1)
ST=$(ls $STORIES_BASE/$EPIC-*/stories.json | head -1)
STH=$(ls $(dirname "$ST")/STORIES-$EPIC-*.html 2>/dev/null | head -1)
[ -n "$LLD" ] && [ -n "$ST" ] || { echo "LLD or stories.json not found for $EPIC"; exit 2; }
[ -n "$NOTES_PY" ] && python "$NOTES_PY"
args_p=(--root . --lld "$LLD" --stories "$ST" --out "$PSEUDO_OUT" --hf-root "$HF_ROOT")
args_s=(--root . --lld "$LLD" --stories "$ST" --pseudo "$PSEUDO_OUT" --out "$SUBTASKS_OUT" --hf-root "$HF_ROOT")
[ -n "$PLATFORM_LLD" ] && args_p+=(--platform-lld "$PLATFORM_LLD") && args_s+=(--platform-lld "$PLATFORM_LLD")
[ -n "$NOTES_JSON" ] && args_p+=(--notes "$NOTES_JSON")
[ -n "$DATA_JSON" ] && args_s+=(--data "$DATA_JSON")
[ -n "$STH" ] && args_s+=(--stories-html "$STH")
[ -n "$HF_KEYS" ] && args_p+=(--hf-keys "$HF_KEYS") && args_s+=(--hf-keys "$HF_KEYS")
[ -n "$FE_PHASE" ] && args_p+=(--fe-phase "$FE_PHASE") && args_s+=(--fe-phase "$FE_PHASE")
[ -n "$FOLDER_FILE" ] && args_p+=(--folder-file "$FOLDER_FILE") && args_s+=(--folder-file "$FOLDER_FILE")
[ "$GENERIC_TEXT" = "1" ] && args_s+=(--generic-text) && args_p+=(--generic-text)
[ "$RENDER_HTML" = "1" ] && args_s+=(--render "$SKILLS/create-epic-lld/scripts/render_md.py")
fail=0
python "$TOOLS/build_pseudo.py" "${args_p[@]}" || exit 1
r=$(python -I "$CHECKERS/plt01_check_pseudo_allfiles.py" --root . --lld-dir "$LLD_BASE" --files "$PSEUDO_OUT"); echo "$r" | tail -3
echo "$r" | tail -1 | grep -q PASS || fail=1
r=$(python -I "$CHECKERS/plt01_check_owasp_allfiles.py" --lld "$LLD" --stories "$ST" --require --pseudo "$PSEUDO_OUT"); echo "$r" | tail -3
echo "$r" | tail -1 | grep -q PASS || fail=1
python "$TOOLS/build_subtasks.py" "${args_s[@]}" || exit 1
if [ "$FE_STORIES" = "auto" ]; then
  FE_STORIES=$(python -c "import json,sys;print(' '.join(s['id'] for s in json.load(open(sys.argv[1],encoding='utf-8'))['stories'] if s.get('type')=='FE'))" "$ST")
fi
for md in "$SUBTASKS_OUT"/SUBTASKS-*-v*.md; do
  sid=$(basename "$md" | sed -E 's/^SUBTASKS-(.*)-v[0-9.]+\.md$/\1/')
  fe=""; case " $FE_STORIES " in *" $sid "*) fe="--require-hf";; esac
  r=$(python -I "$SKILLS/create-subtasks/scripts/check_subtasks.py" --subtasks "$md" --lld "$LLD" --stories "$ST" --story "$sid" --require-owasp $fe)
  echo "$r" | grep -v "^RESULT" | head -12
  echo "$sid: $(echo "$r" | tail -1)"
  echo "$r" | tail -1 | grep -q PASS || fail=1
done
[ $fail = 0 ] && echo "ALL CHECKS PASS" || echo "SOME CHECKS FAILED"
exit $fail
