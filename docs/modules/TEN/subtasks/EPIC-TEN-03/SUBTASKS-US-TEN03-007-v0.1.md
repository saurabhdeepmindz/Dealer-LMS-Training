# Sub-tasks · US-TEN03-007 Platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-007 Platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 6 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN03-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-007-01 | AC-TEN03-X-05 | Later phase. Given a customer who agreed to messages, when a progress summary or reminder is due, then it is sent through the tenant's WhatsApp channel using a template the tenant has approved, and to no customer who has not agreed. | - | TC-TEN03-007-P01 | ST-TEN03-007-BE-01 |
| AC-US-TEN03-007-02 | AC-TEN03-X-06 | Later phase.  Given messages were sent, when the Tenant Administrator opens the summaries view, then it shows the numbers sent and delivered and the customers who returned. | - | TC-TEN03-007-P02 | ST-TEN03-007-BE-01 |
| AC-US-TEN03-007-03 | AC-TEN03-X-07 | Later phase. Given the WhatsApp channel, when the tenant changes the provider, then only the connector changes and the rest of the platform is unchanged (swappable connector, FR-052). | - | TC-TEN03-007-P03 | ST-TEN03-007-BE-01 |
| AC-US-TEN03-007-04 | AC-SEC-TEN03-X-01 | Later phase. Given a customer who has not agreed or has withdrawn consent, when a summary is due, then nothing is sent and the skipped send is logged. | TC-TEN03-007-S01 (security) | - | ST-TEN03-007-BE-03 |
| AC-US-TEN03-007-05 | AC-SEC-TEN03-X-02 | Later phase. Given a message template that was not approved by the tenant, when a send is tried, then it is refused. | TC-TEN03-007-S02 (security) | - | ST-TEN03-007-BE-04 |
| AC-US-TEN03-007-06 | AC-SEC-TEN03-X-03 | Later phase. Given the outside messaging service fails or is slow, when a message is sent, then the call times out and retries stop after a stated number, with no internal detail returned. | TC-TEN03-007-S03 (security) | - | ST-TEN03-007-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-TEN03-007-BE-04 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-TEN03-007-BE-07 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-TEN03-007-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN03-007-BE-07 |

## 4. Work order (test first)

Start with card ST-TEN03-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-007-BE-01 | TC-TEN03-007-E01, TC-TEN03-007-P01, TC-TEN03-007-E02, TC-TEN03-007-P02, TC-TEN03-007-E03, TC-TEN03-007-P03 | CreateSummaryMessageLogMigration: up, down |
| 2 | ST-TEN03-007-BE-05 | supporting unit test | TemplateApprovalPort: isApproved |
| 3 | ST-TEN03-007-BE-06 | supporting unit test | InMemoryTemplateApproval: isApproved, seed |
| 4 | ST-TEN03-007-BE-03 | TC-TEN03-007-S01 | SummaryAudiencePolicy: select |
| 5 | ST-TEN03-007-BE-04 | TC-TEN03-007-S02 | TemplateApprovalPolicy: assertApproved |
| 6 | ST-TEN03-007-BE-02 | supporting unit test | SummaryMessageLogRepository: record, countsFor |
| 7 | ST-TEN03-007-BE-07 | TC-TEN03-007-S03 | SummaryMessageService: run, send |

## 5. The sub-tasks

