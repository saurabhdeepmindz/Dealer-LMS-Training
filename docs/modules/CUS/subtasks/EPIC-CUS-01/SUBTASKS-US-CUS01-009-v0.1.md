# Sub-tasks · US-CUS01-009 Customer reads what the programme keeps and chooses

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-009 Customer reads what the programme keeps and chooses |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 9 (1 security) |
| Contracts | API-AUTH-07, API-AUTH-08 |
| Items decided later (TBD) | TBD-CUS01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-009-01 | AC-CUS-03-01 | Given the consent screen opens, when it is shown, then it displays a short summary, the three choices, the note of what is never kept, the Read the full text link and the Back to registration button, in the customer's language. | TC-CUS01-009-J01 | TC-CUS01-009-E01 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-02 | AC-CUS-03-02 | Given the learning record choice, when the customer looks at it, then it is ticked, marked as needed for the programme and cannot be unticked. | TC-CUS01-009-J02 | TC-CUS01-009-E02 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-03 | AC-CUS-03-03 | Given the Messages and Improve the lessons choices, when the customer ticks or unticks them, then the choice is kept and returned to registration; the customer may continue with either or both unticked. | TC-CUS01-009-J03 | TC-CUS01-009-E03 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-04 | AC-CUS-03-04 | Given the note on the screen, when the customer reads it, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-009-J04 | TC-CUS01-009-E04 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-05 | AC-CUS-03-07 | Given the note on changing choices later, when the customer reads it, then it says a choice can be withdrawn and the matching use stops; the place to do it is the menu (proposed). | TC-CUS01-009-J05 | TC-CUS01-009-E05 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-06 | AC-CUS-03-08 | Given the customer taps Back to registration or the back arrow, when the registration screen opens, then the choices are saved and the agreement box is available to tick. | TC-CUS01-009-J06 | TC-CUS01-009-E06 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-07 | AC-CUS-03-09 | Given the language is Hindi, when the consent screen opens, then summary, choices, note and the full text link are in Hindi. | TC-CUS01-009-J07 | TC-CUS01-009-E07 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-08 | AC-CUS-03-10 | Given the full text cannot be loaded, when the customer taps Read the full text, then a message says it could not be loaded, offers Try again, and the short summary and choices stay usable. | TC-CUS01-009-J08 | TC-CUS01-009-E08 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-09 | AC-SEC-CUS-03-06 | Given consent text that contains markup or script, when it is shown, then it is shown as plain text. | TC-CUS01-009-S01 (security) | - | ST-CUS01-009-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-08 | TC-CUS01-009-C08 | ST-CUS01-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS01-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-03-main | CUS-03 Consent (main) | HF-CUS-03-consent.html |
| UX-CUS-03-hindi-text | CUS-03 Hindi text | HF-CUS-03-consent.html#hindi-text |
| UX-CUS-03-full-text-failed-to-load | CUS-03 Full text failed to load | HF-CUS-03-consent.html#full-text-failed-to-load |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS01-009-FE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApiClient | ST-CUS01-007-FE-12 | ST-CUS01-009-FE-06 |
| CustomerShell | ST-CUS01-007-FE-15 | ST-CUS01-009-FE-01 |
| AlertBanner | ST-CUS01-007-FE-20 | ST-CUS01-009-FE-04 |
| RegistrationDraftStore | ST-CUS01-008-FE-10 | ST-CUS01-009-FE-02, ST-CUS01-009-FE-03 |

## 4. Work order (test first)

Start with card ST-CUS01-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-009-FE-06 | supporting unit test | ConsentApi: notice, withdraw |
| 2 | ST-CUS01-009-FE-05 | supporting unit test | useConsentNotice: query |
| 3 | ST-CUS01-009-FE-02 | TC-CUS01-009-E01, TC-CUS01-009-J01, TC-CUS01-009-E02, TC-CUS01-009-J02, TC-CUS01-009-E03, TC-CUS01-009-J03, TC-CUS01-009-E04, TC-CUS01-009-J04, TC-CUS01-009-E05, TC-CUS01-009-J05, TC-CUS01-009-E06, TC-CUS01-009-J06, TC-CUS01-009-E07, TC-CUS01-009-J07, TC-CUS01-009-E08, TC-CUS01-009-J08, TC-CUS01-009-S01, TC-CUS01-009-C08 | ConsentPage: render |
| 4 | ST-CUS01-009-FE-03 | supporting unit test | ConsentChoices: render, toggle |
| 5 | ST-CUS01-009-FE-04 | supporting unit test | FullTextPanel: render |
| 6 | ST-CUS01-009-FE-01 | supporting unit test | ConsentRoute: render |

## 5. The sub-tasks

