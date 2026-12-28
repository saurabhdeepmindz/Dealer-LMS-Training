# PRD · Sprint S16 · Release R8

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S16 is the second and last sprint of release R8 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics); it closes R8. S15 built the home screen CUS-05 and the slot of the assistant guide card. S16 builds the two tip screens of EPIC-CUS-03: the Awareness tip screen CUS-06 (US-CUS03-009), where the customer reads the tips of a stage one at a time, can continue or skip, sees a segmented progress bar, is offered the skipped tips again at the last tip and finishes the stage; and the Education tip screen CUS-07 (US-CUS03-010), the same page with the vehicle model picker, the picture with red points that open short notes and the general tips shown when the model is not covered. Both screens read the lesson (API-PRG-03, built in S14), save each tip as seen or skipped (API-PRG-04, built in S10) and list the vehicle models (API-PRG-05, built in S13). S16 has no back-end card. Because it closes R8 it ends with the release gate of R8 and the sections 4 and 5 of `docs/releases/R8/RELEASE.md`.

| Item | Value |
|---|---|
| Release | R8 (S15 and S16); S16 is the second sprint and closes the release |
| Epic | EPIC-CUS-03 Learning: home, stages and lesson tips |
| Stories | US-CUS03-009 (front end), US-CUS03-010 (front end) |
| Cards | 20: US-CUS03-009: 11, US-CUS03-010: 9 |
| Contracts | API-PRG-03 (client built here, route built in S14), API-PRG-04 (called as built in S10), API-PRG-05 (client built here, route built in S13) |
| Screens | CUS-06 Lesson tip, Awareness (HF-CUS-06) and CUS-07 Lesson tip, Education: know your bike (HF-CUS-07) |
| Dates | to be set at sprint planning |
| UAT week | to be set (the owner sets it; the screens to judge are listed in section 9) |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-03/SUBTASKS-US-CUS03-009` and `010`). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour (see the DECISIONS-LOG).{/blue} Both stories give their test pack to the page card (ST-CUS03-009-FE-02 and ST-CUS03-010-FE-01, which are two cards for one file, `LessonTipPage.tsx`). The E cases of the documents are Playwright cases; no browser is available here, so they are written as component tests that carry the same case ids (as in S08, S10, S12 and S15).

### US-CUS03-009 - Customer reads the Awareness tips one at a time and can skip

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-009-01 | AC-CUS-06-01 | Given the customer opens the first Awareness tip, when CUS-06 shows, then it shows the stage name with a back arrow, the guide card, a segmented progress bar with 'Tip 1 of N', a picture, a heading and short text, and the buttons Continue and Skip. | TC-CUS03-009-J01 | TC-CUS03-009-E01 | FE-02 |
| AC-US-CUS03-009-02 | AC-CUS-06-02 | Given the customer is on a tip, when the progress bar is read, then the current tip is red, tips seen are pink and tips skipped are amber, and each colour also has a text label. | TC-CUS03-009-J02 | TC-CUS03-009-E02 | FE-02 |
| AC-US-CUS03-009-03 | AC-CUS-06-03 | Given the customer is not on the last tip, when the screen shows its primary button, then it reads 'Continue'. | TC-CUS03-009-J03 | TC-CUS03-009-E03 | FE-02 |
| AC-US-CUS03-009-04 | AC-CUS-06-04 | Given the customer is on the last tip and every tip is seen, when the screen shows its primary button, then it reads 'Finish'. | TC-CUS03-009-J04 | TC-CUS03-009-E04 | FE-02 |
| AC-US-CUS03-009-05 | AC-CUS-06-05 | Given a tip, when the customer taps Continue, then the tip is saved as seen (API-PRG-04) and the next tip opens. | TC-CUS03-009-J05 | TC-CUS03-009-E05 | FE-02 |
| AC-US-CUS03-009-06 | AC-CUS-06-06 | Given a tip, when the customer taps Skip, then the tip is saved as skipped, its segment turns amber and the next tip opens. | TC-CUS03-009-J06 | TC-CUS03-009-E06 | FE-02 |
| AC-US-CUS03-009-07 | AC-CUS-06-07 | Given a skipped tip not gone back to, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-009-J07 | TC-CUS03-009-E07 | FE-02 |
| AC-US-CUS03-009-08 | AC-CUS-06-08 | Given the first tip, when the customer taps the back arrow, then the home screen (CUS-05) opens. | TC-CUS03-009-J08 | TC-CUS03-009-E08 | FE-02 |
| AC-US-CUS03-009-09 | AC-CUS-06-09 | Given a later tip, when the customer taps the back arrow, then the previous tip opens. | TC-CUS03-009-J09 | TC-CUS03-009-E09 | FE-02 |
| AC-US-CUS03-009-10 | AC-CUS-06-10 | Given a tip whose picture was made by AI, then the picture carries the label 'AI-generated picture'. | TC-CUS03-009-J10 | TC-CUS03-009-E10 | FE-02 |
| AC-US-CUS03-009-11 | AC-CUS-06-11 | Given a tip whose picture was not made by AI, then no such label is shown. | TC-CUS03-009-J11 | TC-CUS03-009-E11 | FE-02 |
| AC-US-CUS03-009-12 | AC-CUS-06-12 | Given every picture, then it has alternative text from the content version. | TC-CUS03-009-J12 | TC-CUS03-009-E12 | FE-02 |
| AC-US-CUS03-009-13 | AC-CUS-06-15 | Given the customer finishes the last tip with every tip seen, when they tap Finish, then the module is marked complete for this customer and CUS-08 opens. | TC-CUS03-009-J13 | TC-CUS03-009-E13 | FE-02 |
| AC-US-CUS03-009-14 | AC-CUS-06-16 | Given the tenant's inspection guide messages, then the tips shown are those of the tenant's own guide and safety messages. | TC-CUS03-009-J14 | TC-CUS03-009-E14 | FE-02 |
| AC-US-CUS03-009-15 | AC-CUS-06-17 | Given the customer's language is Hindi, when a tip opens, then heading, text, guide card text, subtitles and buttons show in Hindi and the tip number and progress stay the same. | TC-CUS03-009-J15 | TC-CUS03-009-E15 | FE-02 |
| {blue}AC-US-CUS03-009-16{/blue} | AC-CUS-06-18 | {blue}Given a tip with no Hindi text, when the language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked.{/blue} | TC-CUS03-009-J16 | TC-CUS03-009-E16 | FE-02 |
| AC-US-CUS03-009-17 | AC-CUS-06-19 | Given a slow network, when the picture has not loaded, then the picture area shows a loading note and the tip text and audio are already shown. | TC-CUS03-009-J17 | TC-CUS03-009-E17 | FE-02 |
| AC-US-CUS03-009-18 | AC-CUS-06-20 | Given the picture has not loaded, when the customer taps Continue or Skip, then the action works and the next tip opens. | TC-CUS03-009-J18 | TC-CUS03-009-E18 | FE-02 |
| AC-US-CUS03-009-19 | AC-CUS-06-21 | Given a tip has a clip that is not available, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-009-J19 | TC-CUS03-009-E19 | FE-02 |
| AC-US-CUS03-009-20 | AC-CUS-06-22 | Given the last tip and 2 or more tips skipped, then a notice names the skipped tips ('You skipped 2 tips: 2, 4') and asks whether to go back to them. | TC-CUS03-009-J20 | TC-CUS03-009-E20 | FE-02 |
| AC-US-CUS03-009-21 | AC-CUS-06-23 | Given the notice, when the customer taps 'Go back to skipped tips', then the first skipped tip opens and the bar keeps the other colours. | TC-CUS03-009-J21 | TC-CUS03-009-E21 | FE-02 |
| AC-US-CUS03-009-22 | AC-CUS-06-24 | Given the notice, when the customer taps 'Not now', then the home screen opens and Awareness stays open, not done. | TC-CUS03-009-J22 | TC-CUS03-009-E22 | FE-02 |
| AC-US-CUS03-009-23 | AC-CUS-06-25 | Given the customer goes back to a skipped tip and taps Continue, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-009-J23 | TC-CUS03-009-E23 | FE-02 |
| AC-US-CUS03-009-24 | AC-CUS-06-26 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-009-J24 | TC-CUS03-009-E24 | FE-02 |
| AC-US-CUS03-009-25 | AC-SEC-CUS-06-01 | Given a stage that is not unlocked, when the customer reaches a lesson of it, then the server's refusal is shown as the home screen and no tip text is shown. | TC-CUS03-009-S01 (security) | - | FE-01 |
| AC-US-CUS03-009-26 | AC-SEC-CUS-06-04 | Given a tip heading or text with markup or script, then it is shown as text and does not run. | TC-CUS03-009-S02 (security) | - | FE-02 |
| AC-US-CUS03-009-27 | AC-SEC-CUS-06-05 | Given the customer double taps Continue, then only one tip is saved and the screen moves one tip only. | TC-CUS03-009-S03 (security) | - | FE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-009-C03 | FE-02 |

The criterion text above is shortened; the full text is in the sub-task document. UX cases of the story (the screen at 390 px and 1440 px, English and Hindi), owned by card ST-CUS03-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-06-main | CUS-06 main | HF-CUS-06-lesson-tip-awareness.html |
| UX-CUS-06-hindi-text | CUS-06 Hindi text | HF-CUS-06-lesson-tip-awareness.html#hindi-text |
| UX-CUS-06-picture-slow-to-load | CUS-06 picture slow to load | HF-CUS-06-lesson-tip-awareness.html#picture-slow-to-load |
| UX-CUS-06-skipped-tips-offered-again | CUS-06 skipped tips offered again | HF-CUS-06-lesson-tip-awareness.html#skipped-tips-offered-again |

### US-CUS03-010 - Customer reads the Education tips about their own bike and taps points on it

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-010-01 | AC-CUS-07-01 | Given the Education lesson 'Know your bike' and the model is known, when CUS-07 shows, then it shows the title with a back arrow, the guide card, the model in a picker, the progress bar, the vehicle picture with red points, a heading, short text, and Continue and Skip. | TC-CUS03-010-J01 | TC-CUS03-010-E01 | FE-01 |
| {blue}AC-US-CUS03-010-02{/blue} | AC-CUS-07-02 | {blue}Given the tenant has a vehicle model for this customer, when CUS-07 opens, then that model is selected.{/blue} | TC-CUS03-010-J02 | TC-CUS03-010-E02 | FE-01 |
| AC-US-CUS03-010-03 | AC-CUS-07-03 | Given no model is known, then the chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-010-J03 | TC-CUS03-010-E03 | FE-01 |
| AC-US-CUS03-010-04 | AC-CUS-07-04 | Given a covered model, when the customer taps a red point, then a short note about that part opens. | TC-CUS03-010-J04 | TC-CUS03-010-E04 | FE-01 |
| AC-US-CUS03-010-05 | AC-CUS-07-05 | Given a note is open, when the customer taps elsewhere or closes it, then the note closes and the same tip stays. | TC-CUS03-010-J05 | TC-CUS03-010-E05 | FE-01 |
| AC-US-CUS03-010-06 | AC-CUS-07-06 | Given the customer picks another covered model, then the picture, points and tips change to that model. | TC-CUS03-010-J06 | TC-CUS03-010-E06 | FE-01 |
| AC-US-CUS03-010-07 | AC-CUS-07-07 | Given a tip, when the customer taps Continue, then it is saved as seen and the next tip opens; when they tap Skip, it is saved as skipped and offered again before the stage is finished. | TC-CUS03-010-J07 | TC-CUS03-010-E07 | FE-01 |
| AC-US-CUS03-010-08 | AC-CUS-07-08 | Given the first tip of the lesson, when the customer taps the back arrow, then the stage-complete screen of the stage before (CUS-08) opens; on a later tip it opens the previous tip. | TC-CUS03-010-J08 | TC-CUS03-010-E08 | FE-01 |
| AC-US-CUS03-010-09 | AC-CUS-07-09 | Given the tips of this lesson in the MVP, then they are text and pictures only. | TC-CUS03-010-J09 | TC-CUS03-010-E09 | FE-01 |
| {blue}AC-US-CUS03-010-10{/blue} | AC-CUS-07-10 | {blue}Given the model is not one the tenant covers, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown.{/blue} | TC-CUS03-010-J10 | TC-CUS03-010-E10 | FE-01 |
| AC-US-CUS03-010-11 | AC-CUS-07-11 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-010-J11 | TC-CUS03-010-E11 | FE-01 |
| AC-US-CUS03-010-12 | AC-CUS-07-12 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-010-J12 | TC-CUS03-010-E12 | FE-01 |
| AC-US-CUS03-010-13 | AC-CUS-07-13 | Given the language is Hindi, when a tip or a point note opens, then heading, text, notes and buttons show in Hindi. | TC-CUS03-010-J13 | TC-CUS03-010-E13 | FE-01 |
| AC-US-CUS03-010-14 | AC-SEC-CUS-07-01 | Given the customer picks a model and the server refuses an identifier not in the tenant's list, then the picker shows the standard message, keeps the earlier choice and nothing is saved. | TC-CUS03-010-S01 (security) | - | FE-02 |
| AC-US-CUS03-010-15 | AC-SEC-CUS-07-04 | Given point notes and tip text with markup, then they are shown as text and do not run. | TC-CUS03-010-S02 (security) | - | FE-03 |
| AC-US-CUS03-010-16 | AC-SEC-CUS-07-05 | Given a locked stage, when the customer reaches the Education lesson by a link, then the refusal is shown as the home screen and no tip is shown. | TC-CUS03-010-S03 (security) | - | FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-010-C03 | FE-01 |
| API-PRG-05 | TC-CUS03-010-C05 | FE-01 |

UX cases of the story, owned by card ST-CUS03-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-07-main | CUS-07 main | HF-CUS-07-lesson-tip-education-know-your-bike.html |
| UX-CUS-07-model-not-covered-general-tips | CUS-07 model not covered, general tips | HF-CUS-07-lesson-tip-education-know-your-bike.html#model-not-covered-general-tips |
| UX-CUS-07-hindi-text | CUS-07 Hindi text | HF-CUS-07-lesson-tip-education-know-your-bike.html#hindi-text |
| UX-CUS-07-point-note-open | CUS-07 point note open | HF-CUS-07-lesson-tip-education-know-your-bike.html#point-note-open |

## 3. Architecture

The designs are in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (slices 9 and 10). The sub-task documents are `SUBTASKS-US-CUS03-009-v0.1.md` and `-010-`. Contracts: API-PRG-03, API-PRG-04 and API-PRG-05 of `docs/openapi`.

Pseudo-code copied into the source folder by this `/prd` run (`copy_pseudo.py --target source-code --only frontend/ --layout nested`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 47 front-end pseudo-code files of EPIC-CUS-03 and for every file copied here; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Made by hand | Not overwritten |
|---|---|---|---|
| US-CUS03-009 | 10 | the two text files `src/resources/{en,hi}/programme-lesson.ts` (the script copies the path with braces literally, so the copy was moved into the two language folders as in S15) | none |
| US-CUS03-010 | 9 (the page `LessonTipPage.tsx` is listed under this story by the script and is built by both) | the two text files `src/resources/{en,hi}/programme-vehicle.ts` | none |
| Both | the nine `index.ts` skeletons of the new component folders (the script does not make them; rule F2) | | |
| Total | 19 files for 20 cards | 4 text files and 9 `index.ts` skeletons | 0 |

Flow of the screens, in one line each: the lesson route reads the stage and lesson from the address and gives them to the page; the page reads the lesson (API-PRG-03, with the model id when a model is chosen) and the tips, shows one tip at a time with its picture (alternative text always, the 'AI-generated picture' label only when the flag is set, a loading note while the picture is not loaded) and the segmented bar (current red, seen pink, skipped amber, each also with a text label); Continue and Skip save the tip through API-PRG-04 with one key per action (a double tap saves one tip; the button is disabled until the answer arrives; on a lost network the save goes to the offline answer queue of S10); the last tip shows Finish when every tip is seen, or the skipped-tips notice when 2 or more tips were skipped; Finish opens the stage-complete address (the screen CUS-08 is built in S18). A lesson the server refuses (403 or 404) is shown as the home screen with no tip text. The Education page hosts the vehicle picker (the list comes from API-PRG-05; a model the server refuses keeps the earlier choice), the picture with its red points (a button each; the note opens as plain text and closes on a second tap) and the general-tips notice for a model that is not covered. The guide card slot of S15 is reused as built.

Design of the code (as in S08, S10, S12 and S15): thin routes, one feature (`features/programme`) with components, hooks, a service and types, text in `src/resources`, the address list in `constants/addressMap.ts` (the lesson and stage-complete addresses were added in S15), the stylesheet of the HF pages in `styles/customer.css`. The front end has no query library and none may be added, so the hooks use the same small cached-load class (`ReadLoader`) as S15. The platform classes it needs (`OutputEncoder`, `CustomerShell`, `ApiClient`, `ProgressApi` with its answer queue, `SessionExpiredHandler`, `LanguageStore`, `UseText`, `GuideCardSlot`, the idempotency key helper) are used as built.

## 4. Out of scope

- Every other story of the release plan, in particular the stage-complete screen CUS-08 (US-CUS03-011, S18): the Finish button and the back arrow of the first Education tip use its address and the page is built later.
- The chat and the guide card itself: a separate code base. Only the slot (built in S15) is used here; the read-aloud sound and the subtitles are the card's.
- Wiring: the Nest module that binds the routes to the running app, and the real server behind the reads.
- Real outside systems: no browser, no real server. Semgrep is not run (decision L-38); hand checks are noted in each gate note. The pixel comparison and the Playwright run at 390 px and 1440 px are not run (no browser).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-03 (story number 000) | none exist | none needed |
| Platform front-end classes: OutputEncoder, CustomerShell, GuideCardSlot, ApiClient, ProgressApi and OfflineAnswerQueue, SessionExpiredHandler, LanguageStore, UseText, the idempotency key helper, customer stylesheet | built (S08, S10, S12, S15) | reused as built |
| Home screen, programme keys and `ReadLoader` | built (S15) | reused as built |
| API-PRG-03 route (lesson), API-PRG-05 route (vehicle models), API-PRG-04 route (save a tip) | built (S10, S13, S14, back end) | called through the new clients and ProgressApi; a fake server stands in for them in the tests |
| StageUnlockPolicy (refusal for a locked stage) | built (S13, back end) | its answer (403 or 404) is shown as the home screen |
| Stage-complete screen CUS-08 | TBD-Future (S18) | the Finish button uses the address in the address list; the page is built later |
| Guide card (chat code base), EPIC-CUS-04 window | TBD-Future (another code base) | the slot has a port with a fake card |
| Real server, browser, Semgrep | none here | ports and fakes; hand checks; markup comparison with the HF pages |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 3317 backend tests of S01 to S14 (433 files), the 1 e2e test and the 1063 front-end tests (97 files) of S01 to S15 must stay green (baseline of S16, Task 0); 186 of them are `S` tests (169 back end, 17 front end). Sources: `docs/releases/R8/sprints/S15/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S14 (R1 to R7), back end | the platform security classes, the staff and tenant stories, the customer stories of EPIC-CUS-01, 02, 07 and the back-end stories of EPIC-CUS-03 | 433 | 3317 (169 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, S12, S15, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-007 to 011, US-CUS03-008 and 012 | 97 | 1063 (17 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **433 + 97** | **3317 + 1063** (+1 e2e) | |

The release plan's "690 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. The 83 new test case ids of S16 are 37 J, 37 E, 6 S and 3 C (US-CUS03-009: 24 J, 24 E, 3 S, 1 C = 52; US-CUS03-010: 13 J, 13 E, 3 S, 2 C = 31). The six `S` tests make 192 in the project at the close. Note from S09 to S15: a whole-tree scan spec failed once because of a test string that looked like an address with a password, and a test that matched random characters of a request id failed once in S13; every test string of S16 is written so that it does not look like an address with a password, no test looks for hex characters in a response, and the full back-end suite is run twice at the close with the log of any failure kept. S16 closes R8, so the closing task also runs the release gate (section 7).

## 7. Release gate of R8

The last task runs, after the closing regression, the regression of all earlier releases and of the sprints of R8 into `test-results/regression/<date>_release-gate/` (the whole back-end suite R1 to R7, the e2e test and the whole front-end suite S04 to S16), and writes sections 4 and 5 of `docs/releases/R8/RELEASE.md` with the result 'proposed: go, owner decides'. R8 has screens, so RELEASE.md also carries a UAT week line (to be set) and the list of the screens for the owner's UAT (section 9). The UX fidelity line of the gate says that the markup comparison with the HF pages is done (English and Hindi) and that the pixel comparison and the Playwright run are not run (no browser).

## 8. Test results folders

`docs/releases/R8/sprints/S16/test-results/` with `jest/` (the Vitest results: a red and a green run for each task), `security/` (the gate note of every task and the run of the `S` tests) and `regression/` (baseline, closing and release gate). There is no `e2e/` folder (no browser here; the UX proof is the markup comparison with the HF pages, English and Hindi; the Playwright run and the pixel comparison at 390 px and 1440 px are left for a machine with a browser and are listed as not run).

## 9. Screens for the owner's UAT

UAT week: to be set by the owner. R8 has three screens, judged against their HF pages:

| Screen | Sprint | HF page | States |
|---|---|---|---|
| CUS-05 Home (with the guide card line and the many-stages layout) | S15 | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html | main, first visit, all stages done, 3, 6, 10 and 15 stages, Hindi text |
| CUS-06 Lesson tip, Awareness | S16 | HF-CUS-06-lesson-tip-awareness.html | main, Hindi text, picture slow to load, skipped tips offered again |
| CUS-07 Lesson tip, Education: know your bike | S16 | HF-CUS-07-lesson-tip-education-know-your-bike.html | main, model not covered (general tips), Hindi text, point note open |

## 10. Tasks

See `TASKS.md` in this folder: 22 tasks (Task 0 baseline, 20 card tasks, closing regression, release gate and close).