### ST-TEN03-007-BE-01 CreateSummaryMessageLogMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_summary_message_log.ts` (new). |
| Classes and methods | CreateSummaryMessageLogMigration: up, down |
| What to do | `up`: Create the tables of this story with tenant_id and the row-level policy.<br>`down`: Drop the tables in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-TEN03-007-E01, TC-TEN03-007-E02, TC-TEN03-007-E03, TC-TEN03-007-P01, TC-TEN03-007-P02, TC-TEN03-007-P03. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_summary_message_log.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-007-E01, TC-TEN03-007-E02, TC-TEN03-007-E03, TC-TEN03-007-P01, TC-TEN03-007-P02, TC-TEN03-007-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-02 SummaryMessageLogRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/repositories/summary-message-log/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/reports/src/repositories/summary-message-log/.spec.ts`. |
| Classes and methods | SummaryMessageLogRepository: record, countsFor |
| What to do | `record`:<br>1. Query table summary_message_log through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, run id, customer id, state (sent, skipped, delivered, returned), skip reason, created time<br>`countsFor`:<br>1. Query table summary_message_log through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, run id, customer id, state (sent, skipped, delivered, returned), skip reason, created time |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN03-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/repositories/summary-message-log/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-03 SummaryAudiencePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/policies/summary-audience.policy.ts` (new). Test file: `backend/libs/reports/src/policies/summary-audience.policy.spec.ts`. |
| Classes and methods | SummaryAudiencePolicy: select |
| What to do | `select`: Select only customers whose consent record allows messages (ConsentService.isGiven(customerId, 'messages') of LLD-EPIC-CUS-01); a customer who has not agreed or has withdrawn is skipped and the skipped send is logged (SummaryMessageLogRepository.record, state skipped, no number) |
| Depends on | ConsentService.isGiven (owner epic or framework; use the stand-in port until it exists); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02) |
| Test first | Cases TC-TEN03-007-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/summary-audience.policy.ts` |
| OWASP | A02 · AC-SEC-TEN03-X-01 · Later phase. A customer who has not agreed or has withdrawn consent gets no summary and the skipped send is logged |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-007-S01). The security test TC-TEN03-007-S01 of AC-SEC-TEN03-X-01 passes, and `@owasp A02 AC-SEC-TEN03-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-04 TemplateApprovalPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/policies/template-approval.policy.ts` (new). Test file: `backend/libs/reports/src/policies/template-approval.policy.spec.ts`. |
| Classes and methods | TemplateApprovalPolicy: assertApproved |
| What to do | **New control A01, built here:** Later phase. A message template that the tenant did not approve cannot be sent.<br>`assertApproved`: Refuse a message template that the tenant did not approve (TemplateApprovalPort.isApproved); the check runs before any send |
| Depends on | TemplateApprovalPort.isApproved (ST-TEN03-007-BE-05); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15) |
| Test first | Cases TC-TEN03-007-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/template-approval.policy.ts` |
| OWASP | A01 · AC-SEC-TEN03-X-02 · Later phase. A message template that the tenant did not approve cannot be sent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-007-S02). The security test TC-TEN03-007-S02 of AC-SEC-TEN03-X-02 passes, and `@owasp A01 AC-SEC-TEN03-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-05 TemplateApprovalPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/template-approval.port.ts` (new). Test file: `backend/libs/reports/src/ports/template-approval.port.spec.ts`. |
| Classes and methods | TemplateApprovalPort: isApproved |
| What to do | Contract of isApproved: input, answer and refusals as in the register of LLD section 3 (TBD-Future (TBD-TEN03-06). The tenant's list of approved templates; no operation exists.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN03-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/template-approval.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-06 InMemoryTemplateApproval

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/in-memory-template-approval.fakes.ts` (new). Test file: `backend/libs/reports/src/ports/in-memory-template-approval.fakes.spec.ts`. |
| Classes and methods | InMemoryTemplateApproval: isApproved, seed |
| What to do | `isApproved`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN03-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/in-memory-template-approval.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-007-BE-07 SummaryMessageService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/services/summary-message.service.ts` (new). Test file: `backend/libs/reports/src/services/summary-message.service.spec.ts`. |
| Classes and methods | SummaryMessageService: run, send |
| What to do | **Call OutsideCallClient.call** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) for control A10; do not rebuild it.<br>`run`: Read the tenant (TenantContext.requireTenant); take the approved template; select the audience; for each customer queue the message as a job (ConnectorSendPublisher.enqueue('whatsapp', payload) of LLD-EPIC-INT-02, written in the caller's transaction); record sent; count delivered and returned when receipts arrive (route TBD-Future)<br>`send`: The call to the tenant's own provider goes through ConnectorCallService.call and the platform OutsideCallClient.call: time limit, retries that stop after a stated number, circuit breaker; a slow or failing service times out and the failure is neutral (WhatsApp is available false in the first release) |
| Depends on | SummaryAudiencePolicy.select (ST-TEN03-007-BE-03); TemplateApprovalPolicy.assertApproved (ST-TEN03-007-BE-04); ConnectorSendPublisher.enqueue (owner epic or framework; use the stand-in port until it exists); SummaryMessageLogRepository.record (ST-TEN03-007-BE-02); ConnectorCallService.call (owner epic or framework; use the stand-in port until it exists); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-TEN03-007-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/summary-message.service.ts` |
| OWASP | A10 · AC-SEC-TEN03-X-03 · Later phase. When the outside messaging service fails or is slow the call times out and retries stop after a stated number |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-007-S03). The security test TC-TEN03-007-S03 of AC-SEC-TEN03-X-03 passes, and `@owasp A10 AC-SEC-TEN03-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-007-BE-01 | AC-US-TEN03-007-01, AC-US-TEN03-007-02, AC-US-TEN03-007-03 | TC-TEN03-007-E01, TC-TEN03-007-P01, TC-TEN03-007-E02, TC-TEN03-007-P02, TC-TEN03-007-E03, TC-TEN03-007-P03 | `backend/migrations/YYYYMMDDHHmm_create_summary_message_log.ts` | section 6, slice 7 |
| ST-TEN03-007-BE-02 | - | - | `backend/libs/reports/src/repositories/summary-message-log/` | section 6, slice 7 |
| ST-TEN03-007-BE-03 | AC-US-TEN03-007-04 | TC-TEN03-007-S01 | `backend/libs/reports/src/policies/summary-audience.policy.ts` | section 6, slice 7 |
| ST-TEN03-007-BE-04 | AC-US-TEN03-007-05 | TC-TEN03-007-S02 | `backend/libs/reports/src/policies/template-approval.policy.ts` | section 6, slice 7 |
| ST-TEN03-007-BE-05 | - | - | `backend/libs/reports/src/ports/template-approval.port.ts` | section 6, slice 7 |
| ST-TEN03-007-BE-06 | - | - | `backend/libs/reports/src/ports/in-memory-template-approval.fakes.ts` | section 6, slice 7 |
| ST-TEN03-007-BE-07 | AC-US-TEN03-007-06 | TC-TEN03-007-S03 | `backend/libs/reports/src/services/summary-message.service.ts` | section 6, slice 7 |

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
| TBD-TEN03-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
