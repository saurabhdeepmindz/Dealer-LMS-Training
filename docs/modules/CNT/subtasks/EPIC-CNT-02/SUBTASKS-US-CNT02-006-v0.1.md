# Sub-tasks · US-CNT02-006 Content Owner browses and filters the question bank (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-006 Content Owner browses and filters the question bank (phase 2) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 10 (0 security) |
| Contracts | API-CNT-12, API-CNT-17 |
| Items decided later (TBD) | TBD-CNT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-006-01 | AC-CNT02-29-02 | Given the tenant's bank, when CNT-29 opens, then the tiles show 431 total, 95 with a picture and 5 numbers missing, and a tile for questions still missing Hindi. | TC-CNT02-006-J01 | TC-CNT02-006-E01 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-02 | AC-CNT02-29-06 | Given the search box and the Status, Topic and Picture dropdowns, when the Content Owner changes them, then the list shows the matching questions and the filters stay combined. | TC-CNT02-006-J02 | TC-CNT02-006-E02 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-03 | AC-CNT02-29-07 | Given the type switch buttons, when several are on at once and the Content Owner switches some off, then those types are skipped in the list; the In quiz mark shows which types the quiz draws from (set in Programme settings). | TC-CNT02-006-J03 | TC-CNT02-006-E03 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-04 | AC-CNT02-29-08 | Given numbers missing from the customer's file (for the tenant 278, 400, 423, 425, 433), when the list shows them, then each appears as a Missing question row and is skipped by the filters. | TC-CNT02-006-J04 | TC-CNT02-006-E04 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-05 | AC-CNT02-29-09 | Given question 343 has no picture, when the list shows it, then the row carries a Picture missing label. | TC-CNT02-006-J05 | TC-CNT02-006-E05 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-06 | AC-CNT02-29-11 | Given the question list, when the Publishing rule note shows, then it says that a question reaches customers only after review and publishing and that everything loaded from the customer's file is a draft first. | TC-CNT02-006-J06 | TC-CNT02-006-E06 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-07 | AC-CNT02-29-13 | Given the Archived filter, when it is chosen, then CNT-29 shows the archived questions with their status Retired and no publish action. | TC-CNT02-006-J07 | TC-CNT02-006-E07 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-08 | AC-CNT02-29-14 | Given the tenant has no questions, when CNT-29 opens, then it says there are no questions yet and offers Add question and Import question bank. | TC-CNT02-006-J08 | TC-CNT02-006-E08 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-09 | AC-CNT02-29-15 | Given filters that match nothing, when the list is empty, then CNT-29 says no question matches and offers to clear the filters. | TC-CNT02-006-J09 | TC-CNT02-006-E09 | ST-CNT02-006-FE-02 |
| AC-US-CNT02-006-10 | AC-CNT02-29-16 | Given the Add question button, a row click or Edit, and the Import question bank button, when each is chosen, then CNT-30 opens empty, CNT-30 opens with that question, and CNT-40 opens. | TC-CNT02-006-J10 | TC-CNT02-006-E10 | ST-CNT02-006-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-12 | TC-CNT02-006-C12 | ST-CNT02-006-FE-02 |
| API-CNT-17 | TC-CNT02-006-C17 | ST-CNT02-006-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT02-006-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-29-main | CNT-29 main view | HF-CNT-29-quiz-question-bank.html |
| UX-CNT-29-no-questions-yet | CNT-29 no questions yet | HF-CNT-29-quiz-question-bank.html#no-questions-yet |
| UX-CNT-29-no-match-for-the-filters | CNT-29 no match for the filters | HF-CNT-29-quiz-question-bank.html#no-match-for-the-filters |
| UX-CNT-29-archived-questions | CNT-29 archived questions | HF-CNT-29-quiz-question-bank.html#archived-questions |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT02-006-FE-02 |

## 4. Work order (test first)

