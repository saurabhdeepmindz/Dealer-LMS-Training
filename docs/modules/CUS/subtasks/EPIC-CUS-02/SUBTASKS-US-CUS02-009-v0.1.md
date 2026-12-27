# Sub-tasks · US-CUS02-009 Customer sees that the session has ended and nothing is left on the screen

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-009 Customer sees that the session has ended and nothing is left on the screen |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 8 (2 security) |
| Contracts | API-AUTH-05 |
| Items decided later (TBD) | TBD-CUS02-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-009-01 | AC-CUS-22-01 | Given a session has ended by exit or by idle time-out, when the Session ended screen opens, then it says "Your session has ended", that the progress is saved and that the details are no longer shown on this screen. | TC-CUS02-009-J01 | TC-CUS02-009-E01 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-02 | AC-CUS-22-02 | Given the Session ended screen is showing, when the customer taps Start again, then the welcome screen opens and no name, number or result of the earlier customer is shown anywhere. | TC-CUS02-009-J02 | TC-CUS02-009-E02 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-03 | AC-CUS-22-03 | Given the session has ended, when the customer presses the browser Back button, then no earlier signed-in screen or personal detail is shown and the customer is taken to the welcome or session-ended screen. | TC-CUS02-009-J03 | TC-CUS02-009-E03 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-04 | AC-CUS-22-04 | Given a kiosk, when the Session ended screen has been shown for the return wait, then the app returns to the welcome screen by itself; the screen shows a note that it will do so. | TC-CUS02-009-J04 | TC-CUS02-009-E04 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-05 | AC-CUS-22-05 | Given a phone, when the Session ended screen is shown, then it does not return by itself, shows a line that the customer can come back any time, and waits for Start again. | TC-CUS02-009-J05 | TC-CUS02-009-E05 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-06 | AC-CUS-22-06 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone with their Customer ID and a code, then the progress saved before the exit is shown and the next step is offered. | TC-CUS02-009-J06 | TC-CUS02-009-E06 | ST-CUS02-009-FE-02 |
| AC-US-CUS02-009-07 | AC-SEC-CUS-22-01 | Given a session that has ended, when the screen is shown, then personal details (name, mobile number, scores) are removed from the screen, from browser storage and from the cache, and the page is marked as not to be stored. | TC-CUS02-009-S01 (security) | - | ST-CUS02-009-FE-03 |
| AC-US-CUS02-009-08 | AC-SEC-CUS-22-03 | Given the Session ended screen, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-009-S02 (security) | - | ST-CUS02-009-FE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-05 | TC-CUS02-009-C05 | ST-CUS02-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS02-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-22-main | CUS-22 Session ended (main) | HF-CUS-22-session-ended.html |
| UX-CUS-22-kiosk-with-automatic-return | CUS-22 Kiosk with automatic return | HF-CUS-22-session-ended.html#kiosk-with-automatic-return |
| UX-CUS-22-phone-with-a-come-back-any-time-line | CUS-22 Phone with a come back any time line | HF-CUS-22-session-ended.html#phone-with-a-come-back-any-time-line |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS02-009-FE-05 |

## 4. Work order (test first)

Start with card ST-CUS02-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-009-FE-05 | TC-CUS02-009-S02 | SessionEndedUxCheck: scanLogs, checkBackButton |
| 2 | ST-CUS02-009-FE-03 | TC-CUS02-009-S01 | DeviceDataCleaner: clear |
| 3 | ST-CUS02-009-FE-04 | supporting unit test | useKioskReturn: start |
| 4 | ST-CUS02-009-FE-02 | TC-CUS02-009-E01, TC-CUS02-009-J01, TC-CUS02-009-E02, TC-CUS02-009-J02, TC-CUS02-009-E03, TC-CUS02-009-J03, TC-CUS02-009-E04, TC-CUS02-009-J04, TC-CUS02-009-E05, TC-CUS02-009-J05, TC-CUS02-009-E06, TC-CUS02-009-J06, TC-CUS02-009-C05 | SessionEndedPage: render |
| 5 | ST-CUS02-009-FE-01 | supporting unit test | EndedRoute: render |

## 5. The sub-tasks

