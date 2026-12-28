# PRD · Sprint S15 · Release R8

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S15 is the first sprint of release R8 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). R7 built the back end of the learning stages; S15 is the first sprint with a screen of EPIC-CUS-03: the home screen CUS-05 with the stages and the next step (US-CUS03-008), and the slot that the assistant guide card is placed in on the home, tip and stage-complete screens (US-CUS03-012, the platform side only: the card itself is another code base and is not built here). The home screen reads the programme (API-PRG-01, built in S12) and the progress (API-PRG-02, built in S10 and S13) and draws one card per stage with its state, the order note and the primary button that names the next step. The tip screens (CUS-06 and CUS-07) come in S16, which closes R8. S15 has no back-end card.

| Item | Value |
|---|---|
| Release | R8 (S15 and S16); S15 is the first sprint |
| Epic | EPIC-CUS-03 Learning: home, stages and lesson tips |
| Stories | US-CUS03-008 (front end), US-CUS03-012 (integration, front-end adapter) |
| Cards | 20: US-CUS03-008: 15, US-CUS03-012: 5 |
| Contracts | API-PRG-01 (client built here, route built in S12), API-PRG-02 (client built in S10, called as built), API-AUTH-10 (language switch, called as built) |
| Screens | CUS-05 Home (HF-CUS-05, HF-CUS-49) and the guide card line of CUS-05, 06, 07 and 08 (HF-CUS-05, 06, 07, 08) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-03/SUBTASKS-US-CUS03-008` and `012`), shortened to their number (FE-02 is the card ST-CUS03-008-FE-02). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour (see the DECISIONS-LOG).{/blue} The E cases of the documents are Playwright cases; no browser is available here, so they are written as component tests that carry the same case ids (as in S08, S10 and S12).

### US-CUS03-008 - Customer sees the home screen with the stages and the next step

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-008-01 | AC-CUS-05-01 | Given a signed-in customer, when CUS-05 Home opens, then the heading reads 'Hello' followed by the name given at registration and never 'Guest'. | TC-CUS03-008-J01 | TC-CUS03-008-E01 | FE-02 |
| AC-US-CUS03-008-02 | AC-CUS-05-02 | Given the tenant's three stages, when CUS-05 Home opens (API-PRG-01, API-PRG-02 (US-CUS02-004)), then one card per stage shows the stage name, its parts, its time and its state: a tick for done, a play sign or progress ring for open, a lock for locked. | TC-CUS03-008-J02 | TC-CUS03-008-E02 | FE-02 |
| AC-US-CUS03-008-03 | AC-CUS-05-03 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-008-J03 | TC-CUS03-008-E03 | FE-02 |
| AC-US-CUS03-008-04 | AC-CUS-05-04 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-008-J04 | TC-CUS03-008-E04 | FE-02 |
| AC-US-CUS03-008-05 | AC-CUS-05-05 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-008-J05 | TC-CUS03-008-E05 | FE-02 |
| AC-US-CUS03-008-06 | AC-CUS-05-06 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-008-J06 | TC-CUS03-008-E06 | FE-02 |
| AC-US-CUS03-008-07 | AC-CUS-05-07 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-008-J07 | TC-CUS03-008-E07 | FE-02 |
| {blue}AC-US-CUS03-008-08{/blue} | AC-CUS-05-08 | {blue}Given the tenant has up to four stages, when CUS-05 opens, then every stage is shown as a card. {blue}{/blue} | TC-CUS03-008-J08 | TC-CUS03-008-E08 | FE-02 |
| {blue}AC-US-CUS03-008-09{/blue} | AC-CUS-05-09 | {blue}Given the tenant has more than four stages, when CUS-05 opens, then the next stage is shown in full, finished stages are folded into one line, later stages are short rows, and a control 'show all' opens the full list. {blue}{/blue} | TC-CUS03-008-J09 | TC-CUS03-008-E09 | FE-02 |
| AC-US-CUS03-008-10 | AC-CUS-05-10 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-008-J10 | TC-CUS03-008-E10 | FE-02 |
| AC-US-CUS03-008-11 | AC-CUS-05-11 | Given the language switch on CUS-05 shows English and Hindi, when the customer switches to Hindi (API-AUTH-10 (US-CUS01-006)), then the greeting, stage names, parts and buttons show in Hindi and progress is unchanged. | TC-CUS03-008-J11 | TC-CUS03-008-E11 | FE-02 |
| AC-US-CUS03-008-12 | AC-CUS-05-12 | Given the customer has just registered and has no progress, when CUS-05 opens, then Awareness is the only open stage, the guide card welcomes the customer by name and says the stages are short, and the primary button reads 'Start' followed by the first lesson name. | TC-CUS03-008-J12 | TC-CUS03-008-E12 | FE-02 |
| AC-US-CUS03-008-13 | AC-CUS-05-13 | Given the first visit, when the customer taps the Awareness card or the primary button, then the first Awareness tip (CUS-06) opens. | TC-CUS03-008-J13 | TC-CUS03-008-E13 | FE-02 |
| AC-US-CUS03-008-14 | AC-CUS-05-14 | Given the customer has finished every stage and passed the quiz, when CUS-05 opens, then all stage cards show a tick and the guide card says the certificate is ready. | TC-CUS03-008-J14 | TC-CUS03-008-E14 | FE-02 |
| AC-US-CUS03-008-15 | AC-CUS-05-15 | Given all stages are done, when the screen shows its next step, then the primary button opens the certificate screen and a second button lets the customer take the quiz again (retakes are unlimited by default, K-D21). | TC-CUS03-008-J15 | TC-CUS03-008-E15 | FE-02 |
| AC-US-CUS03-008-16 | AC-CUS-05-16 | Given a finished stage, when the customer taps its card, then the stage opens for review and its progress does not change. | TC-CUS03-008-J16 | TC-CUS03-008-E16 | FE-02 |
| AC-US-CUS03-008-17 | AC-SEC-CUS-05-03 | Given a stage locked for the customer, when the customer reaches it by a link or a changed identifier, then the server's refusal is shown as the home screen and no tip content is shown. | TC-CUS03-008-S01 (security) | - | FE-04 |
| AC-US-CUS03-008-18 | AC-SEC-CUS-05-04 | Given the greeting name, when it contains markup or script characters, then it is shown as plain text and nothing runs. | TC-CUS03-008-S02 (security) | - | FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-01 | TC-CUS03-008-C01 | FE-02 |

Contract check: API-PRG-01 by TC-CUS03-008-C01 on card ST-CUS03-008-FE-02.

UX cases of the story (the screen at 390 px and 1440 px, English and Hindi), owned by card ST-CUS03-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-05-main | CUS-05 main | HF-CUS-05-home-the-three-stages.html |
| UX-CUS-05-first-visit | CUS-05 first visit | HF-CUS-05-home-the-three-stages.html#first-visit |
| UX-CUS-05-all-stages-done | CUS-05 all stages done | HF-CUS-05-home-the-three-stages.html#all-stages-done |
| UX-CUS-49-s-3-6-10-and-15-stages | CUS-49 many stages | HF-CUS-49-how-the-screens-grow-more-questions-and-.html#s-3-6-10-and-15-stages |
| UX-CUS-05-hindi-text | CUS-05 Hindi text | HF-CUS-05-home-the-three-stages.html#hindi-text |

### US-CUS03-012 - Platform gives the assistant guide card its session, language and tip text

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-012-01 | AC-CUS-06-13 | Given the guide card, when the customer taps its sound switch, then the tip is read aloud or muted, and subtitles are always on. | - | TC-CUS03-012-P01 | FE-01 |
| AC-US-CUS03-012-02 | AC-CUS-06-14 | Given the customer taps the expand control on the guide card, when it is tapped, then the guide and transcript open, and closing them returns to the same tip. | - | TC-CUS03-012-P02 | FE-01 |
| AC-US-CUS03-012-03 | AC-CUS-05-12 | Given the first visit, when the home screen opens, then the guide card slot is given the customer's first name and the language so that the welcome message appears. | - | TC-CUS03-012-P03 | FE-01 |
| AC-US-CUS03-012-04 | AC-CUS-05-14 | Given every stage is done, when the home screen opens, then the guide card is given the state so that it says the certificate is ready. | - | TC-CUS03-012-P04 | FE-01 |
| AC-US-CUS03-012-05 | AC-CUS-08-03 | Given the stage is complete, when CUS-08 shows, then the guide card congratulates the customer by name and says what is next. | - | TC-CUS03-012-P05 | FE-01 |

This story owns no contract. The criteria are written as P (platform) cases: what the platform passes to the guide card and what it takes back. The card itself is another code base, so a fake card stands in for it in the tests.

## 3. Architecture

The designs are in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (slices 8 and 12). The sub-task documents are `SUBTASKS-US-CUS03-008-v0.1.md` and `-012-`. Contracts: API-PRG-01 and API-PRG-02 of `docs/openapi`.

Pseudo-code copied into the source folder by this `/prd` run (`copy_pseudo.py --target source-code --only frontend/ --layout nested`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 47 front-end pseudo-code files of EPIC-CUS-03 and for every file copied here; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Made by hand | Not overwritten |
|---|---|---|---|
| US-CUS03-008 | 14 | the two text files `resources/{en,hi}/programme-home.ts` (the script does not take a path with braces); the seven `index.ts` skeletons of the new component folders | `constants/addressMap.ts` (it exists; Task 2 extends it) |
| US-CUS03-012 | 5 | the `index.ts` skeleton of the slot folder | none |
| Total | 19 files for 20 cards | 2 text files and 7 `index.ts` skeletons | 1 (extended by its card) |

Flow of the screen, in one line each: the home page reads the programme (API-PRG-01, with the entity tag; a 304 keeps the cached list) and the progress (API-PRG-02) through two small hooks; the stage cards follow the tenant's names and order (no stage name is in the code) and are drawn in three states (done, open, locked), each with a text label and not only a colour; a locked card is not a link and a tap on it only tells the customer to finish the earlier stage; the primary button names the next step from the server answer and the screen never builds a lesson id; with more than four stages the next stage shows in full, finished stages fold into one line and later stages are short rows with a 'show all' control; the greeting is 'Hello' and the first name of the session, shown through the output encoder, and never 'Guest'; the language switch changes every text of the screen at once and the programme is read again; a failed call shows the system message with a retry. The guide card slot shows the message of the screen in the compact guide strip, passes the card its first name, language and tip text (plain text, no mobile number), takes back only the sound and expand events, and leaves the slot empty when the card is not loaded.

Design of the code (as in S08, S10 and S12): thin routes, one feature (`features/programme`) with components, hooks, a service and types, text in `src/resources`, the address list in `constants/addressMap.ts`, the stylesheet of the HF pages in `styles/customer.css`. The front end has no query library and none may be added, so the two hooks use the same small cached-load pattern as `useSession` (a loader class and `useSyncExternalStore`). The platform classes it needs (`OutputEncoder`, `AssistantGreeting`, `CustomerShell`, `ApiClient`, `ProgressApi`, `SessionExpiredHandler`, `LanguageStore`, `UseText`) are used as built.

## 4. Out of scope

- Every other story of the release plan, in particular the Awareness and Education tip screens (US-CUS03-009 and 010, S16) and the stage-complete screen (US-CUS03-011, S18), and the epics whose screens the buttons lead to (the quiz and the certificate screen).
- The chat and the guide card itself: a separate code base. Only the slot is built here.
- Wiring: the Nest module that binds the programme route to the running app, and the real server behind the two reads.
- Real outside systems: no browser, no real server. Semgrep is not run (decision L-38); hand checks are noted in each gate note. The pixel comparison and the Playwright run at 390 px and 1440 px are not run (no browser).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-03 (story number 000) | none exist | none needed |
| Platform front-end classes: OutputEncoder, AssistantGreeting, CustomerShell, CustomerHeader, LanguageSwitch, ApiClient, SessionExpiredHandler, LanguageStore, UseText, SessionStore, customer stylesheet | built (S08, S10, S12) | reused as built |
| ProgressApi (API-PRG-02) | built (S10) | called as built |
| API-PRG-01 route and the programme definition | built (S12, back end) | called through the new ProgrammeClient; a fake server stands in for it in the tests |
| API-AUTH-10 (language save) | built (S08) | called as built through the language switch |
| Guide card (chat code base), EPIC-CUS-04 window | TBD-Future (another code base) | the slot has a port with a fake card; the message of the screen is drawn by the slot until the card is loaded |
| Quiz screen and certificate screen | TBD-Future (later sprints) | the buttons use the address list; the pages are built later |
| Real server, browser, Semgrep | none here | ports and fakes; hand checks; markup comparison with the HF pages |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 3317 backend tests of S01 to S14 (433 files), the 1 e2e test and the 852 front-end tests (77 files) must stay green (baseline of S15, Task 0); 184 of them are `S` tests (169 back end, 15 front end). Sources: `docs/releases/R7/sprints/S14/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S14 (R1 to R7), back end | the platform security classes, the staff and tenant stories, the customer stories of EPIC-CUS-01, 02, 07 and the back-end stories of EPIC-CUS-03 | 433 | 3317 (169 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, S12, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-007 to 011 | 77 | 852 (15 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **433 + 77** | **3317 + 852** (+1 e2e) | |

The release plan's "645 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. The 45 new test case ids of S15 are 16 J, 21 E (16 of the home screen and 5 of the guide card), 5 P, 2 S and 1 C. The two `S` tests make 186 in the project at the close. Note from S09 to S14: a whole-tree scan spec failed once because of a test string that looked like an address with a password, and a test that matched random characters of a request id failed once in S13; every test string of S15 is written so that it does not look like an address with a password, no test looks for hex characters in a response, and the full back-end suite is run twice at the close with the log of any failure kept.

## 7. Test results folders

`docs/releases/R8/sprints/S15/test-results/` with `jest/` (the Vitest results: a red and a green run for each task), `security/` (the gate note of every task and the run of the `S` tests) and `regression/` (baseline and closing). There is no `e2e/` folder (no browser here; the UX proof is the markup comparison with the HF pages, English and Hindi; the Playwright run and the pixel comparison at 390 px and 1440 px are left for a machine with a browser and are listed as not run).

## 8. Tasks

See `TASKS.md` in this folder: 22 tasks (Task 0 baseline, 20 card tasks, closing regression and close).
