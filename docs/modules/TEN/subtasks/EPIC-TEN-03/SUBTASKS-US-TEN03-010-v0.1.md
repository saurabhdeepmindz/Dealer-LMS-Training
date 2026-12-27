# Sub-tasks · US-TEN03-010 Tenant administrator sees and revokes the certificates (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-010 Tenant administrator sees and revokes the certificates (phase 2) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 7 (1 security) |
| Contracts | API-RES-04, API-RES-05, API-RES-07, API-RES-08 |
| Items decided later (TBD) | TBD-TEN03-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-010-01 | AC-TEN03-37-05 | Given the register page, when it loads, then it shows three tiles (Issued, Valid, Revoked), a search box 'Search serial number or name', a status filter, and per row Verify and Revoke (only Verify for a revoked certificate), and a revoked row shows its reason under the status. | TC-TEN03-010-J01 | TC-TEN03-010-E01 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-02 | AC-TEN03-37-06 | Given the Verify button, when it is pressed, then the public check page of that certificate opens, the page anyone reaches by scanning the certificate's QR code. | TC-TEN03-010-J02 | TC-TEN03-010-E02 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-03 | AC-TEN03-37-07 | Given a certificate row, when View customer is chosen, then the customer record of the holder (TEN-36) opens. | TC-TEN03-010-J03 | TC-TEN03-010-E03 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-04 | AC-TEN03-37-09 | Given the empty register, when the page shows it, then it reads 'No certificate yet', explains that a certificate is issued when a customer passes the quiz with at least 7 of 10, and offers See customers and progress. | TC-TEN03-010-J04 | TC-TEN03-010-E04 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-05 | AC-TEN03-37-10 | Given a search that matches no certificate, when the page shows it, then it shows a no-match message with the searched text and a way to clear the search. | TC-TEN03-010-J05 | TC-TEN03-010-E05 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-06 | AC-TEN03-37-16 | Given the revoke dialog, when it opens, then it reads 'Revoke certificate' with the serial number, says the public check page will say the certificate is not valid and that the customer is not notified automatically, asks for Reason (required), and offers Cancel and Revoke. | TC-TEN03-010-J06 | TC-TEN03-010-E06 | ST-TEN03-010-FE-02 |
| AC-US-TEN03-010-07 | AC-SEC-TEN03-37-09 | Given a serial number or name with a script string, when it is shown, then it is shown as text. | TC-TEN03-010-S01 (security) | - | ST-TEN03-010-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-04 | TC-TEN03-010-C04 | ST-TEN03-010-FE-02 |
| API-RES-05 | TC-TEN03-010-C05 | ST-TEN03-010-FE-02 |
| API-RES-07 | TC-TEN03-010-C07 | ST-TEN03-010-FE-02 |
| API-RES-08 | TC-TEN03-010-C08 | ST-TEN03-010-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN03-010-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-37-main | TEN-37 Certificates register (main) | HF-TEN-37-certificates-register.html |
| UX-TEN-37-no-certificate-yet | TEN-37-none No certificate issued yet | HF-TEN-37-certificates-register.html#no-certificate-yet |
| UX-TEN-37-no-match | TEN-37-nomatch No certificate matches the search | HF-TEN-37-certificates-register.html#no-match |
| UX-TEN-37-revoke | TEN-37-revoke Revoke certificate dialog | HF-TEN-37-certificates-register.html#revoke |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN03-010-FE-03, ST-TEN03-010-FE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RevokeReasonPolicy | ST-TEN03-004-BE-03 | ST-TEN03-010-FE-07 |
| ExportMenu | ST-TEN03-009-FE-07 | ST-TEN03-010-FE-02 |
| ReportsService | ST-TEN03-009-FE-11 | ST-TEN03-010-FE-05, ST-TEN03-010-FE-06 |

## 4. Work order (test first)

