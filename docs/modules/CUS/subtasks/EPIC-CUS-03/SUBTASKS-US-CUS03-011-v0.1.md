# Sub-tasks · US-CUS03-011 Customer sees the stage complete and moves to the next stage

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-011 Customer sees the stage complete and moves to the next stage |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 14 (1 security) |
| Contracts | API-PRG-06 |
| Items decided later (TBD) | TBD-CUS03-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-011-01 | AC-CUS-08-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. | TC-CUS03-011-J01 | TC-CUS03-011-E01 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-02 | AC-CUS-08-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. | TC-CUS03-011-J02 | TC-CUS03-011-E02 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-03 | AC-CUS-08-04 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. | TC-CUS03-011-J03 | TC-CUS03-011-E03 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-04 | AC-CUS-08-05 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. | TC-CUS03-011-J04 | TC-CUS03-011-E04 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-05 | AC-CUS-08-06 | Given CUS-08 shows, when the customer taps 'Back to home', then CUS-05 opens. | TC-CUS03-011-J05 | TC-CUS03-011-E05 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-06 | AC-CUS-08-08 | Given the MVP, when CUS-08 shows, then no points or badges are shown. | TC-CUS03-011-J06 | TC-CUS03-011-E06 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-07 | AC-CUS-08-09 | Given Awareness is complete, when CUS-08 shows, then it reads 'Stage 1 complete', Awareness is done, Education is open now, Assessment is locked, and the primary button reads 'Next: Education'. | TC-CUS03-011-J07 | TC-CUS03-011-E07 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-08 | AC-CUS-08-10 | Given 'Next: Education' is tapped, when the button is tapped, then the first Education tip (CUS-07) opens. | TC-CUS03-011-J08 | TC-CUS03-011-E08 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-09 | AC-CUS-08-11 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. | TC-CUS03-011-J09 | TC-CUS03-011-E09 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-10 | AC-CUS-08-12 | Given Education is complete, when CUS-08 shows, then it reads 'Stage 2 complete', Awareness and Education are done, Assessment is open now, and the primary button leads to the quiz. | TC-CUS03-011-J10 | TC-CUS03-011-E10 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-11 | AC-CUS-08-13 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. | TC-CUS03-011-J11 | TC-CUS03-011-E11 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-12 | AC-CUS-08-14 | Given the Assessment stage is finished, when the customer comes to the end, then the quiz result is shown straight away instead of this summary (CQ-13, K-D14), with the score, the pass mark and a 'See my result' button, and the three stages show done. | TC-CUS03-011-J12 | TC-CUS03-011-E12 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-13 | AC-CUS-08-15 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). | TC-CUS03-011-J13 | TC-CUS03-011-E13 | ST-CUS03-011-FE-02 |
| AC-US-CUS03-011-14 | AC-SEC-CUS-08-05 | Given the customer's name on the stage-complete screen, when it is shown, then it appears only in the assistant message and is shown as text. | TC-CUS03-011-S01 (security) | - | ST-CUS03-011-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-06 | TC-CUS03-011-C06 | ST-CUS03-011-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS03-011-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-08-awareness-complete | CUS-08 Awareness | HF-CUS-08-stage-complete.html#awareness-complete |
| UX-CUS-08-education-complete | CUS-08 Education | HF-CUS-08-stage-complete.html#education-complete |
| UX-CUS-08-assessment-complete-shown-with-the-result-instead | CUS-08 Assessment | HF-CUS-08-stage-complete.html#assessment-complete-shown-with-the-result-instead |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS03-011-FE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| GuideCardSlot | ST-CUS03-012-FE-01 | ST-CUS03-011-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS03-011-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-011-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-011-IN-01 | supporting unit test | StageCompleteUxSpec: run |
| 2 | ST-CUS03-011-FE-07 | supporting unit test | StageText: (text, both languages) |
| 3 | ST-CUS03-011-FE-06 | supporting unit test | StageCompletionClient: getCompletion |
| 4 | ST-CUS03-011-FE-05 | supporting unit test | useStageCompletion: useStageCompletion |
| 5 | ST-CUS03-011-FE-02 | TC-CUS03-011-E01, TC-CUS03-011-J01, TC-CUS03-011-E02, TC-CUS03-011-J02, TC-CUS03-011-E03, TC-CUS03-011-J03, TC-CUS03-011-E04, TC-CUS03-011-J04, TC-CUS03-011-E05, TC-CUS03-011-J05, TC-CUS03-011-E06, TC-CUS03-011-J06, TC-CUS03-011-E07, TC-CUS03-011-J07, TC-CUS03-011-E08, TC-CUS03-011-J08, TC-CUS03-011-E09, TC-CUS03-011-J09, TC-CUS03-011-E10, TC-CUS03-011-J10, TC-CUS03-011-E11, TC-CUS03-011-J11, TC-CUS03-011-E12, TC-CUS03-011-J12, TC-CUS03-011-E13, TC-CUS03-011-J13, TC-CUS03-011-S01, TC-CUS03-011-C06 | StageCompletePage: render |
| 6 | ST-CUS03-011-FE-03 | supporting unit test | StageSummaryRow: render |
| 7 | ST-CUS03-011-FE-04 | supporting unit test | CompletionMark: render |
| 8 | ST-CUS03-011-FE-01 | supporting unit test | StageCompleteRoute: default |