Start with card ST-CNT02-006-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-006-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-006-FE-11 | supporting unit test | QuestionTypes: (types) |
| 2 | ST-CNT02-006-FE-12 | supporting unit test | AddressMap (questions): (ROUTES: questions, question editor, import) |
| 3 | ST-CNT02-006-FE-10 | supporting unit test | QuestionFilterSchema: parse |
| 4 | ST-CNT02-006-FE-09 | supporting unit test | QuestionApi: list, open, create, save, publish, archive |
| 5 | ST-CNT02-006-FE-07 | supporting unit test | useQuestionList: (hook) |
| 6 | ST-CNT02-006-FE-08 | supporting unit test | useQuestionActions: (hook) |
| 7 | ST-CNT02-006-FE-02 | TC-CNT02-006-E01, TC-CNT02-006-J01, TC-CNT02-006-E02, TC-CNT02-006-J02, TC-CNT02-006-E03, TC-CNT02-006-J03, TC-CNT02-006-E04, TC-CNT02-006-J04, TC-CNT02-006-E05, TC-CNT02-006-J05, TC-CNT02-006-E06, TC-CNT02-006-J06, TC-CNT02-006-E07, TC-CNT02-006-J07, TC-CNT02-006-E08, TC-CNT02-006-J08, TC-CNT02-006-E09, TC-CNT02-006-J09, TC-CNT02-006-E10, TC-CNT02-006-J10, TC-CNT02-006-C12, TC-CNT02-006-C17 | QuestionBankPage: render |
| 8 | ST-CNT02-006-FE-03 | supporting unit test | QuestionCountTiles: render |
| 9 | ST-CNT02-006-FE-04 | supporting unit test | QuestionFilterBar: render |
| 10 | ST-CNT02-006-FE-05 | supporting unit test | QuestionTable: render |
| 11 | ST-CNT02-006-FE-06 | supporting unit test | ArchiveQuestionDialog: render |
| 12 | ST-CNT02-006-FE-01 | supporting unit test | route /content/questions: (renders QuestionBankPage) |

## 5. The sub-tasks

