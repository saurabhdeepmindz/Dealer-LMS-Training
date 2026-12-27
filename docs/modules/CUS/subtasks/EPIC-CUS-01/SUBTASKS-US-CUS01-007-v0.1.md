# Sub-tasks · US-CUS01-007 Customer sees the welcome screen and chooses how to start

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-007 Customer sees the welcome screen and chooses how to start |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 22 |
| Acceptance criteria | 7 (1 security) |
| Contracts | API-AUTH-09, API-AUTH-10 |
| Items decided later (TBD) | TBD-CUS01-03, TBD-CUS01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-007-01 | AC-CUS-01-01 | Given a valid QR link, when the welcome screen opens, then it shows the tenant logo, the programme name, the assistant greeting with its name and the label set by the tenant, the English / Hindi switch and the Get started button. | TC-CUS01-007-J01 | TC-CUS01-007-E01 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-02 | AC-CUS-01-02 | Given the welcome screen, when the customer taps Get started, then the registration screen (CUS-02) opens. | TC-CUS01-007-J02 | TC-CUS01-007-E02 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-03 | AC-CUS-01-03 | Given the welcome screen, when a returning customer taps I already registered, then the code screen (CUS-04) opens for sign-in with the same mobile number. | TC-CUS01-007-J03 | TC-CUS01-007-E03 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-04 | AC-CUS-01-04 | Given the welcome screen in English, when the customer taps Hindi, then all text changes to Hindi at once, the choice is kept for the next screens and saved to the profile after sign-in. | TC-CUS01-007-J04 | TC-CUS01-007-E04 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-05 | AC-CUS-01-05 | Given a QR code of a dealer, when the welcome screen opens on the kiosk, then the dealer name from the QR code is shown. | TC-CUS01-007-J05 | TC-CUS01-007-E05 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-06 | AC-CUS-01-06 | Given a QR link that is missing, altered or of a deactivated dealer, when the welcome screen opens, then Get started is not offered and the customer sees a message to ask the dealer for a new code. | TC-CUS01-007-J06 | TC-CUS01-007-E06 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-07 | AC-SEC-CUS-01-03 | Given a dealer token or language value with script text, when the welcome screen shows them, then they are shown as plain text and nothing runs. | TC-CUS01-007-S01 (security) | - | ST-CUS01-007-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-09 | TC-CUS01-007-C09 | ST-CUS01-007-FE-02 |
| API-AUTH-10 | TC-CUS01-007-C10 | ST-CUS01-007-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS01-007-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-01-main | CUS-01 Welcome (main) | HF-CUS-01-welcome.html |
| UX-CUS-01-hindi-text | CUS-01 Hindi text | HF-CUS-01-welcome.html#hindi-text |
| UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr | CUS-01 Kiosk with a dealer name from the QR | HF-CUS-01-welcome.html#kiosk-with-a-dealer-name-from-the-qr |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS01-007-FE-02, ST-CUS01-007-FE-03, ST-CUS01-007-FE-16, ST-CUS01-007-FE-20 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RegisterPage | ST-CUS01-008-FE-02 | ST-CUS01-007-FE-08 |
| ConsentPage | ST-CUS01-009-FE-02 | ST-CUS01-007-FE-08 |
| ConsentApi | ST-CUS01-009-FE-06 | ST-CUS01-007-FE-08 |
| CodePage | ST-CUS01-010-FE-02 | ST-CUS01-007-FE-08 |

## 4. Work order (test first)