## 5. The sub-tasks

### ST-CUS03-011-FE-01 StageCompleteRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/learn/[stage]/complete/page.tsx` (new). |
| Classes and methods | StageCompleteRoute: default |
| What to do | `default`: Thin route (F1): read the stage id from the address and render StageCompletePage. |
| Depends on | StageCompletePage (ST-CUS03-011-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/complete/page.tsx` |
| HF reference | HF-CUS-08-stage-complete.html; states awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead; blocks the whole screen; UX cases UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-02 StageCompletePage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx` (new). Test file: `frontend/src/features/programme/components/StageCompletePage/StageCompletePage.test.tsx`. |
| Classes and methods | StageCompletePage: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A02; do not rebuild it.<br>`render`:<br>1. useStageCompletion reads API-PRG-06 for the stage id of the route.<br>2. Show the count of tips seen only (skipped tips are not counted as seen).<br>3. The customer's name appears only in the guide message passed to GuideCardSlot and is shown as text through OutputEncoder.render.<br>4. A 409 (stage not complete) sends the customer to the home screen; a failed call shows the system message.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useStageCompletion (ST-CUS03-011-FE-05); StageCompletionClient.getCompletion (ST-CUS03-011-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); GuideCardSlot.render (ST-CUS03-012-FE-01) |
| Test first | Cases TC-CUS03-011-C06, TC-CUS03-011-E01, TC-CUS03-011-E02, TC-CUS03-011-E03, TC-CUS03-011-E04, TC-CUS03-011-E05, TC-CUS03-011-E06, TC-CUS03-011-E07, TC-CUS03-011-E08, TC-CUS03-011-E09, TC-CUS03-011-E10, TC-CUS03-011-E11, TC-CUS03-011-E12, TC-CUS03-011-E13, TC-CUS03-011-J01, TC-CUS03-011-J02, TC-CUS03-011-J03, TC-CUS03-011-J04, TC-CUS03-011-J05, TC-CUS03-011-J06, TC-CUS03-011-J07, TC-CUS03-011-J08, TC-CUS03-011-J09, TC-CUS03-011-J10, TC-CUS03-011-J11, TC-CUS03-011-J12, TC-CUS03-011-J13, TC-CUS03-011-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx` |
| OWASP | A02 · AC-SEC-CUS-08-05 · The name appears only in the assistant message and is shown as text |
| HF reference | HF-CUS-08-stage-complete.html; states awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead; blocks CUS-08 Awareness; CUS-08 Education; CUS-08 Assessment; UX cases UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-011-C06, TC-CUS03-011-E01, TC-CUS03-011-E02, TC-CUS03-011-E03, TC-CUS03-011-E04, TC-CUS03-011-E05, TC-CUS03-011-E06, TC-CUS03-011-E07, TC-CUS03-011-E08, TC-CUS03-011-E09, TC-CUS03-011-E10, TC-CUS03-011-E11, TC-CUS03-011-E12, TC-CUS03-011-E13, TC-CUS03-011-J01, TC-CUS03-011-J02, TC-CUS03-011-J03, TC-CUS03-011-J04, TC-CUS03-011-J05, TC-CUS03-011-J06, TC-CUS03-011-J07, TC-CUS03-011-J08, TC-CUS03-011-J09, TC-CUS03-011-J10, TC-CUS03-011-J11, TC-CUS03-011-J12, TC-CUS03-011-J13, TC-CUS03-011-S01). The security test TC-CUS03-011-S01 of AC-SEC-CUS-08-05 passes, and `@owasp A02 AC-SEC-CUS-08-05` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-03 StageSummaryRow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx` (new). Test file: `frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.test.tsx`. |
| Classes and methods | StageSummaryRow: render |
| What to do | `render`: Show the stage name and its state (Done, Open now, Locked). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx` |
| HF reference | HF-CUS-08-stage-complete.html; states awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead; blocks CUS-08 Awareness; CUS-08 Education; UX cases UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-04 CompletionMark

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx` (new). Test file: `frontend/src/features/programme/components/CompletionMark/CompletionMark.test.tsx`. |
| Classes and methods | CompletionMark: render |
| What to do | `render`: Show 'Stage N complete' and 'You have seen X of Y tips' (seen tips only). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx` |
| HF reference | HF-CUS-08-stage-complete.html; states awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead; blocks CUS-08 Awareness; UX cases UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-05 useStageCompletion

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/hooks/useStageCompletion.ts` (new). Test file: `frontend/src/features/programme/hooks/useStageCompletion.test.ts`. |
| Classes and methods | useStageCompletion: useStageCompletion |
| What to do | `useStageCompletion`:<br>1. Query StageCompletionClient.getCompletion with the key from programmeKeys.<br>2. Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit. |
| Depends on | StageCompletionClient.getCompletion (ST-CUS03-011-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useStageCompletion.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-08-stage-complete.html; UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-06 StageCompletionClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/services/stage-completion.service.ts` (new). Test file: `frontend/src/features/programme/services/stage-completion.service.test.ts`. |
| Classes and methods | StageCompletionClient: getCompletion |
| What to do | `getCompletion`: GET API-PRG-06 for the stage id; a 409 is returned as 'not complete'. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/stage-completion.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-08-stage-complete.html; UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-FE-07 StageText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/programme-stage.ts` (new). |
| Classes and methods | StageText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 11: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-stage.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-08-stage-complete.html; UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-011-IN-01 StageCompleteUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/stage-complete.ux.spec.ts` (new). Test file: `frontend/tests/ux/stage-complete.ux.spec.test.ts`. |
| Classes and methods | StageCompleteUxSpec: run |
| What to do | `run`:<br>1. Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).<br>2. Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/stage-complete.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-08-stage-complete.html; UX-CUS-08-awareness-complete, UX-CUS-08-education-complete, UX-CUS-08-assessment-complete-shown-with-the-result-instead) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-011-FE-01 | - | - | `frontend/src/app/(customer)/learn/[stage]/complete/page.tsx` | section 6, slice 11 |
| ST-CUS03-011-FE-02 | AC-US-CUS03-011-01, AC-US-CUS03-011-02, AC-US-CUS03-011-03, AC-US-CUS03-011-04, AC-US-CUS03-011-05, AC-US-CUS03-011-06, AC-US-CUS03-011-07, AC-US-CUS03-011-08, AC-US-CUS03-011-09, AC-US-CUS03-011-10, AC-US-CUS03-011-11, AC-US-CUS03-011-12, AC-US-CUS03-011-13, AC-US-CUS03-011-14 | TC-CUS03-011-E01, TC-CUS03-011-J01, TC-CUS03-011-E02, TC-CUS03-011-J02, TC-CUS03-011-E03, TC-CUS03-011-J03, TC-CUS03-011-E04, TC-CUS03-011-J04, TC-CUS03-011-E05, TC-CUS03-011-J05, TC-CUS03-011-E06, TC-CUS03-011-J06, TC-CUS03-011-E07, TC-CUS03-011-J07, TC-CUS03-011-E08, TC-CUS03-011-J08, TC-CUS03-011-E09, TC-CUS03-011-J09, TC-CUS03-011-E10, TC-CUS03-011-J10, TC-CUS03-011-E11, TC-CUS03-011-J11, TC-CUS03-011-E12, TC-CUS03-011-J12, TC-CUS03-011-E13, TC-CUS03-011-J13, TC-CUS03-011-S01, TC-CUS03-011-C06 | `frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx` | section 6, slice 11 |
| ST-CUS03-011-FE-03 | - | - | `frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx` | section 6, slice 11 |
| ST-CUS03-011-FE-04 | - | - | `frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx` | section 6, slice 11 |
| ST-CUS03-011-FE-05 | - | - | `frontend/src/features/programme/hooks/useStageCompletion.ts` | section 6, slice 11 |
| ST-CUS03-011-FE-06 | - | - | `frontend/src/features/programme/services/stage-completion.service.ts` | section 6, slice 11 |
| ST-CUS03-011-FE-07 | - | - | `frontend/resources/{en,hi}/programme-stage.ts` | section 6, slice 11 |
| ST-CUS03-011-IN-01 | - | - | `frontend/tests/ux/stage-complete.ux.spec.ts` | section 6, slice 11 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-CUS03-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