Start with card ST-TEN03-010-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-010-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-010-FE-07 | supporting unit test | revokeSchema: parse |
| 2 | ST-TEN03-010-FE-05 | supporting unit test | useCertificates: query |
| 3 | ST-TEN03-010-FE-06 | supporting unit test | useRevokeCertificate: mutate |
| 4 | ST-TEN03-010-FE-02 | TC-TEN03-010-E01, TC-TEN03-010-J01, TC-TEN03-010-E02, TC-TEN03-010-J02, TC-TEN03-010-E03, TC-TEN03-010-J03, TC-TEN03-010-E04, TC-TEN03-010-J04, TC-TEN03-010-E05, TC-TEN03-010-J05, TC-TEN03-010-E06, TC-TEN03-010-J06, TC-TEN03-010-C04, TC-TEN03-010-C05, TC-TEN03-010-C07, TC-TEN03-010-C08 | CertificatesPage: render |
| 5 | ST-TEN03-010-FE-03 | TC-TEN03-010-S01 | CertificatesTable: render |
| 6 | ST-TEN03-010-FE-04 | supporting unit test | RevokeCertificateDialog: render |
| 7 | ST-TEN03-010-FE-01 | supporting unit test | CertificatesRoute: render |

## 5. The sub-tasks

### ST-TEN03-010-FE-01 CertificatesRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/results/certificates/page.tsx` (new). |
| Classes and methods | CertificatesRoute: render |
| What to do | `render`: Return CertificatesPage; no logic and no data call here. |
| Depends on | CertificatesPage (ST-TEN03-010-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN03-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/app/(console)/results/certificates/page.tsx` |
| HF reference | HF-TEN-37-certificates-register.html; states main, no-certificate-yet, no-match, revoke; blocks the whole screen; UX cases UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-02 CertificatesPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/CertificatesPage/` (new). Test file: `frontend/src/features/reports/components/CertificatesPage/.test.ts`. |
| Classes and methods | CertificatesPage: render |
| What to do | `render`: Read filters from the address; call useCertificates; show the counts (issued, valid, revoked), the table and the empty states; Export uses ExportMenu of slice 9 with the type certificates<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useCertificates (ST-TEN03-010-FE-05); CertificatesTable (ST-TEN03-010-FE-03); ExportMenu (ST-TEN03-009-FE-07) |
| Test first | Cases TC-TEN03-010-C04, TC-TEN03-010-C05, TC-TEN03-010-C07, TC-TEN03-010-C08, TC-TEN03-010-E01, TC-TEN03-010-E02, TC-TEN03-010-E03, TC-TEN03-010-E04, TC-TEN03-010-E05, TC-TEN03-010-E06, TC-TEN03-010-J01, TC-TEN03-010-J02, TC-TEN03-010-J03, TC-TEN03-010-J04, TC-TEN03-010-J05, TC-TEN03-010-J06. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CertificatesPage/` |
| HF reference | HF-TEN-37-certificates-register.html; states main, no-certificate-yet, no-match, revoke; blocks Heading, counts and the Export button; UX cases UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-010-C04, TC-TEN03-010-C05, TC-TEN03-010-C07, TC-TEN03-010-C08, TC-TEN03-010-E01, TC-TEN03-010-E02, TC-TEN03-010-E03, TC-TEN03-010-E04, TC-TEN03-010-E05, TC-TEN03-010-E06, TC-TEN03-010-J01, TC-TEN03-010-J02, TC-TEN03-010-J03, TC-TEN03-010-J04, TC-TEN03-010-J05, TC-TEN03-010-J06). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-03 CertificatesTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/CertificatesTable/` (new). Test file: `frontend/src/features/reports/components/CertificatesTable/.test.ts`. |
| Classes and methods | CertificatesTable: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Serial number, name and reason are shown through OutputEncoder.render (a script string is text); Verify opens the public check page of the certificate epic in a new tab; Revoke is offered only on a valid row |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TEN03-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CertificatesTable/` |
| OWASP | A03 · AC-SEC-TEN03-37-09 · A serial number or name with a script string is shown as text and does not run |
| HF reference | HF-TEN-37-certificates-register.html; states main, no-certificate-yet, no-match, revoke; blocks Certificates table (serial, name, dealer, date, status, Verify, Revoke); UX cases UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-010-S01). The security test TC-TEN03-010-S01 of AC-SEC-TEN03-37-09 passes, and `@owasp A03 AC-SEC-TEN03-37-09` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-04 RevokeCertificateDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/RevokeCertificateDialog/` (new). Test file: `frontend/src/features/reports/components/RevokeCertificateDialog/.test.ts`. |
| Classes and methods | RevokeCertificateDialog: render |
| What to do | `render`: Reason required (revokeSchema: at least 5 characters, shown as text); on confirm call useRevokeCertificate (API-RES-05); the status changes on screen only after the server answers; show the errors of API-RES-05 (conflict when already revoked) |
| Depends on | useRevokeCertificate (ST-TEN03-010-FE-06); revokeSchema.parse (ST-TEN03-010-FE-07); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/RevokeCertificateDialog/` |
| HF reference | HF-TEN-37-certificates-register.html; states main, no-certificate-yet, no-match, revoke; blocks Revoke certificate dialog (reason required); UX cases UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-05 useCertificates (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/hooks/useCertificates.ts` (new). Test file: `frontend/src/features/reports/hooks/useCertificates.test.ts`. |
| Classes and methods | useCertificates: query |
| What to do | `query`: Call ReportsService.certificates with the filters from the address; return rows and counts (issued, valid, revoked). |
| Depends on | ReportsService.certificates (ST-TEN03-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useCertificates.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-37-certificates-register.html; UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-06 useRevokeCertificate (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/hooks/useRevokeCertificate.ts` (new). Test file: `frontend/src/features/reports/hooks/useRevokeCertificate.test.ts`. |
| Classes and methods | useRevokeCertificate: mutate |
| What to do | `mutate`:<br>1. Call ReportsService.revoke with the certificate id, the reason and an Idempotency-Key; on success refresh the register key.<br>2. Return the conflict (already revoked) or the field error; the row changes only after the server answers. |
| Depends on | ReportsService.revoke (ST-TEN03-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useRevokeCertificate.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-37-certificates-register.html; UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-010-FE-07 revokeSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/schemas/revokeSchema.ts` (new). Test file: `frontend/src/features/reports/schemas/revokeSchema.test.ts`. |
| Classes and methods | revokeSchema: parse |
| What to do | `parse`: At least 5 characters of plain text; the message names the minimum; the server checks again (RevokeReasonPolicy.assertReason). |
| Depends on | RevokeReasonPolicy.assertReason (ST-TEN03-004-BE-03) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN03-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/schemas/revokeSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-37-certificates-register.html; UX-TEN-37-main, UX-TEN-37-no-certificate-yet, UX-TEN-37-no-match, UX-TEN-37-revoke) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-010-FE-01 | - | - | `frontend/src/app/(console)/results/certificates/page.tsx` | section 6, slice 10 |
| ST-TEN03-010-FE-02 | AC-US-TEN03-010-01, AC-US-TEN03-010-02, AC-US-TEN03-010-03, AC-US-TEN03-010-04, AC-US-TEN03-010-05, AC-US-TEN03-010-06 | TC-TEN03-010-E01, TC-TEN03-010-J01, TC-TEN03-010-E02, TC-TEN03-010-J02, TC-TEN03-010-E03, TC-TEN03-010-J03, TC-TEN03-010-E04, TC-TEN03-010-J04, TC-TEN03-010-E05, TC-TEN03-010-J05, TC-TEN03-010-E06, TC-TEN03-010-J06, TC-TEN03-010-C04, TC-TEN03-010-C05, TC-TEN03-010-C07, TC-TEN03-010-C08 | `frontend/src/features/reports/components/CertificatesPage/` | section 6, slice 10 |
| ST-TEN03-010-FE-03 | AC-US-TEN03-010-07 | TC-TEN03-010-S01 | `frontend/src/features/reports/components/CertificatesTable/` | section 6, slice 10 |
| ST-TEN03-010-FE-04 | - | - | `frontend/src/features/reports/components/RevokeCertificateDialog/` | section 6, slice 10 |
| ST-TEN03-010-FE-05 | - | - | `frontend/src/features/reports/hooks/useCertificates.ts` | section 6, slice 10 |
| ST-TEN03-010-FE-06 | - | - | `frontend/src/features/reports/hooks/useRevokeCertificate.ts` | section 6, slice 10 |
| ST-TEN03-010-FE-07 | - | - | `frontend/src/features/reports/schemas/revokeSchema.ts` | section 6, slice 10 |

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
| TBD-TEN03-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
