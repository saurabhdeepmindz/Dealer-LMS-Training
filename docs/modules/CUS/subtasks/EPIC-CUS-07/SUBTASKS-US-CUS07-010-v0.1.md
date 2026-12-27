# Sub-tasks · US-CUS07-010 Anyone checks a certificate on the public page

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-010 Anyone checks a certificate on the public page |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 11 (3 security) |
| Contracts | API-PUB-01 |
| Items decided later (TBD) | TBD-CUS07-01, TBD-CUS07-12 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-010-01 | AC-CUS-24-01 | Given anyone who scans the QR code, when the page opens, then "Check a certificate" shows the serial number already filled in and checks it, without any sign-in. | TC-CUS07-010-J01 | TC-CUS07-010-E01 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-02 | AC-CUS-24-02 | Given anyone who opens the page without a code, when they type a serial number and tap Check, then the same check is made and the result is shown on the same page. | TC-CUS07-010-J02 | TC-CUS07-010-E02 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-03 | AC-CUS-24-03 | Given a serial number of an issued certificate with a correct signed code, when it is checked, then the card says "This certificate is genuine" and shows the tenant, the holder as first name and last initial, the issue date and the serial number. | TC-CUS07-010-J03 | TC-CUS07-010-E03 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-04 | AC-CUS-24-04 | Given a serial number that does not exist, when it is checked, then the card says "Certificate not found". | TC-CUS07-010-J04 | TC-CUS07-010-E04 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-05 | AC-CUS-24-05 | Given a certificate whose signed code was altered or forged, when it is checked, then the card is the same "Certificate not found" as for an unknown serial number. | TC-CUS07-010-J05 | TC-CUS07-010-E05 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-06 | AC-CUS-24-06 | Given a result is shown, when anyone reads the page, then the customer's mobile number and the dealer are never shown. | TC-CUS07-010-J06 | TC-CUS07-010-E06 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-07 | AC-CUS-24-07 | Given the language of the page is Hindi, when CUS-24 opens, then the labels and the result texts show in Hindi. | TC-CUS07-010-J07 | TC-CUS07-010-E07 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-08 | AC-CUS-24-08 | Given the review aid Switch example exists in the mock-up, when the real page is built, then no such button is shown. | TC-CUS07-010-J08 | TC-CUS07-010-E08 | ST-CUS07-010-FE-02 |
| AC-US-CUS07-010-09 | AC-SEC-CUS-24-06 | Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the page shows the same "Certificate not found" or a format message with nothing saved. | TC-CUS07-010-S01 (security) | - | ST-CUS07-010-FE-02, ST-CUS07-010-FE-03, ST-CUS07-010-FE-07 |
| AC-US-CUS07-010-10 | AC-SEC-CUS-24-07 | Given a failure inside the check (database or signature service), when the request is handled, then the page does not say genuine; it shows the standard failure and no internal detail. | TC-CUS07-010-S02 (security) | - | ST-CUS07-010-FE-02, ST-CUS07-010-FE-04, ST-CUS07-010-FE-05 |
| AC-US-CUS07-010-11 | AC-SEC-CUS-24-10 | Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | TC-CUS07-010-S03 (security) | - | ST-CUS07-010-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PUB-01 | TC-CUS07-010-C01 | ST-CUS07-010-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS07-010-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-24-main | CUS-24 main view | HF-CUS-24-certificate-check-page-public.html |
| UX-CUS-24-genuine | CUS-24 Genuine | HF-CUS-24-certificate-check-page-public.html#genuine |
| UX-CUS-24-not-found | CUS-24 Not found | HF-CUS-24-certificate-check-page-public.html#not-found |
| UX-CUS-24-hindi-text | CUS-24 Hindi text | HF-CUS-24-certificate-check-page-public.html#hindi-text |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS07-010-FE-04 |

## 4. Work order (test first)

Start with card ST-CUS07-010-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-010-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-010-FE-07 | TC-CUS07-010-S01 | serialSchema: parse |
| 2 | ST-CUS07-010-FE-06 | supporting unit test | checkService: check |
| 3 | ST-CUS07-010-FE-05 | TC-CUS07-010-S02 | useCertificateCheck: query |
| 4 | ST-CUS07-010-FE-02 | TC-CUS07-010-E01, TC-CUS07-010-J01, TC-CUS07-010-E02, TC-CUS07-010-J02, TC-CUS07-010-E03, TC-CUS07-010-J03, TC-CUS07-010-E04, TC-CUS07-010-J04, TC-CUS07-010-E05, TC-CUS07-010-J05, TC-CUS07-010-E06, TC-CUS07-010-J06, TC-CUS07-010-E07, TC-CUS07-010-J07, TC-CUS07-010-E08, TC-CUS07-010-J08, TC-CUS07-010-S01, TC-CUS07-010-S02, TC-CUS07-010-S03, TC-CUS07-010-C01 | CheckPage: render |
| 5 | ST-CUS07-010-FE-03 | TC-CUS07-010-S01 | SerialInput: render |
| 6 | ST-CUS07-010-FE-04 | TC-CUS07-010-S02 | CheckResultCard: render |
| 7 | ST-CUS07-010-FE-01 | supporting unit test | CheckRoute: render |

