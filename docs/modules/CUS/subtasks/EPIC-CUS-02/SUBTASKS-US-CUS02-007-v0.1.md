# Sub-tasks · US-CUS02-007 Customer opens the menu and chooses language, progress, certificate or exit

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-007 Customer opens the menu and chooses language, progress, certificate or exit |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 12 (3 security) |
| Contracts | API-AUTH-05, API-AUTH-06, API-PRG-02 |
| Items decided later (TBD) | TBD-CUS02-02, TBD-CUS02-05, TBD-CUS02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-007-01 | AC-CUS-20-01 | Given a signed-in customer, when they open the menu, then it lists Language, My progress, My certificate and Exit session, in that order. | TC-CUS02-007-J01 | TC-CUS02-007-E01 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-02 | AC-CUS-20-02 | Given the menu is open, when the customer switches Language between English and Hindi, then the whole app changes language at once and the choice is saved to the profile (API-AUTH-10 (US-CUS01-006)). | TC-CUS02-007-J02 | TC-CUS02-007-E02 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-03 | AC-CUS-20-03 | Given the menu is open, when the customer taps My progress, then the home screen with the three stages Awareness, Education and Assessment opens showing how far the customer is (API-PRG-02). | TC-CUS02-007-J03 | TC-CUS02-007-E03 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-04 | AC-CUS-20-04 | Given the customer has not yet earned a certificate, when they tap My certificate, then the screen that says what is left to do opens. | TC-CUS02-007-J04 | TC-CUS02-007-E04 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-05 | AC-CUS-20-05 | Given the customer taps Exit session, when the screen asks "Exit session?" with Stay here and Exit session, then nothing ends until the customer confirms; Stay here returns to the menu with the session unchanged. | TC-CUS02-007-J05 | TC-CUS02-007-E05 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-06 | AC-CUS-20-06 | Given the customer confirms Exit session, when the confirmation is accepted, then progress is saved, the session ends on the server in the same way as the idle timeout (API-AUTH-05) and the Session ended screen opens. | TC-CUS02-007-J06 | TC-CUS02-007-E06 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-07 | AC-CUS-20-07 | Given the customer's language is Hindi, when the menu opens, then every label, the confirmation text and the Language switch show in Hindi. | TC-CUS02-007-J07 | TC-CUS02-007-E07 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-08 | AC-CUS-20-08 | Given the customer has earned the certificate, when they tap My certificate, then the certificate screen opens (API-CRT-01 (US-CUS07-002)). | TC-CUS02-007-J08 | TC-CUS02-007-E08 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-09 | AC-CUS-20-09 | Given the customer signs in on a second device, when they open the menu and My progress, then they see the same progress, scores and rewards as on the first device. | TC-CUS02-007-J09 | TC-CUS02-007-E09 | ST-CUS02-007-FE-02 |
| AC-US-CUS02-007-10 | AC-SEC-CUS-20-01 | Given the customer ended the session from the menu, when the browser Back button or a stale screen asks for data, then the server's refusal is handled by showing the session-ended screen and no earlier detail. | TC-CUS02-007-S01 (security) | - | ST-CUS02-007-FE-07 |
| AC-US-CUS02-007-11 | AC-SEC-CUS-20-03 | Given the customer double taps Exit session, when the second tap arrives, then only one end call is sent and the customer sees the session-ended result. | TC-CUS02-007-S02 (security) | - | ST-CUS02-007-FE-05 |
| AC-US-CUS02-007-12 | AC-SEC-CUS-20-04 | Given the menu shows the customer's name, when it is displayed, then the mobile number is not shown at all and the name is shown as text. | TC-CUS02-007-S03 (security) | - | ST-CUS02-007-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-05 | TC-CUS02-007-C05 | ST-CUS02-007-FE-02 |
| API-PRG-02 | TC-CUS02-007-C02 | ST-CUS02-007-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS02-007-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-20-main | CUS-20 Menu (main) | HF-CUS-20-menu.html |
| UX-CUS-20-hindi-labels | CUS-20 Hindi labels | HF-CUS-20-menu.html#hindi-labels |
| UX-CUS-20-certificate-earned | CUS-20 Certificate earned | HF-CUS-20-menu.html#certificate-earned |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS02-007-FE-02 |
| Session | ST-PLT01-010-BE-05 | ST-CUS02-007-FE-02, ST-CUS02-007-FE-05, ST-CUS02-007-FE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DeviceDataCleaner | ST-CUS02-009-FE-03 | ST-CUS02-007-FE-02, ST-CUS02-007-FE-05, ST-CUS02-007-FE-07 |
| OfflineAnswerQueue | ST-CUS02-011-FE-01 | ST-CUS02-007-FE-02, ST-CUS02-007-FE-05 |

