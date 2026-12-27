# Pseudo-code and sub-task notes (EPIC-CNT-01 and EPIC-CNT-02, steps S18 pass 2 and S19)

Result CNT-01: 109 pseudo-code files, 9 sub-task documents, 109 cards. Result CNT-02: 92 files, 8 documents, 92 cards. Pseudo-code check, OWASP check (--require --pseudo, all-files copies) and check_subtasks --require-owasp (--require-hf on the screen stories) all PASS. Run: `bash docs/modules/_epic-work/tools/run_pseudo_subtasks_cnt01.sh` and `..._cnt02.sh`. Tools: `build_pseudo_cntNN.py`, `build_subtasks_cntNN.py` (copies of the CUS-06 builders), `pseudo_cntNN_notes.py` (writes the json), `subtasks_cntNN_data.json` (empty).

## Learned
- The CUS-06 builders ran unchanged on the content LLDs (HF block table form with states per block).
- 35 (CNT-01) and 31 (CNT-02) classes had a method with no steps row (second methods of a class whose first method has a row, adapters, schemas, api services, components). Their step text is in the notes scripts; lines that are guesses are marked (suggested).
- Do not start a shell command with `cat > file` without a heredoc: it waits for input and the whole command hangs.

## Defaults for the owner to confirm
- StorageConfig values (kinds, sizes, address lifetimes, video length) are (suggested).
- Contract numbers of the front-end services follow the LLD section 7 order (API-CNT-11 unpublish; API-CNT-13/14/15 create/open/save, 16 publish, 17 archive, 30 to 33 import).
- RepeatChoiceCard has no silent default (Load disabled until a choice) (suggested).
- Shared console components (ConsoleShell, Pill) have no owner LLD (L-06); local copies named in the LLD are cited.
- The CNT LLDs write "Screens and states: CNT-27 main; ..." (no "HF screens" prefix) and the HF pages sit in 03-Content-Owner with data-states "key:Label". The CNT copies of build_pseudo read this line form, search all HF folders, and give real UX ids (UX-CNT-27-no-lessons-in-a-stage).
