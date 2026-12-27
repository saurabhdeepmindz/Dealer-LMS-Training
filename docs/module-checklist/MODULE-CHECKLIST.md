# Module checklist

Master list of modules, dependencies and regression releases, generated 27 Dec 2026 by `build_module_checklist.py`. It is read by `trigger_check.py` (skill plan-module-completion v1.3).

## 1. How to read

- Build order: PLT > CUS > CNT > TEN > TNT > STF > RWD > DLR > INT. Customer first; administration back-end APIs are phase 1, administration screens phase 2; the last modules are the later phase.
- State of every module today: Mapped (epics, stories, LLD, sub-tasks, test cases and RTM exist; nothing is built). Dates stay empty until a release gate is passed.
- A dependency row is one pair of modules with hand-overs. Needs is the module built later, Gives the module built earlier; hand-overs of both directions are in its standby file.
- Standby files are plans in `docs/releases/planned/`; no release or sprint number is given until `/prd` makes it.

## 2. Modules

| Code | Module | State | Built | Completion tested | Complete | Open re-tests | Open S1/S2 |
|---|---|---|---|---|---|---|---|
| PLT | Platform | Mapped | - | - | - | none yet (nothing built); 8 dependency rows; MCT file STANDBY-MCT-PLT.md | 0 |
| CUS | Customer journey | Mapped | - | - | - | none yet (nothing built); 5 dependency rows; MCT file STANDBY-MCT-CUS.md | 0 |
| CNT | Content | Mapped | - | - | - | none yet (nothing built); 7 dependency rows; MCT file STANDBY-MCT-CNT.md | 0 |
| TEN | Tenant administration | Mapped | - | - | - | none yet (nothing built); 7 dependency rows; MCT file STANDBY-MCT-TEN.md | 0 |
| TNT | Tenants | Mapped | - | - | - | none yet (nothing built); 5 dependency rows; MCT file STANDBY-MCT-TNT.md | 0 |
| STF | Staff access | Mapped | - | - | - | none yet (nothing built); 7 dependency rows; MCT file STANDBY-MCT-STF.md | 0 |
| RWD | Rewards | Mapped | - | - | - | none yet (nothing built); 6 dependency rows; MCT file STANDBY-MCT-RWD.md | 0 |
| DLR | Dealer dashboard | Mapped | - | - | - | none yet (nothing built); 6 dependency rows; MCT file STANDBY-MCT-DLR.md | 0 |
| INT | Integrations: public API, connectors | Mapped | - | - | - | none yet (nothing built); 7 dependency rows; MCT file STANDBY-MCT-INT.md | 0 |

## 3. Dependencies

