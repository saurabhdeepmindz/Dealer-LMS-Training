# Pseudo-code and sub-task notes (EPIC-CNT-03 and EPIC-CNT-04, interface epics, platform side only)

Result: CNT-03 77 pseudo-code files, 11 sub-task documents, 77 cards; CNT-04 62 files, 9 documents, 62 cards. Pseudo-code check, OWASP check with --require --pseudo (both all-files copies) and check_subtasks --require-owasp (--require-hf on the screen stories: CNT-03 010 and 011, CNT-04 009) all PASS. Run: `bash docs/modules/_epic-work/tools/run_pseudo_subtasks_cnt03.sh` and `..._cnt04.sh`. Tools are copies of the CUS-06 set: `build_pseudo_cntNN.py`, `build_subtasks_cntNN.py`, `pseudo_cntNN_notes.py` (writes the json), `subtasks_cntNN_data.json`.

- The CUS-06 builders needed no change. Only the run-script variables, the story count and the front-end story numbers changed.
- 29 (CNT-03) and 24 (CNT-04) classes had no steps row; their text is in the notes scripts, taken from the slice steps, the status life and the contracts. Lines that are guesses are marked (suggested).
- Chat contracts (TBD-CNT03-01, 02; TBD-CNT04-01, 02) stay behind guards and ports with stand-ins; routes are suggested.
- Shared console components (ConfirmDialog and others) are cited as owned by nobody yet (LLD point L-06).
- Defaults to confirm: test pack owner and size rules (SP-1, SP-2); the video length limit, the hotspot count limit, the file-name pattern (P-7) and the shown-first closing up of positions are suggestions.
- Builder change (my copies only, `build_pseudo_cnt03.py` and `build_pseudo_cnt04.py`): the CNT LLDs write "Screens and states: CNT-48 main; ..." (no "HF" prefix) and the HF pages are in the Content Owner and Tenant Administrator folders. The copies now accept both line forms, search the four HF role folders for the screen code, and strip the code from each state item. Without this the HF reference of the screen cards was empty although the checks passed. Other helpers with the same LLD form need the same change.
