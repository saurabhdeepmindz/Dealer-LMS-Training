# Sub-tasks · US-CNT03-011 Content Owner reviews unanswered questions and model answers (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-011 Content Owner reviews unanswered questions and model answers (phase 2) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 4 (0 security) |
| Contracts | API-CNT-22, API-CNT-23, API-CNT-24 |
| Items decided later (TBD) | TBD-CNT03-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-011-01 | AC-CNT03-32-02 | Given the page, when the Language-model answers tab is opened, then it lists the question, the answer given, the date, the dealer and a status (To review or Flagged) of language-model answers of the tenant; customers saw these answers with the label 'Agent response'. | TC-CNT03-011-J01 | TC-CNT03-011-E01 | ST-CNT03-011-FE-02 |
| AC-US-CNT03-011-02 | AC-CNT03-32-05 | Given the filters return no record, when the page loads, then the tab shows 'Nothing waiting' with the text 'Change the dealer or the period' and the count is 0. | TC-CNT03-011-J02 | TC-CNT03-011-E02 | ST-CNT03-011-FE-02 |
| AC-US-CNT03-011-03 | AC-CNT03-32-06 | Given there is no unanswered question and no model answer at all, when the page loads, then both tabs show 'Nothing waiting' and a count of 0. | TC-CNT03-011-J03 | TC-CNT03-011-E03 | ST-CNT03-011-FE-02 |
| AC-US-CNT03-011-04 | AC-CNT03-32-08 | Given the side panel for a question with no Hindi text, when it opens, then it shows the warning 'Hindi answer missing' with the text that the draft can be saved but cannot go live without the Hindi answer. | TC-CNT03-011-J04 | TC-CNT03-011-E04 | ST-CNT03-011-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-22 | TC-CNT03-011-C22 | ST-CNT03-011-FE-02 |
| API-CNT-23 | TC-CNT03-011-C23 | ST-CNT03-011-FE-02 |
| API-CNT-24 | TC-CNT03-011-C24 | ST-CNT03-011-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT03-011-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-32-main | CNT-32 main view | HF-CNT-32-unanswered-and-language-model-answers-re.html |
| UX-CNT-32-nothing-waiting | CNT-32 nothing waiting | HF-CNT-32-unanswered-and-language-model-answers-re.html#nothing-waiting |
| UX-CNT-32-hindi-answer-missing | CNT-32 Hindi answer missing | HF-CNT-32-unanswered-and-language-model-answers-re.html#hindi-answer-missing |
| UX-CNT-32-filter-returns-nothing | CNT-32 filter returns nothing | HF-CNT-32-unanswered-and-language-model-answers-re.html#filter-returns-nothing |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT03-011-FE-02 |

## 4. Work order (test first)

Start with card ST-CNT03-011-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-011-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-011-FE-10 | supporting unit test | UnansweredSchema: parse |
| 2 | ST-CNT03-011-FE-09 | supporting unit test | UnansweredApi: list, resolve, flag |
| 3 | ST-CNT03-011-FE-07 | supporting unit test | useUnansweredList: (hook) |
| 4 | ST-CNT03-011-FE-08 | supporting unit test | useUnansweredActions: (hook) |
| 5 | ST-CNT03-011-FE-02 | TC-CNT03-011-E01, TC-CNT03-011-J01, TC-CNT03-011-E02, TC-CNT03-011-J02, TC-CNT03-011-E03, TC-CNT03-011-J03, TC-CNT03-011-E04, TC-CNT03-011-J04, TC-CNT03-011-C22, TC-CNT03-011-C23, TC-CNT03-011-C24 | UnansweredReviewPage: render |
| 6 | ST-CNT03-011-FE-03 | supporting unit test | ReviewTabs: render |
| 7 | ST-CNT03-011-FE-04 | supporting unit test | UnansweredTable: render |
| 8 | ST-CNT03-011-FE-05 | supporting unit test | ModelAnswerTable: render |
| 9 | ST-CNT03-011-FE-06 | supporting unit test | AddAsAnswerDialog: render |
| 10 | ST-CNT03-011-FE-01 | supporting unit test | route /content/review: (renders UnansweredReviewPage) |

## 5. The sub-tasks

