# Sub-tasks · US-INT01-012 Tenant Administrator reads the log of the event messages sent (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-012 Tenant Administrator reads the log of the event messages sent (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 5 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-012-01 | AC-INT01-X-40 | Given a Tenant Administrator, when they open the event log, then they see for each message the event, the address, the time, the state (sent, failed, retried), the number of tries and the answer code of the receiver; they can filter by state and by time. | TC-INT01-012-J01 | TC-INT01-012-P01 | ST-INT01-012-BE-01, ST-INT01-012-BE-04 |
| AC-US-INT01-012-02 | AC-INT01-X-41 | Given the event log, when it is read by tenant A, then only messages of tenant A are shown; the body of the message is not shown with personal data beyond what the event carries. | TC-INT01-012-J02 | TC-INT01-012-P02 | ST-INT01-012-BE-01, ST-INT01-012-BE-04 |
| AC-US-INT01-012-03 | AC-INT01-X-42 | Given no message has been sent, when the log is read, then it is empty and says so; given a failed message, when it is read, then it shows the last error text without secret values. | TC-INT01-012-J03 | TC-INT01-012-P03 | ST-INT01-012-BE-01, ST-INT01-012-BE-04 |
| AC-US-INT01-012-04 | AC-SEC-INT01-X-09 | Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | TC-INT01-012-S01 (security) | - | ST-INT01-012-BE-01 |
| AC-US-INT01-012-05 | AC-SEC-INT01-X-22 | Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | TC-INT01-012-S02 (security) | - | ST-INT01-012-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT01-C09 | TC-INT01-012-C09 | ST-INT01-012-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-INT01-012-BE-05 |
| SafeHeaderValue | ST-PLT01-002-BE-03 | ST-INT01-012-BE-05 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-INT01-012-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WebhookMessageRepository | ST-INT01-011-BE-08 | ST-INT01-012-BE-04 |

## 4. Work order (test first)

Start with card ST-INT01-012-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-012-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-012-BE-03 | supporting unit test | WebhookLogFields: names |
| 2 | ST-INT01-012-BE-04 | TC-INT01-012-J01, TC-INT01-012-J02, TC-INT01-012-J03 | WebhookLog: list |
| 3 | ST-INT01-012-BE-05 | TC-INT01-012-S02 | SafeErrorText: clean |
| 4 | ST-INT01-012-BE-02 | supporting unit test | WebhookLogQueryDto: schema |
| 5 | ST-INT01-012-BE-01 | TC-INT01-012-P01, TC-INT01-012-P02, TC-INT01-012-P03, TC-INT01-012-S01, TC-INT01-012-C09 | WebhookLogController: list |

## 5. The sub-tasks

