# Sub-tasks · US-CUS07-012 Certificate goes out through the tenant's WhatsApp channel, only with consent (later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-012 Certificate goes out through the tenant's WhatsApp channel, only with consent (later phase) |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS07-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-012-01 | AC-CUS-07-X-11 | Given the later WhatsApp channel is built, when a message is sent, then it goes only through the tenant's connector (FR-052) and only for a customer who gave consent (FR-015); until then no message is sent by the platform. | - | TC-CUS07-012-P01 | ST-CUS07-012-BE-01 |
| AC-US-CUS07-012-02 | AC-CUS-07-X-12 | Given a later WhatsApp message fails, when the failure is known, then the customer is offered a download instead. | - | TC-CUS07-012-P02 | ST-CUS07-012-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutboxWriter | ST-PLT01-006-BE-02 | ST-CUS07-012-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS07-012-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-012-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-012-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-012-BE-01 | TC-CUS07-012-E01, TC-CUS07-012-P01, TC-CUS07-012-E02, TC-CUS07-012-P02 | CertificateMessageProcessor: handle |
| 2 | ST-CUS07-012-BE-02 | supporting unit test | CertificateMessage: (message shape) |

## 5. The sub-tasks

### ST-CUS07-012-BE-01 CertificateMessageProcessor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/certificate-message.processor.ts` (new). Test file: `backend/apps/background-worker/src/processors/certificate-message.processor.spec.ts`. |
| Classes and methods | CertificateMessageProcessor: handle |
| What to do | `handle`:<br>1. ConsentReaderPort and the tenant's channel setting; when either is missing stop and show no option.<br>2. OutboxWriter.add with the share link only.<br>3. Send through TextMessagePort with OutsideCallClient (time limit, back-off, breaker).<br>4. On failure the job goes to the dead-letter state and the screen offers the PDF download (FR-031.3).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ConsentReaderPort (owner epic or framework; use the stand-in port until it exists); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) |
| Test first | Cases TC-CUS07-012-E01, TC-CUS07-012-E02, TC-CUS07-012-P01, TC-CUS07-012-P02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/processors/certificate-message.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-012-E01, TC-CUS07-012-E02, TC-CUS07-012-P01, TC-CUS07-012-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-012-BE-02 CertificateMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/background-worker/src/messages/certificate-message.message.ts` (new). Test file: `backend/apps/background-worker/src/messages/certificate-message.message.spec.ts`. |
| Classes and methods | CertificateMessage: (message shape) |
| What to do | 1. LLD says: (message shape)<br>2. Per the LLD slice 12: (message shape) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/messages/certificate-message.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-012-BE-01 | AC-US-CUS07-012-01, AC-US-CUS07-012-02 | TC-CUS07-012-E01, TC-CUS07-012-P01, TC-CUS07-012-E02, TC-CUS07-012-P02 | `backend/apps/background-worker/src/processors/certificate-message.processor.ts` | section 6, slice 12 |
| ST-CUS07-012-BE-02 | - | - | `backend/apps/background-worker/src/messages/certificate-message.message.ts` | section 6, slice 12 |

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
| TBD-CUS07-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
