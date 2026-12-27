# Sub-tasks · US-CUS03-009 Customer reads the Awareness tips one at a time and can skip

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-009 Customer reads the Awareness tips one at a time and can skip |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 27 (3 security) |
| Contracts | API-PRG-03, API-PRG-04 |
| Items decided later (TBD) | TBD-CUS03-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-009-01 | AC-CUS-06-01 | Given the customer opens the first Awareness tip, when CUS-06 shows, then it shows the stage name 'Awareness' with a back arrow, the guide card, a segmented progress bar with 'Tip 1 of N' (N is the number of tips the tenant has), a picture, a heading and short text, and the buttons Continue and Skip. | TC-CUS03-009-J01 | TC-CUS03-009-E01 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-02 | AC-CUS-06-02 | Given the customer is on a tip, when the progress bar is read, then the current tip is red, tips seen are pink and tips skipped are amber, and each colour also has a text label so colour is not the only signal. | TC-CUS03-009-J02 | TC-CUS03-009-E02 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-03 | AC-CUS-06-03 | Given the customer is within the stage and not on the last tip, when the screen shows its primary button, then it reads 'Continue'. | TC-CUS03-009-J03 | TC-CUS03-009-E03 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-04 | AC-CUS-06-04 | Given the customer is on the last tip and every tip is seen, when the screen shows its primary button, then it reads 'Finish'. | TC-CUS03-009-J04 | TC-CUS03-009-E04 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-05 | AC-CUS-06-05 | Given a tip, when the customer taps Continue, then the tip is saved as seen (API-PRG-04 (US-CUS02-005)) and the next tip opens. | TC-CUS03-009-J05 | TC-CUS03-009-E05 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-06 | AC-CUS-06-06 | Given a tip, when the customer taps Skip, then the tip is saved as skipped, its segment turns amber and the next tip opens. | TC-CUS03-009-J06 | TC-CUS03-009-E06 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-07 | AC-CUS-06-07 | Given a skipped tip, when the customer has not gone back to it, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-009-J07 | TC-CUS03-009-E07 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-08 | AC-CUS-06-08 | Given the customer is on the first tip, when they tap the back arrow, then the home screen (CUS-05) opens. | TC-CUS03-009-J08 | TC-CUS03-009-E08 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-09 | AC-CUS-06-09 | Given the customer is on a later tip, when they tap the back arrow, then the previous tip opens. | TC-CUS03-009-J09 | TC-CUS03-009-E09 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-10 | AC-CUS-06-10 | Given a tip whose picture was made by AI, when it is shown, then the picture carries the label 'AI-generated picture'. | TC-CUS03-009-J10 | TC-CUS03-009-E10 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-11 | AC-CUS-06-11 | Given a tip whose picture was not made by AI, when it is shown, then no 'AI-generated picture' label is shown. | TC-CUS03-009-J11 | TC-CUS03-009-E11 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-12 | AC-CUS-06-12 | Given every picture, when it is shown, then it has alternative text from the content version. | TC-CUS03-009-J12 | TC-CUS03-009-E12 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-13 | AC-CUS-06-15 | Given the customer finishes the last tip with every tip seen, when they tap Finish, then the module is marked complete for this customer and CUS-08 opens. | TC-CUS03-009-J13 | TC-CUS03-009-E13 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-14 | AC-CUS-06-16 | Given a tip has text, when the customer has the tenant's inspection guide messages, then the tips shown are those of the tenant's own inspection guide and safety messages (for the first tenant: brakes, tyres, lamps and horn, mirrors, chain). | TC-CUS03-009-J14 | TC-CUS03-009-E14 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-15 | AC-CUS-06-17 | Given the customer's language is Hindi, when a tip opens, then the heading, text, guide card text, subtitles and buttons show in Hindi, and the tip number and progress stay the same. | TC-CUS03-009-J15 | TC-CUS03-009-E15 | ST-CUS03-009-FE-02 |
| {blue}AC-US-CUS03-009-16{/blue} | AC-CUS-06-18 | {blue}Given a tip that has no Hindi text, when the customer's language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked. {blue}{/blue} | TC-CUS03-009-J16 | TC-CUS03-009-E16 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-17 | AC-CUS-06-19 | Given a slow network, when the picture has not loaded, then the picture area shows a note that the picture is loading, and the tip text and audio are already shown. | TC-CUS03-009-J17 | TC-CUS03-009-E17 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-18 | AC-CUS-06-20 | Given the picture has not loaded, when the customer taps Continue or Skip, then the action works and the next tip opens. | TC-CUS03-009-J18 | TC-CUS03-009-E18 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-19 | AC-CUS-06-21 | Given a tip has a clip that is not available, when the tip opens, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-009-J19 | TC-CUS03-009-E19 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-20 | AC-CUS-06-22 | Given the customer reaches the last tip and 2 or more tips were skipped, when the last step shows, then a notice names the skipped tips (for example 'You skipped 2 tips: 2, 4') and asks whether to go back to them. | TC-CUS03-009-J20 | TC-CUS03-009-E20 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-21 | AC-CUS-06-23 | Given the skipped-tips notice, when the customer taps 'Go back to skipped tips', then the first skipped tip opens and the progress bar keeps the other tips' colours. | TC-CUS03-009-J21 | TC-CUS03-009-E21 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-22 | AC-CUS-06-24 | Given the skipped-tips notice, when the customer taps 'Not now', then the home screen opens and Awareness stays open, not done. | TC-CUS03-009-J22 | TC-CUS03-009-E22 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-23 | AC-CUS-06-25 | Given the customer goes back to a skipped tip and taps Continue, when it is saved, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-009-J23 | TC-CUS03-009-E23 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-24 | AC-CUS-06-26 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-009-J24 | TC-CUS03-009-E24 | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-25 | AC-SEC-CUS-06-01 | Given a stage that is not unlocked, when the customer reaches a lesson of it, then the server's refusal is shown as the home screen and no tip text is shown. | TC-CUS03-009-S01 (security) | - | ST-CUS03-009-FE-01 |
| AC-US-CUS03-009-26 | AC-SEC-CUS-06-04 | Given a tip heading or text that contains markup or script, when it is shown, then it is shown as text and does not run. | TC-CUS03-009-S02 (security) | - | ST-CUS03-009-FE-02 |
| AC-US-CUS03-009-27 | AC-SEC-CUS-06-05 | Given the customer double taps Continue, when the second tap arrives, then only one tip is saved and the screen moves one tip only. | TC-CUS03-009-S03 (security) | - | ST-CUS03-009-FE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-009-C03 | ST-CUS03-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS03-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-06-main | CUS-06 main | HF-CUS-06-lesson-tip-awareness.html |
| UX-CUS-06-hindi-text | CUS-06 Hindi text | HF-CUS-06-lesson-tip-awareness.html#hindi-text |
| UX-CUS-06-picture-slow-to-load | CUS-06 picture slow to load | HF-CUS-06-lesson-tip-awareness.html#picture-slow-to-load |
| UX-CUS-06-skipped-tips-offered-again | CUS-06 skipped tips offered again | HF-CUS-06-lesson-tip-awareness.html#skipped-tips-offered-again |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS03-009-FE-05 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS03-009-FE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-009-FE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageUnlockPolicy | ST-CUS03-002-BE-02 | ST-CUS03-009-FE-02 |
| VehiclePicker | ST-CUS03-010-FE-02 | ST-CUS03-009-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS03-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-009-IN-01 | supporting unit test | LessonTipUxSpec: run |
| 2 | ST-CUS03-009-FE-10 | supporting unit test | LessonText: (text, both languages) |
| 3 | ST-CUS03-009-FE-09 | supporting unit test | LessonClient: getLesson |
| 4 | ST-CUS03-009-FE-07 | supporting unit test | useLesson: useLesson |
| 5 | ST-CUS03-009-FE-08 | supporting unit test | useSaveTip: useSaveTip |
| 6 | ST-CUS03-009-FE-02 | TC-CUS03-009-E01, TC-CUS03-009-J01, TC-CUS03-009-E02, TC-CUS03-009-J02, TC-CUS03-009-E03, TC-CUS03-009-J03, TC-CUS03-009-E04, TC-CUS03-009-J04, TC-CUS03-009-E05, TC-CUS03-009-J05, TC-CUS03-009-E06, TC-CUS03-009-J06, TC-CUS03-009-E07, TC-CUS03-009-J07, TC-CUS03-009-E08, TC-CUS03-009-J08, TC-CUS03-009-E09, TC-CUS03-009-J09, TC-CUS03-009-E10, TC-CUS03-009-J10, TC-CUS03-009-E11, TC-CUS03-009-J11, TC-CUS03-009-E12, TC-CUS03-009-J12, TC-CUS03-009-E13, TC-CUS03-009-J13, TC-CUS03-009-E14, TC-CUS03-009-J14, TC-CUS03-009-E15, TC-CUS03-009-J15, TC-CUS03-009-E16, TC-CUS03-009-J16, TC-CUS03-009-E17, TC-CUS03-009-J17, TC-CUS03-009-E18, TC-CUS03-009-J18, TC-CUS03-009-E19, TC-CUS03-009-J19, TC-CUS03-009-E20, TC-CUS03-009-J20, TC-CUS03-009-E21, TC-CUS03-009-J21, TC-CUS03-009-E22, TC-CUS03-009-J22, TC-CUS03-009-E23, TC-CUS03-009-J23, TC-CUS03-009-E24, TC-CUS03-009-J24, TC-CUS03-009-S02, TC-CUS03-009-C03 | LessonTipPage: render |
| 7 | ST-CUS03-009-FE-03 | supporting unit test | TipPicture: render |
| 8 | ST-CUS03-009-FE-04 | supporting unit test | TipProgressBar: render |
| 9 | ST-CUS03-009-FE-05 | TC-CUS03-009-S03 | TipActions: onContinue, onSkip |
| 10 | ST-CUS03-009-FE-06 | supporting unit test | SkippedTipsNotice: render |
| 11 | ST-CUS03-009-FE-01 | TC-CUS03-009-S01 | LessonTipRoute: default |

