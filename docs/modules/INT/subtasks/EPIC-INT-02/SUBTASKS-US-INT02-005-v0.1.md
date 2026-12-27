# Sub-tasks · US-INT02-005 Tenant Administrator tests a connection without exposing a secret

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-005 Tenant Administrator tests a connection without exposing a secret |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 9 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-005-01 | AC-INT02-X-19 | Given a Tenant Administrator presses Test for a kind with valid saved settings, when the check runs, then the platform calls the provider through the connector and returns pass, and the result is recorded with who tested and when (no operation in the contract: P-1). | TC-INT02-005-J01 | TC-INT02-005-P01 | ST-INT02-005-BE-01, ST-INT02-005-BE-03 |
| AC-US-INT02-005-02 | AC-INT02-X-20 | Given Test is run with wrong or expired credentials, or the provider does not answer in time, when the check ends, then the result is fail with a safe reason (for example 'login refused' or 'no answer'), the settings stay as they were and no secret is shown. | TC-INT02-005-J02 | TC-INT02-005-P02 | ST-INT02-005-BE-01, ST-INT02-005-BE-03 |
| {blue}AC-US-INT02-005-03{/blue} | AC-INT02-X-21 | {blue}Given Test is pressed again and again, when the number of tests passes the limit, then further tests are limited with the standard error so that the provider is not flooded; the limit is 5 tests a minute for each tenant and kind.{/blue} | TC-INT02-005-J03 | TC-INT02-005-P03 | ST-INT02-005-BE-01, ST-INT02-005-BE-03 |
| AC-US-INT02-005-04 | AC-INT02-X-22 | Given the Test of a text message connector, when it runs, then it does not send a real one-time code to a customer; what it sends instead is stated before it is built (P-5). | TC-INT02-005-J04 | TC-INT02-005-P04 | ST-INT02-005-BE-01, ST-INT02-005-BE-03 |
| AC-US-INT02-005-05 | AC-SEC-INT02-X-01 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-005-S01 (security) | - | ST-INT02-005-BE-01 |
| AC-US-INT02-005-06 | AC-SEC-INT02-X-16 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-005-S02 (security) | - | ST-INT02-005-BE-01 |
| AC-US-INT02-005-07 | AC-SEC-INT02-X-17 | Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-INT02-005-S03 (security) | - | ST-INT02-005-BE-01 |
| AC-US-INT02-005-08 | AC-SEC-INT02-X-18 | Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | TC-INT02-005-S04 (security) | - | ST-INT02-005-IN-01 |
| AC-US-INT02-005-09 | AC-SEC-INT02-X-26 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-005-S05 (security) | - | ST-INT02-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C04 | TC-INT02-005-C04 | ST-INT02-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-INT02-005-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-INT02-005-BE-03 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-INT02-005-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT02-005-BE-01 |
| ThreatNoteTemplate | ST-PLT01-005-IN-01 | ST-INT02-005-IN-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectorFactory | ST-INT02-001-BE-06 | ST-INT02-005-BE-03 |
| TenantConnectorSettingsReader | ST-INT02-002-BE-05 | ST-INT02-005-BE-03 |
| IntegrationAuditRecorder | ST-INT02-003-BE-06 | ST-INT02-005-BE-03 |
| ConnectorSecretStore | ST-INT02-004-BE-03 | ST-INT02-005-BE-03 |

## 4. Work order (test first)

Start with card ST-INT02-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-005-BE-03 | TC-INT02-005-J01, TC-INT02-005-J02, TC-INT02-005-J03, TC-INT02-005-J04 | ConnectorTestService: run, mapOutcome |
| 2 | ST-INT02-005-BE-04 | supporting unit test | ConnectorTestLimit: hit |
| 3 | ST-INT02-005-BE-05 | supporting unit test | SafeReasons: forOutcome |
| 4 | ST-INT02-005-BE-02 | supporting unit test | TestConnectorDto: schema |
| 5 | ST-INT02-005-BE-01 | TC-INT02-005-P01, TC-INT02-005-P02, TC-INT02-005-P03, TC-INT02-005-P04, TC-INT02-005-S01, TC-INT02-005-S02, TC-INT02-005-S03, TC-INT02-005-S05, TC-INT02-005-C04 | ConnectorTestController: test |
| 6 | ST-INT02-005-IN-01 | TC-INT02-005-S04 | ConnectorImportThreatNote: write |