### ST-CNT03-011-FE-01 route /content/review (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/review/page.tsx` (new). |
| Classes and methods | route /content/review: (renders UnansweredReviewPage) |
| What to do | 1. LLD says: (renders UnansweredReviewPage)<br>2. Per the LLD slice 11: (renders UnansweredReviewPage) |
| Depends on | UnansweredReviewPage (ST-CNT03-011-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/app/(console)/content/review/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-32-unanswered-and-language-model-answers-re.html; UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-02 UnansweredReviewPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/components/UnansweredReviewPage/UnansweredReviewPage.tsx` (new). Test file: `frontend/src/features/content/components/UnansweredReviewPage/UnansweredReviewPage.test.tsx`. |
| Classes and methods | UnansweredReviewPage: render |
| What to do | `render`:<br>1. ReviewTabs: Unanswered questions and Language-model answers.<br>2. useUnansweredList reads API-CNT-22 with filters and the period (server side).<br>3. UnansweredTable shows the masked question, how often, last date, dealer, status; actions Add as approved answer (AddAsAnswerDialog), Not relevant. ModelAnswerTable shows the answer given and Flag for safety review.<br>4. Nothing waiting and filter-with-no-result states use StateMessage; Hindi answer missing shows the warning.<br>5. State-changing calls use useIdempotentAction (CNT-01). All text goes through OutputEncoder.render.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ReviewTabs (ST-CNT03-011-FE-03); useUnansweredList (ST-CNT03-011-FE-07); UnansweredTable (ST-CNT03-011-FE-04); ModelAnswerTable (ST-CNT03-011-FE-05); AddAsAnswerDialog (ST-CNT03-011-FE-06); UnansweredApi.resolve (ST-CNT03-011-FE-09); StateMessage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CNT03-011-C22, TC-CNT03-011-C23, TC-CNT03-011-C24, TC-CNT03-011-E01, TC-CNT03-011-E02, TC-CNT03-011-E03, TC-CNT03-011-E04, TC-CNT03-011-J01, TC-CNT03-011-J02, TC-CNT03-011-J03, TC-CNT03-011-J04. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/UnansweredReviewPage/UnansweredReviewPage.tsx` |
| HF reference | HF-CNT-32-unanswered-and-language-model-answers-re.html; states main, nothing-waiting, hindi-answer-missing, filter-returns-nothing; blocks Page head; Toolbar; UX cases UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-011-C22, TC-CNT03-011-C23, TC-CNT03-011-C24, TC-CNT03-011-E01, TC-CNT03-011-E02, TC-CNT03-011-E03, TC-CNT03-011-E04, TC-CNT03-011-J01, TC-CNT03-011-J02, TC-CNT03-011-J03, TC-CNT03-011-J04). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-03 ReviewTabs (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ReviewTabs/ReviewTabs.tsx` (new). Test file: `frontend/src/features/content/components/ReviewTabs/ReviewTabs.test.tsx`. |
| Classes and methods | ReviewTabs: render |
| What to do | `render`: Keep the active tab in the page state; switch between UnansweredTable and ModelAnswerTable. |
| Depends on | UnansweredTable (ST-CNT03-011-FE-04); ModelAnswerTable (ST-CNT03-011-FE-05) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/ReviewTabs/ReviewTabs.tsx` |
| HF reference | HF-CNT-32-unanswered-and-language-model-answers-re.html; states main, nothing-waiting, hindi-answer-missing, filter-returns-nothing; blocks Tabs; UX cases UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-04 UnansweredTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/UnansweredTable/UnansweredTable.tsx` (new). Test file: `frontend/src/features/content/components/UnansweredTable/UnansweredTable.test.tsx`. |
| Classes and methods | UnansweredTable: render |
| What to do | `render`: Show masked question, count, last date, dealer and status; actions add as answer and not relevant call UnansweredApi.resolve; show the empty state. |
| Depends on | UnansweredApi.resolve (ST-CNT03-011-FE-09) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/UnansweredTable/UnansweredTable.tsx` |
| HF reference | HF-CNT-32-unanswered-and-language-model-answers-re.html; states main, nothing-waiting, hindi-answer-missing, filter-returns-nothing; blocks Table; UX cases UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-05 ModelAnswerTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ModelAnswerTable/ModelAnswerTable.tsx` (new). Test file: `frontend/src/features/content/components/ModelAnswerTable/ModelAnswerTable.test.tsx`. |
| Classes and methods | ModelAnswerTable: render |
| What to do | `render`: Show the masked text, language, date and flag; allow flag and clear through UnansweredApi.flag; show the empty state. |
| Depends on | UnansweredApi.flag (ST-CNT03-011-FE-09) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/ModelAnswerTable/ModelAnswerTable.tsx` |
| HF reference | HF-CNT-32-unanswered-and-language-model-answers-re.html; states main, nothing-waiting, hindi-answer-missing, filter-returns-nothing; blocks Table; UX cases UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-06 AddAsAnswerDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/AddAsAnswerDialog/AddAsAnswerDialog.tsx` (new). Test file: `frontend/src/features/content/components/AddAsAnswerDialog/AddAsAnswerDialog.test.tsx`. |
| Classes and methods | AddAsAnswerDialog: render |
| What to do | `render`: Show the question, text fields in English and Hindi and the topic; send through UnansweredApi.resolve with an idempotency key; show the saving, error and done states. |
| Depends on | UnansweredApi.resolve (ST-CNT03-011-FE-09) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/AddAsAnswerDialog/AddAsAnswerDialog.tsx` |
| HF reference | HF-CNT-32-unanswered-and-language-model-answers-re.html; states main, nothing-waiting, hindi-answer-missing, filter-returns-nothing; blocks Modal Add as approved answer; UX cases UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-07 useUnansweredList (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useUnansweredList.ts` (new). Test file: `frontend/src/features/content/hooks/useUnansweredList.test.ts`. |
| Classes and methods | useUnansweredList: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 11: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/hooks/useUnansweredList.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-32-unanswered-and-language-model-answers-re.html; UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-08 useUnansweredActions (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useUnansweredActions.ts` (new). Test file: `frontend/src/features/content/hooks/useUnansweredActions.test.ts`. |
| Classes and methods | useUnansweredActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 11: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/hooks/useUnansweredActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-32-unanswered-and-language-model-answers-re.html; UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-09 UnansweredApi (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/services/unanswered.service.ts` (new). Test file: `frontend/src/features/content/services/unanswered.service.test.ts`. |
| Classes and methods | UnansweredApi: list, resolve, flag |
| What to do | `list`: GET the list route (API-CNT-22) with tab, sort, filter and cursor.<br>`resolve`: POST the resolve route (API-CNT-23) with the action and an Idempotency-Key.<br>`flag`: POST the flag route (API-CNT-24) with flagged true or false and an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/services/unanswered.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-32-unanswered-and-language-model-answers-re.html; UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-011-FE-10 UnansweredSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/unansweredSchema.ts` (new). Test file: `frontend/src/features/content/schemas/unansweredSchema.test.ts`. |
| Classes and methods | UnansweredSchema: parse |
| What to do | `parse`: Accept addAsAnswer with text and topic, or notRelevant; refuse anything else with a field error; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT03-011. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/schemas/unansweredSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-32-unanswered-and-language-model-answers-re.html; UX-CNT-32-main, UX-CNT-32-nothing-waiting, UX-CNT-32-hindi-answer-missing, UX-CNT-32-filter-returns-nothing) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-011-FE-01 | - | - | `frontend/src/app/(console)/content/review/page.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-02 | AC-US-CNT03-011-01, AC-US-CNT03-011-02, AC-US-CNT03-011-03, AC-US-CNT03-011-04 | TC-CNT03-011-E01, TC-CNT03-011-J01, TC-CNT03-011-E02, TC-CNT03-011-J02, TC-CNT03-011-E03, TC-CNT03-011-J03, TC-CNT03-011-E04, TC-CNT03-011-J04, TC-CNT03-011-C22, TC-CNT03-011-C23, TC-CNT03-011-C24 | `frontend/src/features/content/components/UnansweredReviewPage/UnansweredReviewPage.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-03 | - | - | `frontend/src/features/content/components/ReviewTabs/ReviewTabs.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-04 | - | - | `frontend/src/features/content/components/UnansweredTable/UnansweredTable.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-05 | - | - | `frontend/src/features/content/components/ModelAnswerTable/ModelAnswerTable.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-06 | - | - | `frontend/src/features/content/components/AddAsAnswerDialog/AddAsAnswerDialog.tsx` | section 6, slice 11 |
| ST-CNT03-011-FE-07 | - | - | `frontend/src/features/content/hooks/useUnansweredList.ts` | section 6, slice 11 |
| ST-CNT03-011-FE-08 | - | - | `frontend/src/features/content/hooks/useUnansweredActions.ts` | section 6, slice 11 |
| ST-CNT03-011-FE-09 | - | - | `frontend/src/features/content/services/unanswered.service.ts` | section 6, slice 11 |
| ST-CNT03-011-FE-10 | - | - | `frontend/src/features/content/schemas/unansweredSchema.ts` | section 6, slice 11 |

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
| TBD-CNT03-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
