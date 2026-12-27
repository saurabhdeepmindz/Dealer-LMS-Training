# Sub-tasks · US-CUS07-006 Customer sees the Safety Ready certificate on the phone

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-006 Customer sees the Safety Ready certificate on the phone |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 11 (1 security) |
| Contracts | API-CRT-01 |
| Items decided later (TBD) | TBD-CUS07-01, TBD-CUS07-03, TBD-CUS07-04, TBD-CUS07-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-006-01 | AC-CUS-16-01 | Given a customer who has passed all three stages, when they open CUS-16, then the certificate card shows the tenant's logo and the programme name (default Safety Ready certificate) from tenant settings. | TC-CUS07-006-J01 | TC-CUS07-006-E01 | ST-CUS07-006-FE-02 |
| {blue}AC-US-CUS07-006-02{/blue} | AC-CUS-16-02 | {blue}Given the certificate is shown, when the customer reads the card, then it shows the name given at registration, the date issued and the issuer; the dealer is shown only if the owner confirms it.{/blue} | TC-CUS07-006-J02 | TC-CUS07-006-E02 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-03 | AC-CUS-16-03 | Given the certificate is shown, when the customer reads the card, then it shows a unique serial number and a QR code that opens the public check page. | TC-CUS07-006-J03 | TC-CUS07-006-E03 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-04 | AC-CUS-16-04 | Given the certificate is shown, when the customer taps View full certificate, then CUS-17 opens. | TC-CUS07-006-J04 | TC-CUS07-006-E04 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-05 | AC-CUS-16-05 | Given the certificate is shown, when the customer taps Share, then CUS-18 opens. | TC-CUS07-006-J05 | TC-CUS07-006-E05 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-06 | AC-CUS-16-06 | Given a customer who passed the assessment, when the result was saved, then opening CUS-16 shows the one certificate issued for that customer. | TC-CUS07-006-J06 | TC-CUS07-006-E06 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-07 | AC-CUS-16-07 | Given a customer who has not completed all three stages or has not passed, when they open CUS-16, then no certificate is shown and CUS-19 opens. | TC-CUS07-006-J07 | TC-CUS07-006-E07 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-08 | AC-CUS-16-08 | Given the customer's language is Hindi, when CUS-16 opens, then the labels and the certificate wording show in Hindi. | TC-CUS07-006-J08 | TC-CUS07-006-E08 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-09 | AC-CUS-16-09 | Given the customer's name is very long, when CUS-16 opens, then the full name is shown (wrapped, not cut) and the date, serial number and QR code stay fully visible. | TC-CUS07-006-J09 | TC-CUS07-006-E09 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-10 | AC-CUS-16-10 | Given the customer taps Back to home, when the tap is made, then the home screen opens. | TC-CUS07-006-J10 | TC-CUS07-006-E10 | ST-CUS07-006-FE-02 |
| AC-US-CUS07-006-11 | AC-SEC-CUS-16-04 | Given a name that contains markup or script, when CUS-16 shows it, then it is shown as text and does not run. | TC-CUS07-006-S01 (security) | - | ST-CUS07-006-FE-02, ST-CUS07-006-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-01 | TC-CUS07-006-C01 | ST-CUS07-006-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS07-006-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-16-main | CUS-16 main view | HF-CUS-16-certificate-phone-view.html |
| UX-CUS-16-hindi-text | CUS-16 Hindi text | HF-CUS-16-certificate-phone-view.html#hindi-text |
| UX-CUS-16-long-name | CUS-16 Long name | HF-CUS-16-certificate-phone-view.html#long-name |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS07-006-FE-02, ST-CUS07-006-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CheckLinkService | ST-CUS07-002-BE-06 | ST-CUS07-006-FE-04 |
| CertificateNotEarnedPage | ST-CUS07-009-FE-02 | ST-CUS07-006-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS07-006-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-006-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-006-FE-08 | supporting unit test | CertificateTypes: (types) |
| 2 | ST-CUS07-006-FE-11 | supporting unit test | AddressMap: routes |
| 3 | ST-CUS07-006-FE-09 | supporting unit test | CertificateTextEn: (texts) |
| 4 | ST-CUS07-006-FE-10 | supporting unit test | CertificateTextHi: (texts) |
| 5 | ST-CUS07-006-FE-07 | supporting unit test | certificateService: getCurrent |
| 6 | ST-CUS07-006-FE-05 | supporting unit test | useCertificate: query |
| 7 | ST-CUS07-006-FE-06 | supporting unit test | certificateKeys: all, current |
| 8 | ST-CUS07-006-FE-02 | TC-CUS07-006-E01, TC-CUS07-006-J01, TC-CUS07-006-E02, TC-CUS07-006-J02, TC-CUS07-006-E03, TC-CUS07-006-J03, TC-CUS07-006-E04, TC-CUS07-006-J04, TC-CUS07-006-E05, TC-CUS07-006-J05, TC-CUS07-006-E06, TC-CUS07-006-J06, TC-CUS07-006-E07, TC-CUS07-006-J07, TC-CUS07-006-E08, TC-CUS07-006-J08, TC-CUS07-006-E09, TC-CUS07-006-J09, TC-CUS07-006-E10, TC-CUS07-006-J10, TC-CUS07-006-S01, TC-CUS07-006-C01 | CertificatePage: render |
| 9 | ST-CUS07-006-FE-03 | TC-CUS07-006-S01 | CertificateCard: render |
| 10 | ST-CUS07-006-FE-04 | supporting unit test | QrCode: render |
| 11 | ST-CUS07-006-FE-01 | supporting unit test | CertificateRoute: render |

