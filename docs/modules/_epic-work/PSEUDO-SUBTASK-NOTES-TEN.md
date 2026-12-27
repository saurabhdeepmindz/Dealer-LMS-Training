# Pseudo-code and sub-task notes: EPIC-TEN-02, EPIC-TEN-01, EPIC-TEN-03 (steps S18 pass 2 and S19, administration epics)

Result: TEN-02 81 pseudo-code files, 12 sub-task documents, 81 cards. TEN-01 84 files, 8 documents, 84 cards. TEN-03 92 files, 10 documents, 92 cards. All checks pass: `plt01_check_pseudo_allfiles`, `plt01_check_owasp_allfiles --require --pseudo`, `check_subtasks.py --require-owasp` for every story (`--require-hf` for the phase 2 stories). No LLD, skill or other epic's file was touched.
Files in `tools/`: `build_pseudo_ten01|02|03.py`, `build_subtasks_ten01|02|03.py`, `pseudo_ten01|02|03_notes.py` (+ `.json`), `subtasks_ten01|02|03_data.json` (empty), `run_pseudo_subtasks_ten01|02|03.sh`. Copies of the CUS-06 builders with the changes below.

## Changes against the CUS-06 builders
1. Slice heading ends with `(phase N)`: the parser accepts it and keeps the phase. Phase 2 slices write `@phase 2` in the file header and `(phase 2)` after the card title (id unchanged).
2. A third HF table form: `| Screen id | Screen | States to build |` with the page named in the line `**High-fidelity screens and states** (page: HF-TEN-nn-....html ...)`. The page is found under `docs/HF-Mockups/HighFidelity/*/`; the state key comes from its `data-states` attribute, so UX ids are real (UX-TEN-35-add-dealer, UX-TEN-36-no-customer-matches). A screen id with no suffix is the main view. Mapping is by word match plus a small fix table `HF_KEY_FIX` in the builder (checked for all 26 rows of the three epics).
3. Same checks and run script shape as CUS-06 (all-files checkers).

## Weak spots left
- Notes for the classes with no steps row are taken from the LLD, the contracts and the open points; guesses are marked (suggested). Wiring files (route, address map) have one generic step.
- US-TEN02-012 draws no HF page of its own (customer pages at two widths), so its cards say "no screen of its own"; `--require-hf` still passes.
- Shared console components (ConsoleShell, SideMenu, TopBar, ConfirmDialog, Pill, StateMessage) are named as owned by nobody yet (LLD open point L-06); cards cite the local copy named in the LLD.
- Later-phase classes (DealerImportReportService, DealerImportTemplate, BulkUploadPanel, KioskRegistration, programme reports, WhatsApp summaries) keep their TBD ids and sit behind ports with stand-ins.

## Defaults the owner must confirm
Same as the pilots: SP-1 (plain criteria go to the API and main service card or the page card), SP-2 (first controller or page card also owns the test pack), size rule, prevention rows by rule. New here: the (suggested) lines of the notes scripts (for example the colour contrast formula, dealer code limits, sort and filter field lists, wait after typing, export poll interval, fixed default group list large, small, control).
