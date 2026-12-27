# Sub-tasks · US-CUS03-010 Customer reads the Education tips about their own bike and taps points on it

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-010 Customer reads the Education tips about their own bike and taps points on it |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 16 (3 security) |
| Contracts | API-PRG-03, API-PRG-05 |
| Items decided later (TBD) | TBD-CUS03-02, TBD-CUS03-03, TBD-CUS03-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-010-01 | AC-CUS-07-01 | Given the customer opens the Education lesson 'Know your bike' and the model is known, when CUS-07 shows, then it shows 'Education: know your bike' with a back arrow, the guide card, the customer's vehicle model in a picker, the progress bar, the vehicle picture with red points, a heading, short text, and Continue and Skip. | TC-CUS03-010-J01 | TC-CUS03-010-E01 | ST-CUS03-010-FE-01 |
| {blue}AC-US-CUS03-010-02{/blue} | AC-CUS-07-02 | {blue}Given the tenant has a vehicle model for this customer, when CUS-07 opens, then that model is selected (for example 'Hero Splendor+').{/blue} | TC-CUS03-010-J02 | TC-CUS03-010-E02 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-03 | AC-CUS-07-03 | Given no model is known for this customer, when CUS-07 opens, then the model chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-010-J03 | TC-CUS03-010-E03 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-04 | AC-CUS-07-04 | Given a covered model is selected, when the customer taps a red point on the picture, then a short note about that part of the vehicle opens (for example the side-stand engine cut-off). | TC-CUS03-010-J04 | TC-CUS03-010-E04 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-05 | AC-CUS-07-05 | Given a note is open, when the customer taps elsewhere or closes it, then the note closes and the same tip stays. | TC-CUS03-010-J05 | TC-CUS03-010-E05 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-06 | AC-CUS-07-06 | Given the customer picks another covered model in the picker, when the choice is made, then the picture, points and tips change to that model. | TC-CUS03-010-J06 | TC-CUS03-010-E06 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-07 | AC-CUS-07-07 | Given a tip on CUS-07, when the customer taps Continue, then it is saved as seen and the next tip opens; when they tap Skip, then it is saved as skipped and offered again before the stage is finished. | TC-CUS03-010-J07 | TC-CUS03-010-E07 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-08 | AC-CUS-07-08 | Given the customer is on the first tip of the lesson, when they tap the back arrow, then the stage-complete screen of the stage before (CUS-08) opens; on a later tip it opens the previous tip. | TC-CUS03-010-J08 | TC-CUS03-010-E08 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-09 | AC-CUS-07-09 | Given the tips of this lesson, when they are shown in the MVP, then they are text and pictures only. | TC-CUS03-010-J09 | TC-CUS03-010-E09 | ST-CUS03-010-FE-01 |
| {blue}AC-US-CUS03-010-10{/blue} | AC-CUS-07-10 | {blue}Given the customer's model is not one of the models the tenant covers, when CUS-07 opens, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown. {blue}{/blue} | TC-CUS03-010-J10 | TC-CUS03-010-E10 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-11 | AC-CUS-07-11 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-010-J11 | TC-CUS03-010-E11 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-12 | AC-CUS-07-12 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-010-J12 | TC-CUS03-010-E12 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-13 | AC-CUS-07-13 | Given the customer's language is Hindi, when a tip or a point note opens, then the heading, text, notes and buttons show in Hindi. | TC-CUS03-010-J13 | TC-CUS03-010-E13 | ST-CUS03-010-FE-01 |
| AC-US-CUS03-010-14 | AC-SEC-CUS-07-01 | Given the customer picks a model, when the server refuses an identifier that is not in the tenant's list, then the picker shows the standard message, keeps the earlier choice and nothing is saved. | TC-CUS03-010-S01 (security) | - | ST-CUS03-010-FE-02 |
| AC-US-CUS03-010-15 | AC-SEC-CUS-07-04 | Given point notes and tip text that contain markup, when they are shown, then they are shown as text and do not run. | TC-CUS03-010-S02 (security) | - | ST-CUS03-010-FE-03 |
| AC-US-CUS03-010-16 | AC-SEC-CUS-07-05 | Given a locked stage, when the customer reaches the Education lesson by a link, then the refusal is shown as the home screen and no tip is shown. | TC-CUS03-010-S03 (security) | - | ST-CUS03-010-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-010-C03 | ST-CUS03-010-FE-01 |
| API-PRG-05 | TC-CUS03-010-C05 | ST-CUS03-010-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS03-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-07-main | CUS-07 main | HF-CUS-07-lesson-tip-education-know-your-bike.html |
| UX-CUS-07-model-not-covered-general-tips | CUS-07 model not covered, general tips | HF-CUS-07-lesson-tip-education-know-your-bike.html#model-not-covered-general-tips |
| UX-CUS-07-hindi-text | CUS-07 Hindi text | HF-CUS-07-lesson-tip-education-know-your-bike.html#hindi-text |
| UX-CUS-07-point-note-open | CUS-07 point note open | HF-CUS-07-lesson-tip-education-know-your-bike.html#point-note-open |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS03-010-FE-03, ST-CUS03-010-FE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-010-FE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-010-FE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageUnlockPolicy | ST-CUS03-002-BE-02 | ST-CUS03-010-FE-01 |
| LessonClient | ST-CUS03-009-FE-09 | ST-CUS03-010-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS03-010-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-010-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-010-IN-01 | supporting unit test | EducationTipUxSpec: run |
| 2 | ST-CUS03-010-FE-08 | supporting unit test | VehicleText: (text, both languages) |
| 3 | ST-CUS03-010-FE-07 | supporting unit test | VehicleModelClient: listModels |
| 4 | ST-CUS03-010-FE-06 | supporting unit test | useVehicleModels: useVehicleModels |
| 5 | ST-CUS03-010-FE-01 | TC-CUS03-010-E01, TC-CUS03-010-J01, TC-CUS03-010-E02, TC-CUS03-010-J02, TC-CUS03-010-E03, TC-CUS03-010-J03, TC-CUS03-010-E04, TC-CUS03-010-J04, TC-CUS03-010-E05, TC-CUS03-010-J05, TC-CUS03-010-E06, TC-CUS03-010-J06, TC-CUS03-010-E07, TC-CUS03-010-J07, TC-CUS03-010-E08, TC-CUS03-010-J08, TC-CUS03-010-E09, TC-CUS03-010-J09, TC-CUS03-010-E10, TC-CUS03-010-J10, TC-CUS03-010-E11, TC-CUS03-010-J11, TC-CUS03-010-E12, TC-CUS03-010-J12, TC-CUS03-010-E13, TC-CUS03-010-J13, TC-CUS03-010-S03, TC-CUS03-010-C03, TC-CUS03-010-C05 | LessonTipPage: showRefusal, hostPicker |
| 6 | ST-CUS03-010-FE-02 | TC-CUS03-010-S01 | VehiclePicker: render, onPick |
| 7 | ST-CUS03-010-FE-03 | TC-CUS03-010-S02 | HotspotPicture: render, onPoint |
| 8 | ST-CUS03-010-FE-04 | supporting unit test | PointNote: render |
| 9 | ST-CUS03-010-FE-05 | supporting unit test | GeneralTipsNotice: render |