### ST-CUS01-009-FE-01 ConsentRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(public)/consent/page.tsx` (new). |
| Classes and methods | ConsentRoute: render |
| What to do | `render`: Render ConsentPage inside CustomerShell. No logic here (F1). |
| Depends on | ConsentPage (ST-CUS01-009-FE-02); CustomerShell (ST-CUS01-007-FE-15) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS01-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/consent/page.tsx` |
| HF reference | HF-CUS-03-consent.html; states main, hindi-text, full-text-failed-to-load; blocks the whole screen; UX cases UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-009-FE-02 ConsentPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx` (new). Test file: `frontend/src/features/auth/components/ConsentPage/ConsentPage.test.tsx`. |
| Classes and methods | ConsentPage: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. useConsentNotice calls ConsentApi.notice in the chosen language.<br>2. Show summary, three choices (the learning record ticked, marked needed and locked), the never-kept note (nothing about children, no identity document number, no face or voice recording), the note on changing choices later, and Read the full text.<br>3. All text from the server is shown as plain text through OutputEncoder.render.<br>4. Back to registration or the back arrow saves the choices in RegistrationDraftStore.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ConsentApi.notice (ST-CUS01-009-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ConsentChoices.render (ST-CUS01-009-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10) |
| Test first | Cases TC-CUS01-009-C08, TC-CUS01-009-E01, TC-CUS01-009-E02, TC-CUS01-009-E03, TC-CUS01-009-E04, TC-CUS01-009-E05, TC-CUS01-009-E06, TC-CUS01-009-E07, TC-CUS01-009-E08, TC-CUS01-009-J01, TC-CUS01-009-J02, TC-CUS01-009-J03, TC-CUS01-009-J04, TC-CUS01-009-J05, TC-CUS01-009-J06, TC-CUS01-009-J07, TC-CUS01-009-J08, TC-CUS01-009-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx` |
| OWASP | A03 · AC-SEC-CUS-03-06 · Consent text shown on the screen is plain text |
| HF reference | HF-CUS-03-consent.html; states main, hindi-text, full-text-failed-to-load; blocks cx-asst compact, cx-title; UX cases UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-009-C08, TC-CUS01-009-E01, TC-CUS01-009-E02, TC-CUS01-009-E03, TC-CUS01-009-E04, TC-CUS01-009-E05, TC-CUS01-009-E06, TC-CUS01-009-E07, TC-CUS01-009-E08, TC-CUS01-009-J01, TC-CUS01-009-J02, TC-CUS01-009-J03, TC-CUS01-009-J04, TC-CUS01-009-J05, TC-CUS01-009-J06, TC-CUS01-009-J07, TC-CUS01-009-J08, TC-CUS01-009-S01). The security test TC-CUS01-009-S01 of AC-SEC-CUS-03-06 passes, and `@owasp A03 AC-SEC-CUS-03-06` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-009-FE-03 ConsentChoices

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx` (new). Test file: `frontend/src/features/auth/components/ConsentChoices/ConsentChoices.test.tsx`. |
| Classes and methods | ConsentChoices: render, toggle |
| What to do | `render`: My learning record (needed, ticked and locked), Messages, Improve the lessons; each its own tick box.<br>`toggle`: Flip Messages or Improve the lessons; the learning record cannot be unticked; save into RegistrationDraftStore. |
| Depends on | RegistrationDraftStore (ST-CUS01-008-FE-10) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx` |
| HF reference | HF-CUS-03-consent.html; states main, hindi-text, full-text-failed-to-load; blocks cx-card (the three choices); UX cases UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-009-FE-04 FullTextPanel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx` (new). Test file: `frontend/src/features/auth/components/FullTextPanel/FullTextPanel.test.tsx`. |
| Classes and methods | FullTextPanel: render |
| What to do | `render`: Load the full text on tap; if it cannot be loaded show the message with Try again and Back to registration (state CUS-03 full text failed to load). |
| Depends on | ConsentApi.notice (ST-CUS01-009-FE-06); AlertBanner.render (ST-CUS01-007-FE-20) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx` |
| HF reference | HF-CUS-03-consent.html; states main, hindi-text, full-text-failed-to-load; blocks cx-note, cx-link ft (full text); UX cases UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-009-FE-05 useConsentNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useConsentNotice.ts` (new). Test file: `frontend/src/features/auth/hooks/useConsentNotice.test.ts`. |
| Classes and methods | useConsentNotice: query |
| What to do | `query`: Call ConsentApi.notice in the chosen language; expose loading, loaded and failed states. |
| Depends on | ConsentApi.notice (ST-CUS01-009-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useConsentNotice.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-03-consent.html; UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-009-FE-06 ConsentApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/consent.service.ts` (new). Test file: `frontend/src/features/auth/services/consent.service.test.ts`. |
| Classes and methods | ConsentApi: notice, withdraw |
| What to do | `notice`: GET through ApiClient with the language; return summary, choices, never-kept note, full text and version.<br>`withdraw`: PATCH through ApiClient with the two booleans; called by the menu (EPIC-CUS-02). |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/consent.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-03-consent.html; UX-CUS-03-main, UX-CUS-03-hindi-text, UX-CUS-03-full-text-failed-to-load) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-009-FE-01 | - | - | `frontend/src/app/(public)/consent/page.tsx` | section 6, slice 9 |
| ST-CUS01-009-FE-02 | AC-US-CUS01-009-01, AC-US-CUS01-009-02, AC-US-CUS01-009-03, AC-US-CUS01-009-04, AC-US-CUS01-009-05, AC-US-CUS01-009-06, AC-US-CUS01-009-07, AC-US-CUS01-009-08, AC-US-CUS01-009-09 | TC-CUS01-009-E01, TC-CUS01-009-J01, TC-CUS01-009-E02, TC-CUS01-009-J02, TC-CUS01-009-E03, TC-CUS01-009-J03, TC-CUS01-009-E04, TC-CUS01-009-J04, TC-CUS01-009-E05, TC-CUS01-009-J05, TC-CUS01-009-E06, TC-CUS01-009-J06, TC-CUS01-009-E07, TC-CUS01-009-J07, TC-CUS01-009-E08, TC-CUS01-009-J08, TC-CUS01-009-S01, TC-CUS01-009-C08 | `frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx` | section 6, slice 9 |
| ST-CUS01-009-FE-03 | - | - | `frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx` | section 6, slice 9 |
| ST-CUS01-009-FE-04 | - | - | `frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx` | section 6, slice 9 |
| ST-CUS01-009-FE-05 | - | - | `frontend/src/features/auth/hooks/useConsentNotice.ts` | section 6, slice 9 |
| ST-CUS01-009-FE-06 | - | - | `frontend/src/features/auth/services/consent.service.ts` | section 6, slice 9 |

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
| TBD-CUS01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
