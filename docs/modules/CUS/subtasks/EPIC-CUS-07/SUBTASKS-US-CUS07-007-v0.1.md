# Sub-tasks · US-CUS07-007 Customer views the full certificate and downloads the PDF

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-007 Customer views the full certificate and downloads the PDF |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 8 (1 security) |
| Contracts | API-CRT-01, API-CRT-02 |
| Items decided later (TBD) | TBD-CUS07-03, TBD-CUS07-04, TBD-CUS07-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-007-01 | AC-CUS-17-01 | Given a customer who earned the certificate, when CUS-17 opens, then the full certificate is shown as a large card. | TC-CUS07-007-J01 | TC-CUS07-007-E01 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-02 | AC-CUS-17-02 | Given CUS-17 is open, when the customer reads the note, then it says the serial number and QR code let anyone check the certificate. | TC-CUS07-007-J02 | TC-CUS07-007-E02 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-03 | AC-CUS-17-03 | Given the PDF is ready, when the customer taps Download PDF, then a landscape A4 PDF in the customer's language is saved to the phone. | TC-CUS07-007-J03 | TC-CUS07-007-E03 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-04 | AC-CUS-17-05 | Given CUS-17 is open, when the customer taps Share, then CUS-18 opens. | TC-CUS07-007-J04 | TC-CUS07-007-E04 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-05 | AC-CUS-17-06 | Given the PDF is still being made, when the customer taps Download PDF, then "Preparing your PDF." is shown, the certificate stays valid and viewable, and the download works once the file is ready. | TC-CUS07-007-J05 | TC-CUS07-007-E05 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-06 | AC-CUS-17-07 | Given the PDF cannot be made or saved, when the customer taps Download PDF, then "The PDF could not be downloaded." is shown with the button Try again, and the certificate is unchanged. | TC-CUS07-007-J06 | TC-CUS07-007-E06 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-07 | AC-CUS-17-08 | Given the customer taps Back, when the tap is made, then CUS-16 opens. | TC-CUS07-007-J07 | TC-CUS07-007-E07 | ST-CUS07-007-FE-02 |
| AC-US-CUS07-007-08 | AC-SEC-CUS-17-04 | Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | TC-CUS07-007-S01 (security) | - | ST-CUS07-007-FE-03, ST-CUS07-007-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-01 | TC-CUS07-007-C01 | ST-CUS07-007-FE-02 |
| API-CRT-02 | TC-CUS07-007-C02 | ST-CUS07-007-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS07-007-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-17-main | CUS-17 main view | HF-CUS-17-certificate-full-view.html |
| UX-CUS-17-preparing-the-pdf | CUS-17 Preparing the PDF | HF-CUS-17-certificate-full-view.html#preparing-the-pdf |
| UX-CUS-17-download-failed | CUS-17 Download failed | HF-CUS-17-certificate-full-view.html#download-failed |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-CUS07-007-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-007-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-007-FE-05 | supporting unit test | certificateService: getPdfAddress |
| 2 | ST-CUS07-007-FE-04 | TC-CUS07-007-S01 | usePdfAddress: query |
| 3 | ST-CUS07-007-FE-02 | TC-CUS07-007-E01, TC-CUS07-007-J01, TC-CUS07-007-E02, TC-CUS07-007-J02, TC-CUS07-007-E03, TC-CUS07-007-J03, TC-CUS07-007-E04, TC-CUS07-007-J04, TC-CUS07-007-E05, TC-CUS07-007-J05, TC-CUS07-007-E06, TC-CUS07-007-J06, TC-CUS07-007-E07, TC-CUS07-007-J07, TC-CUS07-007-C01, TC-CUS07-007-C02 | CertificateFullPage: render |
| 4 | ST-CUS07-007-FE-03 | TC-CUS07-007-S01 | PdfDownloadButton: render |
| 5 | ST-CUS07-007-FE-01 | supporting unit test | CertificateFullRoute: render |

## 5. The sub-tasks

