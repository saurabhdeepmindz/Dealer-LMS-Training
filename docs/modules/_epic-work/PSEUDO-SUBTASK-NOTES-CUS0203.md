# Pseudo-code and sub-task notes (EPIC-CUS-02 and EPIC-CUS-03; steps S18 pass 2 and S19)

Result: CUS-02 62 pseudo-code files, 11 sub-task documents, 62 cards. CUS-03 120 files (119 code files, 1 document), 12 documents, 120 cards. Pseudo-code check, OWASP check (--require --pseudo) and check_subtasks (--require-owasp; --require-hf for the front-end stories) all PASS. Both passed on the first run; the weak steps came afterwards.

Tools (in `tools/`, suffix cus02 / cus03): build_pseudo_*, build_subtasks_*, pseudo_*_notes.py (writes .json), subtasks_*_data.json (empty), run_pseudo_subtasks_*.sh. The run scripts use the plt01 all-files checkers.

Changes against the CUS-01 template
- UX ids are now `UX-<screen code>-<nn>-<state>` (nn = order of the HF state in the slice, state = first four words of the HF anchor, `main` when none), for example `UX-CUS-21-03-hindi-text`. Changed only in build_subtasks_cus02/03.
- Weak method text (`follow the LLD slice`): 22 methods in CUS-02 and 53 in CUS-03 had no steps row; every one now has text in the notes script (0 left). Text is taken from the LLD register, HF block tables and contracts; limits (page size 100, search 50), the 30 saves a minute rule and the fall-back to the default language are LLD or suggested values.

Owner to confirm
- Same defaults as CUS-01 (test pack owned by first controller or page card; plain criteria owned by API/main service card; size rule).
- Notes text for the render-only components, API spec classes and UX spec classes is generic (it states what to check, not a design); `RetentionPolicy.cutoffFor` reads the retention months from tenant settings (suggested).
- Story US-CUS03-010 contains the vehicle example 'Hero Splendor+' (a model name in the story text, not a tenant name); the sub-task document repeats it. Owner may replace it in the story.
- The shortened UX state names (for example `counter-in-the-last`) are cut at four words; rename if a nicer id is wanted.
