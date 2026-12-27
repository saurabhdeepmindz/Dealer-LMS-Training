# Sub-tasks · US-CUS03-008 Customer sees the home screen with the stages and the next step

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-008 Customer sees the home screen with the stages and the next step |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 18 (2 security) |
| Contracts | API-AUTH-10, API-PRG-01, API-PRG-02 |
| Items decided later (TBD) | TBD-CUS03-01, TBD-CUS03-02, TBD-CUS03-06, TBD-CUS03-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-008-01 | AC-CUS-05-01 | Given a signed-in customer, when CUS-05 Home opens, then the heading reads 'Hello' followed by the name given at registration and never 'Guest'. | TC-CUS03-008-J01 | TC-CUS03-008-E01 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-02 | AC-CUS-05-02 | Given the tenant's three stages, when CUS-05 Home opens (API-PRG-01, API-PRG-02 (US-CUS02-004)), then one card per stage shows the stage name, its parts, its time and its state: a tick for done, a play sign or progress ring for open, a lock for locked. | TC-CUS03-008-J02 | TC-CUS03-008-E02 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-03 | AC-CUS-05-03 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-008-J03 | TC-CUS03-008-E03 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-04 | AC-CUS-05-04 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-008-J04 | TC-CUS03-008-E04 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-05 | AC-CUS-05-05 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-008-J05 | TC-CUS03-008-E05 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-06 | AC-CUS-05-06 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-008-J06 | TC-CUS03-008-E06 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-07 | AC-CUS-05-07 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-008-J07 | TC-CUS03-008-E07 | ST-CUS03-008-FE-02 |
| {blue}AC-US-CUS03-008-08{/blue} | AC-CUS-05-08 | {blue}Given the tenant has up to four stages, when CUS-05 opens, then every stage is shown as a card. {blue}{/blue} | TC-CUS03-008-J08 | TC-CUS03-008-E08 | ST-CUS03-008-FE-02 |
| {blue}AC-US-CUS03-008-09{/blue} | AC-CUS-05-09 | {blue}Given the tenant has more than four stages, when CUS-05 opens, then the next stage is shown in full, finished stages are folded into one line, later stages are short rows, and a control 'show all' opens the full list. {blue}{/blue} | TC-CUS03-008-J09 | TC-CUS03-008-E09 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-10 | AC-CUS-05-10 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-008-J10 | TC-CUS03-008-E10 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-11 | AC-CUS-05-11 | Given the language switch on CUS-05 shows English and Hindi, when the customer switches to Hindi (API-AUTH-10 (US-CUS01-006)), then the greeting, stage names, parts and buttons show in Hindi and progress is unchanged. | TC-CUS03-008-J11 | TC-CUS03-008-E11 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-12 | AC-CUS-05-12 | Given the customer has just registered and has no progress, when CUS-05 opens, then Awareness is the only open stage, the guide card welcomes the customer by name and says the stages are short, and the primary button reads 'Start' followed by the first lesson name. | TC-CUS03-008-J12 | TC-CUS03-008-E12 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-13 | AC-CUS-05-13 | Given the first visit, when the customer taps the Awareness card or the primary button, then the first Awareness tip (CUS-06) opens. | TC-CUS03-008-J13 | TC-CUS03-008-E13 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-14 | AC-CUS-05-14 | Given the customer has finished every stage and passed the quiz, when CUS-05 opens, then all stage cards show a tick and the guide card says the certificate is ready. | TC-CUS03-008-J14 | TC-CUS03-008-E14 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-15 | AC-CUS-05-15 | Given all stages are done, when the screen shows its next step, then the primary button opens the certificate screen and a second button lets the customer take the quiz again (retakes are unlimited by default, K-D21). | TC-CUS03-008-J15 | TC-CUS03-008-E15 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-16 | AC-CUS-05-16 | Given a finished stage, when the customer taps its card, then the stage opens for review and its progress does not change. | TC-CUS03-008-J16 | TC-CUS03-008-E16 | ST-CUS03-008-FE-02 |
| AC-US-CUS03-008-17 | AC-SEC-CUS-05-03 | Given a stage locked for the customer, when the customer reaches it by a link or a changed identifier, then the server's refusal is shown as the home screen and no tip content is shown. | TC-CUS03-008-S01 (security) | - | ST-CUS03-008-FE-04 |
| AC-US-CUS03-008-18 | AC-SEC-CUS-05-04 | Given the greeting name, when it contains markup or script characters, then it is shown as plain text and nothing runs. | TC-CUS03-008-S02 (security) | - | ST-CUS03-008-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-01 | TC-CUS03-008-C01 | ST-CUS03-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS03-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-05-main | CUS-05 main | HF-CUS-05-home-the-three-stages.html |
| UX-CUS-05-first-visit | CUS-05 first visit | HF-CUS-05-home-the-three-stages.html#first-visit |
| UX-CUS-05-all-stages-done | CUS-05 all stages done | HF-CUS-05-home-the-three-stages.html#all-stages-done |
| UX-CUS-49-s-3-6-10-and-15-stages | CUS-49 many stages | HF-CUS-49-how-the-screens-grow-more-questions-and-.html#s-3-6-10-and-15-stages |
| UX-CUS-05-hindi-text | CUS-05 Hindi text | HF-CUS-05-home-the-three-stages.html#hindi-text |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS03-008-FE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-008-FE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageUnlockPolicy | ST-CUS03-002-BE-02 | ST-CUS03-008-FE-04 |