### ST-CUS02-009-FE-01 EndedRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/ended/page.tsx` (new). |
| Classes and methods | EndedRoute: render |
| What to do | `render`: Thin route (F1): render SessionEndedPage; no personal detail is read. |
| Depends on | SessionEndedPage (ST-CUS02-009-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS02-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/ended/page.tsx` |
| HF reference | HF-CUS-22-session-ended.html; states main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line; blocks the whole screen; UX cases UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-009-FE-02 SessionEndedPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx` (new). Test file: `frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.test.tsx`. |
| Classes and methods | SessionEndedPage: render |
| What to do | `render`:<br>1. Say Your session has ended and that nothing is kept on the screen; no name, number or result.<br>2. Start again opens the welcome screen.<br>3. Kiosk: returns to the welcome screen by itself after the return wait (tenant setting, default 10 seconds, TBD-CUS02-07) through useKioskReturn.start; phone: no automatic return and a line that the customer can come back any time.<br>4. The page is marked not to be stored (no-store).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useKioskReturn.start (ST-CUS02-009-FE-04); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); UseText.useText (owner epic or framework; use the stand-in port until it exists); AddressMap.routes (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CUS02-009-C05, TC-CUS02-009-E01, TC-CUS02-009-E02, TC-CUS02-009-E03, TC-CUS02-009-E04, TC-CUS02-009-E05, TC-CUS02-009-E06, TC-CUS02-009-J01, TC-CUS02-009-J02, TC-CUS02-009-J03, TC-CUS02-009-J04, TC-CUS02-009-J05, TC-CUS02-009-J06. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx` |
| HF reference | HF-CUS-22-session-ended.html; states main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line; blocks cx-center, cb-big-i, cx-title lg, cx-sub; cb-bar (automatic return); cx-note, cx-ref; UX cases UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-009-C05, TC-CUS02-009-E01, TC-CUS02-009-E02, TC-CUS02-009-E03, TC-CUS02-009-E04, TC-CUS02-009-E05, TC-CUS02-009-E06, TC-CUS02-009-J01, TC-CUS02-009-J02, TC-CUS02-009-J03, TC-CUS02-009-J04, TC-CUS02-009-J05, TC-CUS02-009-J06). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-009-FE-03 DeviceDataCleaner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/utils/device-data-cleaner.ts` (new). Test file: `frontend/src/features/auth/utils/device-data-cleaner.test.ts`. |
| Classes and methods | DeviceDataCleaner: clear |
| What to do | **New control A02, built here:** After a session end name, number and scores are removed from the screen, browser storage and cache and the page is not stored.<br>`clear`: Remove personal details (name, number, scores) from the screen, from browser storage and from the cache: reset every store (SessionStore, RegistrationDraftStore, LanguageStore keeps only the language), clear the TanStack query cache, local and session storage, and cache storage; keep only the encrypted offline queue. Replace the history entry so that Back shows no earlier signed-in screen. |
| Depends on | SessionStore.clear (owner epic or framework; use the stand-in port until it exists); RegistrationDraftStore.clear (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CUS02-009-S01. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/utils/device-data-cleaner.ts` |
| OWASP | A02 · AC-SEC-CUS-22-01 · After a session end name, number and scores are removed from the screen, browser storage and cache and the page is not stored |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-22-session-ended.html; UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-009-S01). The security test TC-CUS02-009-S01 of AC-SEC-CUS-22-01 passes, and `@owasp A02 AC-SEC-CUS-22-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-009-FE-04 useKioskReturn

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useKioskReturn.ts` (new). Test file: `frontend/src/features/auth/hooks/useKioskReturn.test.ts`. |
| Classes and methods | useKioskReturn: start |
| What to do | `start`:<br>1. When the device is a kiosk show the automatic return bar and count the return seconds from the settings.<br>2. At zero go to the entry (API-AUTH-09 page); a phone shows the come back any time line and does not return. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS02-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useKioskReturn.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-22-session-ended.html; UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-009-FE-05 SessionEndedUxCheck

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/tests/ux/session-ended.ux.ts` (new). Test file: `frontend/tests/ux/session-ended.ux.test.ts`. |
| Classes and methods | SessionEndedUxCheck: scanLogs, checkBackButton |
| What to do | **Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A09; do not rebuild it.<br>`scanLogs`: UX test: end the session, press Back, assert no earlier screen or detail; scan the test-run log for a mobile number or a name in the clear.<br>`checkBackButton`: End the session, press Back; assert no earlier screen, name or number is shown and the entry is offered. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-CUS02-009-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/tests/ux/session-ended.ux.ts` |
| OWASP | A09 · AC-SEC-CUS-22-03 · The log of the session-ended screen test has no mobile number or name in the clear |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-22-session-ended.html; UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-009-S02). The security test TC-CUS02-009-S02 of AC-SEC-CUS-22-03 passes, and `@owasp A09 AC-SEC-CUS-22-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-009-FE-01 | - | - | `frontend/src/app/(customer)/ended/page.tsx` | section 6, slice 9 |
| ST-CUS02-009-FE-02 | AC-US-CUS02-009-01, AC-US-CUS02-009-02, AC-US-CUS02-009-03, AC-US-CUS02-009-04, AC-US-CUS02-009-05, AC-US-CUS02-009-06 | TC-CUS02-009-E01, TC-CUS02-009-J01, TC-CUS02-009-E02, TC-CUS02-009-J02, TC-CUS02-009-E03, TC-CUS02-009-J03, TC-CUS02-009-E04, TC-CUS02-009-J04, TC-CUS02-009-E05, TC-CUS02-009-J05, TC-CUS02-009-E06, TC-CUS02-009-J06, TC-CUS02-009-C05 | `frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx` | section 6, slice 9 |
| ST-CUS02-009-FE-03 | AC-US-CUS02-009-07 | TC-CUS02-009-S01 | `frontend/src/features/auth/utils/device-data-cleaner.ts` | section 6, slice 9 |
| ST-CUS02-009-FE-04 | - | - | `frontend/src/features/auth/hooks/useKioskReturn.ts` | section 6, slice 9 |
| ST-CUS02-009-FE-05 | AC-US-CUS02-009-08 | TC-CUS02-009-S02 | `frontend/tests/ux/session-ended.ux.ts` | section 6, slice 9 |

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
| P-12 | EPIC-CUS-04 cites SessionEndedScreen; this LLD names the screen SessionEndedPage (rule F3) | {blue}Accept SessionEndedPage; EPIC-CUS-04 and EPIC-CUS-06 also cite the shell and ApiClient under EPIC-CUS-02: they are in LLD-EPIC-CUS-01 slice 7{/blue} | open |
| TBD-CUS02-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