## 4. Work order (test first)

Start with card ST-CUS02-007-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-007-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-007-FE-07 | TC-CUS02-007-S01 | SessionExpiredHandler: handle |
| 2 | ST-CUS02-007-FE-06 | supporting unit test | SessionApi: read, end |
| 3 | ST-CUS02-007-FE-05 | TC-CUS02-007-S02 | useExitSession: exit |
| 4 | ST-CUS02-007-FE-02 | TC-CUS02-007-E01, TC-CUS02-007-J01, TC-CUS02-007-E02, TC-CUS02-007-J02, TC-CUS02-007-E03, TC-CUS02-007-J03, TC-CUS02-007-E04, TC-CUS02-007-J04, TC-CUS02-007-E05, TC-CUS02-007-J05, TC-CUS02-007-E06, TC-CUS02-007-J06, TC-CUS02-007-E07, TC-CUS02-007-J07, TC-CUS02-007-E08, TC-CUS02-007-J08, TC-CUS02-007-E09, TC-CUS02-007-J09, TC-CUS02-007-S03, TC-CUS02-007-C05, TC-CUS02-007-C02 | MenuPage: render, confirmExit |
| 5 | ST-CUS02-007-FE-03 | supporting unit test | MenuRow: render |
| 6 | ST-CUS02-007-FE-04 | supporting unit test | ConfirmDialog: render |
| 7 | ST-CUS02-007-FE-01 | supporting unit test | MenuRoute: render |

## 5. The sub-tasks

