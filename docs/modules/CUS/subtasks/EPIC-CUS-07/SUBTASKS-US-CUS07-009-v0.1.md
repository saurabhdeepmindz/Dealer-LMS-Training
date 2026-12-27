# Sub-tasks · US-CUS07-009 Customer sees what is left to do before the certificate

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-009 Customer sees what is left to do before the certificate |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 7 (0 security) |
| Contracts | API-CRT-01 |
| Items decided later (TBD) | TBD-CUS07-07, TBD-CUS07-10, TBD-CUS07-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-009-01 | AC-CUS-19-01 | Given a customer who has not earned the certificate, when CUS-19 opens, then it says plainly "Certificate not earned yet" (API-CRT-01 returns the not-yet-earned state with what is missing). | TC-CUS07-009-J01 | TC-CUS07-009-E01 | ST-CUS07-009-FE-02 |
| {blue}AC-US-CUS07-009-02{/blue} | AC-CUS-19-02 | {blue}Given CUS-19 is open, when the customer reads the step list, then the stages Awareness, Education and Assessment are shown within the steps, each with its real state from the customer's progress (API-PRG-02 (US-CUS02-004)).{/blue} | TC-CUS07-009-J02 | TC-CUS07-009-E02 | ST-CUS07-009-FE-02 |
| AC-US-CUS07-009-03 | AC-CUS-19-03 | Given CUS-19 is open, when the customer taps Go to the quiz, then the assessment introduction opens. | TC-CUS07-009-J03 | TC-CUS07-009-E03 | ST-CUS07-009-FE-02 |
| AC-US-CUS07-009-04 | AC-CUS-19-04 | Given the customer has not taken the assessment, when CUS-19 opens, then the Assessment step shows "Not taken yet" and the main button leads to the assessment introduction. | TC-CUS07-009-J04 | TC-CUS07-009-E04 | ST-CUS07-009-FE-02 |
| AC-US-CUS07-009-05 | AC-CUS-19-05 | Given the customer took the assessment and did not pass, when CUS-19 opens, then the Assessment step shows "Not passed yet" and the customer can start again, because retakes are unlimited (K-D21). | TC-CUS07-009-J05 | TC-CUS07-009-E05 | ST-CUS07-009-FE-02 |
| AC-US-CUS07-009-06 | AC-CUS-19-06 | Given the customer taps Back to home, when the tap is made, then the home screen opens. | TC-CUS07-009-J06 | TC-CUS07-009-E06 | ST-CUS07-009-FE-02 |
| AC-US-CUS07-009-07 | AC-CUS-16-07 | Given a customer who has not completed all three stages or has not passed, when they open the certificate, then no certificate is shown and this screen opens. | TC-CUS07-009-J07 | TC-CUS07-009-E07 | ST-CUS07-009-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-01 | TC-CUS07-009-C01 | ST-CUS07-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS07-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-19-main | CUS-19 main view | HF-CUS-19-certificate-not-yet-earned.html |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificatePage | ST-CUS07-006-FE-02 | ST-CUS07-009-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-009-FE-02 | TC-CUS07-009-E01, TC-CUS07-009-J01, TC-CUS07-009-E02, TC-CUS07-009-J02, TC-CUS07-009-E03, TC-CUS07-009-J03, TC-CUS07-009-E04, TC-CUS07-009-J04, TC-CUS07-009-E05, TC-CUS07-009-J05, TC-CUS07-009-E06, TC-CUS07-009-J06, TC-CUS07-009-E07, TC-CUS07-009-J07, TC-CUS07-009-C01 | CertificateNotEarnedPage: render |
| 2 | ST-CUS07-009-FE-03 | supporting unit test | CertificateSteps: render |
| 3 | ST-CUS07-009-FE-01 | supporting unit test | CertificateRoute: render |

## 5. The sub-tasks