### ST-INT01-012-BE-01 WebhookLogController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/integrations/webhook-log.controller.ts` (RouteGuard, RequirePermission). Test file: `apps/admin-api/src/controllers/integrations/webhook-log.controller.spec.ts`. |
| Classes and methods | WebhookLogController: list |
| What to do | `list`:<br>1. Route needs integrations.webhooks.read; only the Tenant Administrator passes.<br>2. Validate the query with WebhookLogQueryDto; call WebhookLog.list for the tenant of the session.<br>3. Return one page, or an empty list with a note 'no message sent yet'.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | WebhookLogQueryDto (ST-INT01-012-BE-02); WebhookLog.list (ST-INT01-012-BE-04) |
| Test first | Cases TC-INT01-012-C09, TC-INT01-012-P01, TC-INT01-012-P02, TC-INT01-012-P03, TC-INT01-012-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/webhook-log.controller.ts` |
| OWASP | A03 · AC-SEC-INT01-X-09 · A sort or filter name not on the list is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-012-C09, TC-INT01-012-P01, TC-INT01-012-P02, TC-INT01-012-P03, TC-INT01-012-S01). The security test TC-INT01-012-S01 of AC-SEC-INT01-X-09 passes, and `@owasp A03 AC-SEC-INT01-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-012-BE-02 WebhookLogQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/integrations/webhook-log-query.dto.ts` (StrictValidationPipe, SortFilterWhitelist). Test file: `apps/admin-api/src/dtos/integrations/webhook-log-query.dto.spec.ts`. |
| Classes and methods | WebhookLogQueryDto: schema |
| What to do | `schema`:<br>1. state: sent, failed or retried; from and to: dates, to not before from; sort: names from WebhookLogFields only.<br>2. page and pageSize: whole numbers, pageSize at most 100 (suggested). |
| Depends on | WebhookLogFields (ST-INT01-012-BE-03) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT01-012. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/webhook-log-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-012-BE-03 WebhookLogFields

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/webhook-log-fields.constant.ts` (SortFilterWhitelist). Test file: `libs/integrations/src/constants/webhook-log-fields.constant.spec.ts`. |
| Classes and methods | WebhookLogFields: names |
| What to do | 1. Sort names: createdAt, state, tries; filter names: state, from, to, subscriptionId (suggested list).<br>2. Used by SortFilterWhitelist. |
| Depends on | SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-012. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/webhook-log-fields.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-012-BE-04 WebhookLog

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/webhook-log.service.ts` (BaseModel, TenantContext). Test file: `libs/integrations/src/services/webhook-log.service.spec.ts`. |
| Classes and methods | WebhookLog: list |
| What to do | `list`:<br>1. Check the filters (state, from, to) and the sort name against WebhookLogFields; refuse others with the standard 422.<br>2. Read the tenant's messages page by page (tenant filter).<br>3. Return an empty list with a clear note when nothing was sent.<br>4. For a failed message the last error text passes SafeErrorText.clean: no secret or personal value remains. |
| Depends on | WebhookLogFields.names (ST-INT01-012-BE-03); WebhookMessageRepository.listForTenant (ST-INT01-011-BE-08); SafeErrorText.clean (ST-INT01-012-BE-05) |
| Test first | Cases TC-INT01-012-J01, TC-INT01-012-J02, TC-INT01-012-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-log.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-012-J01, TC-INT01-012-J02, TC-INT01-012-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-012-BE-05 SafeErrorText

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/safe-error-text.service.ts` (LogMasker, SafeHeaderValue). Test file: `libs/integrations/src/services/safe-error-text.service.spec.ts`. |
| Classes and methods | SafeErrorText: clean |
| What to do | **Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A09; do not rebuild it.<br>`clean`:<br>1. LogMasker.mask removes any key, secret or personal pattern.<br>2. Cut to a short length and remove line breaks (SafeHeaderValue.clean).<br>3. The body of a message is not shown beyond what the event carries. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03) |
| Test first | Cases TC-INT01-012-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/safe-error-text.service.ts` |
| OWASP | A09 · AC-SEC-INT01-X-22 · No key, secret or personal value in the logs or the event log |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-012-S02). The security test TC-INT01-012-S02 of AC-SEC-INT01-X-22 passes, and `@owasp A09 AC-SEC-INT01-X-22` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-012-BE-01 | AC-US-INT01-012-01, AC-US-INT01-012-02, AC-US-INT01-012-03, AC-US-INT01-012-04 | TC-INT01-012-P01, TC-INT01-012-P02, TC-INT01-012-P03, TC-INT01-012-S01, TC-INT01-012-C09 | `apps/admin-api/src/controllers/integrations/webhook-log.controller.ts` | section 6, slice 12 |
| ST-INT01-012-BE-02 | - | - | `apps/admin-api/src/dtos/integrations/webhook-log-query.dto.ts` | section 6, slice 12 |
| ST-INT01-012-BE-03 | - | - | `libs/integrations/src/constants/webhook-log-fields.constant.ts` | section 6, slice 12 |
| ST-INT01-012-BE-04 | AC-US-INT01-012-01, AC-US-INT01-012-02, AC-US-INT01-012-03 | TC-INT01-012-J01, TC-INT01-012-J02, TC-INT01-012-J03 | `libs/integrations/src/services/webhook-log.service.ts` | section 6, slice 12 |
| ST-INT01-012-BE-05 | AC-US-INT01-012-05 | TC-INT01-012-S02 | `libs/integrations/src/services/safe-error-text.service.ts` | section 6, slice 12 |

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
| TBD-INT01-C09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