## 5. The sub-tasks

### ST-CUS03-010-FE-01 LessonTipPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` (extend). Test file: `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.test.tsx`. |
| Classes and methods | LessonTipPage: showRefusal, hostPicker |
| What to do | **Call RouteGuard** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`showRefusal`: A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and the refusal is shown as the home screen; no tip is shown.<br>`hostPicker`: Show VehiclePicker only for a lesson that needs a model; the chosen model id goes with the lesson read.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StageUnlockPolicy (ST-CUS03-002-BE-02); VehiclePicker (ST-CUS03-010-FE-02) |
| Test first | Cases TC-CUS03-010-C03, TC-CUS03-010-C05, TC-CUS03-010-E01, TC-CUS03-010-E02, TC-CUS03-010-E03, TC-CUS03-010-E04, TC-CUS03-010-E05, TC-CUS03-010-E06, TC-CUS03-010-E07, TC-CUS03-010-E08, TC-CUS03-010-E09, TC-CUS03-010-E10, TC-CUS03-010-E11, TC-CUS03-010-E12, TC-CUS03-010-E13, TC-CUS03-010-J01, TC-CUS03-010-J02, TC-CUS03-010-J03, TC-CUS03-010-J04, TC-CUS03-010-J05, TC-CUS03-010-J06, TC-CUS03-010-J07, TC-CUS03-010-J08, TC-CUS03-010-J09, TC-CUS03-010-J10, TC-CUS03-010-J11, TC-CUS03-010-J12, TC-CUS03-010-J13, TC-CUS03-010-S03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` |
| OWASP | A01 · AC-SEC-CUS-07-05 · A locked Education lesson reached by a link shows the home screen |
| HF reference | HF-CUS-07-lesson-tip-education-know-your-bike.html; states main, model-not-covered-general-tips, hindi-text, point-note-open; blocks the whole screen; UX cases UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-010-C03, TC-CUS03-010-C05, TC-CUS03-010-E01, TC-CUS03-010-E02, TC-CUS03-010-E03, TC-CUS03-010-E04, TC-CUS03-010-E05, TC-CUS03-010-E06, TC-CUS03-010-E07, TC-CUS03-010-E08, TC-CUS03-010-E09, TC-CUS03-010-E10, TC-CUS03-010-E11, TC-CUS03-010-E12, TC-CUS03-010-E13, TC-CUS03-010-J01, TC-CUS03-010-J02, TC-CUS03-010-J03, TC-CUS03-010-J04, TC-CUS03-010-J05, TC-CUS03-010-J06, TC-CUS03-010-J07, TC-CUS03-010-J08, TC-CUS03-010-J09, TC-CUS03-010-J10, TC-CUS03-010-J11, TC-CUS03-010-J12, TC-CUS03-010-J13, TC-CUS03-010-S03). The security test TC-CUS03-010-S03 of AC-SEC-CUS-07-05 passes, and `@owasp A01 AC-SEC-CUS-07-05` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-02 VehiclePicker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/VehiclePicker/VehiclePicker.tsx` (new). Test file: `frontend/src/features/programme/components/VehiclePicker/VehiclePicker.test.tsx`. |
| Classes and methods | VehiclePicker: render, onPick |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`render`: Show 'Which vehicle do you ride?' with covered models first and 'Another model' last.<br>`onPick`:<br>1. Send the chosen model id with the lesson read (API-PRG-03).<br>2. When the server refuses the id (422) keep the earlier choice, show the standard message and save nothing.<br>3. The list comes from useVehicleModels; the screen never builds an id. |
| Depends on | useVehicleModels (ST-CUS03-010-FE-06); LessonClient.getLesson (ST-CUS03-009-FE-09); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS03-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/VehiclePicker/VehiclePicker.tsx` |
| OWASP | A03 · AC-SEC-CUS-07-01 · A refused model id keeps the earlier choice and saves nothing |
| HF reference | HF-CUS-07-lesson-tip-education-know-your-bike.html; states main, model-not-covered-general-tips, hindi-text, point-note-open; blocks CUS-07 main; UX cases UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-010-S01). The security test TC-CUS03-010-S01 of AC-SEC-CUS-07-01 passes, and `@owasp A03 AC-SEC-CUS-07-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-03 HotspotPicture

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/HotspotPicture/HotspotPicture.tsx` (new). Test file: `frontend/src/features/programme/components/HotspotPicture/HotspotPicture.test.tsx`. |
| Classes and methods | HotspotPicture: render, onPoint |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Draw the picture with its alternative text and one button per point; a generic picture has no points.<br>`onPoint`: Set the chosen point; PointNote shows its text; tapping again closes it. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); PointNote (ST-CUS03-010-FE-04) |
| Test first | Cases TC-CUS03-010-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/HotspotPicture/HotspotPicture.tsx` |
| OWASP | A03 · AC-SEC-CUS-07-04 · Point notes and tip text are shown as text; script does not run |
| HF reference | HF-CUS-07-lesson-tip-education-know-your-bike.html; states main, model-not-covered-general-tips, hindi-text, point-note-open; blocks CUS-07 main; CUS-07 model not covered, general tips; CUS-07 point note open; UX cases UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-010-S02). The security test TC-CUS03-010-S02 of AC-SEC-CUS-07-04 passes, and `@owasp A03 AC-SEC-CUS-07-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-04 PointNote

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/PointNote/PointNote.tsx` (new). Test file: `frontend/src/features/programme/components/PointNote/PointNote.test.tsx`. |
| Classes and methods | PointNote: render |
| What to do | `render`: Show the text of the chosen point as plain text (OutputEncoder.render); nothing when none is chosen. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/PointNote/PointNote.tsx` |
| HF reference | HF-CUS-07-lesson-tip-education-know-your-bike.html; states main, model-not-covered-general-tips, hindi-text, point-note-open; blocks CUS-07 main; CUS-07 point note open; UX cases UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-05 GeneralTipsNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx` (new). Test file: `frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.test.tsx`. |
| Classes and methods | GeneralTipsNotice: render |
| What to do | `render`: Show 'We do not have tips for your model yet' and the 'General tips' label; text from the language files. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx` |
| HF reference | HF-CUS-07-lesson-tip-education-know-your-bike.html; states main, model-not-covered-general-tips, hindi-text, point-note-open; blocks CUS-07 model not covered, general tips; UX cases UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-06 useVehicleModels

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/hooks/useVehicleModels.ts` (new). Test file: `frontend/src/features/programme/hooks/useVehicleModels.test.ts`. |
| Classes and methods | useVehicleModels: useVehicleModels |
| What to do | `useVehicleModels`:<br>1. Query VehicleModelClient.listModels with the key from programmeKeys.<br>2. Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit. |
| Depends on | VehicleModelClient.listModels (ST-CUS03-010-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useVehicleModels.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-07-lesson-tip-education-know-your-bike.html; UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-07 VehicleModelClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/services/vehicle-model.service.ts` (new). Test file: `frontend/src/features/programme/services/vehicle-model.service.test.ts`. |
| Classes and methods | VehicleModelClient: listModels |
| What to do | `listModels`: GET API-PRG-05 with page size and search; return id, name, covered. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/vehicle-model.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-07-lesson-tip-education-know-your-bike.html; UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-FE-08 VehicleText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/programme-vehicle.ts` (new). |
| Classes and methods | VehicleText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 10: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-vehicle.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-07-lesson-tip-education-know-your-bike.html; UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-010-IN-01 EducationTipUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/education-tip.ux.spec.ts` (new). Test file: `frontend/tests/ux/education-tip.ux.spec.test.ts`. |
| Classes and methods | EducationTipUxSpec: run |
| What to do | `run`:<br>1. Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).<br>2. Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/education-tip.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-07-lesson-tip-education-know-your-bike.html; UX-CUS-07-main, UX-CUS-07-model-not-covered-general-tips, UX-CUS-07-hindi-text, UX-CUS-07-point-note-open) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-010-FE-01 | AC-US-CUS03-010-01, {blue}AC-US-CUS03-010-02, AC-US-CUS03-010-03, AC-US-CUS03-010-04, AC-US-CUS03-010-05, AC-US-CUS03-010-06, AC-US-CUS03-010-07, AC-US-CUS03-010-08, AC-US-CUS03-010-09, {blue}AC-US-CUS03-010-10, AC-US-CUS03-010-11, AC-US-CUS03-010-12, AC-US-CUS03-010-13, AC-US-CUS03-010-16 | TC-CUS03-010-E01, TC-CUS03-010-J01, TC-CUS03-010-E02, TC-CUS03-010-J02, TC-CUS03-010-E03, TC-CUS03-010-J03, TC-CUS03-010-E04, TC-CUS03-010-J04, TC-CUS03-010-E05, TC-CUS03-010-J05, TC-CUS03-010-E06, TC-CUS03-010-J06, TC-CUS03-010-E07, TC-CUS03-010-J07, TC-CUS03-010-E08, TC-CUS03-010-J08, TC-CUS03-010-E09, TC-CUS03-010-J09, TC-CUS03-010-E10, TC-CUS03-010-J10, TC-CUS03-010-E11, TC-CUS03-010-J11, TC-CUS03-010-E12, TC-CUS03-010-J12, TC-CUS03-010-E13, TC-CUS03-010-J13, TC-CUS03-010-S03, TC-CUS03-010-C03, TC-CUS03-010-C05 | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` | section 6, slice 10 |
| ST-CUS03-010-FE-02 | AC-US-CUS03-010-14 | TC-CUS03-010-S01 | `frontend/src/features/programme/components/VehiclePicker/VehiclePicker.tsx` | section 6, slice 10 |
| ST-CUS03-010-FE-03 | AC-US-CUS03-010-15 | TC-CUS03-010-S02 | `frontend/src/features/programme/components/HotspotPicture/HotspotPicture.tsx` | section 6, slice 10 |
| ST-CUS03-010-FE-04 | - | - | `frontend/src/features/programme/components/PointNote/PointNote.tsx` | section 6, slice 10 |
| ST-CUS03-010-FE-05 | - | - | `frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx` | section 6, slice 10 |
| ST-CUS03-010-FE-06 | - | - | `frontend/src/features/programme/hooks/useVehicleModels.ts` | section 6, slice 10 |
| ST-CUS03-010-FE-07 | - | - | `frontend/src/features/programme/services/vehicle-model.service.ts` | section 6, slice 10 |
| ST-CUS03-010-FE-08 | - | - | `frontend/resources/{en,hi}/programme-vehicle.ts` | section 6, slice 10 |
| ST-CUS03-010-IN-01 | - | - | `frontend/tests/ux/education-tip.ux.spec.ts` | section 6, slice 10 |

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
| TBD-CUS03-02/TBD-CUS03-03/TBD-CUS03-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
