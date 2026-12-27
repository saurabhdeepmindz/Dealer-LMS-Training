# Decisions log, Sprint S07 (made during /prd and /dev, smallest sensible choice)

| Task | Choice | Why |
|---|---|---|
| 0 (PRD) | The release plan lists one story (US-CUS01-006), 5 cards and 3 new test cases for S07, not 5 stories; the "173 test cases carried forward" of the plan are story-level case ids. The sprint is far below 60 cards, so the oversize note does not apply | Read from the plan, section for S07 |
| 0 (PRD) | R4 is a new release: `docs/releases/R4/RELEASE.md` holds S07 (planned and built) and S08 (listed from the plan only, no papers) | S07 is the first sprint of R4; S08 comes after S07 passes the owner's checks |
| 0 (PRD) | `copy_pseudo.py` was run with `--target source-code --only backend/` (5 files, none existed, none overwritten, no non-code file); the flat layout as in S03 to S06 | Same method as S06 |
| 0 (PRD) | The cards are in the work order of the sub-task document (BE-05, BE-04, BE-02, BE-03, BE-01); the test pack of the story is on BE-01, the controller, as the document says. The story has no security criterion, so there are no `S` placeholders and no `security/` test log, only gate notes | Sub-task document sections 4 and 5 |
| 0 (PRD) | The sprint has 7 tasks: Task 0, five card tasks and the closing task. No release gate and no UX task (S08 closes R4 and builds the screens) | Skill rules: the gate is in the closing sprint of a release |
| dev | The permission name checked by the route (`customer.profile.language`) is a suggestion; the sign-in step that gives a customer session its permissions is not wired yet (same gap as `customer.consent.withdraw` in S06). OWNER or platform: confirm the name when the module is wired | Platform wiring is out of scope |
