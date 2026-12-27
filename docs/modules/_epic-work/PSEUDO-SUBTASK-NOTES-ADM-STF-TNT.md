# Pseudo-code and sub-task notes (EPIC-STF-01, EPIC-TNT-02, EPIC-TNT-01; steps S18 pass 2 and S19)

Results (all PASS: pseudo-code check, OWASP check with --require --pseudo, check_subtasks --require-owasp for every story, --require-hf for the front-end stories):
| Epic | Pseudo-code files | Sub-task documents / cards |
|---|---|---|
| EPIC-STF-01 | 101 | 15 / 101 |
| EPIC-TNT-02 | 98 | 13 / 98 |
| EPIC-TNT-01 | 85 | 11 / 85 |

Run: `bash docs/modules/_epic-work/tools/run_pseudo_subtasks_<stf01|tnt02|tnt01>.sh`. Tools per epic: `build_pseudo_<code>.py`, `build_subtasks_<code>.py`, `pseudo_<code>_notes.py` (writes the json), `subtasks_<code>_data.json`. `weak_list.py <pseudo folder>` lists methods still without steps.

## New against the CUS-06/07 builders
- Third HF line form, used by every administration LLD: `High-fidelity screens: **HF-PLT-42 tenants**. States: a; b; c. Stylesheet: ...`. `hf_from_line` now reads it, finds the HF page of any code (PLT, TEN, CNT, CUS) under `docs/HF-Mockups/HighFidelity/*/`, and takes the state key from `data-states` (two-part or three-part entries). Real UX ids, e.g. `UX-PLT-44-suspend-dialog`, `UX-TEN-25-password-expired`.
- Front-end files and cards carry "(phase 2)" through the slice and story titles; no builder change was needed.

## Weak spots and defaults for the owner
- Offboard dialog step 1 and step 2 of HF-PLT-44 share one HF state (`offboard-dialog`): both UX ids are the same; the HF page needs a second state or the LLD one label.
- Notes marked "(suggested)" or "to confirm": password age 90 days (STF), limits snapshot life 60 s and time zone UTC (TNT-02), state cache 30 s and retention 90 days (TNT-01, TBD-TNT01-05), allowed state changes of `TenantTransitions` (Suspended to Offboarded allowed).
- Not drawn in the HF pages, so stand-in text: change-role panel (TBD-STF01-06), mapping drawer own pick list and key entry (TBD-TNT02-04), platform contact name (TBD-TNT02-03).
- Chat transport (`ChatPolicyController`) is TBD-Future (TBD-TNT02-02) and stays behind a signed route with no contract id.
- Shared console components (`ConsoleShell`, `ConfirmDialog` frame) are cited as owned by nobody yet (LLD open point P-2 / L-06), with the local copy named in the LLD.
- Test pack owner and size rules are the CUS-01 defaults (SP-1, SP-2).
