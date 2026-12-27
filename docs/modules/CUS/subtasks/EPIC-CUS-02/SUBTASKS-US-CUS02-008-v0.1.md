# Sub-tasks · US-CUS02-008 Customer is asked "Are you still there?" before the session ends

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-008 Customer is asked "Are you still there?" before the session ends |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 12 (1 security) |
| Contracts | API-AUTH-05, API-AUTH-06 |
| Items decided later (TBD) | TBD-CUS02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-008-01 | AC-CUS-21-01 | Given a signed-in customer on a kiosk, when 90 seconds pass without touch or voice, then the Are you still there? notice appears over a dimmed copy of the current screen. | TC-CUS02-008-J01 | TC-CUS02-008-E01 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-02 | AC-CUS-21-02 | Given the notice is showing, when it appears, then it offers the choices I'm still here and Exit session and a counter that counts down from 20 seconds. | TC-CUS02-008-J02 | TC-CUS02-008-E02 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-03 | AC-CUS-21-03 | Given the notice is showing, when the customer taps I'm still here, then the notice closes, the quiet-time count restarts and the customer is on the same screen they were on. | TC-CUS02-008-J03 | TC-CUS02-008-E03 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-04 | AC-CUS-21-04 | Given the notice is showing, when the customer taps Exit session, then the session ends at once, progress is saved first and the Session ended screen opens. | TC-CUS02-008-J04 | TC-CUS02-008-E04 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-05 | AC-CUS-21-05 | Given the notice is showing, when the counter reaches zero with no answer, then the customer is signed out, progress is saved first, personal details are cleared from the screen and from the device and the Session ended screen opens. | TC-CUS02-008-J05 | TC-CUS02-008-E05 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-06 | AC-CUS-21-06 | Given the notice is showing, when 5 seconds or fewer remain, then the counter is shown in red. | TC-CUS02-008-J06 | TC-CUS02-008-E06 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-07 | AC-CUS-21-07 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-008-J07 | TC-CUS02-008-E07 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-08 | AC-CUS-21-08 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-008-J08 | TC-CUS02-008-E08 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-09 | AC-CUS-21-09 | Given the customer's language is Hindi, when the notice appears, then the heading, the choices and the counter text show in Hindi. | TC-CUS02-008-J09 | TC-CUS02-008-E09 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-10 | AC-CUS-21-10 | Given the connection is lost while the notice is showing, when the counter reaches zero, then personal details are cleared from the screen and the Session ended screen opens, and the server ending of the session is retried until it succeeds. | TC-CUS02-008-J10 | TC-CUS02-008-E10 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-11 | AC-CUS-02-X-06 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then progress is saved before the session ends. | TC-CUS02-008-J11 | TC-CUS02-008-E11 | ST-CUS02-008-FE-01 |
| AC-US-CUS02-008-12 | AC-SEC-CUS-21-01 | Given the server has ended the session although the timer did not run, when the kiosk's next call is refused, then the screen shows no personal details and opens Session ended. | TC-CUS02-008-S01 (security) | - | ST-CUS02-008-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-05 | TC-CUS02-008-C05 | ST-CUS02-008-FE-01 |
| API-AUTH-06 | TC-CUS02-008-C06 | ST-CUS02-008-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS02-008-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-21-main | CUS-21 Are you still there? (main) | HF-CUS-21-are-you-still-there.html |
| UX-CUS-21-counter-in-the-last-5-seconds-red | CUS-21 Counter in the last 5 seconds (red) | HF-CUS-21-are-you-still-there.html#counter-in-the-last-5-seconds-red |
| UX-CUS-21-hindi-text | CUS-21 Hindi text | HF-CUS-21-are-you-still-there.html#hindi-text |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| Session | ST-PLT01-010-BE-05 | ST-CUS02-008-FE-01, ST-CUS02-008-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| useExitSession | ST-CUS02-007-FE-05 | ST-CUS02-008-FE-03 |
| SessionApi | ST-CUS02-007-FE-06 | ST-CUS02-008-FE-03, ST-CUS02-008-FE-04 |
| SessionExpiredHandler | ST-CUS02-007-FE-07 | ST-CUS02-008-FE-01, ST-CUS02-008-FE-03, ST-CUS02-008-FE-04 |
| DeviceDataCleaner | ST-CUS02-009-FE-03 | ST-CUS02-008-FE-03 |
| ConnectionStatus | ST-CUS02-011-FE-03 | ST-CUS02-008-FE-03 |