Start with card ST-CUS01-007-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-007-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-007-FE-07 | supporting unit test | AuthTypes: define |
| 2 | ST-CUS01-007-FE-08 | supporting unit test | AuthFeatureDoor: export |
| 3 | ST-CUS01-007-FE-11 | supporting unit test | UseText: useText |
| 4 | ST-CUS01-007-FE-12 | supporting unit test | ApiClient: get, post, put, patch |
| 5 | ST-CUS01-007-FE-13 | supporting unit test | IdempotencyKey: create |
| 6 | ST-CUS01-007-FE-22 | supporting unit test | AddressMap: routes |
| 7 | ST-CUS01-007-FE-21 | supporting unit test | LanguageStore: set, current |
| 8 | ST-CUS01-007-FE-14 | supporting unit test | TenantProvider: setLook, look |
| 9 | ST-CUS01-007-FE-09 | supporting unit test | AuthTextEn: strings |
| 10 | ST-CUS01-007-FE-10 | supporting unit test | AuthTextHi: strings |
| 11 | ST-CUS01-007-FE-05 | supporting unit test | EntryApi: resolve |
| 12 | ST-CUS01-007-FE-06 | supporting unit test | ProfileApi: saveLanguage |
| 13 | ST-CUS01-007-FE-04 | supporting unit test | useEntry: query |
| 14 | ST-CUS01-007-FE-02 | TC-CUS01-007-E01, TC-CUS01-007-J01, TC-CUS01-007-E02, TC-CUS01-007-J02, TC-CUS01-007-E03, TC-CUS01-007-J03, TC-CUS01-007-E04, TC-CUS01-007-J04, TC-CUS01-007-E05, TC-CUS01-007-J05, TC-CUS01-007-E06, TC-CUS01-007-J06, TC-CUS01-007-S01, TC-CUS01-007-C09, TC-CUS01-007-C10 | WelcomePage: render |
| 15 | ST-CUS01-007-FE-03 | supporting unit test | DealerLine: render |
| 16 | ST-CUS01-007-FE-15 | supporting unit test | CustomerShell: render |
| 17 | ST-CUS01-007-FE-16 | supporting unit test | CustomerHeader: render |
| 18 | ST-CUS01-007-FE-17 | supporting unit test | LanguageSwitch: render |
| 19 | ST-CUS01-007-FE-18 | supporting unit test | AssistantGreeting: render |
| 20 | ST-CUS01-007-FE-19 | supporting unit test | ActionBar: render |
| 21 | ST-CUS01-007-FE-20 | supporting unit test | AlertBanner: render |
| 22 | ST-CUS01-007-FE-01 | supporting unit test | WelcomeRoute: render |

## 5. The sub-tasks

