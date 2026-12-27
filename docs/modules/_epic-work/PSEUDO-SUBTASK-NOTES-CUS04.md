# Pseudo-code and sub-task notes: EPIC-CUS-04 and EPIC-CUS-05 (steps S18 pass 2 and S19)

Result: CUS-04 121 pseudo-code files, 16 sub-task documents, 121 cards. CUS-05 50 files (51 rows; `outside-addresses.ts` is shared by two rows), 9 documents, 51 cards. All checks pass: `plt01_check_pseudo_allfiles`, `plt01_check_owasp_allfiles --require --pseudo`, `check_subtasks.py --require-owasp` for every story (`--require-hf` for CUS04-008 to 014). No LLD, skill or other epic's file was touched.
Files in `tools/`: `build_pseudo_cus04|05.py`, `build_subtasks_cus04|05.py`, `pseudo_cus04|05_notes.py` (+ `.json`), `subtasks_cus04|05_data.json` (empty), `run_pseudo_subtasks_cus04|05.sh` (run from anywhere; they find the LLD and story files by folder).

## Changes to the pilot builders (copies only; folded into both CUS-04 and CUS-05 copies)
1. HF table of a new shape. The CUS-04 LLD uses `| HF page and state | What it shows | Component |` (the pilot read `| HF screen | States drawn | Link |`). The parser now reads both: code `HF-CUS-nn` gives the HF file by glob in `docs/HF-Mockups/HighFidelity/05-Customer`, the state words give the anchor slug, so UX ids are `UX-CUS-10-first-view`, `UX-CUS-09-no-questions-yet` and so on. `HF-CUS-05, 06, 07, 08 Ask button` gives one UX id per page; a row with no code (for example "Hidden states") takes the screen from `Screens:` of the slice header. The component column feeds the "blocks" so that each component card names its own states.
2. A security criterion that the 7a table gives to a sub-task of another story (CUS-05: X-02, X-05, X-14, X-06, X-12, X-01) made `check_subtasks` fail on the story that lists it. The sub-task builder now cites that control on the API card of the story ("Cited: built by card ... of ...") and names the criterion in the OWASP row. The LLD itself is correct about the owner card; only the story-to-criterion link crosses stories.
3. Checkers: used `plt01_check_pseudo_allfiles.py` and `plt01_check_owasp_allfiles.py`, not the skill copies.

## Weak spots left
- HF anchors are not real ids on the HF pages (only HF-CUS-47 has `c-<state>` ids); UX ids are made from the state words of the LLD table, some are long (cut at 38 characters), for example `UX-CUS-10-microphone-blocked-no-microphone-speec`. Owner may want to give each HF-CUS-10 state a short code in the LLD table.
- HF-CUS-10 has 25 states but the LLD lists them in groups, so a UX id stands for a group, not one state (HF-CUS-47 draws each one).
- 56 (CUS-04) and 16 (CUS-05) classes had no steps row; their text is in the notes scripts, taken from the LLD, stories and contracts, with `(suggested)` or blue marks where invented. UX and API spec texts are summaries of the criteria, not test code.
- CUS-05 has no front-end story, so `--require-hf` was not used there.

## Defaults the owner must confirm
Same as the pilots (SP-1 plain criteria go to the API and main service card or the page card; SP-2 the first controller or page card also owns the test pack; size rule; prevention rows by rule). New here: (a) cited control on the API card for cross-story criteria (item 2); (b) UX id naming from state words; (c) the wait after typing in useFaqSearch, the review-build flag and the quiet defaults marked (suggested) in the notes.
