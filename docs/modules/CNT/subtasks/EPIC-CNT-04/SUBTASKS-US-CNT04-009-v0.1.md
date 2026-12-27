# Sub-tasks · US-CNT04-009 Content Owner uploads, checks and orders the answer videos (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-009 Content Owner uploads, checks and orders the answer videos (phase 2) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 17 |
| Acceptance criteria | 4 (0 security) |
| Contracts | API-CNT-25, API-CNT-26, API-CNT-27, API-CNT-28, API-CNT-29 |
| Items decided later (TBD) | TBD-CNT04-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-009-01 | AC-CNT04-48-03 | Given the video table, when it is shown, then a published video has the actions Preview and Retire and a draft or in-review video has Preview and Publish. | TC-CNT04-009-J01 | TC-CNT04-009-E01 | ST-CNT04-009-FE-02 |
| AC-US-CNT04-009-02 | AC-CNT04-48-04 | Given a tenant with no video, when the page loads, then the cards show 0 and the page shows 'No videos yet' with Upload one video and Upload many files, and 'No suggested questions yet' in the shown-first list. | TC-CNT04-009-J02 | TC-CNT04-009-E02 | ST-CNT04-009-FE-02 |
| AC-US-CNT04-009-03 | AC-CNT04-48-14 | Given uploads in progress, when the page shows them, then each file has a name, a percentage bar and a text (Waiting, Uploading with MB sent, Done checking), and a Cancel upload button stops the files that are not finished. | TC-CNT04-009-J03 | TC-CNT04-009-E03 | ST-CNT04-009-FE-02 |
| AC-US-CNT04-009-04 | AC-CNT04-48-18 | Given the page note 'Videos are recorded outside the platform', when the page loads, then it is shown; no operation on this page makes or changes a video by speech or lip-sync. | TC-CNT04-009-J04 | TC-CNT04-009-E04 | ST-CNT04-009-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-25 | TC-CNT04-009-C25 | ST-CNT04-009-FE-02 |
| API-CNT-26 | TC-CNT04-009-C26 | ST-CNT04-009-FE-02 |
| API-CNT-27 | TC-CNT04-009-C27 | ST-CNT04-009-FE-02 |
| API-CNT-28 | TC-CNT04-009-C28 | ST-CNT04-009-FE-02 |
| API-CNT-29 | TC-CNT04-009-C29 | ST-CNT04-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT04-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-48-main | CNT-48 main view | HF-CNT-48-answer-videos.html |
| UX-CNT-48-no-videos-yet | CNT-48 no videos yet | HF-CNT-48-answer-videos.html#no-videos-yet |
| UX-CNT-48-upload-in-progress | CNT-48 upload in progress | HF-CNT-48-answer-videos.html#upload-in-progress |
| UX-CNT-48-file-refused | CNT-48 file refused | HF-CNT-48-answer-videos.html#file-refused |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT04-009-FE-02 |

## 4. Work order (test first)

Start with card ST-CNT04-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-009-FE-16 | supporting unit test | AnswerVideoTypes: (types) |
| 2 | ST-CNT04-009-FE-17 | supporting unit test | AddressMap (videos): (ROUTES: videos) |
| 3 | ST-CNT04-009-FE-15 | supporting unit test | AnswerVideoSchema: parse |
| 4 | ST-CNT04-009-FE-14 | supporting unit test | AnswerVideoApi: list, register, save, remove, replaceShownFirst, check |
| 5 | ST-CNT04-009-FE-11 | supporting unit test | useVideoList: (hook) |
| 6 | ST-CNT04-009-FE-12 | supporting unit test | useVideoActions: (hook) |
| 7 | ST-CNT04-009-FE-13 | supporting unit test | useShownFirst: (hook) |
| 8 | ST-CNT04-009-FE-02 | TC-CNT04-009-E01, TC-CNT04-009-J01, TC-CNT04-009-E02, TC-CNT04-009-J02, TC-CNT04-009-E03, TC-CNT04-009-J03, TC-CNT04-009-E04, TC-CNT04-009-J04, TC-CNT04-009-C25, TC-CNT04-009-C26, TC-CNT04-009-C27, TC-CNT04-009-C28, TC-CNT04-009-C29 | AnswerVideosPage: render |
| 9 | ST-CNT04-009-FE-03 | supporting unit test | VideoCountTiles: render |
| 10 | ST-CNT04-009-FE-04 | supporting unit test | VideoFilterBar: render |
| 11 | ST-CNT04-009-FE-05 | supporting unit test | VideoTable: render |
| 12 | ST-CNT04-009-FE-06 | supporting unit test | VideoThumb: render |
| 13 | ST-CNT04-009-FE-07 | supporting unit test | ShownFirstCard: render |
| 14 | ST-CNT04-009-FE-08 | supporting unit test | UploadOneDialog: render |
| 15 | ST-CNT04-009-FE-09 | supporting unit test | UploadManyDialog: render |
| 16 | ST-CNT04-009-FE-10 | supporting unit test | UploadProgressCard: render |
| 17 | ST-CNT04-009-FE-01 | supporting unit test | route /content/videos: (renders AnswerVideosPage) |

