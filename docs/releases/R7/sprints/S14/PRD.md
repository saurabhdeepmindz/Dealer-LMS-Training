# PRD · Sprint S14 · Release R7

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S14 is the second and last sprint of release R7 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the last two back-end stories of EPIC-CUS-03: the platform serves a lesson with its tips, pictures and clips in the customer's language (US-CUS03-003, API-PRG-03), and it tells what a finished stage means and opens the next one (US-CUS03-006, API-PRG-06). The lesson open uses the stage lock, the tip states and the vehicle model rules built in S13; the stage completion uses the stage rules of S13. S13 left the two routes API-PRG-03 and API-PRG-06 for this sprint; the stage and tip rules reached the customer in S13 through the progress read and save routes of EPIC-CUS-02. S14 has no screen. It closes R7, so its last task runs the release gate of R7 and writes sections 4 and 5 of `docs/releases/R7/RELEASE.md`; the go / no-go result is written as 'proposed: go, owner decides'.

| Item | Value |
|---|---|
| Release | R7 (S13 and S14); S14 is the second sprint and closes the release |
| Epic | EPIC-CUS-03 Learning: home, stages and lesson tips |
| Stories | US-CUS03-003, US-CUS03-006 (both back end) |
| Cards | 26: US-CUS03-003: 17, US-CUS03-006: 9 |
| Contracts | API-PRG-03 and API-PRG-06 (built here); API-PRG-02, API-PRG-04 and API-PRG-05 (built earlier, called as built) |
| Screens | none (back end only) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-03/SUBTASKS-US-CUS03-003` and `006`), shortened to their number (BE-01 is the card ST-CUS03-00x-BE-01 of the story's own table). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour, and the P cases of both stories are written in the tasks of the two controller cards (see the DECISIONS-LOG).{/blue}


### US-CUS03-003 - Platform serves a lesson with its tips, pictures and clips in the customer's language

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-003-01 | AC-CUS-06-10 | Given a tip whose picture was made by AI, when it is shown, then the picture carries the label 'AI-generated picture'. | TC-CUS03-003-J01 | TC-CUS03-003-P01 | BE-01, BE-05 |
| AC-US-CUS03-003-02 | AC-CUS-06-11 | Given a tip whose picture was not made by AI, when it is shown, then no 'AI-generated picture' label is shown. | TC-CUS03-003-J02 | TC-CUS03-003-P02 | BE-01, BE-05 |
| AC-US-CUS03-003-03 | AC-CUS-06-12 | Given every picture, when it is shown, then it has alternative text from the content version. | TC-CUS03-003-J03 | TC-CUS03-003-P03 | BE-01, BE-05 |
| AC-US-CUS03-003-04 | AC-CUS-06-16 | Given a tip has text, when the customer has the tenant's inspection guide messages, then the tips shown are those of the tenant's own inspection guide and safety messages (for the first tenant: brakes, tyres, lamps and horn, mirrors, chain). | TC-CUS03-003-J04 | TC-CUS03-003-P04 | BE-01, BE-05 |
| AC-US-CUS03-003-05 | AC-CUS-06-18 | Given a tip that has no Hindi text, when the customer's language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked. {blue}{/blue} | TC-CUS03-003-J05 | TC-CUS03-003-P05 | BE-01, BE-05 |
| AC-US-CUS03-003-06 | AC-CUS-06-21 | Given a tip has a clip that is not available, when the tip opens, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-003-J06 | TC-CUS03-003-P06 | BE-01, BE-05 |
| AC-US-CUS03-003-07 | AC-CUS-07-09 | Given the tips of this lesson, when they are shown in the MVP, then they are text and pictures only. | TC-CUS03-003-J07 | TC-CUS03-003-P07 | BE-01, BE-05 |
| AC-US-CUS03-003-08 | AC-CUS-03-X-01 | Given a tenant's programme, when the content owner loads the Awareness tips, then every tip has a picture, a heading and short text in each language the tenant has switched on, and videos are not part of the MVP. | TC-CUS03-003-J08 | TC-CUS03-003-P08 | BE-01, BE-05 |
| AC-US-CUS03-003-09 | AC-CUS-03-X-03 | Content rule (helmet tips): Given the tenant's Awareness stage, when the helmet module is loaded, then it offers myth-or-fact items, a fit and strap check guide, and a spot-the-ISI-mark item, each as text and pictures. | TC-CUS03-003-J09 | TC-CUS03-003-P09 | BE-01, BE-05 |
| {blue}AC-US-CUS03-003-10{/blue} | AC-CUS-03-X-04 | {blue}Content rule (helmet tips): Given a myth-or-fact or ISI-mark item, when the customer chooses, then the item gives instant feedback and a short explanation. {blue}{/blue} | TC-CUS03-003-J10 | TC-CUS03-003-P10 | BE-01, BE-05 |
| {blue}AC-US-CUS03-003-11{/blue} | AC-CUS-03-X-05 | {blue}Content rule (helmet tips): Given the customer has seen or answered every helmet item, when the last is done, then the module is marked complete. {blue}{/blue} | TC-CUS03-003-J11 | TC-CUS03-003-P11 | BE-01, BE-05 |
| AC-US-CUS03-003-12 | AC-CUS-03-X-07 | Content rule (family story): Given the family story module, when the customer reads it, then each scene shows a picture and text and two or three choice buttons, and each choice leads to a result text. | TC-CUS03-003-J12 | TC-CUS03-003-P12 | BE-01, BE-05 |
| AC-US-CUS03-003-13 | AC-CUS-03-X-08 | Content rule (family story): Given the customer makes a choice in the family story, when it is saved, then only the module progress is kept; no information about any child or any choice is collected or kept. | TC-CUS03-003-J13 | TC-CUS03-003-P13 | BE-01, BE-05 |
| AC-US-CUS03-003-14 | AC-CUS-03-X-09 | Content rule (family story): Given the tenant supplies a child-helmet offer, when the story ends, then the offer is shown as a reward link; when the tenant supplies none, then no link is shown. | TC-CUS03-003-J14 | TC-CUS03-003-P14 | BE-01, BE-05 |
| AC-US-CUS03-003-15 | AC-CUS-03-X-10 | Content rule (family story): Given the MVP, when the family story is shown, then it is text and pictures inside the Education stage; other formats are a later feature. | TC-CUS03-003-J15 | TC-CUS03-003-P15 | BE-01, BE-05 |
| AC-US-CUS03-003-16 | AC-SEC-CUS-06-01 | Given a customer who has not unlocked this stage, when they request the lesson by its identifier (API-PRG-03), then the server refuses it and returns no tip content. | TC-CUS03-003-S01 (security) | - | BE-05 |
| AC-US-CUS03-003-17 | AC-SEC-CUS-06-02 | Given a lesson identifier that belongs to another tenant, when a signed-in customer requests it, then the server returns not found and the content is not returned. | TC-CUS03-003-S02 (security) | - | BE-05 |
| AC-US-CUS03-003-18 | AC-SEC-CUS-06-07 | Given a picture or clip address, when it is used after its time limit, then the file is not served; and when a stored file's checksum has changed, then the file is refused. | TC-CUS03-003-S03 (security) | - | BE-07 |
| AC-US-CUS03-003-19 | AC-SEC-CUS-07-05 | Given a locked stage, when the Education lesson is requested directly, then it is refused. | TC-CUS03-003-S04 (security) | - | BE-05 |
| AC-US-CUS03-003-20 | AC-SEC-CUS-03-X-04 | Given a customer's progress and a vehicle model, when the tenant retention rule is set (Q-009), then no new personal data field is added by this epic: only the stage and lesson state, the vehicle model and the language are kept. | TC-CUS03-003-S05 (security) | - | BE-06 |
| AC-US-CUS03-003-21 | AC-SEC-CUS-03-X-05 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-003-S06 (security) | - | BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-003-C03 | BE-01 |

Contract check: API-PRG-03 by TC-CUS03-003-C03 on card ST-CUS03-003-BE-01.

### US-CUS03-006 - Platform tells what a finished stage means and opens the next one

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-006-01 | AC-CUS-08-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. | TC-CUS03-006-J01 | TC-CUS03-006-P01 | BE-01, BE-04 |
| AC-US-CUS03-006-02 | AC-CUS-08-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. | TC-CUS03-006-J02 | TC-CUS03-006-P02 | BE-01, BE-04 |
| AC-US-CUS03-006-03 | AC-CUS-08-04 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. | TC-CUS03-006-J03 | TC-CUS03-006-P03 | BE-01, BE-04 |
| AC-US-CUS03-006-04 | AC-CUS-08-05 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. | TC-CUS03-006-J04 | TC-CUS03-006-P04 | BE-01, BE-04 |
| AC-US-CUS03-006-05 | AC-CUS-08-07 | Given a stage is complete, when the dealer and tenant reports are built, then the completion is available to them (FR-042 later); reward tiers are not part of the MVP (FR-033). | TC-CUS03-006-J05 | TC-CUS03-006-P05 | BE-01, BE-04 |
| AC-US-CUS03-006-06 | AC-CUS-08-08 | Given the MVP, when CUS-08 shows, then no points or badges are shown. | TC-CUS03-006-J06 | TC-CUS03-006-P06 | BE-01, BE-04 |
| AC-US-CUS03-006-07 | AC-CUS-08-12 | Given Education is complete, when the completion is read, then Awareness and Education are done, Assessment is open and the next step leads to the quiz. | TC-CUS03-006-J07 | TC-CUS03-006-P07 | BE-01, BE-04 |
| {blue}AC-US-CUS03-006-08{/blue} | AC-CUS-08-14 | {blue}Given the Assessment stage is finished, when the completion is read, then the next step is the quiz result (score, pass mark) and the three stages show done.{/blue} | TC-CUS03-006-J08 | TC-CUS03-006-P08 | BE-01, BE-04 |
| AC-US-CUS03-006-09 | AC-CUS-08-15 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). | TC-CUS03-006-J09 | TC-CUS03-006-P09 | BE-01, BE-04 |
| AC-US-CUS03-006-10 | AC-CUS-03-X-21 | Given a customer's progress, when the dealer and tenant report data is read, then stage completion per customer is available (FR-042). | TC-CUS03-006-J10 | TC-CUS03-006-P10 | BE-01, BE-04 |
| AC-US-CUS03-006-11 | AC-SEC-CUS-08-01 | Given a stage-complete request for a stage the customer has not completed (API-PRG-06), when it is sent, then the server returns no completion and no next stage is opened. | TC-CUS03-006-S01 (security) | - | BE-04 |
| AC-US-CUS03-006-12 | AC-SEC-CUS-08-02 | Given a stage-complete request for another customer's progress or another tenant's stage, when it is sent, then nothing is returned. | TC-CUS03-006-S02 (security) | - | BE-01 |
| AC-US-CUS03-006-13 | AC-SEC-CUS-08-03 | Given a stage becomes complete and the next stage opens, when a database step fails, then neither the completion nor the unlock is saved and the customer receives the standard error. | TC-CUS03-006-S03 (security) | - | BE-04 |
| AC-US-CUS03-006-14 | AC-SEC-CUS-08-04 | Given a stage is completed, when the completion is saved, then an entry with who, what, when and result is written to the audit log. | TC-CUS03-006-S04 (security) | - | BE-04 |
| AC-US-CUS03-006-15 | AC-SEC-CUS-08-05 | Given the customer's name on the guide message, when it is logged or sent in a response, then it appears only where the screen needs it and is masked in logs. | TC-CUS03-006-S05 (security) | - | BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-06 | TC-CUS03-006-C06 | BE-01 |

Contract check: API-PRG-06 by TC-CUS03-006-C06 on card ST-CUS03-006-BE-01.


## 3. Architecture

The designs are in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (slices 3 and 6; the stage and tip life are in section 4.2). The sub-task documents are `SUBTASKS-US-CUS03-003-v0.1.md` and `-006-`. Contracts: API-PRG-03 and API-PRG-06 of `docs/openapi`.

Pseudo-code copied into the source folder by this `/prd` run (`copy_pseudo.py --target source-code --only backend/`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 72 back-end pseudo-code files of EPIC-CUS-03; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS03-003 | 17 | none | none |
| US-CUS03-006 | 9 | none | none |
| Total | 26 files for 26 cards | none | none |

Flow of the stories, in one line each: a lesson open (API-PRG-03) finds the lesson inside the tenant of the session (a lesson of another tenant, or one that is not published, answers the same 404), asks the stage lock whether the stage is open (a locked stage is refused with the standard 403 and no tip is read), reads the published lesson in the customer's language (a tip without text in that language is shown in the tenant's default language, a picture keeps its alternative text and the 'AI-generated picture' flag, every picture address is signed and short-lived and a file whose checksum changed is refused), checks the vehicle model when one is sent (a model not in the list is refused 422, no model or a model not covered gives general tips that count towards the stage), adds the tip states of the customer and answers only the fields of the contract, with a no-store header; a clip that is not available is answered with the text to be read aloud; a stage completion read (API-PRG-06) counts the tips seen (a skipped tip is not counted), refuses with 409 a stage that is not complete, answers the three stage states and the next step (the next stage, the quiz, the quiz result or the certificate), and a completion that is saved opens the next stage in the same transaction as the completion and writes one audit entry.

Design of the code (as in S09 to S13): thin controllers, services, policies and ports in `libs/learning` and `libs/content`, with in-memory stand-ins for every system that belongs to another epic (the published lessons and the signed file addresses of EPIC-CNT-01, the quiz result of EPIC-CUS-06). The platform classes it needs (`ChecksumGuard`, `FileStore`, `LogMasker`, `StatusTransitionPolicy`, `TransactionHelper`, `AuditWriter`) are used through the small shapes they satisfy where the layer rule of `lint:structure` forbids the import (the learning library may not import the core or security libraries).

## 4. Out of scope

- Every other story of the release plan, in particular the home screen and the tip screens (US-CUS03-008 to 012, S15 and S16), and the epics whose classes the ports stand in for (EPIC-CNT-01 published lessons and files, EPIC-CUS-06 quiz result).
- The chat: a separate code base.
- Wiring: the Nest module that binds the controllers, the real database, and the permission names a customer session carries for the two routes (suggestions, see the DECISIONS-LOG).
- Real outside systems: no real database, cache, key service, file store or browser. Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-03 (story number 000) | none exist | none needed |
| Platform back-end classes: RouteGuard, RateLimitGuard, StrictValidationPipe, ResponseMapper, StatusTransitionPolicy, FailClosedRunner, TransactionHelper, TenantContext, NoStoreInterceptor, StandardErrorFilter, MaskedLogger, LogMasker, AuditWriter, ChecksumGuard, FileStore, BaseModel, BaseException | built (S01 to S05) | reused as built |
| Earlier cards of EPIC-CUS-03 (S12, S13): ProgrammeSourcePort, ProgrammeSettingsPort, ContentProgrammeSource, StageProgressService, StageUnlockPolicy, StageStateRepository, TipStateRepository, VehicleModelCatalogue, LessonProgressService, LessonReaderPort | built | called as built; S14 gives the real class behind LessonReaderPort (ContentLessonReader) |
| Cards across the stories: StageUnlockPolicy and TipStateRepository for LessonOpenService; StageProgressService, StageUnlockPolicy and StageStateRepository for StageCompletionService | built in S13 | called as built |
| Published lessons and files (EPIC-CNT-01), quiz result (EPIC-CUS-06) | TBD-Future (not built) | ports with in-memory stand-ins |
| Real database, cache, key service, file store, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 3079 backend tests of S01 to S13 (407 files), the 1 e2e test and the 852 front-end tests (77 files) must stay green (baseline of S14, Task 0); 173 of them are `S` tests (158 back end, 15 front end). Sources: `docs/releases/R7/sprints/S13/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S12 (R1 to R6), back end | the platform security classes, the staff and tenant stories, the customer stories of EPIC-CUS-01, EPIC-CUS-02 (back end), EPIC-CUS-07 and the first stories of EPIC-CUS-03 | 378 | 2814 (147 `S`) | `source-code/backend`, `npm test` |
| S13 (R7), back end | US-CUS03-002, US-CUS03-004, US-CUS03-005 | 29 new files (the three empty files now hold tests) | 265 (11 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, S12, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-007 to 011 | 77 | 852 (15 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **407 + 77** | **3079 + 852** (+1 e2e) | |

The release plan's "582 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. The 63 new test case ids of S14 are 25 J, 25 P, 11 S and 2 C. Two files copied by `/prd` (`tests/api/lesson-open.api.spec.ts` and `tests/api/stage-completion.api.spec.ts`) are the pseudo-code of two test cards and hold no test yet, so the runner reports "No test suite found" for them at the baseline; Tasks 25 and 26 fill them. Note from S09 to S13: a whole-tree scan spec failed once because of a test string that looked like an address with a password, and a test that matched random characters of a request id failed once in S13; every test string of S14 is written so that it does not look like an address with a password and no test looks for hex characters in a response, and the full back-end suite is run twice at the close with the log of any failure kept.

## 7. Test results folders

`docs/releases/R7/sprints/S14/test-results/` with `jest/` (the Vitest results: a red and a green run for each task), `security/` (the gate note of every task and the run of the 11 `S` tests) and `regression/` (baseline, closing and the release gate of R7). There is no `e2e/` folder (no browser, no screen in this sprint; release plan section 5.1: R7 has no UX fidelity check).

## 8. Tasks

See `TASKS.md` in this folder: 28 tasks (Task 0 baseline, 26 card tasks, closing regression, release gate and close).