## 5. The sub-tasks

### ST-CUS07-010-FE-01 CheckRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(public)/check/page.tsx` (new). |
| Classes and methods | CheckRoute: render |
| What to do | `render`: Return CheckPage only (F1); this route sits in the public group and needs no session; the serial from the QR code is read from the address by the page. |
| Depends on | CheckPage (ST-CUS07-010-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS07-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/app/(public)/check/page.tsx` |
| HF reference | HF-CUS-24-certificate-check-page-public.html; states main, genuine, not-found, hindi-text; blocks the whole screen; UX cases UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-02 CheckPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/certificates/components/CheckPage/CheckPage.tsx` (new). Test file: `frontend/src/features/certificates/components/CheckPage/CheckPage.test.tsx`. |
| Classes and methods | CheckPage: render |
| What to do | `render`:<br>1. Read the serial from the address; when present call checkService.check at once and show the result on the same page; otherwise show SerialInput.<br>2. Show CheckResultCard for the answer; never show more than the API gave; the page has no session and keeps no data.<br>3. Its language comes from the EN / हिं switch or the browser and is not saved (TBD-CUS07-12).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SerialInput (ST-CUS07-010-FE-03); CheckResultCard (ST-CUS07-010-FE-04) |
| Test first | Cases TC-CUS07-010-C01, TC-CUS07-010-E01, TC-CUS07-010-E02, TC-CUS07-010-E03, TC-CUS07-010-E04, TC-CUS07-010-E05, TC-CUS07-010-E06, TC-CUS07-010-E07, TC-CUS07-010-E08, TC-CUS07-010-J01, TC-CUS07-010-J02, TC-CUS07-010-J03, TC-CUS07-010-J04, TC-CUS07-010-J05, TC-CUS07-010-J06, TC-CUS07-010-J07, TC-CUS07-010-J08, TC-CUS07-010-S01, TC-CUS07-010-S02, TC-CUS07-010-S03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CheckPage/CheckPage.tsx` |
| OWASP | A03, A04, A05 · AC-SEC-CUS-24-06; AC-SEC-CUS-24-07; AC-SEC-CUS-24-10 · Also proved here, built in another card: AC-SEC-CUS-24-06 A serial field that holds hostile strings, spaces, small letters or a very long text - when it is sent : it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with ... (built in ST-CUS07-005-BE-03, Reuse StrictValidationPipe (LLD-EPIC-PLT-01)); AC-SEC-CUS-24-07 A failure inside the check (database or signature service) - when the request is handled : the answer is never Genuine; it is the standard failure body and no internal detail. (built in ST-CUS07-005-BE-05, Reuse FailClosedRunner (LLD-EPIC-PLT-01)); AC-SEC-CUS-24-10 The public page - when any response is read : the security header set is present and the page is not allowed to be shown inside another site's frame. (built in ST-CUS07-005-BE-01, Reuse SecurityHeadersInterceptor (LLD-EPIC-PLT-01)) |
| HF reference | HF-CUS-24-certificate-check-page-public.html; states main, genuine, not-found, hindi-text; blocks Title, serial field with hint, Check button; Public-page note; UX cases UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-010-C01, TC-CUS07-010-E01, TC-CUS07-010-E02, TC-CUS07-010-E03, TC-CUS07-010-E04, TC-CUS07-010-E05, TC-CUS07-010-E06, TC-CUS07-010-E07, TC-CUS07-010-E08, TC-CUS07-010-J01, TC-CUS07-010-J02, TC-CUS07-010-J03, TC-CUS07-010-J04, TC-CUS07-010-J05, TC-CUS07-010-J06, TC-CUS07-010-J07, TC-CUS07-010-J08, TC-CUS07-010-S01, TC-CUS07-010-S02, TC-CUS07-010-S03). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-03 SerialInput

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/SerialInput/SerialInput.tsx` (new). Test file: `frontend/src/features/certificates/components/SerialInput/SerialInput.test.tsx`. |
| Classes and methods | SerialInput: render |
| What to do | `render`:<br>1. Show the field with the hint Enter the serial number printed on the certificate and the Check button.<br>2. Check the shape with serialSchema before sending; an empty or odd value shows a field message and sends nothing. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/SerialInput/SerialInput.tsx` |
| HF reference | HF-CUS-24-certificate-check-page-public.html; states main, genuine, not-found, hindi-text; blocks Title, serial field with hint, Check button; UX cases UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-04 CheckResultCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/CheckResultCard/CheckResultCard.tsx` (new). Test file: `frontend/src/features/certificates/components/CheckResultCard/CheckResultCard.test.tsx`. |
| Classes and methods | CheckResultCard: render |
| What to do | `render`:<br>1. Genuine: show This certificate is genuine with issuer, name (first name and last initial), date, serial and certificate name.<br>2. Not found: show Certificate not found and the serial typed, as text (OutputEncoder); the same card for unknown, altered and revoked (AC-SEC-CUS-24-04). |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS07-010-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CheckResultCard/CheckResultCard.tsx` |
| HF reference | HF-CUS-24-certificate-check-page-public.html; states main, genuine, not-found, hindi-text; blocks Genuine card: issued by, name as first name and last initial, date, serial, certificate; Not found card and the failure card; UX cases UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-010-S02). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-05 useCertificateCheck

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/hooks/useCertificateCheck.ts` (new). Test file: `frontend/src/features/certificates/hooks/useCertificateCheck.test.ts`. |
| Classes and methods | useCertificateCheck: query |
| What to do | `query`: Parse the serial with serialSchema (control: hostile text, spaces, small letters or long text are refused on the page and again by the server); call checkService.check; map 404 to Not found, 429 to the wait message and any other failure to the failure card; never to Genuine (control). |
| Depends on | serialSchema.parse (ST-CUS07-010-FE-07); checkService.check (ST-CUS07-010-FE-06) |
| Test first | Cases TC-CUS07-010-S02. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/useCertificateCheck.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-24-certificate-check-page-public.html; UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-010-S02). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-06 checkService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/services/check.service.ts` (new). Test file: `frontend/src/features/certificates/services/check.service.test.ts`. |
| Classes and methods | checkService: check |
| What to do | `check`: GET API-PUB-01 with the serial; return genuine or not found; treat a 429 as a try-again-later message. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS07-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/services/check.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-24-certificate-check-page-public.html; UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-010-FE-07 serialSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/schemas/serialSchema.ts` (new). Test file: `frontend/src/features/certificates/schemas/serialSchema.test.ts`. |
| Classes and methods | serialSchema: parse |
| What to do | `parse`: Accept the fixed pattern of the serial (same as the server) and refuse the rest with a field message; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-010-S01. Unit test (Vitest): good and bad values with the exact field messages. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/schemas/serialSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-24-certificate-check-page-public.html; UX-CUS-24-main, UX-CUS-24-genuine, UX-CUS-24-not-found, UX-CUS-24-hindi-text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-010-FE-01 | - | - | `frontend/src/app/(public)/check/page.tsx` | section 6, slice 10 |
| ST-CUS07-010-FE-02 | AC-US-CUS07-010-01, AC-US-CUS07-010-02, AC-US-CUS07-010-03, AC-US-CUS07-010-04, AC-US-CUS07-010-05, AC-US-CUS07-010-06, AC-US-CUS07-010-07, AC-US-CUS07-010-08, AC-US-CUS07-010-09, AC-US-CUS07-010-10, AC-US-CUS07-010-11 | TC-CUS07-010-E01, TC-CUS07-010-J01, TC-CUS07-010-E02, TC-CUS07-010-J02, TC-CUS07-010-E03, TC-CUS07-010-J03, TC-CUS07-010-E04, TC-CUS07-010-J04, TC-CUS07-010-E05, TC-CUS07-010-J05, TC-CUS07-010-E06, TC-CUS07-010-J06, TC-CUS07-010-E07, TC-CUS07-010-J07, TC-CUS07-010-E08, TC-CUS07-010-J08, TC-CUS07-010-S01, TC-CUS07-010-S02, TC-CUS07-010-S03, TC-CUS07-010-C01 | `frontend/src/features/certificates/components/CheckPage/CheckPage.tsx` | section 6, slice 10 |
| ST-CUS07-010-FE-03 | AC-US-CUS07-010-09 | TC-CUS07-010-S01 | `frontend/src/features/certificates/components/SerialInput/SerialInput.tsx` | section 6, slice 10 |
| ST-CUS07-010-FE-04 | AC-US-CUS07-010-10 | TC-CUS07-010-S02 | `frontend/src/features/certificates/components/CheckResultCard/CheckResultCard.tsx` | section 6, slice 10 |
| ST-CUS07-010-FE-05 | AC-US-CUS07-010-10 | TC-CUS07-010-S02 | `frontend/src/features/certificates/hooks/useCertificateCheck.ts` | section 6, slice 10 |
| ST-CUS07-010-FE-06 | - | - | `frontend/src/features/certificates/services/check.service.ts` | section 6, slice 10 |
| ST-CUS07-010-FE-07 | AC-US-CUS07-010-09 | TC-CUS07-010-S01 | `frontend/src/features/certificates/schemas/serialSchema.ts` | section 6, slice 10 |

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
| TBD-CUS07-01/TBD-CUS07-12 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