### ST-CNT02-006-FE-01 route /content/questions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/questions/page.tsx` (new). |
| Classes and methods | route /content/questions: (renders QuestionBankPage) |
| What to do | 1. LLD says: (renders QuestionBankPage)<br>2. Per the LLD slice 6: (renders QuestionBankPage) |
| Depends on | QuestionBankPage (ST-CNT02-006-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/app/(console)/content/questions/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-02 QuestionBankPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/QuestionBankPage/QuestionBankPage.tsx` (new). Test file: `frontend/src/features/content/components/QuestionBankPage/QuestionBankPage.test.tsx`. |
| Classes and methods | QuestionBankPage: render |
| What to do | `render`:<br>1. useQuestionList reads API-CNT-12 with the filter (server side, B19).<br>2. QuestionCountTiles shows the totals.<br>3. QuestionTable lists number, text, topic, vehicle type, picture mark, status Pill, review time; late reviews carry a warning Pill.<br>4. Empty state (no questions yet), no-match state (Clear filters), archived tab.<br>5. Every text goes through OutputEncoder.render (shown as text).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useQuestionList (ST-CNT02-006-FE-07); QuestionCountTiles (ST-CNT02-006-FE-03); QuestionTable (ST-CNT02-006-FE-05); StateMessage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CNT02-006-C12, TC-CNT02-006-C17, TC-CNT02-006-E01, TC-CNT02-006-E02, TC-CNT02-006-E03, TC-CNT02-006-E04, TC-CNT02-006-E05, TC-CNT02-006-E06, TC-CNT02-006-E07, TC-CNT02-006-E08, TC-CNT02-006-E09, TC-CNT02-006-E10, TC-CNT02-006-J01, TC-CNT02-006-J02, TC-CNT02-006-J03, TC-CNT02-006-J04, TC-CNT02-006-J05, TC-CNT02-006-J06, TC-CNT02-006-J07, TC-CNT02-006-J08, TC-CNT02-006-J09, TC-CNT02-006-J10. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionBankPage/QuestionBankPage.tsx` |
| HF reference | HF-CNT-29-quiz-question-bank.html; states main, no-questions-yet, no-match-for-the-filters, archived-questions; blocks Page head and Add question, Import actions; UX cases UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-006-C12, TC-CNT02-006-C17, TC-CNT02-006-E01, TC-CNT02-006-E02, TC-CNT02-006-E03, TC-CNT02-006-E04, TC-CNT02-006-E05, TC-CNT02-006-E06, TC-CNT02-006-E07, TC-CNT02-006-E08, TC-CNT02-006-E09, TC-CNT02-006-E10, TC-CNT02-006-J01, TC-CNT02-006-J02, TC-CNT02-006-J03, TC-CNT02-006-J04, TC-CNT02-006-J05, TC-CNT02-006-J06, TC-CNT02-006-J07, TC-CNT02-006-J08, TC-CNT02-006-J09, TC-CNT02-006-J10). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-03 QuestionCountTiles

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/QuestionCountTiles/QuestionCountTiles.tsx` (new). Test file: `frontend/src/features/content/components/QuestionCountTiles/QuestionCountTiles.test.tsx`. |
| Classes and methods | QuestionCountTiles: render |
| What to do | `render`: Show all, published, drafts, in review, archived, missing Hindi and late with the numbers given by the list answer; a tile click sets the matching filter. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionCountTiles/QuestionCountTiles.tsx` |
| HF reference | HF-CNT-29-quiz-question-bank.html; states main, no-questions-yet, no-match-for-the-filters, archived-questions; blocks Tile grid; UX cases UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-04 QuestionFilterBar

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/QuestionFilterBar/QuestionFilterBar.tsx` (new). Test file: `frontend/src/features/content/components/QuestionFilterBar/QuestionFilterBar.test.tsx`. |
| Classes and methods | QuestionFilterBar: render |
| What to do | `render`:<br>1. Show search, status, topic, picture, vehicle type and language selects and Clear filters; changes call the parent with the new values (server side, B19).<br>2. Values are checked by QuestionFilterSchema before the call. |
| Depends on | QuestionFilterSchema (ST-CNT02-006-FE-10) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionFilterBar/QuestionFilterBar.tsx` |
| HF reference | HF-CNT-29-quiz-question-bank.html; states main, no-questions-yet, no-match-for-the-filters, archived-questions; blocks Toolbar: search, status, topic, picture, vehicle type, language; UX cases UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-05 QuestionTable

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/QuestionTable/QuestionTable.tsx` (new). Test file: `frontend/src/features/content/components/QuestionTable/QuestionTable.test.tsx`. |
| Classes and methods | QuestionTable: render |
| What to do | `render`: Row actions depend on the status: Edit, Publish (confirmation), Archive (ArchiveQuestionDialog). Each state-changing call uses useIdempotentAction (CNT-01). Restore is not shown (TBD-CNT02-02). |
| Depends on | ArchiveQuestionDialog (ST-CNT02-006-FE-06); useQuestionActions (ST-CNT02-006-FE-08); useIdempotentAction (owner epic or framework; use the stand-in port until it exists); Pill (owner epic or framework; use the stand-in port until it exists) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionTable/QuestionTable.tsx` |
| HF reference | HF-CNT-29-quiz-question-bank.html; states main, no-questions-yet, no-match-for-the-filters, archived-questions; blocks Card Questions with table and cnt-pager; Card Archived questions; UX cases UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-06 ArchiveQuestionDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ArchiveQuestionDialog/ArchiveQuestionDialog.tsx` (new). Test file: `frontend/src/features/content/components/ArchiveQuestionDialog/ArchiveQuestionDialog.test.tsx`. |
| Classes and methods | ArchiveQuestionDialog: render |
| What to do | `render`:<br>1. Built on ConfirmDialog: show the question number and the line that every version is kept; buttons Archive and Cancel.<br>2. Archive calls QuestionApi.archive through useIdempotentAction and closes on success; a failure shows the message in the dialog. |
| Depends on | QuestionApi.archive (ST-CNT02-006-FE-09) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ArchiveQuestionDialog/ArchiveQuestionDialog.tsx` |
| HF reference | HF-CNT-29-quiz-question-bank.html; states main, no-questions-yet, no-match-for-the-filters, archived-questions; blocks Modal Archive this question?; UX cases UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-07 useQuestionList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useQuestionList.ts` (new). Test file: `frontend/src/features/content/hooks/useQuestionList.test.ts`. |
| Classes and methods | useQuestionList: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 6: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/hooks/useQuestionList.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-08 useQuestionActions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useQuestionActions.ts` (new). Test file: `frontend/src/features/content/hooks/useQuestionActions.test.ts`. |
| Classes and methods | useQuestionActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 6: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/hooks/useQuestionActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-09 QuestionApi

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/services/question.service.ts` (new). Test file: `frontend/src/features/content/services/question.service.test.ts`. |
| Classes and methods | QuestionApi: list, open, create, save, publish, archive |
| What to do | `list`: GET API-CNT-12 with the filter and page; return the page and the tile counts.<br>`open`: GET API-CNT-14 with the question id; return both languages, options, correct option, picture and versions.<br>`create`: POST API-CNT-13 with a new Idempotency-Key.<br>`save`: PATCH API-CNT-15 with the base version and an Idempotency-Key; a 409 shows a reload message.<br>`publish`: POST API-CNT-16 with an Idempotency-Key; a refusal for a wrong approver is passed on.<br>`archive`: POST API-CNT-17 with an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/services/question.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-10 QuestionFilterSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/questionFilterSchema.ts` (new). Test file: `frontend/src/features/content/schemas/questionFilterSchema.test.ts`. |
| Classes and methods | QuestionFilterSchema: parse |
| What to do | `parse`: Only the allowed filter names and values (status, topic, picture, vehicle type, language, late) and a page size up to 100; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/schemas/questionFilterSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-11 QuestionTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/types/question.types.ts` (new). Test file: `frontend/src/features/content/types/question.types.test.ts`. |
| Classes and methods | QuestionTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 6: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/types/question.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-006-FE-12 AddressMap (questions)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap (questions): (ROUTES: questions, question editor, import) |
| What to do | 1. LLD says: (ROUTES: questions, question editor, import)<br>2. Per the LLD slice 6: (ROUTES: questions, question editor, import) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT02-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-29-quiz-question-bank.html; UX-CNT-29-main, UX-CNT-29-no-questions-yet, UX-CNT-29-no-match-for-the-filters, UX-CNT-29-archived-questions) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-006-FE-01 | - | - | `frontend/src/app/(console)/content/questions/page.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-02 | AC-US-CNT02-006-01, AC-US-CNT02-006-02, AC-US-CNT02-006-03, AC-US-CNT02-006-04, AC-US-CNT02-006-05, AC-US-CNT02-006-06, AC-US-CNT02-006-07, AC-US-CNT02-006-08, AC-US-CNT02-006-09, AC-US-CNT02-006-10 | TC-CNT02-006-E01, TC-CNT02-006-J01, TC-CNT02-006-E02, TC-CNT02-006-J02, TC-CNT02-006-E03, TC-CNT02-006-J03, TC-CNT02-006-E04, TC-CNT02-006-J04, TC-CNT02-006-E05, TC-CNT02-006-J05, TC-CNT02-006-E06, TC-CNT02-006-J06, TC-CNT02-006-E07, TC-CNT02-006-J07, TC-CNT02-006-E08, TC-CNT02-006-J08, TC-CNT02-006-E09, TC-CNT02-006-J09, TC-CNT02-006-E10, TC-CNT02-006-J10, TC-CNT02-006-C12, TC-CNT02-006-C17 | `frontend/src/features/content/components/QuestionBankPage/QuestionBankPage.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-03 | - | - | `frontend/src/features/content/components/QuestionCountTiles/QuestionCountTiles.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-04 | - | - | `frontend/src/features/content/components/QuestionFilterBar/QuestionFilterBar.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-05 | - | - | `frontend/src/features/content/components/QuestionTable/QuestionTable.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-06 | - | - | `frontend/src/features/content/components/ArchiveQuestionDialog/ArchiveQuestionDialog.tsx` | section 6, slice 6 |
| ST-CNT02-006-FE-07 | - | - | `frontend/src/features/content/hooks/useQuestionList.ts` | section 6, slice 6 |
| ST-CNT02-006-FE-08 | - | - | `frontend/src/features/content/hooks/useQuestionActions.ts` | section 6, slice 6 |
| ST-CNT02-006-FE-09 | - | - | `frontend/src/features/content/services/question.service.ts` | section 6, slice 6 |
| ST-CNT02-006-FE-10 | - | - | `frontend/src/features/content/schemas/questionFilterSchema.ts` | section 6, slice 6 |
| ST-CNT02-006-FE-11 | - | - | `frontend/src/features/content/types/question.types.ts` | section 6, slice 6 |
| ST-CNT02-006-FE-12 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 6 |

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
| TBD-CNT02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