## 5. The sub-tasks

### ST-INT02-005-BE-01 ConnectorTestController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/connector-test.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor, RateLimitGuard). Test file: `apps/admin-api/src/controllers/integrations/connector-test.controller.spec.ts`. |
| Classes and methods | ConnectorTestController: test |
| What to do | `test`:<br>1. Refuse without the permission.<br>2. Idempotency-Key: a second press with the same key has no second effect (no second call to the provider).<br>3. ConnectorTestLimit.hit: more than the stated number of tests a minute per tenant is refused with the standard 429, so Test cannot be used to flood a provider.<br>4. Call ConnectorTestService.run.<br>5. Return pass or fail with the safe reason.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); ConnectorTestLimit.hit (ST-INT02-005-BE-04); ConnectorTestService.run (ST-INT02-005-BE-03); TestConnectorDto (ST-INT02-005-BE-02) |
| Test first | Cases TC-INT02-005-C04, TC-INT02-005-P01, TC-INT02-005-P02, TC-INT02-005-P03, TC-INT02-005-P04, TC-INT02-005-S01, TC-INT02-005-S02, TC-INT02-005-S03, TC-INT02-005-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/connector-test.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-INT02-X-01; AC-SEC-INT02-X-16; AC-SEC-INT02-X-17; AC-SEC-INT02-X-26 · Only the Tenant Administrator of the tenant may read or change connectors; refusal logged; A file, Test or save sent twice with the same key has no second effect; Size, row, page and rate limits refuse with the standard error; Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-005-C04, TC-INT02-005-P01, TC-INT02-005-P02, TC-INT02-005-P03, TC-INT02-005-P04, TC-INT02-005-S01, TC-INT02-005-S02, TC-INT02-005-S03, TC-INT02-005-S05). The security test TC-INT02-005-S01 of AC-SEC-INT02-X-01 passes, and `@owasp A01 AC-SEC-INT02-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-005-S02 of AC-SEC-INT02-X-16 passes, and `@owasp A04 AC-SEC-INT02-X-16` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-005-S03 of AC-SEC-INT02-X-17 passes, and `@owasp A04 AC-SEC-INT02-X-17` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-005-S05 of AC-SEC-INT02-X-26 passes, and `@owasp A09 AC-SEC-INT02-X-26` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-005-BE-02 TestConnectorDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/test-connector.dto.ts` (StrictValidationPipe). Test file: `apps/admin-api/src/dtos/integrations/test-connector.dto.spec.ts`. |
| Classes and methods | TestConnectorDto: schema |
| What to do | `schema`:<br>1. kind: one of the four stored words; no other field is needed because the saved settings are used.<br>2. Idempotency-Key header: 16 to 64 characters, required.<br>3. Unknown fields are refused. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT02-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/test-connector.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-005-BE-03 ConnectorTestService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/connector-test.service.ts` (OutsideCallClient, TransactionHelper). Test file: `libs/integrations/src/services/connector-test.service.spec.ts`. |
| Classes and methods | ConnectorTestService: run, mapOutcome |
| What to do | `run`:<br>1. Read the saved setting for the kind (reader); refuse when none.<br>2. ConnectorFactory.forTenant(kind) returns the adapter; the secret is read only inside the adapter (ConnectorSecretStore.read).<br>3. adapter.check() is called through OutsideCallClient.call with the time limit of the platform.<br>4. mapOutcome turns any outcome into pass or fail and a reason from SafeReasons (never the provider text).<br>5. Save the last result on the setting; IntegrationAuditRecorder.record (who, tenant, result, no secret).<br>`mapOutcome`:<br>1. Take the outcome of the provider check: ok, login refused, no answer in time, other error.<br>2. Map it to pass or fail with a reason from SafeReasons.forOutcome; never pass on the provider's own text. |
| Depends on | TenantConnectorSettingsReader.readOne (ST-INT02-002-BE-05); ConnectorFactory.forTenant (ST-INT02-001-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); ConnectorSecretStore.read (ST-INT02-004-BE-03); SafeReasons (ST-INT02-005-BE-05) |
| Test first | Cases TC-INT02-005-J01, TC-INT02-005-J02, TC-INT02-005-J03, TC-INT02-005-J04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-test.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-005-J01, TC-INT02-005-J02, TC-INT02-005-J03, TC-INT02-005-J04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-005-BE-04 ConnectorTestLimit

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/services/connector-test-limit.service.ts` (RateLimiter). Test file: `libs/integrations/src/services/connector-test-limit.service.spec.ts`. |
| Classes and methods | ConnectorTestLimit: hit |
| What to do | `hit`:<br>1. Build the counter key from tenant and kind; call RateLimiter.hit with 5 hits in 1 minute (limit from the story).<br>2. Over the limit throw TestLimitedException (429 standard error). |
| Depends on | RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-test-limit.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-005-BE-05 SafeReasons

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/safe-reasons.constant.ts` (-). Test file: `libs/integrations/src/constants/safe-reasons.constant.spec.ts`. |
| Classes and methods | SafeReasons: forOutcome |
| What to do | `forOutcome`:<br>1. Return a fixed phrase for each outcome: pass 'connection works', login refused 'login refused', timeout 'no answer', other 'could not connect'.<br>2. The phrase never includes the provider's text, an address or a value. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/constants/safe-reasons.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-005-IN-01 ConnectorImportThreatNote

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `docs/foundation/threat-notes/connector-and-import-flows.md` (ThreatNoteTemplate). |
| Classes and methods | ConnectorImportThreatNote: write |
| What to do | **Call ThreatNoteTemplate.copyFor** (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) for control A04; do not rebuild it.<br>Copy the platform template and fill three abuse cases: a file with hostile rows, a secret leaking, Test used to flood a provider; for each name the control and the class (slices 2, 3, 5, 8, 9). |
| Depends on | ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) |
| Test first | Cases TC-INT02-005-S04. Review: the reviewer signs the document once; no test code. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/docs/foundation/threat-notes/connector-and-import-flows.md` |
| OWASP | A04 · AC-SEC-INT02-X-18 · A short threat note exists with the abuse cases and their controls |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-005-S04). The security test TC-INT02-005-S04 of AC-SEC-INT02-X-18 passes, and `@owasp A04 AC-SEC-INT02-X-18` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-005-BE-01 | AC-US-INT02-005-01, AC-US-INT02-005-02, {blue}AC-US-INT02-005-03, AC-US-INT02-005-04, AC-US-INT02-005-05, AC-US-INT02-005-06, AC-US-INT02-005-07, AC-US-INT02-005-09 | TC-INT02-005-P01, TC-INT02-005-P02, TC-INT02-005-P03, TC-INT02-005-P04, TC-INT02-005-S01, TC-INT02-005-S02, TC-INT02-005-S03, TC-INT02-005-S05, TC-INT02-005-C04 | `apps/admin-api/src/controllers/integrations/connector-test.controller.ts` | section 6, slice 5 |
| ST-INT02-005-BE-02 | - | - | `apps/admin-api/src/dtos/integrations/test-connector.dto.ts` | section 6, slice 5 |
| ST-INT02-005-BE-03 | AC-US-INT02-005-01, AC-US-INT02-005-02, {blue}AC-US-INT02-005-03, AC-US-INT02-005-04 | TC-INT02-005-J01, TC-INT02-005-J02, TC-INT02-005-J03, TC-INT02-005-J04 | `libs/integrations/src/services/connector-test.service.ts` | section 6, slice 5 |
| ST-INT02-005-BE-04 | - | - | `libs/integrations/src/services/connector-test-limit.service.ts` | section 6, slice 5 |
| ST-INT02-005-BE-05 | - | - | `libs/integrations/src/constants/safe-reasons.constant.ts` | section 6, slice 5 |
| ST-INT02-005-IN-01 | AC-US-INT02-005-08 | TC-INT02-005-S04 | `docs/foundation/threat-notes/connector-and-import-flows.md` | section 6, slice 5 |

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
| TBD-INT02-C04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