### ST-CUS07-009-FE-01 CertificateRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/certificate/page.tsx` (extend). |
| Classes and methods | CertificateRoute: render |
| What to do | `render`: Return CertificatePage only (F1). The signed-out check is done by CustomerLayout (LLD-EPIC-CUS-02). |
| Depends on | CertificatePage (ST-CUS07-006-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS07-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/app/(customer)/certificate/page.tsx` |
| HF reference | HF-CUS-19-certificate-not-yet-earned.html; states main; blocks the whole screen; UX cases UX-CUS-19-main |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-009-FE-02 CertificateNotEarnedPage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx` (new). Test file: `frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.test.tsx`. |
| Classes and methods | CertificateNotEarnedPage: render |
| What to do | `render`:<br>1. Read the state with useCertificate and the progress with the progress hook of LLD-EPIC-CUS-02; show the title Your certificate is waiting and the assistant line.<br>2. Draw CertificateSteps; the main button reads Go to the quiz when the quiz is not taken, Continue learning when the stages are not finished.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CertificateSteps (ST-CUS07-009-FE-03) |
| Test first | Cases TC-CUS07-009-C01, TC-CUS07-009-E01, TC-CUS07-009-E02, TC-CUS07-009-E03, TC-CUS07-009-E04, TC-CUS07-009-E05, TC-CUS07-009-E06, TC-CUS07-009-E07, TC-CUS07-009-J01, TC-CUS07-009-J02, TC-CUS07-009-J03, TC-CUS07-009-J04, TC-CUS07-009-J05, TC-CUS07-009-J06, TC-CUS07-009-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx` |
| HF reference | HF-CUS-19-certificate-not-yet-earned.html; states main; blocks Title Your certificate is waiting, assistant line, lock badge; Buttons: Continue learning, Go to the quiz, Back to home; UX cases UX-CUS-19-main |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-009-C01, TC-CUS07-009-E01, TC-CUS07-009-E02, TC-CUS07-009-E03, TC-CUS07-009-E04, TC-CUS07-009-E05, TC-CUS07-009-E06, TC-CUS07-009-E07, TC-CUS07-009-J01, TC-CUS07-009-J02, TC-CUS07-009-J03, TC-CUS07-009-J04, TC-CUS07-009-J05, TC-CUS07-009-J06, TC-CUS07-009-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-009-FE-03 CertificateSteps

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.tsx` (new). Test file: `frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.test.tsx`. |
| Classes and methods | CertificateSteps: render |
| What to do | `render`:<br>1. Show the steps from the API: 1 Awareness and Education, 2 Assessment (the quiz, with the pass mark), 3 Your certificate; each with its real state (done, not finished, not taken, not passed yet, opens when you pass).<br>2. The step states come from the server, never from the device. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS07-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.tsx` |
| HF reference | HF-CUS-19-certificate-not-yet-earned.html; states main; blocks Three steps: Awareness and Education together, the quiz, the certificate; UX cases UX-CUS-19-main |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-009-FE-01 | - | - | `frontend/src/app/(customer)/certificate/page.tsx` | section 6, slice 9 |
| ST-CUS07-009-FE-02 | AC-US-CUS07-009-01, {blue}AC-US-CUS07-009-02, AC-US-CUS07-009-03, AC-US-CUS07-009-04, AC-US-CUS07-009-05, AC-US-CUS07-009-06, AC-US-CUS07-009-07 | TC-CUS07-009-E01, TC-CUS07-009-J01, TC-CUS07-009-E02, TC-CUS07-009-J02, TC-CUS07-009-E03, TC-CUS07-009-J03, TC-CUS07-009-E04, TC-CUS07-009-J04, TC-CUS07-009-E05, TC-CUS07-009-J05, TC-CUS07-009-E06, TC-CUS07-009-J06, TC-CUS07-009-E07, TC-CUS07-009-J07, TC-CUS07-009-C01 | `frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx` | section 6, slice 9 |
| ST-CUS07-009-FE-03 | - | - | `frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.tsx` | section 6, slice 9 |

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
| TBD-CUS07-07/TBD-CUS07-10/TBD-CUS07-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
