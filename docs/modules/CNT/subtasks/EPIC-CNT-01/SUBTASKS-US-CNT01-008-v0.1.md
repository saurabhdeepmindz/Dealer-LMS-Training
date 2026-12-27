# Sub-tasks · US-CNT01-008 Content Owner sees and orders the stages and lessons (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-008 Content Owner sees and orders the stages and lessons (phase 2) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 17 |
| Acceptance criteria | 7 (0 security) |
| Contracts | API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04, API-CNT-05, API-CNT-09, API-CNT-10, API-CNT-11 |
| Items decided later (TBD) | TBD-CNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-008-01 | AC-CNT01-27-02 | Given the tenant has stages, when CNT-27 opens, then each stage shows as a panel (Awareness, Education, Assessment for Suraksha Mitra) that opens to show its lessons, each row with a status label. | TC-CNT01-008-J01 | TC-CNT01-008-E01 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-02 | AC-CNT01-27-08 | Given a lesson row, when the Content Owner opens the row menu, then the menu offers Edit, Send for review, Publish, Unpublish and Delete; the entries that the status does not allow are not offered. | TC-CNT01-008-J02 | TC-CNT01-008-E02 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-03 | AC-CNT01-27-11 | Given a lesson row, when the Content Owner chooses Delete, then the page asks first; after the confirmation the delete request is sent (API-CNT-09) and the row is removed from the list. | TC-CNT01-008-J03 | TC-CNT01-008-E03 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-04 | AC-CNT01-27-14 | Given the Content Owner searches or filters and nothing matches, when the result is empty, then CNT-27 shows the no-match message and a way to clear the filter. | TC-CNT01-008-J04 | TC-CNT01-008-E04 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-05 | AC-CNT01-27-15 | Given a stage with no lessons, when CNT-27 shows that stage, then the panel says there are no lessons and offers Add lesson for that stage. | TC-CNT01-008-J05 | TC-CNT01-008-E05 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-06 | AC-CNT01-27-16 | Given the Add lesson button of a stage, when it is chosen, then CNT-28 opens with an empty form and that stage already selected; the Question bank link opens CNT-29. | TC-CNT01-008-J06 | TC-CNT01-008-E06 | ST-CNT01-008-FE-02 |
| AC-US-CNT01-008-07 | AC-CNT01-27-18 | Given the Status flow note, when the page shows it, then it says that the Draft, In review, Published flow is a proposal that the customer has to confirm (open point P-2). | TC-CNT01-008-J07 | TC-CNT01-008-E07 | ST-CNT01-008-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-01 | TC-CNT01-008-C01 | ST-CNT01-008-FE-02 |
| API-CNT-02 | TC-CNT01-008-C02 | ST-CNT01-008-FE-02 |
| API-CNT-03 | TC-CNT01-008-C03 | ST-CNT01-008-FE-02 |
| API-CNT-04 | TC-CNT01-008-C04 | ST-CNT01-008-FE-02 |
| API-CNT-05 | TC-CNT01-008-C05 | ST-CNT01-008-FE-02 |
| API-CNT-09 | TC-CNT01-008-C09 | ST-CNT01-008-FE-02 |
| API-CNT-10 | TC-CNT01-008-C10 | ST-CNT01-008-FE-02 |
| API-CNT-11 | TC-CNT01-008-C11 | ST-CNT01-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT01-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-27-main | CNT-27 main view | HF-CNT-27-stages-and-lessons-list.html |
| UX-CNT-27-no-lessons-in-a-stage | CNT-27 no lessons in a stage | HF-CNT-27-stages-and-lessons-list.html#no-lessons-in-a-stage |
| UX-CNT-27-filter-with-no-match | CNT-27 filter with no match | HF-CNT-27-stages-and-lessons-list.html#filter-with-no-match |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT01-008-FE-02 |

## 4. Work order (test first)

