# Sub-tasks · US-CUS02-010 Customer sees a clear message for every error, offline, empty and slow situation

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-010 Customer sees a clear message for every error, offline, empty and slow situation |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 10 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS02-08, TBD-CUS02-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-010-01 | AC-CUS-23-01 | Given the review page, when it opens, then it shows one card for each situation: offline, something went wrong on our side, nothing here yet, this is taking longer than usual, we could not send the code, and microphone or camera is blocked. | TC-CUS02-010-J01 | TC-CUS02-010-E01 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-02 | AC-CUS-23-02 | Given the customer is offline, when a card shows, then it says answers are kept and will be sent when the connection returns and offers Try again. | TC-CUS02-010-J02 | TC-CUS02-010-E02 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-03 | AC-CUS-23-04 | Given the connection is slow, when a card shows, then it says the app is still trying, shows a progress bar and offers Keep waiting. | TC-CUS02-010-J03 | TC-CUS02-010-E03 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-04 | AC-CUS-23-05 | Given the customer has no results yet, when the empty card shows, then it says what to finish first and offers Go to the lessons, which opens the home screen. | TC-CUS02-010-J04 | TC-CUS02-010-E04 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-05 | AC-CUS-23-06 | Given the text message with the code could not be sent, when the card shows, then it tells the customer to check the number and offers Check my number, which returns to the number entry screen. | TC-CUS02-010-J05 | TC-CUS02-010-E05 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-06 | AC-CUS-23-07 | Given the microphone or camera is blocked, when the card shows, then it tells the customer to allow it in the phone settings and offers Type instead. | TC-CUS02-010-J06 | TC-CUS02-010-E06 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-07 | AC-CUS-23-08 | Given a server error, when the card shows, then it says this is not the customer's fault, offers Try again and does not show any technical detail. | TC-CUS02-010-J07 | TC-CUS02-010-E07 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-08 | AC-CUS-23-09 | Given a real screen meets one of these situations, when it happens, then only the one matching card is shown on that screen, in the customer's language. | TC-CUS02-010-J08 | TC-CUS02-010-E08 | ST-CUS02-010-FE-01 |
| AC-US-CUS02-010-09 | AC-SEC-CUS-23-01 | Given any failure answered by the server, when the card shows, then the message contains no stack, query, path or library name, and the server body is the standard failure body. | TC-CUS02-010-S01 (security) | - | ST-CUS02-010-FE-03 |
| AC-US-CUS02-010-10 | AC-SEC-CUS-23-02 | Given the code could not be sent, when the card shows, then the wording is the same whether or not the number is registered and does not say if an account exists. | TC-CUS02-010-S02 (security) | - | ST-CUS02-010-FE-03 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS02-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-23-main | CUS-23 Error, offline, empty and slow-network states (main) | HF-CUS-23-error-offline-empty-and-slow-network-sta.html |
| UX-CUS-23-each-card-is-a-state-of-a-real-screen | CUS-23 Each card is a state of a real screen | HF-CUS-23-error-offline-empty-and-slow-network-sta.html#each-card-is-a-state-of-a-real-screen |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-CUS02-010-FE-03 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS02-010-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectionStatus | ST-CUS02-011-FE-03 | ST-CUS02-010-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS02-010-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-010-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-010-FE-03 | TC-CUS02-010-S01, TC-CUS02-010-S02 | ErrorText: forResponse, forCodeFailure |
| 2 | ST-CUS02-010-FE-04 | supporting unit test | StatesTextEn: strings |
| 3 | ST-CUS02-010-FE-05 | supporting unit test | StatesTextHi: strings |
| 4 | ST-CUS02-010-FE-02 | supporting unit test | StateMessage: render |
| 5 | ST-CUS02-010-FE-01 | TC-CUS02-010-E01, TC-CUS02-010-J01, TC-CUS02-010-E02, TC-CUS02-010-J02, TC-CUS02-010-E03, TC-CUS02-010-J03, TC-CUS02-010-E04, TC-CUS02-010-J04, TC-CUS02-010-E05, TC-CUS02-010-J05, TC-CUS02-010-E06, TC-CUS02-010-J06, TC-CUS02-010-E07, TC-CUS02-010-J07, TC-CUS02-010-E08, TC-CUS02-010-J08 | StateReviewRoute: render |

## 5. The sub-tasks