### ST-CUS02-007-FE-01 MenuRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/menu/page.tsx` (new). |
| Classes and methods | MenuRoute: render |
| What to do | `render`: Thin route (F1): render MenuPage; session and language come from useSession. |
| Depends on | MenuPage (ST-CUS02-007-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS02-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/menu/page.tsx` |
| HF reference | HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks the whole screen; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-02 MenuPage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/components/MenuPage/MenuPage.tsx` (new). Test file: `frontend/src/features/auth/components/MenuPage/MenuPage.test.tsx`. |
| Classes and methods | MenuPage: render, confirmExit |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A02; do not rebuild it.<br>`render`:<br>1. Rows in order: Language, My progress, My certificate, Exit session (MenuRow).<br>2. Language: LanguageSwitch (LLD-EPIC-CUS-01) changes the whole app at once and ProfileApi.saveLanguage keeps it.<br>3. My progress opens the home screen; My certificate opens the certificate screen or, if not earned, what is left to do (API-CRT-01 of EPIC-CUS-07).<br>4. The name is shown as text through OutputEncoder.render and the mobile number is not on the screen at all.<br>5. The Ask button slot is left for EPIC-CUS-04.<br>`confirmExit`:<br>1. Exit session opens ConfirmDialog (Stay here, Exit session); nothing ends until the customer confirms.<br>2. useExitSession.exit: only one end call is sent whatever the number of taps (the button is disabled and the same Idempotency-Key is kept).<br>3. Flush the offline queue once, save progress, SessionApi.end, DeviceDataCleaner.clear, open Session ended.<br>4. A failed end call is retried until it works; the screen clears its data whatever the answer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | LanguageSwitch.render (owner epic or framework; use the stand-in port until it exists); ProfileApi.saveLanguage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (owner epic or framework; use the stand-in port until it exists); ConfirmDialog.render (ST-CUS02-007-FE-04); useExitSession.exit (ST-CUS02-007-FE-05); OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); IdempotencyKey.create (owner epic or framework; use the stand-in port until it exists); MenuRow (ST-CUS02-007-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05) |
| Test first | Cases TC-CUS02-007-C02, TC-CUS02-007-C05, TC-CUS02-007-E01, TC-CUS02-007-E02, TC-CUS02-007-E03, TC-CUS02-007-E04, TC-CUS02-007-E05, TC-CUS02-007-E06, TC-CUS02-007-E07, TC-CUS02-007-E08, TC-CUS02-007-E09, TC-CUS02-007-J01, TC-CUS02-007-J02, TC-CUS02-007-J03, TC-CUS02-007-J04, TC-CUS02-007-J05, TC-CUS02-007-J06, TC-CUS02-007-J07, TC-CUS02-007-J08, TC-CUS02-007-J09, TC-CUS02-007-S03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuPage/MenuPage.tsx` |
| OWASP | A02 · AC-SEC-CUS-20-04 · The menu shows the name as text and never the mobile number |
| HF reference | HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks cx-asst compact, cx-note; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-007-C02, TC-CUS02-007-C05, TC-CUS02-007-E01, TC-CUS02-007-E02, TC-CUS02-007-E03, TC-CUS02-007-E04, TC-CUS02-007-E05, TC-CUS02-007-E06, TC-CUS02-007-E07, TC-CUS02-007-E08, TC-CUS02-007-E09, TC-CUS02-007-J01, TC-CUS02-007-J02, TC-CUS02-007-J03, TC-CUS02-007-J04, TC-CUS02-007-J05, TC-CUS02-007-J06, TC-CUS02-007-J07, TC-CUS02-007-J08, TC-CUS02-007-J09, TC-CUS02-007-S03). The security test TC-CUS02-007-S03 of AC-SEC-CUS-20-04 passes, and `@owasp A02 AC-SEC-CUS-20-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-03 MenuRow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/MenuRow/MenuRow.tsx` (new). Test file: `frontend/src/features/auth/components/MenuRow/MenuRow.test.tsx`. |
| Classes and methods | MenuRow: render |
| What to do | `render`:<br>1. Show the label, the value when given (for example the language) and the arrow; the row is one button.<br>2. A row marked disabled is not a button. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuRow/MenuRow.tsx` |
| HF reference | HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks cx-row, cx-row g pct, cx-row danger; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-04 ConfirmDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx` (new). Test file: `frontend/src/components/shared/ConfirmDialog/ConfirmDialog.test.tsx`. |
| Classes and methods | ConfirmDialog: render |
| What to do | `render`:<br>1. Show the title and text passed in, a confirm and a cancel button; focus starts on cancel.<br>2. Close on cancel or Escape; call onConfirm once only. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx` |
| HF reference | HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks scrim, modal, modal-head, modal-foot, btn-primary, btn-secondary; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-05 useExitSession

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/hooks/useExitSession.ts` (new). Test file: `frontend/src/features/auth/hooks/useExitSession.test.ts`. |
| Classes and methods | useExitSession: exit |
| What to do | **New control A04, built here:** A double tap on Exit session sends one end call.<br>`exit`:<br>1. Flush the offline queue (OfflineAnswerQueue.flush) so that the progress is saved first.<br>2. Call SessionApi.end (API-AUTH-05); DeviceDataCleaner.clear removes the personal details from the device.<br>3. Open Session ended; on a failed call clear the screen and retry when the connection returns. |
| Depends on | OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05) |
| Test first | Cases TC-CUS02-007-S02. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useExitSession.ts` |
| OWASP | A04 · AC-SEC-CUS-20-03 · A double tap on Exit session sends one end call |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-007-S02). The security test TC-CUS02-007-S02 of AC-SEC-CUS-20-03 passes, and `@owasp A04 AC-SEC-CUS-20-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-06 SessionApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/session.service.ts` (new). Test file: `frontend/src/features/auth/services/session.service.test.ts`. |
| Classes and methods | SessionApi: read, end |
| What to do | `read`: GET API-AUTH-06 through the shared request layer; return name, language, idleSeconds, noticeSeconds.<br>`end`: POST API-AUTH-05 with an Idempotency-Key; expect 204; the cookies are cleared by the server. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS02-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/services/session.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-007-FE-07 SessionExpiredHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/lib/session-expired-handler.ts` (new). Test file: `frontend/src/lib/session-expired-handler.test.ts`. |
| Classes and methods | SessionExpiredHandler: handle |
| What to do | **New control A07, built here:** A stale screen or the Back button after exit shows Session ended and no earlier detail.<br>`handle`: On a 401 or 404 of the session: SessionStore.clear, DeviceDataCleaner.clear, route to Session ended with no earlier detail (also after the browser Back button). |
| Depends on | SessionStore.clear (owner epic or framework; use the stand-in port until it exists); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05) |
| Test first | Cases TC-CUS02-007-S01. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/session-expired-handler.ts` |
| OWASP | A07 · AC-SEC-CUS-20-01 · A stale screen or the Back button after exit shows Session ended and no earlier detail |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-007-S01). The security test TC-CUS02-007-S01 of AC-SEC-CUS-20-01 passes, and `@owasp A07 AC-SEC-CUS-20-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-007-FE-01 | - | - | `frontend/src/app/(customer)/menu/page.tsx` | section 6, slice 7 |
| ST-CUS02-007-FE-02 | AC-US-CUS02-007-01, AC-US-CUS02-007-02, AC-US-CUS02-007-03, AC-US-CUS02-007-04, AC-US-CUS02-007-05, AC-US-CUS02-007-06, AC-US-CUS02-007-07, AC-US-CUS02-007-08, AC-US-CUS02-007-09, AC-US-CUS02-007-12 | TC-CUS02-007-E01, TC-CUS02-007-J01, TC-CUS02-007-E02, TC-CUS02-007-J02, TC-CUS02-007-E03, TC-CUS02-007-J03, TC-CUS02-007-E04, TC-CUS02-007-J04, TC-CUS02-007-E05, TC-CUS02-007-J05, TC-CUS02-007-E06, TC-CUS02-007-J06, TC-CUS02-007-E07, TC-CUS02-007-J07, TC-CUS02-007-E08, TC-CUS02-007-J08, TC-CUS02-007-E09, TC-CUS02-007-J09, TC-CUS02-007-S03, TC-CUS02-007-C05, TC-CUS02-007-C02 | `frontend/src/features/auth/components/MenuPage/MenuPage.tsx` | section 6, slice 7 |
| ST-CUS02-007-FE-03 | - | - | `frontend/src/features/auth/components/MenuRow/MenuRow.tsx` | section 6, slice 7 |
| ST-CUS02-007-FE-04 | - | - | `frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx` | section 6, slice 7 |
| ST-CUS02-007-FE-05 | AC-US-CUS02-007-11 | TC-CUS02-007-S02 | `frontend/src/features/auth/hooks/useExitSession.ts` | section 6, slice 7 |
| ST-CUS02-007-FE-06 | - | - | `frontend/src/features/auth/services/session.service.ts` | section 6, slice 7 |
| ST-CUS02-007-FE-07 | AC-US-CUS02-007-10 | TC-CUS02-007-S01 | `frontend/src/lib/session-expired-handler.ts` | section 6, slice 7 |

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
| TBD-CUS02-02/TBD-CUS02-05/TBD-CUS02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