## 4. Work order (test first)

Start with card ST-CUS02-008-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-008-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-008-FE-01 | TC-CUS02-008-E01, TC-CUS02-008-J01, TC-CUS02-008-E02, TC-CUS02-008-J02, TC-CUS02-008-E03, TC-CUS02-008-J03, TC-CUS02-008-E04, TC-CUS02-008-J04, TC-CUS02-008-E05, TC-CUS02-008-J05, TC-CUS02-008-E06, TC-CUS02-008-J06, TC-CUS02-008-E07, TC-CUS02-008-J07, TC-CUS02-008-E08, TC-CUS02-008-J08, TC-CUS02-008-E09, TC-CUS02-008-J09, TC-CUS02-008-E10, TC-CUS02-008-J10, TC-CUS02-008-E11, TC-CUS02-008-J11, TC-CUS02-008-C05, TC-CUS02-008-C06 | CustomerLayout: render |
| 2 | ST-CUS02-008-FE-03 | TC-CUS02-008-S01 | useIdleTimer: start, reset, onServerEnd |
| 3 | ST-CUS02-008-FE-04 | supporting unit test | useSession: query |
| 4 | ST-CUS02-008-FE-02 | supporting unit test | IdleNotice: render |

## 5. The sub-tasks

### ST-CUS02-008-FE-01 CustomerLayout

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/app/(customer)/layout.tsx` (new). Test file: `frontend/src/app/(customer)/layout.test.tsx`. |
| Classes and methods | CustomerLayout: render |
| What to do | `render`:<br>1. Render CustomerShell around the children; host IdleNotice driven by useIdleTimer.<br>2. A server refusal (401) goes to Session ended through SessionExpiredHandler.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionExpiredHandler (ST-CUS02-007-FE-07) |
| Test first | Cases TC-CUS02-008-C05, TC-CUS02-008-C06, TC-CUS02-008-E01, TC-CUS02-008-E02, TC-CUS02-008-E03, TC-CUS02-008-E04, TC-CUS02-008-E05, TC-CUS02-008-E06, TC-CUS02-008-E07, TC-CUS02-008-E08, TC-CUS02-008-E09, TC-CUS02-008-E10, TC-CUS02-008-E11, TC-CUS02-008-J01, TC-CUS02-008-J02, TC-CUS02-008-J03, TC-CUS02-008-J04, TC-CUS02-008-J05, TC-CUS02-008-J06, TC-CUS02-008-J07, TC-CUS02-008-J08, TC-CUS02-008-J09, TC-CUS02-008-J10, TC-CUS02-008-J11. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/layout.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-008-C05, TC-CUS02-008-C06, TC-CUS02-008-E01, TC-CUS02-008-E02, TC-CUS02-008-E03, TC-CUS02-008-E04, TC-CUS02-008-E05, TC-CUS02-008-E06, TC-CUS02-008-E07, TC-CUS02-008-E08, TC-CUS02-008-E09, TC-CUS02-008-E10, TC-CUS02-008-E11, TC-CUS02-008-J01, TC-CUS02-008-J02, TC-CUS02-008-J03, TC-CUS02-008-J04, TC-CUS02-008-J05, TC-CUS02-008-J06, TC-CUS02-008-J07, TC-CUS02-008-J08, TC-CUS02-008-J09, TC-CUS02-008-J10, TC-CUS02-008-J11). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-008-FE-02 IdleNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/layout/IdleNotice/IdleNotice.tsx` (new). Test file: `frontend/src/components/layout/IdleNotice/IdleNotice.test.tsx`. |
| Classes and methods | IdleNotice: render |
| What to do | `render`:<br>1. Show the heading, I'm still here, Exit session and the counter; the counter is red in the last 5 seconds.<br>2. Texts come from the language files (en, hi); no personal detail is shown. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/layout/IdleNotice/IdleNotice.tsx` |
| HF reference | HF-CUS-21-are-you-still-there.html; states main, counter-in-the-last-5-seconds-red, hindi-text; blocks cb-over, cb-ghost (dimmed copy of the screen); cb-scrim, cb-dlg (dialog); cb-count-n, cdn, red; UX cases UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-008-FE-03 useIdleTimer

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/hooks/useIdleTimer.ts` (new). Test file: `frontend/src/features/auth/hooks/useIdleTimer.test.ts`. |
| Classes and methods | useIdleTimer: start, reset, onServerEnd |
| What to do | **New control A07, built here:** When the server ended the session the screen shows no personal details and opens Session ended.<br>`start`:<br>1. idleSeconds and noticeSeconds come from useSession (SessionApi.read), never from a constant.<br>2. After the idle seconds without touch or voice (a playing video or an open quiz question counts as use for the timer, open point P-10) show IdleNotice over a dimmed copy of the screen.<br>3. Counter counts down from the notice seconds, red in the last 5 seconds.<br>4. I'm still here: close the notice, restart the count and make a request (useSession refetch) so that the server records the use.<br>5. Exit session or the counter at zero: useExitSession.exit (progress saved first), then Session ended.<br>6. No connection at zero: clear personal details from the screen and retry the end call when the connection returns.<br>`reset`: On touch, key or voice use clear the timers and start the idle count again from the idle seconds of useSession.<br>`onServerEnd`: If the server has ended the session although the timer did not run, the next call is refused (401): show no personal details and open Session ended through SessionExpiredHandler.handle. |
| Depends on | SessionApi.read (ST-CUS02-007-FE-06); useExitSession.exit (ST-CUS02-007-FE-05); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); ConnectionStatus.onChange (ST-CUS02-011-FE-03); useCountdown.tick (owner epic or framework; use the stand-in port until it exists); SessionExpiredHandler.handle (ST-CUS02-007-FE-07); IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05) |
| Test first | Cases TC-CUS02-008-S01. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useIdleTimer.ts` |
| OWASP | A07 · AC-SEC-CUS-21-01 · When the server ended the session the screen shows no personal details and opens Session ended |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-008-S01). The security test TC-CUS02-008-S01 of AC-SEC-CUS-21-01 passes, and `@owasp A07 AC-SEC-CUS-21-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-008-FE-04 useSession

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useSession.ts` (new). Test file: `frontend/src/features/auth/hooks/useSession.test.ts`. |
| Classes and methods | useSession: query |
| What to do | `query`:<br>1. Query SessionApi.read (API-AUTH-06) with the shared query key; cache it for the idle and notice seconds.<br>2. Give name, language, idle seconds and notice seconds; a 401 goes to SessionExpiredHandler. |
| Depends on | SessionApi.read (ST-CUS02-007-FE-06); SessionExpiredHandler (ST-CUS02-007-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS02-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useSession.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-008-FE-01 | AC-US-CUS02-008-01, AC-US-CUS02-008-02, AC-US-CUS02-008-03, AC-US-CUS02-008-04, AC-US-CUS02-008-05, AC-US-CUS02-008-06, AC-US-CUS02-008-07, AC-US-CUS02-008-08, AC-US-CUS02-008-09, AC-US-CUS02-008-10, AC-US-CUS02-008-11 | TC-CUS02-008-E01, TC-CUS02-008-J01, TC-CUS02-008-E02, TC-CUS02-008-J02, TC-CUS02-008-E03, TC-CUS02-008-J03, TC-CUS02-008-E04, TC-CUS02-008-J04, TC-CUS02-008-E05, TC-CUS02-008-J05, TC-CUS02-008-E06, TC-CUS02-008-J06, TC-CUS02-008-E07, TC-CUS02-008-J07, TC-CUS02-008-E08, TC-CUS02-008-J08, TC-CUS02-008-E09, TC-CUS02-008-J09, TC-CUS02-008-E10, TC-CUS02-008-J10, TC-CUS02-008-E11, TC-CUS02-008-J11, TC-CUS02-008-C05, TC-CUS02-008-C06 | `frontend/src/app/(customer)/layout.tsx` | section 6, slice 8 |
| ST-CUS02-008-FE-02 | - | - | `frontend/src/components/layout/IdleNotice/IdleNotice.tsx` | section 6, slice 8 |
| ST-CUS02-008-FE-03 | AC-US-CUS02-008-12 | TC-CUS02-008-S01 | `frontend/src/features/auth/hooks/useIdleTimer.ts` | section 6, slice 8 |
| ST-CUS02-008-FE-04 | - | - | `frontend/src/features/auth/hooks/useSession.ts` | section 6, slice 8 |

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
| TBD-CUS02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