### ST-CUS07-007-FE-01 CertificateFullRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/certificate/full/page.tsx` (new). |
| Classes and methods | CertificateFullRoute: render |
| What to do | `render`: Return CertificateFullPage only (F1). |
| Depends on | CertificateFullPage (ST-CUS07-007-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS07-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/app/(customer)/certificate/full/page.tsx` |
| HF reference | HF-CUS-17-certificate-full-view.html; states main, preparing-the-pdf, download-failed; blocks the whole screen; UX cases UX-CUS-17-main, UX-CUS-17-preparing-the-pdf, UX-CUS-17-download-failed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-007-FE-02 CertificateFullPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/certificates/components/CertificateFullPage/CertificateFullPage.tsx` (new). Test file: `frontend/src/features/certificates/components/CertificateFullPage/CertificateFullPage.test.tsx`. |
| Classes and methods | CertificateFullPage: render |
| What to do | `render`:<br>1. Read the certificate with useCertificate; show the title Your certificate, the large card and the note about the landscape PDF.<br>2. Show PdfDownloadButton; the certificate stays viewable while the PDF is being made.<br>3. A download failure shows the failed notice and keeps the certificate valid on screen.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PdfDownloadButton (ST-CUS07-007-FE-03) |
| Test first | Cases TC-CUS07-007-C01, TC-CUS07-007-C02, TC-CUS07-007-E01, TC-CUS07-007-E02, TC-CUS07-007-E03, TC-CUS07-007-E04, TC-CUS07-007-E05, TC-CUS07-007-E06, TC-CUS07-007-E07, TC-CUS07-007-J01, TC-CUS07-007-J02, TC-CUS07-007-J03, TC-CUS07-007-J04, TC-CUS07-007-J05, TC-CUS07-007-J06, TC-CUS07-007-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateFullPage/CertificateFullPage.tsx` |
| OWASP | A04 · AC-SEC-CUS-17-04 · Also proved here, built in another card: AC-SEC-CUS-17-04 The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made. (built in ST-CUS07-011-BE-01, New) |
| HF reference | HF-CUS-17-certificate-full-view.html; states main, preparing-the-pdf, download-failed; blocks Title and large certificate card; Two notes (check by serial and QR; landscape A4 page); Share and Ask Mitra; UX cases UX-CUS-17-main, UX-CUS-17-preparing-the-pdf, UX-CUS-17-download-failed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-007-C01, TC-CUS07-007-C02, TC-CUS07-007-E01, TC-CUS07-007-E02, TC-CUS07-007-E03, TC-CUS07-007-E04, TC-CUS07-007-E05, TC-CUS07-007-E06, TC-CUS07-007-E07, TC-CUS07-007-J01, TC-CUS07-007-J02, TC-CUS07-007-J03, TC-CUS07-007-J04, TC-CUS07-007-J05, TC-CUS07-007-J06, TC-CUS07-007-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-007-FE-03 PdfDownloadButton

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.tsx` (new). Test file: `frontend/src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.test.tsx`. |
| Classes and methods | PdfDownloadButton: render |
| What to do | `render`:<br>1. On tap ask for the address with usePdfAddress; when the answer is preparing show Preparing... and the note, and ask again after a short wait.<br>2. When the address arrives, open it to save the file; the address is time-limited and is never kept; on failure show the failed notice. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-007-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.tsx` |
| HF reference | HF-CUS-17-certificate-full-view.html; states main, preparing-the-pdf, download-failed; blocks Download PDF with three states (ready, preparing, failed); UX cases UX-CUS-17-main, UX-CUS-17-preparing-the-pdf, UX-CUS-17-download-failed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-007-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-007-FE-04 usePdfAddress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/hooks/usePdfAddress.ts` (new). Test file: `frontend/src/features/certificates/hooks/usePdfAddress.test.ts`. |
| Classes and methods | usePdfAddress: query |
| What to do | `query`: Call certificateService.pdfAddress with the certificate id when the customer taps Download; do not cache the address (it lasts 5 minutes). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-007-S01. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/usePdfAddress.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-17-certificate-full-view.html; UX-CUS-17-main, UX-CUS-17-preparing-the-pdf, UX-CUS-17-download-failed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-007-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-007-FE-05 certificateService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/services/certificate.service.ts` (extend). Test file: `frontend/src/features/certificates/services/certificate.service.test.ts`. |
| Classes and methods | certificateService: getPdfAddress |
| What to do | `share`: POST API-CRT-03 through the shared api client with a new Idempotency-Key; return text, picture address and check link. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS07-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/services/certificate.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-17-certificate-full-view.html; UX-CUS-17-main, UX-CUS-17-preparing-the-pdf, UX-CUS-17-download-failed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-007-FE-01 | - | - | `frontend/src/app/(customer)/certificate/full/page.tsx` | section 6, slice 7 |
| ST-CUS07-007-FE-02 | AC-US-CUS07-007-01, AC-US-CUS07-007-02, AC-US-CUS07-007-03, AC-US-CUS07-007-04, AC-US-CUS07-007-05, AC-US-CUS07-007-06, AC-US-CUS07-007-07 | TC-CUS07-007-E01, TC-CUS07-007-J01, TC-CUS07-007-E02, TC-CUS07-007-J02, TC-CUS07-007-E03, TC-CUS07-007-J03, TC-CUS07-007-E04, TC-CUS07-007-J04, TC-CUS07-007-E05, TC-CUS07-007-J05, TC-CUS07-007-E06, TC-CUS07-007-J06, TC-CUS07-007-E07, TC-CUS07-007-J07, TC-CUS07-007-C01, TC-CUS07-007-C02 | `frontend/src/features/certificates/components/CertificateFullPage/CertificateFullPage.tsx` | section 6, slice 7 |
| ST-CUS07-007-FE-03 | AC-US-CUS07-007-08 | TC-CUS07-007-S01 | `frontend/src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.tsx` | section 6, slice 7 |
| ST-CUS07-007-FE-04 | AC-US-CUS07-007-08 | TC-CUS07-007-S01 | `frontend/src/features/certificates/hooks/usePdfAddress.ts` | section 6, slice 7 |
| ST-CUS07-007-FE-05 | - | - | `frontend/src/features/certificates/services/certificate.service.ts` | section 6, slice 7 |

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
| TBD-CUS07-03/TBD-CUS07-04/TBD-CUS07-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