### ST-CUS01-007-FE-01 WelcomeRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(public)/page.tsx` (replace). |
| Classes and methods | WelcomeRoute: render |
| What to do | `render`: Read dealerToken and lang from the URL (never from storage), render WelcomePage inside CustomerShell. A route holds no logic (F1). |
| Depends on | WelcomePage.render (ST-CUS01-007-FE-02); CustomerShell (ST-CUS01-007-FE-15) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/page.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks the whole screen; UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-02 WelcomePage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx` (new). Test file: `frontend/src/features/auth/components/WelcomePage/WelcomePage.test.tsx`. |
| Classes and methods | WelcomePage: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. useEntry calls EntryApi.resolve (ApiClient).<br>2. On a resolved dealer show logo, programme name, assistant greeting, dealer name (DealerLine), Get started and I already registered (ActionBar).<br>3. On 404 or DEALER_INACTIVE show AlertBanner and do not offer Get started.<br>4. Every server or URL value is shown through OutputEncoder.render (plain text).<br>5. Hindi: LanguageSwitch sets LanguageStore; all text from UseText.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | EntryApi.resolve (ST-CUS01-007-FE-05); TenantProvider.setLook (ST-CUS01-007-FE-14); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); UseText.useText (ST-CUS01-007-FE-11); ApiClient (ST-CUS01-007-FE-12); DealerLine (ST-CUS01-007-FE-03); ActionBar (ST-CUS01-007-FE-19); AlertBanner (ST-CUS01-007-FE-20); LanguageSwitch (ST-CUS01-007-FE-17); LanguageStore (ST-CUS01-007-FE-21) |
| Test first | Cases TC-CUS01-007-C09, TC-CUS01-007-C10, TC-CUS01-007-E01, TC-CUS01-007-E02, TC-CUS01-007-E03, TC-CUS01-007-E04, TC-CUS01-007-E05, TC-CUS01-007-E06, TC-CUS01-007-J01, TC-CUS01-007-J02, TC-CUS01-007-J03, TC-CUS01-007-J04, TC-CUS01-007-J05, TC-CUS01-007-J06, TC-CUS01-007-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx` |
| OWASP | A03 · AC-SEC-CUS-01-03 · Dealer token and language shown on the welcome screen are plain text and nothing runs |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-center, cx-avatar xl, cx-title, cx-sub; cx-note; UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-007-C09, TC-CUS01-007-C10, TC-CUS01-007-E01, TC-CUS01-007-E02, TC-CUS01-007-E03, TC-CUS01-007-E04, TC-CUS01-007-E05, TC-CUS01-007-E06, TC-CUS01-007-J01, TC-CUS01-007-J02, TC-CUS01-007-J03, TC-CUS01-007-J04, TC-CUS01-007-J05, TC-CUS01-007-J06, TC-CUS01-007-S01). The security test TC-CUS01-007-S01 of AC-SEC-CUS-01-03 passes, and `@owasp A03 AC-SEC-CUS-01-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-03 DealerLine

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/DealerLine/DealerLine.tsx` (new). Test file: `frontend/src/features/auth/components/DealerLine/DealerLine.test.tsx`. |
| Classes and methods | DealerLine: render |
| What to do | `render`: Dealer name from the entry answer, shown as plain text through OutputEncoder.render; not an input. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-chips, cx-pill (dealer line); UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-04 useEntry

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useEntry.ts` (new). Test file: `frontend/src/features/auth/hooks/useEntry.test.ts`. |
| Classes and methods | useEntry: query |
| What to do | `query`: Call EntryApi.resolve with the dealer token and language; expose loading, resolved, inactive and error states. |
| Depends on | EntryApi.resolve (ST-CUS01-007-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useEntry.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-05 EntryApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/entry.service.ts` (new). Test file: `frontend/src/features/auth/services/entry.service.test.ts`. |
| Classes and methods | EntryApi: resolve |
| What to do | `resolve`: GET /api/customer/v1/auth/entry through ApiClient with the dealer token and language; return look, dealer name and state. |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/entry.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-06 ProfileApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/profile.service.ts` (new). Test file: `frontend/src/features/auth/services/profile.service.test.ts`. |
| Classes and methods | ProfileApi: saveLanguage |
| What to do | `saveLanguage`: PATCH through ApiClient with the language; used after sign-in and by the menu (EPIC-CUS-02). |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/profile.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-07 AuthTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/types/auth.types.ts` (new). Test file: `frontend/src/features/auth/types/auth.types.test.ts`. |
| Classes and methods | AuthTypes: define |
| What to do | Types of the entry answer, registration answer, code request answer, session answer and the state names (resolved, dealer-inactive, CODE_WRONG, CODE_EXPIRED, CODE_LOCKED). |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/types/auth.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-08 AuthFeatureDoor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/index.ts` (extend). Test file: `frontend/src/features/auth/index.test.ts`. |
| Classes and methods | AuthFeatureDoor: export |
| What to do | `export`: Export WelcomePage, RegisterPage, ConsentPage, CodePage, ConsentApi, ProfileApi and the types; other features import only from here. |
| Depends on | WelcomePage (ST-CUS01-007-FE-02); RegisterPage (ST-CUS01-008-FE-02); ConsentPage (ST-CUS01-009-FE-02); CodePage (ST-CUS01-010-FE-02); ConsentApi (ST-CUS01-009-FE-06); ProfileApi (ST-CUS01-007-FE-06) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/index.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-09 AuthTextEn

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/en/auth.ts` (new). |
| Classes and methods | AuthTextEn: strings |
| What to do | Every English text of the four screens, keyed 'auth.<screen>.<key>': headings, labels, hints, field messages, button names, state messages, stage chips. |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/en/auth.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-10 AuthTextHi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/hi/auth.ts` (new). |
| Classes and methods | AuthTextHi: strings |
| What to do | The same keys in Hindi; nothing on the HF pages is left in English. |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/hi/auth.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-11 UseText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/use-text.ts` (new). Test file: `frontend/src/lib/use-text.test.ts`. |
| Classes and methods | UseText: useText |
| What to do | `useText`: Read LanguageStore.current; return the string for 'area.key'; a missing key shows the English text and is logged once (no personal data). |
| Depends on | LanguageStore.current (ST-CUS01-007-FE-21) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/use-text.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-12 ApiClient

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/lib/api-client.ts` (new). Test file: `frontend/src/lib/api-client.test.ts`. |
| Classes and methods | ApiClient: get, post, put, patch |
| What to do | `get`: Send cookies, map the standard error body to an ApiError, hand a 401 to the session-ended handler (EPIC-CUS-02).<br>`post`: Add the Idempotency-Key (IdempotencyKey.create, kept per action), send cookies, map the standard error body to an ApiError; on 401 call the session-ended handler (EPIC-CUS-02).<br>`put`: As post: Idempotency-Key, cookies, error mapping.<br>`patch`: As post: Idempotency-Key, cookies, error mapping. |
| Depends on | IdempotencyKey.create (ST-CUS01-007-FE-13) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/api-client.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Branch table | Every answer class has its own case: 401 (hand to the session-ended handler), 403, 404, 422, 429, 5xx, network error and a late answer; each case is a supporting test that carries US-CUS01-007. |
| Late call | A call still on its way when the session ends is ignored: its answer must not set a session or show data; test: end the session, then let the late answer arrive. |
| Prevention checks | not applicable: Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-13 IdempotencyKey

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/idempotency-key.ts` (new). Test file: `frontend/src/lib/idempotency-key.test.ts`. |
| Classes and methods | IdempotencyKey: create |
| What to do | `create`: A new random value of 16 to 64 characters for each user action; the caller keeps it while the action is open so that a repeat sends the same key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/idempotency-key.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-14 TenantProvider

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/providers/tenant.provider.tsx` (new). Test file: `frontend/src/providers/tenant.provider.test.tsx`. |
| Classes and methods | TenantProvider: setLook, look |
| What to do | `setLook`: Take logo, programme name, assistant name and label, languages from the entry answer; set the CSS variables (F19).<br>`look`: Return the stored look; before the entry answer arrives return neutral defaults. |
| Depends on | none (can start at once) |
| Test first | Component test: children read the stored value. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/providers/tenant.provider.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-15 CustomerShell

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/components/layout/CustomerShell/CustomerShell.tsx` (new). Test file: `frontend/src/components/layout/CustomerShell/CustomerShell.test.tsx`. |
| Classes and methods | CustomerShell: render |
| What to do | `render`:<br>1. Place CustomerHeader, the body and the ActionBar slot; apply the tenant look from TenantProvider (no tenant name in code, F19).<br>2. Leave a slot for the idle notice that EPIC-CUS-02 fills. |
| Depends on | CustomerHeader (ST-CUS01-007-FE-16); ActionBar (ST-CUS01-007-FE-19); TenantProvider (ST-CUS01-007-FE-14) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerShell/CustomerShell.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-head (logo, language, menu button); UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-16 CustomerHeader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx` (new). Test file: `frontend/src/components/layout/CustomerHeader/CustomerHeader.test.tsx`. |
| Classes and methods | CustomerHeader: render |
| What to do | `render`:<br>1. Show the tenant logo and programme name from TenantProvider; LanguageSwitch on the right; back arrow when asked.<br>2. Logo and names are text and image only, never markup (OutputEncoder). |
| Depends on | TenantProvider (ST-CUS01-007-FE-14); LanguageSwitch (ST-CUS01-007-FE-17); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-head (logo, language, menu button); UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-17 LanguageSwitch

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx` (new). Test file: `frontend/src/components/layout/LanguageSwitch/LanguageSwitch.test.tsx`. |
| Classes and methods | LanguageSwitch: render |
| What to do | `render`:<br>1. Two options; choosing one calls LanguageStore.set and every text changes at once without a reload and without losing the dealer token.<br>2. After sign-in the choice is saved through ProfileApi.saveLanguage (API-AUTH-10). |
| Depends on | LanguageStore.set (ST-CUS01-007-FE-21); ProfileApi.saveLanguage (ST-CUS01-007-FE-06) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-head (logo, language, menu button); UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-18 AssistantGreeting

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx` (new). Test file: `frontend/src/components/shared/AssistantGreeting/AssistantGreeting.test.tsx`. |
| Classes and methods | AssistantGreeting: render |
| What to do | `render`:<br>1. Show the assistant name and label from the tenant look and the greeting text from UseText.<br>2. Compact variant for registration, consent and code screens. The conversation itself is not here (TBD-CUS01-04). |
| Depends on | UseText (ST-CUS01-007-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-asst (assistant name and text); UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-19 ActionBar

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/ui/ActionBar/ActionBar.tsx` (new). Test file: `frontend/src/components/ui/ActionBar/ActionBar.test.tsx`. |
| Classes and methods | ActionBar: render |
| What to do | `render`: Primary and secondary button with text from UseText; a button can be disabled; large touch targets for the kiosk (F21). |
| Depends on | UseText (ST-CUS01-007-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/ActionBar/ActionBar.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-action, cx-btn, cx-btn sec; UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-20 AlertBanner

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/ui/AlertBanner/AlertBanner.tsx` (new). Test file: `frontend/src/components/ui/AlertBanner/AlertBanner.test.tsx`. |
| Classes and methods | AlertBanner: render |
| What to do | `render`: Kind decides the colour and role; text from UseText; shown as plain text (OutputEncoder.render). Optional action buttons (Try again, Change number). |
| Depends on | UseText (ST-CUS01-007-FE-11); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx` |
| HF reference | HF-CUS-01-welcome.html; states main, hindi-text, kiosk-with-a-dealer-name-from-the-qr; blocks cx-alert info; UX cases UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-21 LanguageStore

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/store/language.store.ts` (new). Test file: `frontend/src/store/language.store.test.ts`. |
| Classes and methods | LanguageStore: set, current |
| What to do | `set`: Store 'en' or 'hi'; all UseText readers update at once.<br>`current`: Return the stored language; default is the language the address asks for, then English. |
| Depends on | UseText (ST-CUS01-007-FE-11) |
| Test first | Unit test (Vitest): set, read, clear; nothing is kept after clear. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/language.store.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-007-FE-22 AddressMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: routes |
| What to do | `routes`: Add welcome, register, consent, code, home, menu and ended (F18); components use these names, never typed addresses. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS01-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-01-welcome.html; UX-CUS-01-main, UX-CUS-01-hindi-text, UX-CUS-01-kiosk-with-a-dealer-name-from-the-qr) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-007-FE-01 | - | - | `frontend/src/app/(public)/page.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-02 | AC-US-CUS01-007-01, AC-US-CUS01-007-02, AC-US-CUS01-007-03, AC-US-CUS01-007-04, AC-US-CUS01-007-05, AC-US-CUS01-007-06, AC-US-CUS01-007-07 | TC-CUS01-007-E01, TC-CUS01-007-J01, TC-CUS01-007-E02, TC-CUS01-007-J02, TC-CUS01-007-E03, TC-CUS01-007-J03, TC-CUS01-007-E04, TC-CUS01-007-J04, TC-CUS01-007-E05, TC-CUS01-007-J05, TC-CUS01-007-E06, TC-CUS01-007-J06, TC-CUS01-007-S01, TC-CUS01-007-C09, TC-CUS01-007-C10 | `frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-03 | - | - | `frontend/src/features/auth/components/DealerLine/DealerLine.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-04 | - | - | `frontend/src/features/auth/hooks/useEntry.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-05 | - | - | `frontend/src/features/auth/services/entry.service.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-06 | - | - | `frontend/src/features/auth/services/profile.service.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-07 | - | - | `frontend/src/features/auth/types/auth.types.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-08 | - | - | `frontend/src/features/auth/index.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-09 | - | - | `frontend/src/resources/en/auth.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-10 | - | - | `frontend/src/resources/hi/auth.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-11 | - | - | `frontend/src/lib/use-text.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-12 | - | - | `frontend/src/lib/api-client.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-13 | - | - | `frontend/src/lib/idempotency-key.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-14 | - | - | `frontend/src/providers/tenant.provider.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-15 | - | - | `frontend/src/components/layout/CustomerShell/CustomerShell.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-16 | - | - | `frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-17 | - | - | `frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-18 | - | - | `frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-19 | - | - | `frontend/src/components/ui/ActionBar/ActionBar.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-20 | - | - | `frontend/src/components/ui/AlertBanner/AlertBanner.tsx` | section 6, slice 7 |
| ST-CUS01-007-FE-21 | - | - | `frontend/src/store/language.store.ts` | section 6, slice 7 |
| ST-CUS01-007-FE-22 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 7 |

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
| P-4 | Front-end foundation pieces (ApiClient, UseText, TenantProvider, shell, FormField, AlertBanner, ActionBar) have no owner. LLD-EPIC-CUS-02, CUS-03, CUS-04 and CUS-06 now cite them as written here (slice 7), as do TEN-01 and TEN-02 | {blue}Accept slice 7 as the owner until a foundation epic exists; CUS-03, 04 and 06 cite LLD-EPIC-CUS-01 slice 7{/blue} | open |
| TBD-CUS01-03/TBD-CUS01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