Start with card ST-CNT01-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-008-FE-16 | supporting unit test | LessonTypes: (types) |
| 2 | ST-CNT01-008-FE-17 | supporting unit test | AddressMap: (ROUTES: lessons, lesson editor) |
| 3 | ST-CNT01-008-FE-15 | supporting unit test | StageSchema: parse |
| 4 | ST-CNT01-008-FE-13 | supporting unit test | StageApi: list, create, rename, move, remove |
| 5 | ST-CNT01-008-FE-14 | supporting unit test | LessonApi: list, open, create, save, publish, unpublish, remove |
| 6 | ST-CNT01-008-FE-07 | supporting unit test | useStageTree: (hook) |
| 7 | ST-CNT01-008-FE-08 | supporting unit test | useLessonList: (hook) |
| 8 | ST-CNT01-008-FE-09 | supporting unit test | useStageActions: (hook) |
| 9 | ST-CNT01-008-FE-10 | supporting unit test | useLessonActions: (hook) |
| 10 | ST-CNT01-008-FE-11 | supporting unit test | useIdempotentAction: (hook) |
| 11 | ST-CNT01-008-FE-12 | supporting unit test | ContentKeys: (query keys) |
| 12 | ST-CNT01-008-FE-02 | TC-CNT01-008-E01, TC-CNT01-008-J01, TC-CNT01-008-E02, TC-CNT01-008-J02, TC-CNT01-008-E03, TC-CNT01-008-J03, TC-CNT01-008-E04, TC-CNT01-008-J04, TC-CNT01-008-E05, TC-CNT01-008-J05, TC-CNT01-008-E06, TC-CNT01-008-J06, TC-CNT01-008-E07, TC-CNT01-008-J07, TC-CNT01-008-C01, TC-CNT01-008-C02, TC-CNT01-008-C03, TC-CNT01-008-C04, TC-CNT01-008-C05, TC-CNT01-008-C09, TC-CNT01-008-C10, TC-CNT01-008-C11 | StagesLessonsPage: render |
| 13 | ST-CNT01-008-FE-03 | supporting unit test | StageGroup: render |
| 14 | ST-CNT01-008-FE-04 | supporting unit test | LessonRow: render |
| 15 | ST-CNT01-008-FE-05 | supporting unit test | LessonFilterBar: render |
| 16 | ST-CNT01-008-FE-06 | supporting unit test | AddStageDialog: render |
| 17 | ST-CNT01-008-FE-01 | supporting unit test | route /content/lessons: (renders StagesLessonsPage) |

## 5. The sub-tasks