## 5. The sub-tasks

### ST-CUS03-009-FE-01 LessonTipRoute

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx` (new). |
| Classes and methods | LessonTipRoute: default |
| What to do | **Call RouteGuard** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`default`:<br>1. Read stage and lesson from the address; both ids come from the programme list.<br>2. When the server answers 403 or 404 for the lesson show the home screen with no tip text (the refusal is not explained). |
| Depends on | useLesson (ST-CUS03-009-FE-07); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) |
| Test first | Cases TC-CUS03-009-S01. Component test: the route renders its feature component inside the shell and holds no logic. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx` |
| OWASP | A01 · AC-SEC-CUS-06-01 · A lesson of a stage not unlocked shows the home screen with no tip text |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks the whole screen; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-009-S01). The security test TC-CUS03-009-S01 of AC-SEC-CUS-06-01 passes, and `@owasp A01 AC-SEC-CUS-06-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-02 LessonTipPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` (new). Test file: `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.test.tsx`. |
| Classes and methods | LessonTipPage: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`showRefusal`: A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and the refusal is shown as the home screen; no tip is shown.<br>`hostPicker`: Show VehiclePicker only for a lesson that needs a model; the chosen model id goes with the lesson read.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); TipPicture.render (ST-CUS03-009-FE-03); TipProgressBar.render (ST-CUS03-009-FE-04); StageUnlockPolicy (ST-CUS03-002-BE-02); VehiclePicker (ST-CUS03-010-FE-02) |
| Test first | Cases TC-CUS03-009-C03, TC-CUS03-009-E01, TC-CUS03-009-E02, TC-CUS03-009-E03, TC-CUS03-009-E04, TC-CUS03-009-E05, TC-CUS03-009-E06, TC-CUS03-009-E07, TC-CUS03-009-E08, TC-CUS03-009-E09, TC-CUS03-009-E10, TC-CUS03-009-E11, TC-CUS03-009-E12, TC-CUS03-009-E13, TC-CUS03-009-E14, TC-CUS03-009-E15, TC-CUS03-009-E16, TC-CUS03-009-E17, TC-CUS03-009-E18, TC-CUS03-009-E19, TC-CUS03-009-E20, TC-CUS03-009-E21, TC-CUS03-009-E22, TC-CUS03-009-E23, TC-CUS03-009-E24, TC-CUS03-009-J01, TC-CUS03-009-J02, TC-CUS03-009-J03, TC-CUS03-009-J04, TC-CUS03-009-J05, TC-CUS03-009-J06, TC-CUS03-009-J07, TC-CUS03-009-J08, TC-CUS03-009-J09, TC-CUS03-009-J10, TC-CUS03-009-J11, TC-CUS03-009-J12, TC-CUS03-009-J13, TC-CUS03-009-J14, TC-CUS03-009-J15, TC-CUS03-009-J16, TC-CUS03-009-J17, TC-CUS03-009-J18, TC-CUS03-009-J19, TC-CUS03-009-J20, TC-CUS03-009-J21, TC-CUS03-009-J22, TC-CUS03-009-J23, TC-CUS03-009-J24, TC-CUS03-009-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` |
| OWASP | A03 · AC-SEC-CUS-06-04 · Tip heading and text are shown as text; script does not run |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks CUS-06 main; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-009-C03, TC-CUS03-009-E01, TC-CUS03-009-E02, TC-CUS03-009-E03, TC-CUS03-009-E04, TC-CUS03-009-E05, TC-CUS03-009-E06, TC-CUS03-009-E07, TC-CUS03-009-E08, TC-CUS03-009-E09, TC-CUS03-009-E10, TC-CUS03-009-E11, TC-CUS03-009-E12, TC-CUS03-009-E13, TC-CUS03-009-E14, TC-CUS03-009-E15, TC-CUS03-009-E16, TC-CUS03-009-E17, TC-CUS03-009-E18, TC-CUS03-009-E19, TC-CUS03-009-E20, TC-CUS03-009-E21, TC-CUS03-009-E22, TC-CUS03-009-E23, TC-CUS03-009-E24, TC-CUS03-009-J01, TC-CUS03-009-J02, TC-CUS03-009-J03, TC-CUS03-009-J04, TC-CUS03-009-J05, TC-CUS03-009-J06, TC-CUS03-009-J07, TC-CUS03-009-J08, TC-CUS03-009-J09, TC-CUS03-009-J10, TC-CUS03-009-J11, TC-CUS03-009-J12, TC-CUS03-009-J13, TC-CUS03-009-J14, TC-CUS03-009-J15, TC-CUS03-009-J16, TC-CUS03-009-J17, TC-CUS03-009-J18, TC-CUS03-009-J19, TC-CUS03-009-J20, TC-CUS03-009-J21, TC-CUS03-009-J22, TC-CUS03-009-J23, TC-CUS03-009-J24, TC-CUS03-009-S02). The security test TC-CUS03-009-S02 of AC-SEC-CUS-06-04 passes, and `@owasp A03 AC-SEC-CUS-06-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-03 TipPicture

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/TipPicture/TipPicture.tsx` (new). Test file: `frontend/src/features/programme/components/TipPicture/TipPicture.test.tsx`. |
| Classes and methods | TipPicture: render |
| What to do | `render`: Show the picture with its alternative text and the 'AI-generated picture' label when the flag is set. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipPicture/TipPicture.tsx` |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks CUS-06 main; CUS-06 picture slow to load; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-04 TipProgressBar

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/TipProgressBar/TipProgressBar.tsx` (new). Test file: `frontend/src/features/programme/components/TipProgressBar/TipProgressBar.test.tsx`. |
| Classes and methods | TipProgressBar: render |
| What to do | `render`: Show a segmented bar and the text 'Tip N of M' for the current tip. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipProgressBar/TipProgressBar.tsx` |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks CUS-06 main; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-05 TipActions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/TipActions/TipActions.tsx` (new). Test file: `frontend/src/features/programme/components/TipActions/TipActions.test.tsx`. |
| Classes and methods | TipActions: onContinue, onSkip |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`onContinue`:<br>1. Disable the button after the first tap until the answer arrives; useSaveTip makes one Idempotency-Key for this action and reuses it on retry, so a double tap saves one tip and the screen moves one tip only.<br>2. On network failure the save goes to OfflineAnswerQueue (cited).<br>`onSkip`: Disable the buttons; save the tip as skipped through useSaveTip with its Idempotency-Key; move to the next tip once. |
| Depends on | useSaveTip (ST-CUS03-009-FE-08); TipSaveClient.saveTip (owner epic or framework; use the stand-in port until it exists); OfflineAnswerQueue (owner epic or framework; use the stand-in port until it exists); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) |
| Test first | Cases TC-CUS03-009-S03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipActions/TipActions.tsx` |
| OWASP | A04 · AC-SEC-CUS-06-05 · A double tap on Continue saves one tip and moves one tip |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks CUS-06 main; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-009-S03). The security test TC-CUS03-009-S03 of AC-SEC-CUS-06-05 passes, and `@owasp A04 AC-SEC-CUS-06-05` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-06 SkippedTipsNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx` (new). Test file: `frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.test.tsx`. |
| Classes and methods | SkippedTipsNotice: render |
| What to do | `render`: Show 'You skipped N tips: ...' with the buttons 'Go back to skipped tips' and 'Not now'. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx` |
| HF reference | HF-CUS-06-lesson-tip-awareness.html; states main, hindi-text, picture-slow-to-load, skipped-tips-offered-again; blocks CUS-06 skipped tips offered again; UX cases UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-07 useLesson

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/hooks/useLesson.ts` (new). Test file: `frontend/src/features/programme/hooks/useLesson.test.ts`. |
| Classes and methods | useLesson: useLesson |
| What to do | `useLesson`:<br>1. Query LessonClient.getLesson with the key from programmeKeys.<br>2. Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit. |
| Depends on | LessonClient.getLesson (ST-CUS03-009-FE-09) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useLesson.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-06-lesson-tip-awareness.html; UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-08 useSaveTip

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/hooks/useSaveTip.ts` (new). Test file: `frontend/src/features/programme/hooks/useSaveTip.test.ts`. |
| Classes and methods | useSaveTip: useSaveTip |
| What to do | `useSaveTip`:<br>1. Make one Idempotency-Key for the action and reuse it on retry, so a double tap saves one tip.<br>2. Send through ProgressApi.save; on network failure OfflineAnswerQueue.add keeps it.<br>3. After success refetch the progress keys. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useSaveTip.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-06-lesson-tip-awareness.html; UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-09 LessonClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/services/lesson.service.ts` (new). Test file: `frontend/src/features/programme/services/lesson.service.test.ts`. |
| Classes and methods | LessonClient: getLesson |
| What to do | `getLesson`: GET API-PRG-03 with the lesson id and the model id; return tips, pictures, alternative texts. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/lesson.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-06-lesson-tip-awareness.html; UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-FE-10 LessonText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/programme-lesson.ts` (new). |
| Classes and methods | LessonText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 9: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-lesson.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-06-lesson-tip-awareness.html; UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-009-IN-01 LessonTipUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/lesson-tip.ux.spec.ts` (new). Test file: `frontend/tests/ux/lesson-tip.ux.spec.test.ts`. |
| Classes and methods | LessonTipUxSpec: run |
| What to do | `run`:<br>1. Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).<br>2. Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/lesson-tip.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-06-lesson-tip-awareness.html; UX-CUS-06-main, UX-CUS-06-hindi-text, UX-CUS-06-picture-slow-to-load, UX-CUS-06-skipped-tips-offered-again) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-009-FE-01 | AC-US-CUS03-009-25 | TC-CUS03-009-S01 | `frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-02 | AC-US-CUS03-009-01, AC-US-CUS03-009-02, AC-US-CUS03-009-03, AC-US-CUS03-009-04, AC-US-CUS03-009-05, AC-US-CUS03-009-06, AC-US-CUS03-009-07, AC-US-CUS03-009-08, AC-US-CUS03-009-09, AC-US-CUS03-009-10, AC-US-CUS03-009-11, AC-US-CUS03-009-12, AC-US-CUS03-009-13, AC-US-CUS03-009-14, AC-US-CUS03-009-15, {blue}AC-US-CUS03-009-16, AC-US-CUS03-009-17, AC-US-CUS03-009-18, AC-US-CUS03-009-19, AC-US-CUS03-009-20, AC-US-CUS03-009-21, AC-US-CUS03-009-22, AC-US-CUS03-009-23, AC-US-CUS03-009-24, AC-US-CUS03-009-26 | TC-CUS03-009-E01, TC-CUS03-009-J01, TC-CUS03-009-E02, TC-CUS03-009-J02, TC-CUS03-009-E03, TC-CUS03-009-J03, TC-CUS03-009-E04, TC-CUS03-009-J04, TC-CUS03-009-E05, TC-CUS03-009-J05, TC-CUS03-009-E06, TC-CUS03-009-J06, TC-CUS03-009-E07, TC-CUS03-009-J07, TC-CUS03-009-E08, TC-CUS03-009-J08, TC-CUS03-009-E09, TC-CUS03-009-J09, TC-CUS03-009-E10, TC-CUS03-009-J10, TC-CUS03-009-E11, TC-CUS03-009-J11, TC-CUS03-009-E12, TC-CUS03-009-J12, TC-CUS03-009-E13, TC-CUS03-009-J13, TC-CUS03-009-E14, TC-CUS03-009-J14, TC-CUS03-009-E15, TC-CUS03-009-J15, TC-CUS03-009-E16, TC-CUS03-009-J16, TC-CUS03-009-E17, TC-CUS03-009-J17, TC-CUS03-009-E18, TC-CUS03-009-J18, TC-CUS03-009-E19, TC-CUS03-009-J19, TC-CUS03-009-E20, TC-CUS03-009-J20, TC-CUS03-009-E21, TC-CUS03-009-J21, TC-CUS03-009-E22, TC-CUS03-009-J22, TC-CUS03-009-E23, TC-CUS03-009-J23, TC-CUS03-009-E24, TC-CUS03-009-J24, TC-CUS03-009-S02, TC-CUS03-009-C03 | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-03 | - | - | `frontend/src/features/programme/components/TipPicture/TipPicture.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-04 | - | - | `frontend/src/features/programme/components/TipProgressBar/TipProgressBar.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-05 | AC-US-CUS03-009-27 | TC-CUS03-009-S03 | `frontend/src/features/programme/components/TipActions/TipActions.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-06 | - | - | `frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx` | section 6, slice 9 |
| ST-CUS03-009-FE-07 | - | - | `frontend/src/features/programme/hooks/useLesson.ts` | section 6, slice 9 |
| ST-CUS03-009-FE-08 | - | - | `frontend/src/features/programme/hooks/useSaveTip.ts` | section 6, slice 9 |
| ST-CUS03-009-FE-09 | - | - | `frontend/src/features/programme/services/lesson.service.ts` | section 6, slice 9 |
| ST-CUS03-009-FE-10 | - | - | `frontend/resources/{en,hi}/programme-lesson.ts` | section 6, slice 9 |
| ST-CUS03-009-IN-01 | - | - | `frontend/tests/ux/lesson-tip.ux.spec.ts` | section 6, slice 9 |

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
| TBD-CUS03-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
