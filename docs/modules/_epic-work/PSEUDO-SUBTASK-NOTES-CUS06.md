# Pseudo-code and sub-task notes (EPIC-CUS-06, steps S18 pass 2 and S19)

Result: 104 pseudo-code files, 15 sub-task documents, 104 cards. Pseudo-code check, OWASP check with --require --pseudo (both the all-files copies) and check_subtasks --require-owasp (--require-hf on front-end stories) all PASS. Run: `bash docs/modules/_epic-work/tools/run_pseudo_subtasks_cus06.sh`. Tools: `build_pseudo_cus06.py`, `build_subtasks_cus06.py`, `pseudo_cus06_notes.py` (writes the json), `subtasks_cus06_data.json`.

## Changes against the CUS-01 builders (both were needed; CUS-01 did not hit them)
- HF line without a table: the CUS-06 and CUS-07 LLDs write "HF screens and states: CUS-11 main view; A; B (n states)." instead of the HF screen table. The parser now reads this line, opens the HF page of the code and takes the state keys from its data-states attribute, so UX ids are real: UX-CUS-11-quiz-in-progress, anchors on the link. The first state is main.
- Cross-story security criteria: a 7a row sits on the sub-task of one story but names another story in its story column (for example 06-X-03 in story 005, built in story 007). check_subtasks wants the criterion in an OWASP row of a card of the story itself. The sub-task builder now adds an entry "Also proved here, built in another card: <criterion> (built in <ST id>, <Reuse or New>)" to the card of the same class, else to the story's main card. No LLD change.
- The run script uses the all-files checkers (plt01_check_*_allfiles.py); stage names in text are Awareness, Education, Assessment.

## Weak spots and defaults for the owner
- Classes with no steps row got notes from the stories (see the notes script); lines that are guesses are marked (suggested). Wiring files (module, index, route wrappers, keys) have one or two generic steps.
- Test pack owner and size rules are the CUS-01 defaults (SP-1, SP-2).
- Later-phase classes keep their TBD ids and a stand-in port; no screen exists for them.