### ST-CNT01-008-FE-01 route /content/lessons

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/lessons/page.tsx` (new). |
| Classes and methods | route /content/lessons: (renders StagesLessonsPage) |
| What to do | 1. LLD says: (renders StagesLessonsPage)<br>2. Per the LLD slice 8: (renders StagesLessonsPage) |
| Depends on | StagesLessonsPage (ST-CNT01-008-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/app/(console)/content/lessons/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-02 StagesLessonsPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/StagesLessonsPage/StagesLessonsPage.tsx` (new). Test file: `frontend/src/features/content/components/StagesLessonsPage/StagesLessonsPage.test.tsx`. |
| Classes and methods | StagesLessonsPage: render |
| What to do | `render`:<br>1. useStageTree reads API-CNT-01; with a search or status filter useLessonList reads API-CNT-05 (server side, rule B19).<br>2. One StageGroup per stage, in order.<br>3. A stage with no lesson shows the empty state (StateMessage); a filter with no match shows the no-match state with Clear filters.<br>4. Every user text goes through OutputEncoder.render (shown as text, never as markup).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useStageTree (ST-CNT01-008-FE-07); useLessonList (ST-CNT01-008-FE-08); StageGroup (ST-CNT01-008-FE-03); StateMessage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CNT01-008-C01, TC-CNT01-008-C02, TC-CNT01-008-C03, TC-CNT01-008-C04, TC-CNT01-008-C05, TC-CNT01-008-C09, TC-CNT01-008-C10, TC-CNT01-008-C11, TC-CNT01-008-E01, TC-CNT01-008-E02, TC-CNT01-008-E03, TC-CNT01-008-E04, TC-CNT01-008-E05, TC-CNT01-008-E06, TC-CNT01-008-E07, TC-CNT01-008-J01, TC-CNT01-008-J02, TC-CNT01-008-J03, TC-CNT01-008-J04, TC-CNT01-008-J05, TC-CNT01-008-J06, TC-CNT01-008-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/StagesLessonsPage/StagesLessonsPage.tsx` |
| HF reference | HF-CNT-27-stages-and-lessons-list.html; states main, no-lessons-in-a-stage, filter-with-no-match; blocks Page head and Add stage action; UX cases UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-008-C01, TC-CNT01-008-C02, TC-CNT01-008-C03, TC-CNT01-008-C04, TC-CNT01-008-C05, TC-CNT01-008-C09, TC-CNT01-008-C10, TC-CNT01-008-C11, TC-CNT01-008-E01, TC-CNT01-008-E02, TC-CNT01-008-E03, TC-CNT01-008-E04, TC-CNT01-008-E05, TC-CNT01-008-E06, TC-CNT01-008-E07, TC-CNT01-008-J01, TC-CNT01-008-J02, TC-CNT01-008-J03, TC-CNT01-008-J04, TC-CNT01-008-J05, TC-CNT01-008-J06, TC-CNT01-008-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-03 StageGroup

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/StageGroup/StageGroup.tsx` (new). Test file: `frontend/src/features/content/components/StageGroup/StageGroup.test.tsx`. |
| Classes and methods | StageGroup: render |
| What to do | `render`:<br>1. Show Stage n: name with move up and move down; move calls StageApi.move through useIdempotentAction.<br>2. List a LessonRow for each lesson; a stage with no lesson shows the empty state (StateMessage). |
| Depends on | StageApi.move (ST-CNT01-008-FE-13); LessonRow (ST-CNT01-008-FE-04) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/StageGroup/StageGroup.tsx` |
| HF reference | HF-CNT-27-stages-and-lessons-list.html; states main, no-lessons-in-a-stage, filter-with-no-match; blocks Stage block cnt-stage with header (Stage n: name, move up, move down); Empty block cnt-empty; UX cases UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-04 LessonRow

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/LessonRow/LessonRow.tsx` (new). Test file: `frontend/src/features/content/components/LessonRow/LessonRow.test.tsx`. |
| Classes and methods | LessonRow: render |
| What to do | `render`: Code, title, language marks (English, Hindi), Pill for the status, actions that depend on the status: Send for review, Approve and publish, Unpublish, Move up and down, Delete (ConfirmDialog). Each action calls useLessonActions inside useIdempotentAction. The Hindi-missing publish refusal (422) shows in a StateMessage that names the Hindi field. |
| Depends on | Pill (owner epic or framework; use the stand-in port until it exists); ConfirmDialog (owner epic or framework; use the stand-in port until it exists); StateMessage (owner epic or framework; use the stand-in port until it exists); useLessonActions (ST-CNT01-008-FE-10); useIdempotentAction (ST-CNT01-008-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LessonRow/LessonRow.tsx` |
| HF reference | HF-CNT-27-stages-and-lessons-list.html; states main, no-lessons-in-a-stage, filter-with-no-match; blocks Lesson row cnt-lrow (code, title, badges, actions); UX cases UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-05 LessonFilterBar

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/LessonFilterBar/LessonFilterBar.tsx` (new). Test file: `frontend/src/features/content/components/LessonFilterBar/LessonFilterBar.test.tsx`. |
| Classes and methods | LessonFilterBar: render |
| What to do | `render`:<br>1. Show a search box, a status select and Clear filters; changes call the parent with the new values (server-side filter, B19).<br>2. Clear filters resets both fields; the values are checked by the allowed names of the list route. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LessonFilterBar/LessonFilterBar.tsx` |
| HF reference | HF-CNT-27-stages-and-lessons-list.html; states main, no-lessons-in-a-stage, filter-with-no-match; blocks Toolbar: search, status select, Clear filters; UX cases UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-06 AddStageDialog

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/AddStageDialog/AddStageDialog.tsx` (new). Test file: `frontend/src/features/content/components/AddStageDialog/AddStageDialog.test.tsx`. |
| Classes and methods | AddStageDialog: render |
| What to do | `render`: Field Stage name (2 to 40, StageSchema); Save calls StageApi.create with a new Idempotency-Key; a 422 shows the field message; success closes the dialog and refreshes useStageTree. |
| Depends on | StageSchema.parse (ST-CNT01-008-FE-15); StageApi.create (ST-CNT01-008-FE-13); useIdempotentAction (ST-CNT01-008-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/AddStageDialog/AddStageDialog.tsx` |
| HF reference | HF-CNT-27-stages-and-lessons-list.html; states main, no-lessons-in-a-stage, filter-with-no-match; blocks Modal Add a stage; UX cases UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-07 useStageTree

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useStageTree.ts` (new). Test file: `frontend/src/features/content/hooks/useStageTree.test.ts`. |
| Classes and methods | useStageTree: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useStageTree.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-08 useLessonList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useLessonList.ts` (new). Test file: `frontend/src/features/content/hooks/useLessonList.test.ts`. |
| Classes and methods | useLessonList: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useLessonList.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-09 useStageActions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useStageActions.ts` (new). Test file: `frontend/src/features/content/hooks/useStageActions.test.ts`. |
| Classes and methods | useStageActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useStageActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-10 useLessonActions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useLessonActions.ts` (new). Test file: `frontend/src/features/content/hooks/useLessonActions.test.ts`. |
| Classes and methods | useLessonActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useLessonActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-11 useIdempotentAction

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useIdempotentAction.ts` (new). Test file: `frontend/src/features/content/hooks/useIdempotentAction.test.ts`. |
| Classes and methods | useIdempotentAction: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useIdempotentAction.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-12 ContentKeys

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/content.keys.ts` (new). Test file: `frontend/src/features/content/hooks/content.keys.test.ts`. |
| Classes and methods | ContentKeys: (query keys) |
| What to do | 1. LLD says: (query keys)<br>2. Per the LLD slice 8: (query keys) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/content.keys.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-13 StageApi

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/services/stage.service.ts` (new). Test file: `frontend/src/features/content/services/stage.service.test.ts`. |
| Classes and methods | StageApi: list, create, rename, move, remove |
| What to do | `list`: GET API-CNT-01 and return the stage tree.<br>`create`: POST API-CNT-02 with the name and a new Idempotency-Key.<br>`rename`: PATCH API-CNT-03 with the new name.<br>`move`: PATCH API-CNT-03 with the direction (up or down).<br>`remove`: DELETE API-CNT-04; a 409 (stage not empty) is passed to the page as a message. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/stage.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-14 LessonApi

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/services/lesson.service.ts` (new). Test file: `frontend/src/features/content/services/lesson.service.test.ts`. |
| Classes and methods | LessonApi: list, open, create, save, publish, unpublish, remove |
| What to do | `list`: GET API-CNT-05 through the shared api client with search, status and page; return the typed page.<br>`open`: GET API-CNT-07 with the lesson id; return both languages, picture, status and versions.<br>`create`: POST API-CNT-06 with a new Idempotency-Key; return the lesson.<br>`save`: PATCH API-CNT-08 with the base version and an Idempotency-Key; a 409 is passed to the page as a reload message.<br>`publish`: POST API-CNT-10 with an Idempotency-Key; a 422 for missing Hindi is passed on with its field name.<br>`unpublish`: POST API-CNT-11 with an Idempotency-Key.<br>`remove`: DELETE API-CNT-09 with an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/lesson.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-15 StageSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/stageSchema.ts` (new). Test file: `frontend/src/features/content/schemas/stageSchema.test.ts`. |
| Classes and methods | StageSchema: parse |
| What to do | `parse`: Name 2 to 40 plain characters; return the field message; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/schemas/stageSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-16 LessonTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/types/lesson.types.ts` (new). Test file: `frontend/src/features/content/types/lesson.types.test.ts`. |
| Classes and methods | LessonTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 8: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/types/lesson.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-008-FE-17 AddressMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: (ROUTES: lessons, lesson editor) |
| What to do | 1. LLD says: (ROUTES: lessons, lesson editor)<br>2. Per the LLD slice 8: (ROUTES: lessons, lesson editor) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT01-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-27-stages-and-lessons-list.html; UX-CNT-27-main, UX-CNT-27-no-lessons-in-a-stage, UX-CNT-27-filter-with-no-match) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-008-FE-01 | - | - | `frontend/src/app/(console)/content/lessons/page.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-02 | AC-US-CNT01-008-01, AC-US-CNT01-008-02, AC-US-CNT01-008-03, AC-US-CNT01-008-04, AC-US-CNT01-008-05, AC-US-CNT01-008-06, AC-US-CNT01-008-07 | TC-CNT01-008-E01, TC-CNT01-008-J01, TC-CNT01-008-E02, TC-CNT01-008-J02, TC-CNT01-008-E03, TC-CNT01-008-J03, TC-CNT01-008-E04, TC-CNT01-008-J04, TC-CNT01-008-E05, TC-CNT01-008-J05, TC-CNT01-008-E06, TC-CNT01-008-J06, TC-CNT01-008-E07, TC-CNT01-008-J07, TC-CNT01-008-C01, TC-CNT01-008-C02, TC-CNT01-008-C03, TC-CNT01-008-C04, TC-CNT01-008-C05, TC-CNT01-008-C09, TC-CNT01-008-C10, TC-CNT01-008-C11 | `frontend/src/features/content/components/StagesLessonsPage/StagesLessonsPage.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-03 | - | - | `frontend/src/features/content/components/StageGroup/StageGroup.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-04 | - | - | `frontend/src/features/content/components/LessonRow/LessonRow.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-05 | - | - | `frontend/src/features/content/components/LessonFilterBar/LessonFilterBar.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-06 | - | - | `frontend/src/features/content/components/AddStageDialog/AddStageDialog.tsx` | section 6, slice 8 |
| ST-CNT01-008-FE-07 | - | - | `frontend/src/features/content/hooks/useStageTree.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-08 | - | - | `frontend/src/features/content/hooks/useLessonList.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-09 | - | - | `frontend/src/features/content/hooks/useStageActions.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-10 | - | - | `frontend/src/features/content/hooks/useLessonActions.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-11 | - | - | `frontend/src/features/content/hooks/useIdempotentAction.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-12 | - | - | `frontend/src/features/content/hooks/content.keys.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-13 | - | - | `frontend/src/features/content/services/stage.service.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-14 | - | - | `frontend/src/features/content/services/lesson.service.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-15 | - | - | `frontend/src/features/content/schemas/stageSchema.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-16 | - | - | `frontend/src/features/content/types/lesson.types.ts` | section 6, slice 8 |
| ST-CNT01-008-FE-17 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 8 |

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
| TBD-CNT01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