## 5. The sub-tasks

### ST-CUS07-006-FE-01 CertificateRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/certificate/page.tsx` (new). |
| Classes and methods | CertificateRoute: render |
| What to do | `render`: Return CertificatePage only (F1). The signed-out check is done by CustomerLayout (LLD-EPIC-CUS-02). |
| Depends on | CertificatePage (ST-CUS07-006-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/app/(customer)/certificate/page.tsx` |
| HF reference | HF-CUS-16-certificate-phone-view.html; states main, hindi-text, long-name; blocks the whole screen; UX cases UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-02 CertificatePage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/certificates/components/CertificatePage/CertificatePage.tsx` (new). Test file: `frontend/src/features/certificates/components/CertificatePage/CertificatePage.test.tsx`. |
| Classes and methods | CertificatePage: render |
| What to do | `render`:<br>1. Read the certificate with useCertificate; when the state is not earned show CertificateNotEarnedPage instead.<br>2. Draw the title Congratulations!, the assistant line with the first name from the session, the certificate card (name, date, serial, issuer, QrCode) with the placeholder note, and the buttons View full certificate and Share.<br>3. A long name wraps inside the card; Hindi text follows the EN / हिं switch; all text as text (OutputEncoder) through useText.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CertificateNotEarnedPage (ST-CUS07-009-FE-02); QrCode (ST-CUS07-006-FE-04); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS07-006-C01, TC-CUS07-006-E01, TC-CUS07-006-E02, TC-CUS07-006-E03, TC-CUS07-006-E04, TC-CUS07-006-E05, TC-CUS07-006-E06, TC-CUS07-006-E07, TC-CUS07-006-E08, TC-CUS07-006-E09, TC-CUS07-006-E10, TC-CUS07-006-J01, TC-CUS07-006-J02, TC-CUS07-006-J03, TC-CUS07-006-J04, TC-CUS07-006-J05, TC-CUS07-006-J06, TC-CUS07-006-J07, TC-CUS07-006-J08, TC-CUS07-006-J09, TC-CUS07-006-J10, TC-CUS07-006-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificatePage/CertificatePage.tsx` |
| HF reference | HF-CUS-16-certificate-phone-view.html; states main, hindi-text, long-name; blocks Header, Congratulations! and the assistant line You did it, !; Three buttons (View full certificate, Share, Back to home) and Ask Mitra; UX cases UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-006-C01, TC-CUS07-006-E01, TC-CUS07-006-E02, TC-CUS07-006-E03, TC-CUS07-006-E04, TC-CUS07-006-E05, TC-CUS07-006-E06, TC-CUS07-006-E07, TC-CUS07-006-E08, TC-CUS07-006-E09, TC-CUS07-006-E10, TC-CUS07-006-J01, TC-CUS07-006-J02, TC-CUS07-006-J03, TC-CUS07-006-J04, TC-CUS07-006-J05, TC-CUS07-006-J06, TC-CUS07-006-J07, TC-CUS07-006-J08, TC-CUS07-006-J09, TC-CUS07-006-J10, TC-CUS07-006-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-03 CertificateCard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/certificates/components/CertificateCard/CertificateCard.tsx` (new). Test file: `frontend/src/features/certificates/components/CertificateCard/CertificateCard.test.tsx`. |
| Classes and methods | CertificateCard: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: control Every name, wording line and serial is drawn through OutputEncoder.render as text; markup in a name never runs. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS07-006-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateCard/CertificateCard.tsx` |
| OWASP | A03 · AC-SEC-CUS-16-04 · A name that contains markup or script - when CUS-16 shows it : it is shown as text and does not run. |
| HF reference | HF-CUS-16-certificate-phone-view.html; states main, hindi-text, long-name; blocks Certificate card: logo, Certificate, Safety Ready, wording, name, date, serial, issuer, QR; UX cases UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-006-S01). The security test TC-CUS07-006-S01 of AC-SEC-CUS-16-04 passes, and `@owasp A03 AC-SEC-CUS-16-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-04 QrCode

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/QrCode/QrCode.tsx` (new). Test file: `frontend/src/features/certificates/components/QrCode/QrCode.test.tsx`. |
| Classes and methods | QrCode: render |
| What to do | `render`:<br>1. Draw the QR code of the check link given by the API (CheckLinkService.build); the component never builds the link.<br>2. Give it a text alternative: Scan to check this certificate. |
| Depends on | CheckLinkService.build (ST-CUS07-002-BE-06) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/QrCode/QrCode.tsx` |
| HF reference | HF-CUS-16-certificate-phone-view.html; states main, hindi-text, long-name; blocks Certificate card: logo, Certificate, Safety Ready, wording, name, date, serial, issuer, QR; UX cases UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-05 useCertificate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/hooks/useCertificate.ts` (new). Test file: `frontend/src/features/certificates/hooks/useCertificate.test.ts`. |
| Classes and methods | useCertificate: query |
| What to do | `query`: Call certificateService.getCurrent through the shared api client with key certificateKeys.current; do not keep the data in local storage; return loading, error and data. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/useCertificate.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-06 certificateKeys

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/hooks/certificate.keys.ts` (new). Test file: `frontend/src/features/certificates/hooks/certificate.keys.test.ts`. |
| Classes and methods | certificateKeys: all, current |
| What to do | `all`: Return ['certificate']; every other key starts with it.<br>`current`: Return ['certificate', 'current']. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/certificate.keys.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-07 certificateService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/services/certificate.service.ts` (new). Test file: `frontend/src/features/certificates/services/certificate.service.test.ts`. |
| Classes and methods | certificateService: getCurrent |
| What to do | `share`: POST API-CRT-03 through the shared api client with a new Idempotency-Key; return text, picture address and check link. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/services/certificate.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-08 CertificateTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/types/certificate.types.ts` (new). Test file: `frontend/src/features/certificates/types/certificate.types.test.ts`. |
| Classes and methods | CertificateTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 6: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/types/certificate.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-09 CertificateTextEn

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/en/certificate.ts` (new). |
| Classes and methods | CertificateTextEn: (texts) |
| What to do | 1. LLD says: (texts)<br>2. Per the LLD slice 6: (texts) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/resources/en/certificate.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-10 CertificateTextHi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/hi/certificate.ts` (new). |
| Classes and methods | CertificateTextHi: (texts) |
| What to do | 1. LLD says: (texts)<br>2. Per the LLD slice 6: (texts) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/resources/hi/certificate.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-006-FE-11 AddressMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: routes |
| What to do | `routes`: Add certificate, certificate/full, certificate/share and the public check address to ROUTES (F18); a component never writes an address as text. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS07-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-16-certificate-phone-view.html; UX-CUS-16-main, UX-CUS-16-hindi-text, UX-CUS-16-long-name) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-006-FE-01 | - | - | `frontend/src/app/(customer)/certificate/page.tsx` | section 6, slice 6 |
| ST-CUS07-006-FE-02 | AC-US-CUS07-006-01, {blue}AC-US-CUS07-006-02, AC-US-CUS07-006-03, AC-US-CUS07-006-04, AC-US-CUS07-006-05, AC-US-CUS07-006-06, AC-US-CUS07-006-07, AC-US-CUS07-006-08, AC-US-CUS07-006-09, AC-US-CUS07-006-10, AC-US-CUS07-006-11 | TC-CUS07-006-E01, TC-CUS07-006-J01, TC-CUS07-006-E02, TC-CUS07-006-J02, TC-CUS07-006-E03, TC-CUS07-006-J03, TC-CUS07-006-E04, TC-CUS07-006-J04, TC-CUS07-006-E05, TC-CUS07-006-J05, TC-CUS07-006-E06, TC-CUS07-006-J06, TC-CUS07-006-E07, TC-CUS07-006-J07, TC-CUS07-006-E08, TC-CUS07-006-J08, TC-CUS07-006-E09, TC-CUS07-006-J09, TC-CUS07-006-E10, TC-CUS07-006-J10, TC-CUS07-006-S01, TC-CUS07-006-C01 | `frontend/src/features/certificates/components/CertificatePage/CertificatePage.tsx` | section 6, slice 6 |
| ST-CUS07-006-FE-03 | AC-US-CUS07-006-11 | TC-CUS07-006-S01 | `frontend/src/features/certificates/components/CertificateCard/CertificateCard.tsx` | section 6, slice 6 |
| ST-CUS07-006-FE-04 | - | - | `frontend/src/features/certificates/components/QrCode/QrCode.tsx` | section 6, slice 6 |
| ST-CUS07-006-FE-05 | - | - | `frontend/src/features/certificates/hooks/useCertificate.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-06 | - | - | `frontend/src/features/certificates/hooks/certificate.keys.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-07 | - | - | `frontend/src/features/certificates/services/certificate.service.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-08 | - | - | `frontend/src/features/certificates/types/certificate.types.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-09 | - | - | `frontend/resources/en/certificate.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-10 | - | - | `frontend/resources/hi/certificate.ts` | section 6, slice 6 |
| ST-CUS07-006-FE-11 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 6 |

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
| TBD-CUS07-01/TBD-CUS07-03/TBD-CUS07-04/TBD-CUS07-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