| ID | Needs | Gives | Hand-overs | IT journeys | Standby sprint | Status |
|---|---|---|---|---|---|---|
| DEP-01 | CUS | PLT | 15 | none issued | STANDBY-DEP-01-CUS-PLT.md | waiting |
| DEP-02 | CNT | PLT | 12 | none issued | STANDBY-DEP-02-CNT-PLT.md | waiting |
| DEP-03 | CNT | CUS | 7 | IT-CNT01-CUS03-01, IT-CNT03-CUS04-01, IT-CNT03-CUS05-01, IT-CNT04-CUS04-01, IT-CNT04-CUS05-01 | STANDBY-DEP-03-CNT-CUS.md | waiting |
| DEP-04 | TEN | PLT | 5 | none issued | STANDBY-DEP-04-TEN-PLT.md | waiting |
| DEP-05 | TEN | CNT | 4 | none issued | STANDBY-DEP-05-TEN-CNT.md | waiting |
| DEP-06 | TNT | PLT | 8 | none issued | STANDBY-DEP-06-TNT-PLT.md | waiting |
| DEP-07 | TNT | CNT | 1 | none issued | STANDBY-DEP-07-TNT-CNT.md | waiting |
| DEP-08 | TNT | TEN | 7 | IT-TEN01-TNT02-01 | STANDBY-DEP-08-TNT-TEN.md | waiting |
| DEP-09 | STF | PLT | 4 | none issued | STANDBY-DEP-09-STF-PLT.md | waiting |
| DEP-10 | STF | CNT | 4 | none issued | STANDBY-DEP-10-STF-CNT.md | waiting |
| DEP-11 | STF | TEN | 5 | IT-STF01-TEN01-01, IT-TEN01-STF01-01, IT-TEN02-STF01-01, IT-TEN03-STF01-01 | STANDBY-DEP-11-STF-TEN.md | waiting |
| DEP-12 | STF | TNT | 5 | IT-STF01-TNT01-01, IT-TNT01-STF01-01, IT-TNT01-STF01-02, IT-TNT02-STF01-01 | STANDBY-DEP-12-STF-TNT.md | waiting |
| DEP-13 | RWD | PLT | 3 | none issued | STANDBY-DEP-13-RWD-PLT.md | waiting |
| DEP-14 | RWD | CUS | 5 | none issued | STANDBY-DEP-14-RWD-CUS.md | waiting |
| DEP-15 | RWD | TEN | 2 | none issued | STANDBY-DEP-15-RWD-TEN.md | waiting |
| DEP-16 | RWD | STF | 1 | none issued | STANDBY-DEP-16-RWD-STF.md | waiting |
| DEP-17 | DLR | PLT | 3 | none issued | STANDBY-DEP-17-DLR-PLT.md | waiting |
| DEP-18 | DLR | CUS | 3 | none issued | STANDBY-DEP-18-DLR-CUS.md | waiting |
| DEP-19 | DLR | CNT | 2 | none issued | STANDBY-DEP-19-DLR-CNT.md | waiting |
| DEP-20 | DLR | TEN | 3 | none issued | STANDBY-DEP-20-DLR-TEN.md | waiting |
| DEP-21 | DLR | STF | 2 | none issued | STANDBY-DEP-21-DLR-STF.md | waiting |
| DEP-22 | DLR | RWD | 4 | none issued | STANDBY-DEP-22-DLR-RWD.md | waiting |
| DEP-23 | INT | PLT | 10 | none issued | STANDBY-DEP-23-INT-PLT.md | waiting |
| DEP-24 | INT | CUS | 3 | none issued | STANDBY-DEP-24-INT-CUS.md | waiting |
| DEP-25 | INT | CNT | 1 | none issued | STANDBY-DEP-25-INT-CNT.md | waiting |
| DEP-26 | INT | TEN | 1 | none issued | STANDBY-DEP-26-INT-TEN.md | waiting |
| DEP-27 | INT | TNT | 4 | none issued | STANDBY-DEP-27-INT-TNT.md | waiting |
| DEP-28 | INT | STF | 1 | none issued | STANDBY-DEP-28-INT-STF.md | waiting |
| DEP-29 | INT | RWD | 1 | none issued | STANDBY-DEP-29-INT-RWD.md | waiting |

## 4. Regression releases

| ID | After module | Scope | Standby file | Status |
|---|---|---|---|---|
| REG-01 | CUS | Whole suites of PLT: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-01.md | standby |
| REG-02 | CNT | Whole suites of PLT, CUS: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-02.md | standby |
| REG-03 | TEN | Whole suites of PLT, CUS, CNT: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-03.md | standby |
| REG-04 | TNT | Whole suites of PLT, CUS, CNT, TEN: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-04.md | standby |
| REG-05 | STF | Whole suites of PLT, CUS, CNT, TEN, TNT: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-05.md | standby |
| REG-06 | RWD | Whole suites of PLT, CUS, CNT, TEN, TNT, STF: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-06.md | standby |
| REG-07 | DLR | Whole suites of PLT, CUS, CNT, TEN, TNT, STF, RWD: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-07.md | standby |
| REG-08 | INT | Whole suites of PLT, CUS, CNT, TEN, TNT, STF, RWD, DLR: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-REG-08.md | standby |
| FINAL | ALL | Whole system before go-live: all W and IT journeys, security and OWASP suites, staging performance (deferred to step S43, no performance suite yet), go-live defect gate | STANDBY-FINAL.md | standby |

## 5. Hand-over accounting

The integration matrix lists 286 hand-overs (`docs/coverage/INTEGRATION-MATRIX-v0.1.md`). They are grouped here:

| Group | Hand-overs | Where it is planned |
|---|---|---|
| Between two different modules | 126 | the 29 dependency rows above |
| Inside one module (epic to epic) | 39 | the MCT file of that module |
| To an outside system, a library or a function (not a module) | 121 | the MCT file of the module that owns the step |
| Total | 286 | |

| Integration test state (all hand-overs) | Count |
|---|---|
| Named IT id (reused from the matrix) | 46 |
| Gap (no IT id yet) | 122 |
| Later phase or other side not built | 61 |
| Other epic not written | 4 |
| Platform control proved by security tests | 53 |

## 6. Related documents

- Integration matrix: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`; the gap list is in the same folder.
- Workflow journeys: `docs/workflow-tests/WORKFLOW-JOURNEYS-v0.1.md`.
- OWASP web probes: `docs/security-tests/OWASP-WEB-PROBES-v0.1.md`.
- Standby plans: `docs/releases/planned/`.
- Skill: plan-module-completion.