### ST-CUS02-010-FE-01 StateReviewRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/review/states/page.tsx` (new). |
| Classes and methods | StateReviewRoute: render |
| What to do | `render`: Render every card of HF-CUS-23 once with fixed sample data; the route is not built in the customer build.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS02-010-E01, TC-CUS02-010-E02, TC-CUS02-010-E03, TC-CUS02-010-E04, TC-CUS02-010-E05, TC-CUS02-010-E06, TC-CUS02-010-E07, TC-CUS02-010-E08, TC-CUS02-010-J01, TC-CUS02-010-J02, TC-CUS02-010-J03, TC-CUS02-010-J04, TC-CUS02-010-J05, TC-CUS02-010-J06, TC-CUS02-010-J07, TC-CUS02-010-J08. Component test: the route renders its feature component inside the shell and holds no logic. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/review/states/page.tsx` |
| HF reference | HF-CUS-23-error-offline-empty-and-slow-network-sta.html; states main, each-card-is-a-state-of-a-real-screen; blocks the whole screen; UX cases UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-010-E01, TC-CUS02-010-E02, TC-CUS02-010-E03, TC-CUS02-010-E04, TC-CUS02-010-E05, TC-CUS02-010-E06, TC-CUS02-010-E07, TC-CUS02-010-E08, TC-CUS02-010-J01, TC-CUS02-010-J02, TC-CUS02-010-J03, TC-CUS02-010-J04, TC-CUS02-010-J05, TC-CUS02-010-J06, TC-CUS02-010-J07, TC-CUS02-010-J08). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-010-FE-02 StateMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/components/shared/StateMessage/StateMessage.tsx` (new). Test file: `frontend/src/components/shared/StateMessage/StateMessage.test.tsx`. |
| Classes and methods | StateMessage: render |
| What to do | `render`:<br>1. One card per situation: offline (answers are kept and sent when the connection returns, Try again), something went wrong on our side (not the customer's fault, Try again), nothing here yet (what to finish first, Go to the lessons), slow connection (still trying, progress bar, Keep waiting), text message not sent (check the number), microphone or camera blocked (allow it in the phone settings, Type instead).<br>2. Only the one matching card is shown on a real screen, in the customer's language.<br>3. Text from UseText; wording of the tenant is TBD-CUS02-08. |
| Depends on | ErrorText.forResponse (ST-CUS02-010-FE-03); ConnectionStatus.online (ST-CUS02-011-FE-03); UseText.useText (owner epic or framework; use the stand-in port until it exists); AlertBanner.render (owner epic or framework; use the stand-in port until it exists) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/StateMessage/StateMessage.tsx` |
| HF reference | HF-CUS-23-error-offline-empty-and-slow-network-sta.html; states main, each-card-is-a-state-of-a-real-screen; blocks cb-err-grid, cb-ecard, h; cb-bar (slow progress bar); cb-map, cx-row g (empty card links); UX cases UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-010-FE-03 ErrorText

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/lib/error-text.ts` (new). Test file: `frontend/src/lib/error-text.test.ts`. |
| Classes and methods | ErrorText: forResponse, forCodeFailure |
| What to do | **Call StandardErrorFilter.catch** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>**Call NeutralAnswerPolicy.respond** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11) for control A07; do not rebuild it.<br>`forResponse`: Read only the standard error body (code) and return a fixed text; never a stack, query, path or library name, whatever the server sent.<br>`forCodeFailure`: The text message failure wording is the same whether or not the number is registered and never says if an account exists. |
| Depends on | StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11) |
| Test first | Cases TC-CUS02-010-S01, TC-CUS02-010-S02. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/error-text.ts` |
| OWASP | A05, A07 · AC-SEC-CUS-23-01; AC-SEC-CUS-23-02 · A failure card holds no stack, query, path or library name; the server body is the standard failure body; The wording for a text message that could not be sent is the same for a registered and an unregistered number |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-23-error-offline-empty-and-slow-network-sta.html; UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-010-S01, TC-CUS02-010-S02). The security test TC-CUS02-010-S01 of AC-SEC-CUS-23-01 passes, and `@owasp A05 AC-SEC-CUS-23-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-010-S02 of AC-SEC-CUS-23-02 passes, and `@owasp A07 AC-SEC-CUS-23-02` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-010-FE-04 StatesTextEn

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/en/states.ts` (new). |
| Classes and methods | StatesTextEn: strings |
| What to do | Per the LLD slice 10: strings |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS02-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/en/states.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-23-error-offline-empty-and-slow-network-sta.html; UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-010-FE-05 StatesTextHi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/hi/states.ts` (new). |
| Classes and methods | StatesTextHi: strings |
| What to do | Per the LLD slice 10: strings |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS02-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/hi/states.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-23-error-offline-empty-and-slow-network-sta.html; UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-010-FE-01 | AC-US-CUS02-010-01, AC-US-CUS02-010-02, AC-US-CUS02-010-03, AC-US-CUS02-010-04, AC-US-CUS02-010-05, AC-US-CUS02-010-06, AC-US-CUS02-010-07, AC-US-CUS02-010-08 | TC-CUS02-010-E01, TC-CUS02-010-J01, TC-CUS02-010-E02, TC-CUS02-010-J02, TC-CUS02-010-E03, TC-CUS02-010-J03, TC-CUS02-010-E04, TC-CUS02-010-J04, TC-CUS02-010-E05, TC-CUS02-010-J05, TC-CUS02-010-E06, TC-CUS02-010-J06, TC-CUS02-010-E07, TC-CUS02-010-J07, TC-CUS02-010-E08, TC-CUS02-010-J08 | `frontend/src/app/review/states/page.tsx` | section 6, slice 10 |
| ST-CUS02-010-FE-02 | - | - | `frontend/src/components/shared/StateMessage/StateMessage.tsx` | section 6, slice 10 |
| ST-CUS02-010-FE-03 | AC-US-CUS02-010-09, AC-US-CUS02-010-10 | TC-CUS02-010-S01, TC-CUS02-010-S02 | `frontend/src/lib/error-text.ts` | section 6, slice 10 |
| ST-CUS02-010-FE-04 | - | - | `frontend/src/resources/en/states.ts` | section 6, slice 10 |
| ST-CUS02-010-FE-05 | - | - | `frontend/src/resources/hi/states.ts` | section 6, slice 10 |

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
| TBD-CUS02-08/TBD-CUS02-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
