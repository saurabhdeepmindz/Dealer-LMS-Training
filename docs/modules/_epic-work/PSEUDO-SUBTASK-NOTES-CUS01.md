# Pseudo-code and sub-task notes (from the EPIC-CUS-01 pilot, steps S18 pass 2 and S19)

Pilot result: 127 pseudo-code files (125 TypeScript, 1 document, 1 infrastructure file; one per LLD file-table row, no file copied into `source-code/`), 11 sub-task documents (`.md` and `.html`), 127 cards. `check_pseudo.py` PASS (125 files), `check_owasp.py --require --pseudo` PASS (39 rows, 37 controls, 2 N/A), `check_subtasks.py --require-owasp` PASS for all 11 stories (`--require-hf` for the 4 front-end stories). No skill was edited; no script was copied or changed.

## Files (all in `docs/modules/_epic-work/tools/`)
| File | Use |
|---|---|
| `build_pseudo_cus01.py` | Generic builder of the pseudo-code. Parameters: `--root --lld --stories --out [--platform-lld] [--notes]`. Also the parser library for the sub-task builder. |
| `build_subtasks_cus01.py` | Generic builder of the sub-task documents. Parameters: `--root --lld --stories [--stories-html] --pseudo --out --platform-lld [--data] [--only] [--date] [--render]`. Imports the first file. |
| `pseudo_cus01_notes.py` (writes `.json`) | Text for the 61 classes whose methods the LLD steps tables do not describe. |
| `subtasks_cus01_data.json` | Per-card overrides (empty `{}` in the pilot: nothing had to be forced). |
| `run_pseudo_subtasks_cus01.sh` | Builds and runs every check; prints one RESULT per check. Copy and change the 8 variables at the top. |

## What the builders read (so the LLD must keep this shape)
- Slice heading `### Slice N: <title> (US-xxx)`; file table `| Sub-task | File | Class: methods | Criteria | Contract | Action |`; steps table `| Method | Steps | Depends on |`; HF tables `| HF screen | States drawn | Link |` and `| HF block | Component | File |`; section 7a rows; section 5 data table; section 11 open points; register tables in section 3.
- Steps are split at `1 ... 2 ... 3` (numbers in order, after a full stop). A key `Class.a / b` serves both methods.
- A word in the "methods" column that names data (`fields values names strings define`) or a bracket text `(...)` is not made a method.
- The story page test plan (`--stories-html`) gives the test ids; without it the ids are made by the rule J/P (back end), J/E (front end), P/E (integration), S for security, numbered in order.

## Exact steps for another epic
1. Copy the four tool files, rename the suffix to the epic (`cus02`, `plt01` ...), change the variables of the run script.
2. Run the pseudo builder first with no notes file. Run the two checks. They normally pass at once (CUS-01 passed on the first run).
3. Look for weak text: `grep -rl "follow the LLD slice" <pseudo folder>`. Each hit is a method without a steps row; add its class to a notes script (see `pseudo_cus01_notes.py`: `cls(name, plain, todo, method=(plain, [steps]))`). Take every line from the stories and contracts; mark a suggestion `(suggested)`.
4. Run the sub-task builder (`--render` writes the html). Run `check_subtasks.py` per story with `--require-owasp`, and `--require-hf` for a front-end story.
5. Read two documents (one back end, one front end) before reporting: the cards, the work order and section 3.
6. Do not add `@fix` or edit the LLD. If the LLD is wrong (class missing in a slice, a control with no sub-task), report it; the LLD is the owner of the ids.

## Choices made in the pilot (owner to confirm)
- The LLD reserves one id per file, so the test pack has no card. The first controller card (back end) or the page card (front end) also owns the test pack (open point SP-2 in every document).
- A plain (non-security) criterion is made to pass by the API card and the main service card, or by the page card. This is a default, not a design (SP-1). Security criteria go to the cards of section 7a and of the "Criteria" column.
- Prevention rows (branch table, rollback, date rule, identifiers in the path, credential question, late call) are written only where a rule finds the case in the steps text or the class name; the other cards carry one row "Prevention checks: not applicable (reasons)". The rules are in `card()` and are cheap to change.
- UX ids are `UX-<screen code>-<state>` (for example `UX-CUS-04-code-expired`), the state being the anchor of the HF link, `main` when there is none. The stories carry no UX ids yet.
- Size: Large for 6 or more steps, 8 or more dependencies, or a control with 5 or more steps; Medium for 3 or more steps or dependencies, 3 or more methods, or a control; else Small. Override per card in the data file.
- Migrations, repositories and others are TypeScript files as the LLD says (not `.sql`); the document and infrastructure rows carry the same header as a comment (`<!-- -->` and `#`).

## Difficulties
- Methods named in brackets or as data words made invalid code at first; fixed by the rule above.
- Control classes on the front end are functions, so the `@owasp` check (which looks for `class <Name>`) finds them only through the `@class <Name>` line of the class block: keep it.
- The story pages carry unclosed `{blue}` marks; the builder closes them in table cells.
- Gaps for the owner: the stories have no TBD texts (only ids), so section 8 of a document names the ids and the LLD points only; `FieldCipher` and `PublicRoutes.tenantFrom` are still points P-2 and P-7 of the LLD.
