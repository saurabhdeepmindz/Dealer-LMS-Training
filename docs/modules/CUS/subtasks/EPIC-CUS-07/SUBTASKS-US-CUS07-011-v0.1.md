# Sub-tasks · US-CUS07-011 Background job makes the certificate PDF and the share image once

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-011 Background job makes the certificate PDF and the share image once |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS07-03, TBD-CUS07-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-011-01 | AC-CUS-17-04 | Given the downloaded PDF, when it is opened, then it shows the certificate name, wording, logo and design from tenant settings, the customer's name, the completion date, the dealer, the serial number and the QR code. | - | TC-CUS07-011-P01 | ST-CUS07-011-BE-01 |
| AC-US-CUS07-011-02 | AC-CUS-07-X-10 | Given a certificate is issued, when the background job runs, then the PDF and the share image are made once; a repeat of the same message makes nothing new; if the job fails, the certificate record stays valid and the screen shows Preparing. | - | TC-CUS07-011-P02 | ST-CUS07-011-BE-01 |
| AC-US-CUS07-011-03 | AC-SEC-CUS-17-03 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-011-S01 (security) | - | ST-CUS07-011-BE-01 |
| AC-US-CUS07-011-04 | AC-SEC-CUS-07-X-07 | Given the tenant's logo or wording, when it is put on the PDF, then markup in it is printed as text and nothing runs. | TC-CUS07-011-S02 (security) | - | ST-CUS07-011-BE-01, ST-CUS07-011-BE-03 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CUS07-011-BE-01 |
| FileStore | ST-PLT01-004-BE-04 | ST-CUS07-011-BE-01 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS07-011-BE-03 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-CUS07-011-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS07-011-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateRepository | ST-CUS07-001-BE-06 | ST-CUS07-011-BE-01 |
| CertificateFileRepository | ST-CUS07-001-BE-08 | ST-CUS07-011-BE-01 |
| CertificateDesignReader | ST-CUS07-002-BE-05 | ST-CUS07-011-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-011-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-011-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-011-BE-04 | supporting unit test | PdfRenderPort: render |
| 2 | ST-CUS07-011-BE-05 | supporting unit test | StubPdfRender: render |
| 3 | ST-CUS07-011-BE-01 | TC-CUS07-011-E01, TC-CUS07-011-P01, TC-CUS07-011-E02, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02 | CertificateRenderProcessor: handle |
| 4 | ST-CUS07-011-BE-02 | supporting unit test | CertificateRenderMessage: (message shape) |
| 5 | ST-CUS07-011-BE-03 | TC-CUS07-011-S02 | CertificateRenderer: renderPdf, renderShareImage |

## 5. The sub-tasks

### ST-CUS07-011-BE-01 CertificateRenderProcessor

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/background-worker/src/processors/certificate-render.processor.ts` (new). Test file: `backend/apps/background-worker/src/processors/certificate-render.processor.spec.ts`. |
| Classes and methods | CertificateRenderProcessor: handle |
| What to do | **New control A04, built here:** The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made..<br>`handle`:<br>1. PlainDataReader.parse of the message body.<br>2. CertificateFileRepository.find: when a file of this kind exists in state READY, stop (control: no second file).<br>3. CertificateRepository.findForRender (the certificate by id for the tenant of the message) and CertificateDesignReader.read.<br>4. CertificateRenderer.renderPdf (landscape A4, the customer's language) and renderShareImage.<br>5. FileStore.put (type and size checked) and ChecksumGuard.compute; CertificateFileRepository.markReady with the checksum (control: a changed file fails at read).<br>6. On failure retry with back-off, then markFailed and SecurityEventEmitter.emit for the alarm.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); CertificateFileRepository.find (ST-CUS07-001-BE-08); CertificateRepository.findForRender (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CertificateRenderer.renderPdf (ST-CUS07-011-BE-03); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-CUS07-011-E01, TC-CUS07-011-E02, TC-CUS07-011-P01, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/processors/certificate-render.processor.ts` |
| OWASP | A04, A08 · AC-SEC-CUS-17-03; AC-SEC-CUS-17-04 · The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made.; Also proved here, built in another card: AC-SEC-CUS-17-03 A stored certificate file whose content was changed - when it is read : the checksum fails and the file is refused. (built in ST-CUS07-003-BE-04, Reuse ChecksumGuard (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-011-E01, TC-CUS07-011-E02, TC-CUS07-011-P01, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-011-BE-02 CertificateRenderMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/background-worker/src/messages/certificate-render.message.ts` (new). Test file: `backend/apps/background-worker/src/messages/certificate-render.message.spec.ts`. |
| Classes and methods | CertificateRenderMessage: (message shape) |
| What to do | 1. LLD says: (message shape)<br>2. Per the LLD slice 11: (message shape) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/messages/certificate-render.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-011-BE-03 CertificateRenderer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/certificate-renderer.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-renderer.service.spec.ts`. |
| Classes and methods | CertificateRenderer: renderPdf, renderShareImage |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`renderPdf`: control Print the tenant's name, logo reference and wording as text only (no markup, no script) through PdfRenderPort; the PDF tool is chosen at dependency review.<br>`renderShareImage`:<br>1. Draw the card (first name and last initial, serial, certificate name, QR code of the check link) as a picture through the render port; text as text only (OutputEncoder).<br>2. No mobile number or dealer on the picture. |
| Depends on | PdfRenderPort.render (ST-CUS07-011-BE-04); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS07-011-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-renderer.service.ts` |
| OWASP | A03 · AC-SEC-CUS-07-X-07 · The tenant's logo or wording - when it is put on the PDF : markup in it is printed as text and nothing runs. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-011-S02). The security test TC-CUS07-011-S02 of AC-SEC-CUS-07-X-07 passes, and `@owasp A03 AC-SEC-CUS-07-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-011-BE-04 PdfRenderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/ports/pdf-render.port.ts` (new). Test file: `backend/libs/certificates/src/ports/pdf-render.port.spec.ts`. |
| Classes and methods | PdfRenderPort: render |
| What to do | Contract of render: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS07-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-011-BE-05 StubPdfRender

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/ports/pdf-render.fakes.ts` (new). Test file: `backend/libs/certificates/src/ports/pdf-render.fakes.spec.ts`. |
| Classes and methods | StubPdfRender: render |
| What to do | `render`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS07-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-011-BE-01 | AC-US-CUS07-011-01, AC-US-CUS07-011-02, AC-US-CUS07-011-03, AC-US-CUS07-011-04 | TC-CUS07-011-E01, TC-CUS07-011-P01, TC-CUS07-011-E02, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02 | `backend/apps/background-worker/src/processors/certificate-render.processor.ts` | section 6, slice 11 |
| ST-CUS07-011-BE-02 | - | - | `backend/apps/background-worker/src/messages/certificate-render.message.ts` | section 6, slice 11 |
| ST-CUS07-011-BE-03 | AC-US-CUS07-011-04 | TC-CUS07-011-S02 | `backend/libs/certificates/src/services/certificate-renderer.service.ts` | section 6, slice 11 |
| ST-CUS07-011-BE-04 | - | - | `backend/libs/certificates/src/ports/pdf-render.port.ts` | section 6, slice 11 |
| ST-CUS07-011-BE-05 | - | - | `backend/libs/certificates/src/ports/pdf-render.fakes.ts` | section 6, slice 11 |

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
| TBD-CUS07-03/TBD-CUS07-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
