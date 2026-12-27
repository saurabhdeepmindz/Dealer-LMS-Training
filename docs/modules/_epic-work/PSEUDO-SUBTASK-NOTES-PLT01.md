# Pseudo-code and sub-task notes (from the EPIC-PLT-01 pilot, steps S18 pass 2 and S19)

Pilot result: 164 pseudo-code files, 17 sub-task documents (`.md` and `.html`), 164 cards. All checks pass.
Files: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/` and `docs/modules/PLT/subtasks/EPIC-PLT-01/`.

## Tools (all in `docs/modules/_epic-work/tools/`, reuse them as they are; do not copy)
| File | Use |
|---|---|
| `plt01_lldlib.py` | Reads the LLD tables and the stories JSON (shared by both builders) |
| `build_pseudo_plt01.py` | Writes the pseudo-code files from the LLD |
| `build_subtasks_plt01.py` | Writes one sub-task document per story from the LLD, stories and pseudo-code |
| `plt01_check_pseudo_allfiles.py` | Copy of `check_pseudo.py`. One change: checks every file in the folder, not only `.ts .tsx .py` |
| `plt01_check_owasp_allfiles.py` | Copy of `check_owasp.py`. One change: `--pseudo` reads every file in the folder |

Why the two copies: the original checkers look only at `.ts .tsx .py`. Control classes that live in a `Jenkinsfile`, `.yml`, `.tf`, `.md` or `.cjs` file are then reported as "no pseudo-code file". With the originals, the PLT-01 pseudo-code gives `check_pseudo` PASS (134 TypeScript files) and `check_owasp` FAIL (15 infrastructure classes). With the copies both give PASS on all 164 files. Skills were not edited. {blue}Suggested: the owner copies the one-line change into the skill scripts{/blue}.

## Steps for a helper (epic `<EPIC>`, module `<MOD>`; run from the project root, Git Bash, `PYTHONIOENCODING=utf8`)
1. Check the LLD first: `python -I <skill>/create-epic-lld/scripts/check_owasp.py --lld <LLD md> --stories <stories.json> --require` must pass.
2. Pseudo-code:
   `python docs/modules/_epic-work/tools/build_pseudo_plt01.py --lld docs/modules/<MOD>/lld/<EPIC>/LLD-....md --stories docs/modules/<MOD>/stories/<folder>/stories.json`
   Output goes to `docs/modules/<MOD>/lld/<EPIC>/pseudo-code/` (use `--out` to change it).
3. Check:
   `python -I docs/modules/_epic-work/tools/plt01_check_pseudo_allfiles.py --root . --lld-dir docs/modules/<MOD>/lld/<EPIC> --files docs/modules/<MOD>/lld/<EPIC>/pseudo-code`
   `python -I docs/modules/_epic-work/tools/plt01_check_owasp_allfiles.py --lld <LLD md> --stories <stories.json> --require --pseudo docs/modules/<MOD>/lld/<EPIC>/pseudo-code`
   Both must print `RESULT: PASS`.
4. Sub-tasks (add `--platform-lld docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` for every epic except PLT-01, so that `Reuse` cards cite the platform sub-task id):
   `python docs/modules/_epic-work/tools/build_subtasks_plt01.py --lld <LLD md> --stories <stories.json> --platform-lld <PLT-01 LLD md> --render`
   Output goes to `docs/modules/<MOD>/subtasks/<EPIC>/SUBTASKS-<STORY>-v0.1.md` and `.html`. Use `--story US-...` to rebuild one story.
5. Check each story:
   `python -I <skill>/create-subtasks/scripts/check_subtasks.py --subtasks <md> --lld <LLD md> --stories <stories.json> --story <ID> --require-owasp` (add `--require-hf` for a front-end story). All must print `RESULT: PASS`.
6. Rebuild in this order whenever the LLD changes: pseudo-code, then sub-tasks. Never edit the generated files by hand; put hand-written text in the `--overrides` file (pseudo-code) or the `--data` file (sub-tasks); formats are in the top comment of each builder.

## What the builders read (so the LLD must keep this shape)
- Slice heading `### Slice N: <title> (US-XXXX-nnn)`; file table `| Sub-task | File | Class: methods | Criteria | Contract | Action |`; steps table `| Method | Steps | Depends on |` (Method is `Class.method`, steps numbered `1 ... 2 ...`).
- Section 7a with the seven columns; a `Reuse <Class> (LLD-EPIC-PLT-01)` last column turns the card text into "call <Class>".
- Criteria column: a number (the epic security criterion number, as in PLT-01) or a suffix such as `01-03` of an AC or `AC-SEC` id. The CUS LLDs use `01-01`; the reader resolves it by suffix. {blue}Check one CUS story after the first run that the right criteria are found.{/blue}
- A method with no steps row gets steps from the 7a sentence and the criterion Given/When/Then. A method with a steps row gets those steps.
- Test case ids follow the rule in the checker: security criteria `S01..`, others `J/P` (back end), `J/E` (front end), `P/E` (integration), numbered inside the story. The builder produced all 62 ids of PLT-01 and they are identical to the story page (checked).
- Front-end files carry `@hf`. The builder takes HF ids from the slice text (`HF-...`); if none, it writes "none (shell file, no screen)". The CUS front-end slices list HF pages as links in a table, so for those epics put the HF file, states and `UX-<CODE>-<nn>-<state>` ids in the `--data` file (`cards.<ST-id>.hf`) or extend the HF reader. This was not exercised in the pilot (no PLT-01 screen).

## Decisions and known limits (owner to confirm)
- The LLD reserves no test-pack sub-task per story. The builder names one card as the closer (the last card under `tests/`, else the last card). It is listed as an open point in each document. Override with `testpack` in the data file.
- Relative size is a rule of thumb: Small (up to 2 steps, one method), Large (7 or more steps or 4 or more methods), else Medium. Override with `cards.<ST-id>.size`.
- The six prevention rows (branch table, rollback, date rule, identifiers in the path, credential question, late call) are chosen by class name and by words in the steps. Read them once per document; the "not applicable" reasons are short and generic.
- Method bodies without an LLD steps row hold the control sentence and the criterion text, not a designed algorithm. 130 of the 164 PLT-01 classes have no steps row, so their steps are thin. Better LLD steps tables give better pseudo-code; there is no other source.
- Dependencies of a class are the `Class.method` names found in its steps; a class with no steps row has "none (framework only)" even when it plainly calls other classes. Add `{"Class": {"deps": ["A.b"]}}` to the overrides file where this matters.
- The `Class` line is always written so that `check_owasp --pseudo` finds control classes in non-code files (`class X` in a comment). In a `.json` file the comments are `//` (JSON with comments); `/prd` replaces them when it elaborates.
- Comment styles by file: TypeScript/JavaScript JSDoc; `#` for yml, toml, tf, npmrc, ignore files, Dockerfile, txt; `--` for sql; `<!-- -->` for md; `//` for json and Jenkinsfile.
- Pseudo-code files are NOT copied into `source-code/`; only `/prd` does that, one story at a time.