## 5. The sub-tasks

### ST-CNT04-009-FE-01 route /content/videos (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/videos/page.tsx` (new). |
| Classes and methods | route /content/videos: (renders AnswerVideosPage) |
| What to do | 1. LLD says: (renders AnswerVideosPage)<br>2. Per the LLD slice 9: (renders AnswerVideosPage) |
| Depends on | AnswerVideosPage (ST-CNT04-009-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/app/(console)/content/videos/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-02 AnswerVideosPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/components/AnswerVideosPage/AnswerVideosPage.tsx` (new). Test file: `frontend/src/features/content/components/AnswerVideosPage/AnswerVideosPage.test.tsx`. |
| Classes and methods | AnswerVideosPage: render |
| What to do | `render`:<br>1. useVideoList reads API-CNT-25 (server side, B19) with the filters; VideoCountTiles shows the counts.<br>2. VideoTable shows thumb, title, answer, category, language, length, status Pill and actions Edit, Publish, Retire, Delete (ConfirmDialog).<br>3. ShownFirstCard shows up to 8 questions in order (cnt-seq) with Move, Remove and Save (API-CNT-29).<br>4. Empty state when no videos; every text goes through OutputEncoder.render (shown as text).<br>5. State-changing calls use useIdempotentAction.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useVideoList (ST-CNT04-009-FE-11); VideoCountTiles (ST-CNT04-009-FE-03); VideoTable (ST-CNT04-009-FE-05); ShownFirstCard (ST-CNT04-009-FE-07); StateMessage (owner epic or framework; use the stand-in port until it exists); Pill (owner epic or framework; use the stand-in port until it exists); ConfirmDialog (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CNT04-009-C25, TC-CNT04-009-C26, TC-CNT04-009-C27, TC-CNT04-009-C28, TC-CNT04-009-C29, TC-CNT04-009-E01, TC-CNT04-009-E02, TC-CNT04-009-E03, TC-CNT04-009-E04, TC-CNT04-009-J01, TC-CNT04-009-J02, TC-CNT04-009-J03, TC-CNT04-009-J04. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/AnswerVideosPage/AnswerVideosPage.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Page head and Upload actions; UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-009-C25, TC-CNT04-009-C26, TC-CNT04-009-C27, TC-CNT04-009-C28, TC-CNT04-009-C29, TC-CNT04-009-E01, TC-CNT04-009-E02, TC-CNT04-009-E03, TC-CNT04-009-E04, TC-CNT04-009-J01, TC-CNT04-009-J02, TC-CNT04-009-J03, TC-CNT04-009-J04). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-03 VideoCountTiles (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/VideoCountTiles/VideoCountTiles.tsx` (new). Test file: `frontend/src/features/content/components/VideoCountTiles/VideoCountTiles.test.tsx`. |
| Classes and methods | VideoCountTiles: render |
| What to do | `render`: Show the counts of AnswerVideoApi.list tiles for each state. |
| Depends on | AnswerVideoApi.list (ST-CNT04-009-FE-14) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/VideoCountTiles/VideoCountTiles.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Tile grid; UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-04 VideoFilterBar (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/VideoFilterBar/VideoFilterBar.tsx` (new). Test file: `frontend/src/features/content/components/VideoFilterBar/VideoFilterBar.test.tsx`. |
| Classes and methods | VideoFilterBar: render |
| What to do | `render`: Show search, category, language and status; send them to AnswerVideoApi.list. |
| Depends on | AnswerVideoApi.list (ST-CNT04-009-FE-14) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/VideoFilterBar/VideoFilterBar.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Toolbar; UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-05 VideoTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/VideoTable/VideoTable.tsx` (new). Test file: `frontend/src/features/content/components/VideoTable/VideoTable.test.tsx`. |
| Classes and methods | VideoTable: render |
| What to do | `render`: Show thumb, title, answer code, language, length, state; row actions publish, retire, remove; the empty state when none. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/VideoTable/VideoTable.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Card Videos (cnt-vt, cnt-thumb); UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-06 VideoThumb (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/VideoThumb/VideoThumb.tsx` (new). Test file: `frontend/src/features/content/components/VideoThumb/VideoThumb.test.tsx`. |
| Classes and methods | VideoThumb: render |
| What to do | `render`: Show the picture of the video or a placeholder when none. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/VideoThumb/VideoThumb.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Card Videos (cnt-vt, cnt-thumb); UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-07 ShownFirstCard (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.tsx` (new). Test file: `frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.test.tsx`. |
| Classes and methods | ShownFirstCard: render |
| What to do | `render`: Show up to 8 questions in order; allow reorder and removal; send the whole list through AnswerVideoApi.replaceShownFirst. |
| Depends on | AnswerVideoApi.replaceShownFirst (ST-CNT04-009-FE-14) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Card Shown first in the avatar window (up to 8) (cnt-seq); UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-08 UploadOneDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/UploadOneDialog/UploadOneDialog.tsx` (new). Test file: `frontend/src/features/content/components/UploadOneDialog/UploadOneDialog.test.tsx`. |
| Classes and methods | UploadOneDialog: render |
| What to do | `render`: Choose the file and the approved answer, language, title and category; useFileUpload sends the file through the file operations of CNT-01 and shows UploadProgressCard (cnt-bar); on success AnswerVideoApi.register; a refused file shows the reason of the 422 in a StateMessage. |
| Depends on | useFileUpload (owner epic or framework; use the stand-in port until it exists); UploadProgressCard (ST-CNT04-009-FE-10); AnswerVideoApi.register (ST-CNT04-009-FE-14); StateMessage (owner epic or framework; use the stand-in port until it exists) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/UploadOneDialog/UploadOneDialog.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Modal Upload one video; UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-09 UploadManyDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/UploadManyDialog/UploadManyDialog.tsx` (new). Test file: `frontend/src/features/content/components/UploadManyDialog/UploadManyDialog.test.tsx`. |
| Classes and methods | UploadManyDialog: render |
| What to do | `render`: TBD-CNT04-01. Choose many files; each goes through useFileUpload; AnswerVideoApi.check shows ready, link later and refused; Save drafts calls register for the ready ones. |
| Depends on | useFileUpload (owner epic or framework; use the stand-in port until it exists); AnswerVideoApi.check (ST-CNT04-009-FE-14) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/UploadManyDialog/UploadManyDialog.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Modal Upload many files; UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-10 UploadProgressCard (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/UploadProgressCard/UploadProgressCard.tsx` (new). Test file: `frontend/src/features/content/components/UploadProgressCard/UploadProgressCard.test.tsx`. |
| Classes and methods | UploadProgressCard: render |
| What to do | `render`: Show one line per file with the progress of useFileUpload; the refused state shows the reason from the check. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/UploadProgressCard/UploadProgressCard.tsx` |
| HF reference | HF-CNT-48-answer-videos.html; states main, no-videos-yet, upload-in-progress, file-refused; blocks Card Upload in progress (cnt-bar); UX cases UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-11 useVideoList (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useVideoList.ts` (new). Test file: `frontend/src/features/content/hooks/useVideoList.test.ts`. |
| Classes and methods | useVideoList: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/hooks/useVideoList.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-12 useVideoActions (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useVideoActions.ts` (new). Test file: `frontend/src/features/content/hooks/useVideoActions.test.ts`. |
| Classes and methods | useVideoActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/hooks/useVideoActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-13 useShownFirst (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useShownFirst.ts` (new). Test file: `frontend/src/features/content/hooks/useShownFirst.test.ts`. |
| Classes and methods | useShownFirst: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/hooks/useShownFirst.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-14 AnswerVideoApi (phase 2)

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/services/answer-video.service.ts` (new). Test file: `frontend/src/features/content/services/answer-video.service.test.ts`. |
| Classes and methods | AnswerVideoApi: list, register, save, remove, replaceShownFirst, check |
| What to do | `list`: GET the list route (API-CNT-25) through the shared api client.<br>`register`: POST the register route (API-CNT-26) with an Idempotency-Key.<br>`save`: PUT the update route (API-CNT-27) with an Idempotency-Key.<br>`remove`: DELETE the route (API-CNT-28); expect 204.<br>`replaceShownFirst`: PUT the list route (API-CNT-29) with at most 8 ids.<br>`check`: POST the bulk check route (TBD-CNT04-01); nothing is saved. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/services/answer-video.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-15 AnswerVideoSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/answerVideoSchema.ts` (new). Test file: `frontend/src/features/content/schemas/answerVideoSchema.test.ts`. |
| Classes and methods | AnswerVideoSchema: parse |
| What to do | `parse`: Require answer, language, title and file id; refuse anything else with a field error; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/schemas/answerVideoSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-16 AnswerVideoTypes (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/types/answer-video.types.ts` (new). Test file: `frontend/src/features/content/types/answer-video.types.test.ts`. |
| Classes and methods | AnswerVideoTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 9: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/types/answer-video.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-009-FE-17 AddressMap (videos) (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap (videos): (ROUTES: videos) |
| What to do | 1. LLD says: (ROUTES: videos)<br>2. Per the LLD slice 9: (ROUTES: videos) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT04-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-48-answer-videos.html; UX-CNT-48-main, UX-CNT-48-no-videos-yet, UX-CNT-48-upload-in-progress, UX-CNT-48-file-refused) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-009-FE-01 | - | - | `frontend/src/app/(console)/content/videos/page.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-02 | AC-US-CNT04-009-01, AC-US-CNT04-009-02, AC-US-CNT04-009-03, AC-US-CNT04-009-04 | TC-CNT04-009-E01, TC-CNT04-009-J01, TC-CNT04-009-E02, TC-CNT04-009-J02, TC-CNT04-009-E03, TC-CNT04-009-J03, TC-CNT04-009-E04, TC-CNT04-009-J04, TC-CNT04-009-C25, TC-CNT04-009-C26, TC-CNT04-009-C27, TC-CNT04-009-C28, TC-CNT04-009-C29 | `frontend/src/features/content/components/AnswerVideosPage/AnswerVideosPage.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-03 | - | - | `frontend/src/features/content/components/VideoCountTiles/VideoCountTiles.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-04 | - | - | `frontend/src/features/content/components/VideoFilterBar/VideoFilterBar.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-05 | - | - | `frontend/src/features/content/components/VideoTable/VideoTable.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-06 | - | - | `frontend/src/features/content/components/VideoThumb/VideoThumb.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-07 | - | - | `frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-08 | - | - | `frontend/src/features/content/components/UploadOneDialog/UploadOneDialog.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-09 | - | - | `frontend/src/features/content/components/UploadManyDialog/UploadManyDialog.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-10 | - | - | `frontend/src/features/content/components/UploadProgressCard/UploadProgressCard.tsx` | section 6, slice 9 |
| ST-CNT04-009-FE-11 | - | - | `frontend/src/features/content/hooks/useVideoList.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-12 | - | - | `frontend/src/features/content/hooks/useVideoActions.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-13 | - | - | `frontend/src/features/content/hooks/useShownFirst.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-14 | - | - | `frontend/src/features/content/services/answer-video.service.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-15 | - | - | `frontend/src/features/content/schemas/answerVideoSchema.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-16 | - | - | `frontend/src/features/content/types/answer-video.types.ts` | section 6, slice 9 |
| ST-CNT04-009-FE-17 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 9 |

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
| TBD-CNT04-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
