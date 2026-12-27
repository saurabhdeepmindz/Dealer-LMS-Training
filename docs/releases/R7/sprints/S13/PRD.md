# PRD · Sprint S13 · Release R7

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S13 is the first sprint of release R7 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the stage rules of EPIC-CUS-03 on the back end: the platform works out each stage's state, the next step and the unlock order (US-CUS03-002), keeps a skipped tip 'not seen' and completes a stage only when every counted tip is seen (US-CUS03-004), and lists the vehicle models and gives general tips for a model that is not covered (US-CUS03-005, API-PRG-05). The stage service is the real class behind the stand-in `InMemoryStageState` that S10 used for the progress read (API-PRG-02) and the progress save (API-PRG-04); the lesson progress service is the real tip rule that S10 reached through a stand-in. S13 has no screen. S14 (lesson with tips, stage completion) closes R7.

| Item | Value |
|---|---|
| Release | R7 (S13 and S14); S13 is the first sprint |
| Epic | EPIC-CUS-03 Learning: home, stages and lesson tips |
| Stories | US-CUS03-002, US-CUS03-004, US-CUS03-005 (all back end) |
| Cards | 27: US-CUS03-002: 10, US-CUS03-004: 8, US-CUS03-005: 9 |
| Contracts | API-PRG-05 (built here); API-PRG-02 and API-PRG-04 (EPIC-CUS-02, now run on the real stage and tip rules); API-PRG-03 and API-PRG-06 (routes built in S14, the rules here) |
| Screens | none (back end only) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-03/SUBTASKS-US-CUS03-002`, `004` and `005`), shortened to their number (BE-01 is the card ST-CUS03-00x-BE-01 of the story's own table). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour, and the P cases of stories 002 and 004 (HTTP cases of the progress read and save routes of EPIC-CUS-02) are written in the tasks of the API spec cards (see the DECISIONS-LOG).{/blue}


### US-CUS03-002 - Platform works out each stage's state, the next step and the unlock order

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-002-01 | AC-CUS-05-03 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-002-J01 | TC-CUS03-002-P01 | BE-01 |
| AC-US-CUS03-002-02 | AC-CUS-05-04 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-002-J02 | TC-CUS03-002-P02 | BE-01 |
| AC-US-CUS03-002-03 | AC-CUS-05-05 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-002-J03 | TC-CUS03-002-P03 | BE-01 |
| AC-US-CUS03-002-04 | AC-CUS-05-06 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-002-J04 | TC-CUS03-002-P04 | BE-01 |
| AC-US-CUS03-002-05 | AC-CUS-05-07 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-002-J05 | TC-CUS03-002-P05 | BE-01 |
| AC-US-CUS03-002-06 | AC-CUS-05-12 | Given a customer with no progress, when the progress is read, then only the first stage is open and the next step is 'Start' followed by the first lesson's name taken from the tenant data. | TC-CUS03-002-J06 | TC-CUS03-002-P06 | BE-01 |
| AC-US-CUS03-002-07 | AC-CUS-05-14 | Given every stage is done and the quiz is passed, when the progress is read, then every stage is done and the next step is the certificate. | TC-CUS03-002-J07 | TC-CUS03-002-P07 | BE-01 |
| AC-US-CUS03-002-08 | AC-CUS-05-15 | Given all stages are done, when the next step is read, then it is the certificate, and 'take the quiz again' is offered as a second action (retakes unlimited by default, K-D21). | TC-CUS03-002-J08 | TC-CUS03-002-P08 | BE-01 |
| AC-US-CUS03-002-09 | AC-CUS-05-16 | Given a finished stage, when it is opened for review, then its progress does not change. | TC-CUS03-002-J09 | TC-CUS03-002-P09 | BE-01 |
| AC-US-CUS03-002-10 | AC-CUS-03-X-19 | Given a customer's progress, when it is saved from one device, then it is shown the same on another device (API-PRG-04 (US-CUS02-005), API-PRG-02 (US-CUS02-004)). | TC-CUS03-002-J10 | TC-CUS03-002-P10 | BE-01 |
| AC-US-CUS03-002-11 | AC-CUS-03-X-20 | Given a lesson changes (a tip is seen or skipped), when it is saved, then the stage status and percent are recalculated on the server, not typed in content. | TC-CUS03-002-J11 | TC-CUS03-002-P11 | BE-01 |
| AC-US-CUS03-002-12 | AC-CUS-08-13 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. | TC-CUS03-002-J12 | TC-CUS03-002-P12 | BE-01 |
| AC-US-CUS03-002-13 | AC-SEC-CUS-05-03 | Given a stage that is locked for this customer, when the customer's app calls the stage or its lessons directly on the API, then the server refuses it, because the lock is not only a screen rule. | TC-CUS03-002-S01 (security) | - | BE-02 |
| AC-US-CUS03-002-14 | AC-SEC-CUS-05-05 | Given the progress response, when it is read, then it carries no mobile number and no other personal field, and the response tells browsers and proxies not to store it. | TC-CUS03-002-S02 (security) | - | BE-01 |
| AC-US-CUS03-002-15 | AC-SEC-CUS-05-06 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-002-S03 (security) | - | BE-02 |
| AC-US-CUS03-002-16 | AC-SEC-CUS-05-07 | Given a customer idle for 90 seconds, when the 20-second notice passes, then the session ends and the next request is refused.  | TC-CUS03-002-S04 (security) | - | BE-01 |

Contract check: none of its own (API-PRG-03 and API-PRG-06 are served by the routes of S14; the P cases run on API-PRG-02 and API-PRG-04, see the DECISIONS-LOG).


### US-CUS03-004 - Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-004-01 | AC-CUS-06-05 | Given a tip, when it is saved as seen (API-PRG-04 (US-CUS02-005)), then the tip is stored as seen and the stage is recalculated. | TC-CUS03-004-J01 | TC-CUS03-004-P01 | BE-01 |
| AC-US-CUS03-004-02 | AC-CUS-06-06 | Given a tip, when it is saved as skipped, then it is stored as skipped and the stage stays open. | TC-CUS03-004-J02 | TC-CUS03-004-P02 | BE-01 |
| AC-US-CUS03-004-03 | AC-CUS-06-07 | Given a skipped tip, when the customer has not gone back to it, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-004-J03 | TC-CUS03-004-P03 | BE-01 |
| AC-US-CUS03-004-04 | AC-CUS-06-15 | Given the customer finishes the last tip with every tip seen, when it is saved, then the module is marked complete for this customer. | TC-CUS03-004-J04 | TC-CUS03-004-P04 | BE-01 |
| AC-US-CUS03-004-05 | AC-CUS-06-24 | Given the customer chose Not now on the skipped-tips notice, when the stage is read, then it stays open and not done. | TC-CUS03-004-J05 | TC-CUS03-004-P05 | BE-01 |
| AC-US-CUS03-004-06 | AC-CUS-06-25 | Given the customer goes back to a skipped tip and taps Continue, when it is saved, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-004-J06 | TC-CUS03-004-P06 | BE-01 |
| AC-US-CUS03-004-07 | AC-CUS-06-26 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-004-J07 | TC-CUS03-004-P07 | BE-01 |
| AC-US-CUS03-004-08 | AC-CUS-07-07 | Given a tip on the Education lesson, when it is saved as seen it counts, and when it is saved as skipped it is offered again before the stage is finished. | TC-CUS03-004-J08 | TC-CUS03-004-P08 | BE-01 |
| AC-US-CUS03-004-09 | AC-CUS-08-11 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. | TC-CUS03-004-J09 | TC-CUS03-004-P09 | BE-01 |
| AC-US-CUS03-004-10 | AC-CUS-03-X-02 | Given the Awareness stage, when the tips are read, then the Safety Tips module is complete for a customer only when all its tips are seen; a skipped tip does not count as seen. | TC-CUS03-004-J10 | TC-CUS03-004-P10 | BE-01 |
| AC-US-CUS03-004-11 | AC-SEC-CUS-06-03 | Given a progress save with a wrong state or a tip number outside the lesson (API-PRG-04 (US-CUS02-005)), when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | TC-CUS03-004-S01 (security) | - | BE-03 |
| AC-US-CUS03-004-12 | AC-SEC-CUS-06-05 | Given a progress save sent twice (double tap or retry), when the second arrives, then it has no second effect and the customer moves one tip only. | TC-CUS03-004-S02 (security) | - | BE-01 |
| AC-US-CUS03-004-13 | AC-SEC-CUS-06-06 | Given a tip already seen, when a save tries to change it to an invalid state, then it is refused and the state is unchanged. | TC-CUS03-004-S03 (security) | - | BE-01 |
| AC-US-CUS03-004-14 | AC-SEC-CUS-06-08 | Given repeated progress saves beyond the stated rate from one customer, when the limit is passed, then they are limited with the standard error. | TC-CUS03-004-S04 (security) | - | BE-07 |

Contract check: none of its own (API-PRG-04 is owned by US-CUS02-005; the P cases run on its route with the real tip rules).


### US-CUS03-005 - Platform lists the vehicle models and gives general tips for a model not covered

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-005-01 | AC-CUS-07-02 | Given the tenant has a vehicle model for this customer, when the lesson is read, then that model is selected; in phase 1 the tenant has none and the customer chooses. | TC-CUS03-005-J01 | TC-CUS03-005-P01 | BE-01, BE-05 |
| AC-US-CUS03-005-02 | AC-CUS-07-03 | Given no model is known for this customer, when CUS-07 opens, then the model chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-005-J02 | TC-CUS03-005-P02 | BE-01, BE-05 |
| AC-US-CUS03-005-03 | AC-CUS-07-10 | Given the customer's model is not one of the models the tenant covers, when CUS-07 opens, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown.  | TC-CUS03-005-J03 | TC-CUS03-005-P03 | BE-01, BE-05 |
| AC-US-CUS03-005-04 | AC-CUS-07-11 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-005-J04 | TC-CUS03-005-P04 | BE-01, BE-05 |
| AC-US-CUS03-005-05 | AC-CUS-07-12 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-005-J05 | TC-CUS03-005-P05 | BE-01, BE-05 |
| AC-US-CUS03-005-06 | AC-CUS-03-X-06 | Content rule (vehicle): Given the tenant supplies vehicle data and pictures for six models, when the vehicle module is loaded, then each model has a picture, points and a note for each point. | TC-CUS03-005-J06 | TC-CUS03-005-P06 | BE-01, BE-05 |
| AC-US-CUS03-005-07 | AC-SEC-CUS-07-01 | Given a model identifier that is not in the tenant's list, when it is sent with a save or a picker choice, then the server refuses it with the standard error and nothing is saved. | TC-CUS03-005-S01 (security) | - | BE-05 |
| AC-US-CUS03-005-08 | AC-SEC-CUS-07-02 | Given the vehicle model of a customer, when the response or a log line is produced, then it holds the model only and no other personal field. | TC-CUS03-005-S02 (security) | - | BE-04 |
| AC-US-CUS03-005-09 | AC-SEC-CUS-07-03 | Given the vehicle-model list is requested with a page size or filter that is not allowed (API-PRG-05), when it is sent, then it is refused. | TC-CUS03-005-S03 (security) | - | BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-05 | TC-CUS03-005-C05 | BE-01 |

Contract check: API-PRG-05 by TC-CUS03-005-C05 on card ST-CUS03-005-BE-01.


## 3. Architecture

The designs are in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (slices 2, 4 and 5; the stage and tip life are in section 4.2). The sub-task documents are `SUBTASKS-US-CUS03-002-v0.1.md`, `-004-` and `-005-`. Contract: API-PRG-05 of `docs/openapi`.

Pseudo-code copied into the source folder by this `/prd` run (`copy_pseudo.py --target source-code --only backend/`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 72 back-end pseudo-code files of EPIC-CUS-03; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS03-002 | 10 | none | none |
| US-CUS03-004 | 8 | none | none |
| US-CUS03-005 | 9 | none | none |
| Total | 27 files for 27 cards | none (the repository folders get their `database.ts`, `in-memory.fakes.ts` and `index.ts` in their own tasks, rule B5) | none |

Flow of the stories, in one line each: a progress read (API-PRG-02) asks the stage service, which reads the tenant's visible stages through the programme source port, counts the tips each customer has seen (a skipped tip never counts), marks a stage done only when every counted tip of every counted lesson is seen, opens a stage only when the one before it is done (or all, when the tenant turned the order off) and names the next step, answering stage ids and states only; a stage that is locked is refused on a direct call with a 403 that does not say whether the stage exists, and a failed setting or permission lookup refuses and never shows a stage as open; a progress save (API-PRG-04) runs the tip rules inside its transaction: the state and tip number are checked (422 naming the field), a seen tip stays seen, a skipped tip may become seen, a repeated save has no second effect, and the stage state is recalculated on the server; the vehicle model list (API-PRG-05) gives the tenant's models, covered first, with a page size and search that are limited, and an unknown model id is refused while a customer with no model or an uncovered model gets general tips.

Design of the code (as in S09 to S12): thin controllers, services, policies and ports in `libs/learning`, with in-memory stand-ins for every system that belongs to another epic (the published programme, the tenant settings, the vehicle models of EPIC-CNT-03, the lesson reader). The learning library may not import the core or security libraries (rule of `lint:structure`), so the platform classes it needs (`FailClosedRunner`, `StatusTransitionPolicy`) are used through the small shapes they satisfy, as S12 did.

## 4. Out of scope

- Every other story of the release plan, in particular the lesson with tips, pictures and clips (US-CUS03-003, S14), the stage completion (US-CUS03-006, S14), the home screen and the tip screens (US-CUS03-008 to 012, S15 and S16), and the epics whose classes the ports stand in for (EPIC-CNT-01 published content, EPIC-CNT-03 vehicle models, EPIC-TEN-01 tenant settings).
- The routes API-PRG-03 and API-PRG-06 (S14); S13 builds the rules behind them.
- The chat: a separate code base.
- Wiring: the Nest module that binds the controllers, the real database (the two migrations are written and tested with a recording runner, not run), and the permission name a customer session carries for the vehicle model list (a suggestion, see the DECISIONS-LOG).
- Real outside systems: no real database, cache, key service or browser. Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-03 (story number 000) | none exist | none needed |
| Platform back-end classes: RouteGuard, RateLimitGuard, StrictValidationPipe, SortFilterWhitelist, RequestLimitsPolicy, FailClosedRunner, StatusTransitionPolicy, IdempotencyInterceptor, TransactionHelper, TenantContext, ResponseMapper, NoStoreInterceptor, StandardErrorFilter, MaskedLogger, LogMasker, AuditWriter, BaseModel, TenantPolicyBuilder, BaseException | built (S01 to S05) | reused as built |
| Earlier cards of EPIC-CUS-03 and EPIC-CUS-02: ProgrammeSourcePort and ProgrammeSettingsPort (S12), the progress read and save (S10: ProgressService, ProgressSaveService, ProgressRepository, StageStatePort, LessonReaderPort, LaterWinsPolicy, the two controllers) | built (S10, S12) | called as built; S13 gives the real class behind StageStatePort and the tip rules |
| Cards across the stories: TipStateRepository (004-BE-04) for StageProgressService (002-BE-01); StageProgressService for LessonProgressService (004-BE-01); StageStateRepository (002-BE-06) for StageUnlockPolicy (002-BE-02) | same sprint | built first, see the order of TASKS.md |
| Published programme (EPIC-CNT-01), tenant settings (EPIC-TEN-01), vehicle models (EPIC-CNT-03), lessons (EPIC-CNT-01) | TBD-Future (not built) | ports with in-memory stand-ins |
| Real database, cache, key service, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2814 backend tests of S01 to S12 (378 files), the 1 e2e test and the 852 front-end tests (77 files) must stay green (baseline of S13, Task 0); 162 of them are `S` tests (147 back end, 15 front end). Sources: `docs/releases/R6/sprints/S12/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S11 (R1 to R6), back end | the platform security classes, the staff and tenant stories, the customer stories of EPIC-CUS-01, EPIC-CUS-02 (back end) and EPIC-CUS-07 | 359 | 2695 (140 `S`) | `source-code/backend`, `npm test` |
| S12 (R6), back end | US-CUS03-001, US-CUS03-007 | 19 new files (the two empty files now hold tests) | 119 (7 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, S12, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-007 to 011 | 77 | 852 (15 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **378 + 77** | **2814 + 852** (+1 e2e) | |

The release plan's "514 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. Three files copied by `/prd` (`tests/api/stage-lock.api.spec.ts`, `tests/api/progress-rules.api.spec.ts` and `tests/api/vehicle-model.api.spec.ts`) are the pseudo-code of three test cards and hold no test yet, so the runner reports "No test suite found" for them at the baseline; Tasks 25 to 27 fill them. Note from S09 to S12: a whole-tree scan spec failed once because of a test string that looked like an address with a password, and one older chance-based test failed in two full runs of S12 (it was made deterministic after the close); every test string of S13 is written so that it does not look like an address with a password, and the full back-end suite is run twice at the close with the log of any failure kept.

## 7. Test results folders

`docs/releases/R7/sprints/S13/test-results/` with `jest/` (the Vitest results: a red and a green run for each task), `security/` (the gate note of every task and the run of the 11 `S` tests) and `regression/` (baseline and closing). The release gate of R7 belongs to S14. There is no `e2e/` folder (no browser, no screen in this sprint).

## 8. Tasks

See `TASKS.md` in this folder: 29 tasks (Task 0 baseline, 27 card tasks, closing regression and close).