## 4. Work order (test first)

Start with card ST-CUS03-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-008-IN-01 | supporting unit test | HomeUxSpec: run |
| 2 | ST-CUS03-008-FE-12 | supporting unit test | ProgrammeTypes: (types: Stage, Part, ProgressView) |
| 3 | ST-CUS03-008-FE-13 | supporting unit test | RoutesMap: (constant: home, learn lesson, learn complete) |
| 4 | ST-CUS03-008-FE-14 | supporting unit test | HomeText: (text, both languages) |
| 5 | ST-CUS03-008-FE-11 | supporting unit test | ProgrammeClient: getProgramme |
| 6 | ST-CUS03-008-FE-08 | supporting unit test | useProgramme: useProgramme |
| 7 | ST-CUS03-008-FE-09 | supporting unit test | useProgress: useProgress |
| 8 | ST-CUS03-008-FE-10 | supporting unit test | programmeKeys: all, programme, progress, lesson |
| 9 | ST-CUS03-008-FE-02 | TC-CUS03-008-E01, TC-CUS03-008-J01, TC-CUS03-008-E02, TC-CUS03-008-J02, TC-CUS03-008-E03, TC-CUS03-008-J03, TC-CUS03-008-E04, TC-CUS03-008-J04, TC-CUS03-008-E05, TC-CUS03-008-J05, TC-CUS03-008-E06, TC-CUS03-008-J06, TC-CUS03-008-E07, TC-CUS03-008-J07, TC-CUS03-008-E08, TC-CUS03-008-J08, TC-CUS03-008-E09, TC-CUS03-008-J09, TC-CUS03-008-E10, TC-CUS03-008-J10, TC-CUS03-008-E11, TC-CUS03-008-J11, TC-CUS03-008-E12, TC-CUS03-008-J12, TC-CUS03-008-E13, TC-CUS03-008-J13, TC-CUS03-008-E14, TC-CUS03-008-J14, TC-CUS03-008-E15, TC-CUS03-008-J15, TC-CUS03-008-E16, TC-CUS03-008-J16, TC-CUS03-008-S02, TC-CUS03-008-C01 | HomePage: render |
| 10 | ST-CUS03-008-FE-03 | supporting unit test | StageList: render |
| 11 | ST-CUS03-008-FE-04 | TC-CUS03-008-S01 | StageCard: render |
| 12 | ST-CUS03-008-FE-05 | supporting unit test | StageRow: render |
| 13 | ST-CUS03-008-FE-06 | supporting unit test | NextStepAction: render |
| 14 | ST-CUS03-008-FE-07 | supporting unit test | OrderNote: render |
| 15 | ST-CUS03-008-FE-01 | supporting unit test | HomeRoute: default |

## 5. The sub-tasks

### ST-CUS03-008-FE-01 HomeRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/home/page.tsx` (new). |
| Classes and methods | HomeRoute: default |
| What to do | `default`: Thin route (F1): render HomePage; data comes from useProgramme and useProgress. |
| Depends on | HomePage (ST-CUS03-008-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/home/page.tsx` |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks the whole screen; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-02 HomePage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/programme/components/HomePage/HomePage.tsx` (new). Test file: `frontend/src/features/programme/components/HomePage/HomePage.test.tsx`. |
| Classes and methods | HomePage: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. useProgramme (API-PRG-01) and useProgress (API-PRG-02) load the stage list and the states.<br>2. Show the greeting through OutputEncoder.render so that markup in a name shows as plain text.<br>3. StageList draws one StageCard per stage; with more than four stages it folds finished stages (F22).<br>4. A locked card is not a link.<br>5. NextStepAction goes to the next lesson id taken from the server answer; the screen never builds an id.<br>6. A failed call shows the system message with a retry.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useProgramme (ST-CUS03-008-FE-08); useProgress (ST-CUS03-008-FE-09); StageList.render (ST-CUS03-008-FE-03); NextStepAction.render (ST-CUS03-008-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); StageCard (ST-CUS03-008-FE-04) |
| Test first | Cases TC-CUS03-008-C01, TC-CUS03-008-E01, TC-CUS03-008-E02, TC-CUS03-008-E03, TC-CUS03-008-E04, TC-CUS03-008-E05, TC-CUS03-008-E06, TC-CUS03-008-E07, TC-CUS03-008-E08, TC-CUS03-008-E09, TC-CUS03-008-E10, TC-CUS03-008-E11, TC-CUS03-008-E12, TC-CUS03-008-E13, TC-CUS03-008-E14, TC-CUS03-008-E15, TC-CUS03-008-E16, TC-CUS03-008-J01, TC-CUS03-008-J02, TC-CUS03-008-J03, TC-CUS03-008-J04, TC-CUS03-008-J05, TC-CUS03-008-J06, TC-CUS03-008-J07, TC-CUS03-008-J08, TC-CUS03-008-J09, TC-CUS03-008-J10, TC-CUS03-008-J11, TC-CUS03-008-J12, TC-CUS03-008-J13, TC-CUS03-008-J14, TC-CUS03-008-J15, TC-CUS03-008-J16, TC-CUS03-008-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/HomePage/HomePage.tsx` |
| OWASP | A03 · AC-SEC-CUS-05-04 · The greeting name is shown as plain text |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-05 main; CUS-05 first visit; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-008-C01, TC-CUS03-008-E01, TC-CUS03-008-E02, TC-CUS03-008-E03, TC-CUS03-008-E04, TC-CUS03-008-E05, TC-CUS03-008-E06, TC-CUS03-008-E07, TC-CUS03-008-E08, TC-CUS03-008-E09, TC-CUS03-008-E10, TC-CUS03-008-E11, TC-CUS03-008-E12, TC-CUS03-008-E13, TC-CUS03-008-E14, TC-CUS03-008-E15, TC-CUS03-008-E16, TC-CUS03-008-J01, TC-CUS03-008-J02, TC-CUS03-008-J03, TC-CUS03-008-J04, TC-CUS03-008-J05, TC-CUS03-008-J06, TC-CUS03-008-J07, TC-CUS03-008-J08, TC-CUS03-008-J09, TC-CUS03-008-J10, TC-CUS03-008-J11, TC-CUS03-008-J12, TC-CUS03-008-J13, TC-CUS03-008-J14, TC-CUS03-008-J15, TC-CUS03-008-J16, TC-CUS03-008-S02). The security test TC-CUS03-008-S02 of AC-SEC-CUS-05-04 passes, and `@owasp A03 AC-SEC-CUS-05-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-03 StageList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/StageList/StageList.tsx` (new). Test file: `frontend/src/features/programme/components/StageList/StageList.test.tsx`. |
| Classes and methods | StageList: render |
| What to do | `render`: One StageRow per stage in the order given; a locked card is not a link; with more than four stages fold the finished ones (F22). |
| Depends on | StageRow (ST-CUS03-008-FE-05) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageList/StageList.tsx` |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-05 main; CUS-05 all stages done; CUS-49 many stages; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-04 StageCard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/components/StageCard/StageCard.tsx` (new). Test file: `frontend/src/features/programme/components/StageCard/StageCard.test.tsx`. |
| Classes and methods | StageCard: render |
| What to do | **Call RouteGuard** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`render`: Draw state (done, open, locked) with a text label as well as colour; a locked card is not a link, and a stage id reached by a pasted link is refused by the server (StageUnlockPolicy) and the refusal is shown as this home screen with no tip content. |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StageUnlockPolicy (ST-CUS03-002-BE-02) |
| Test first | Cases TC-CUS03-008-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageCard/StageCard.tsx` |
| OWASP | A01 · AC-SEC-CUS-05-03 · A locked stage reached by a link shows the home screen with no tip content |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-05 main; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-008-S01). The security test TC-CUS03-008-S01 of AC-SEC-CUS-05-03 passes, and `@owasp A01 AC-SEC-CUS-05-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-05 StageRow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/StageRow/StageRow.tsx` (new). Test file: `frontend/src/features/programme/components/StageRow/StageRow.test.tsx`. |
| Classes and methods | StageRow: render |
| What to do | `render`: Show name and state (Done, Open now, Locked); an open card links to its first lesson. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageRow/StageRow.tsx` |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-49 many stages; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-06 NextStepAction

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/NextStepAction/NextStepAction.tsx` (new). Test file: `frontend/src/features/programme/components/NextStepAction/NextStepAction.test.tsx`. |
| Classes and methods | NextStepAction: render |
| What to do | `render`: Link to the next lesson id from the server answer; all stages done shows the certificate and 'Take the quiz again' buttons. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/NextStepAction/NextStepAction.tsx` |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-05 main; CUS-05 all stages done; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-07 OrderNote

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/components/OrderNote/OrderNote.tsx` (new). Test file: `frontend/src/features/programme/components/OrderNote/OrderNote.test.tsx`. |
| Classes and methods | OrderNote: render |
| What to do | `render`: Show 'Stages open in order' text from the language files. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/OrderNote/OrderNote.tsx` |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text; blocks CUS-05 main; UX cases UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-08 useProgramme

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/hooks/useProgramme.ts` (new). Test file: `frontend/src/features/programme/hooks/useProgramme.test.ts`. |
| Classes and methods | useProgramme: useProgramme |
| What to do | `useProgramme`:<br>1. Query ProgrammeClient.getProgramme with the key from programmeKeys.<br>2. Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit. |
| Depends on | ProgrammeClient.getProgramme (ST-CUS03-008-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useProgramme.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-09 useProgress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/hooks/useProgress.ts` (new). Test file: `frontend/src/features/programme/hooks/useProgress.test.ts`. |
| Classes and methods | useProgress: useProgress |
| What to do | `useProgress`:<br>1. Query ProgressApi.read with the key from programmeKeys.<br>2. Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useProgress.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-10 programmeKeys

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/programme/hooks/programme.keys.ts` (new). Test file: `frontend/src/features/programme/hooks/programme.keys.test.ts`. |
| Classes and methods | programmeKeys: all, programme, progress, lesson |
| What to do | `all`: Return the root query key for the programme feature.<br>`programme`: Return the root key plus 'programme'.<br>`progress`: Return the root key plus 'progress'.<br>`lesson`: Return the root key plus 'lesson', the lesson id and the model id. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/programme.keys.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-11 ProgrammeClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/services/programme.service.ts` (new). Test file: `frontend/src/features/programme/services/programme.service.test.ts`. |
| Classes and methods | ProgrammeClient: getProgramme |
| What to do | `getProgramme`: GET API-PRG-01 with the entity tag; a 304 keeps the cached list. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/programme.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-12 ProgrammeTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/types/programme.types.ts` (new). Test file: `frontend/src/features/programme/types/programme.types.test.ts`. |
| Classes and methods | ProgrammeTypes: (types: Stage, Part, ProgressView) |
| What to do | 1. LLD says: (types: Stage, Part, ProgressView)<br>2. Per the LLD slice 8: (types: Stage, Part, ProgressView) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/types/programme.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-13 RoutesMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | RoutesMap: (constant: home, learn lesson, learn complete) |
| What to do | 1. LLD says: (constant: home, learn lesson, learn complete)<br>2. Per the LLD slice 8: (constant: home, learn lesson, learn complete) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-FE-14 HomeText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/programme-home.ts` (new). |
| Classes and methods | HomeText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 8: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-home.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-008-IN-01 HomeUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/home.ux.spec.ts` (new). Test file: `frontend/tests/ux/home.ux.spec.test.ts`. |
| Classes and methods | HomeUxSpec: run |
| What to do | `run`:<br>1. Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).<br>2. Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/home.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-05-main, UX-CUS-05-first-visit, UX-CUS-05-all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-008-FE-01 | - | - | `frontend/src/app/(customer)/home/page.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-02 | AC-US-CUS03-008-01, AC-US-CUS03-008-02, AC-US-CUS03-008-03, AC-US-CUS03-008-04, AC-US-CUS03-008-05, AC-US-CUS03-008-06, AC-US-CUS03-008-07, {blue}AC-US-CUS03-008-08, {blue}AC-US-CUS03-008-09, AC-US-CUS03-008-10, AC-US-CUS03-008-11, AC-US-CUS03-008-12, AC-US-CUS03-008-13, AC-US-CUS03-008-14, AC-US-CUS03-008-15, AC-US-CUS03-008-16, AC-US-CUS03-008-18 | TC-CUS03-008-E01, TC-CUS03-008-J01, TC-CUS03-008-E02, TC-CUS03-008-J02, TC-CUS03-008-E03, TC-CUS03-008-J03, TC-CUS03-008-E04, TC-CUS03-008-J04, TC-CUS03-008-E05, TC-CUS03-008-J05, TC-CUS03-008-E06, TC-CUS03-008-J06, TC-CUS03-008-E07, TC-CUS03-008-J07, TC-CUS03-008-E08, TC-CUS03-008-J08, TC-CUS03-008-E09, TC-CUS03-008-J09, TC-CUS03-008-E10, TC-CUS03-008-J10, TC-CUS03-008-E11, TC-CUS03-008-J11, TC-CUS03-008-E12, TC-CUS03-008-J12, TC-CUS03-008-E13, TC-CUS03-008-J13, TC-CUS03-008-E14, TC-CUS03-008-J14, TC-CUS03-008-E15, TC-CUS03-008-J15, TC-CUS03-008-E16, TC-CUS03-008-J16, TC-CUS03-008-S02, TC-CUS03-008-C01 | `frontend/src/features/programme/components/HomePage/HomePage.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-03 | - | - | `frontend/src/features/programme/components/StageList/StageList.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-04 | AC-US-CUS03-008-17 | TC-CUS03-008-S01 | `frontend/src/features/programme/components/StageCard/StageCard.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-05 | - | - | `frontend/src/features/programme/components/StageRow/StageRow.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-06 | - | - | `frontend/src/features/programme/components/NextStepAction/NextStepAction.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-07 | - | - | `frontend/src/features/programme/components/OrderNote/OrderNote.tsx` | section 6, slice 8 |
| ST-CUS03-008-FE-08 | - | - | `frontend/src/features/programme/hooks/useProgramme.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-09 | - | - | `frontend/src/features/programme/hooks/useProgress.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-10 | - | - | `frontend/src/features/programme/hooks/programme.keys.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-11 | - | - | `frontend/src/features/programme/services/programme.service.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-12 | - | - | `frontend/src/features/programme/types/programme.types.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-13 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 8 |
| ST-CUS03-008-FE-14 | - | - | `frontend/resources/{en,hi}/programme-home.ts` | section 6, slice 8 |
| ST-CUS03-008-IN-01 | - | - | `frontend/tests/ux/home.ux.spec.ts` | section 6, slice 8 |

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
| TBD-CUS03-01/TBD-CUS03-02/TBD-CUS03-06/TBD-CUS03-10 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
