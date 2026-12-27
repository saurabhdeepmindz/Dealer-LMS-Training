# Sub-tasks · US-CNT04-004 Platform keeps the questions shown first in the avatar window (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-004 Platform keeps the questions shown first in the avatar window (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 3 (2 security) |
| Contracts | API-CNT-29 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-004-01 | AC-CNT04-48-16 | Given the Shown first list, when the Content Owner sets the order (API-CNT-29), then only published videos linked to an approved answer are accepted, the order is saved, and at most 8 are allowed; a ninth is refused with a message. | TC-CNT04-004-J01 | TC-CNT04-004-P01 | ST-CNT04-004-BE-03, ST-CNT04-004-BE-04 |
| AC-US-CNT04-004-02 | AC-SEC-CNT04-48-02 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-004-S01 (security) | - | ST-CNT04-004-BE-01, ST-CNT04-004-BE-04, ST-CNT04-004-BE-06 |
| AC-US-CNT04-004-03 | AC-SEC-CNT04-48-11 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-004-S02 (security) | - | ST-CNT04-004-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-29 | TC-CNT04-004-C29 | ST-CNT04-004-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT04-004-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT04-004-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT04-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT04-004-BE-04, ST-CNT04-004-BE-05 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT04-004-BE-06 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT04-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoRepository | ST-CNT04-001-BE-02 | ST-CNT04-004-BE-03 |

## 4. Work order (test first)

Start with card ST-CNT04-004-BE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-004-BE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-004-BE-06 | TC-CNT04-004-S01 | CreateShownFirstMigration: up, down |
| 2 | ST-CNT04-004-BE-01 | TC-CNT04-004-S01 | ShownFirstModel: tableName |
| 3 | ST-CNT04-004-BE-02 | supporting unit test | ShownFirstRepository: listFor, replaceAll, dropVideo |
| 4 | ST-CNT04-004-BE-03 | TC-CNT04-004-J01, TC-CNT04-004-S02 | ShownFirstService: read, replace, dropVideo |
| 5 | ST-CNT04-004-BE-05 | supporting unit test | ShownFirstDto: (videoIds, at most 8) |
| 6 | ST-CNT04-004-BE-04 | TC-CNT04-004-P01, TC-CNT04-004-S01, TC-CNT04-004-C29 | ShownFirstController: replace |

## 5. The sub-tasks

### ST-CNT04-004-BE-01 ShownFirstModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/shown-first.model.ts` (new). Test file: `backend/libs/content/src/models/shown-first.model.spec.ts`. |
| Classes and methods | ShownFirstModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT04-004-S01. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/models/shown-first.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-004-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-004-BE-02 ShownFirstRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/shown-first/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/shown-first/{contract,database,index}.spec.ts`. |
| Classes and methods | ShownFirstRepository: listFor, replaceAll, dropVideo |
| What to do | `listFor`:<br>1. Query table shown_first through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_video_id, position<br>`replaceAll`:<br>1. Query table shown_first through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_video_id, position<br>`dropVideo`:<br>1. Query table shown_first through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_video_id, position |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT04-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/repositories/shown-first/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-004-BE-03 ShownFirstService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/shown-first.service.ts` (new). Test file: `backend/libs/content/src/services/shown-first.service.spec.ts`. |
| Classes and methods | ShownFirstService: read, replace, dropVideo |
| What to do | `read`: ShownFirstRepository.listFor with the tenant condition, in position order.<br>`replace`:<br>1. AnswerVideoRepository.findPublished for each id: published, linked, of the tenant (else refuse).<br>2. Count is 8 or less.<br>3. In one TransactionHelper.run: ShownFirstRepository.replaceAll (the list is replaced as a whole) and AuditWriter.record with the old and new list (old and new state).<br>`dropVideo`: ShownFirstRepository.dropVideo in the caller's transaction; positions are closed up (suggested). |
| Depends on | AnswerVideoRepository.findPublished (ST-CNT04-001-BE-02); ShownFirstRepository.replaceAll (ST-CNT04-004-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CNT04-004-J01, TC-CNT04-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/shown-first.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT04-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-004-J01, TC-CNT04-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-004-BE-04 ShownFirstController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/shown-first.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/shown-first.controller.spec.ts`. |
| Classes and methods | ShownFirstController: replace |
| What to do | `replace`:<br>1. Role check (role check).<br>2. StrictValidationPipe: at most 8 ids, no repeat.<br>3. ShownFirstService.replace.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ShownFirstService.replace (ST-CNT04-004-BE-03); ShownFirstDto (ST-CNT04-004-BE-05) |
| Test first | Cases TC-CNT04-004-C29, TC-CNT04-004-P01, TC-CNT04-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/shown-first.controller.ts` |
| OWASP | A01, A09 · AC-SEC-CNT04-48-02; AC-SEC-CNT04-48-11 · Also proved here, built in another card: AC-SEC-CNT04-48-02 A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged (built in ST-CNT04-002-BE-08, Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)); AC-SEC-CNT04-48-11 Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state (built in ST-CNT04-002-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01) with AnswerChangeSummary.between (LLD-EPIC-CNT-03)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-004-C29, TC-CNT04-004-P01, TC-CNT04-004-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-004-BE-05 ShownFirstDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/content/shown-first.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/shown-first.dto.spec.ts`. |
| Classes and methods | ShownFirstDto: (videoIds, at most 8) |
| What to do | 1. LLD says: (videoIds, at most 8)<br>2. The fields of API-CNT-29 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field videoIds : array of up to 8 video ids, in the order shown : required yes : One list for all languages (open point P-4); only published videos linked to an approved answer<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT04-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/shown-first.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-004-BE-06 CreateShownFirstMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_shown_first.ts` (new). |
| Classes and methods | CreateShownFirstMigration: up, down |
| What to do | `up`: Create table shown_first_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop shown_first_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT04-004-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_shown_first.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-004-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-004-BE-01 | AC-US-CNT04-004-02 | TC-CNT04-004-S01 | `backend/libs/content/src/models/shown-first.model.ts` | section 6, slice 4 |
| ST-CNT04-004-BE-02 | - | - | `backend/libs/content/src/repositories/shown-first/{contract,database,index}.ts` | section 6, slice 4 |
| ST-CNT04-004-BE-03 | AC-US-CNT04-004-01, AC-US-CNT04-004-03 | TC-CNT04-004-J01, TC-CNT04-004-S02 | `backend/libs/content/src/services/shown-first.service.ts` | section 6, slice 4 |
| ST-CNT04-004-BE-04 | AC-US-CNT04-004-01, AC-US-CNT04-004-02 | TC-CNT04-004-P01, TC-CNT04-004-S01, TC-CNT04-004-C29 | `backend/apps/admin-api/src/controllers/content/shown-first.controller.ts` | section 6, slice 4 |
| ST-CNT04-004-BE-05 | - | - | `backend/apps/admin-api/src/dtos/content/shown-first.dto.ts` | section 6, slice 4 |
| ST-CNT04-004-BE-06 | AC-US-CNT04-004-02 | TC-CNT04-004-S01 | `backend/migrations/YYYYMMDDHHmm_create_shown_first.ts` | section 6, slice 4 |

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
| P-4 | Ports defined in higher libraries (AnswerVideoSourcePort, ApprovedQuestionSourcePort of EPIC-CUS-04) are said to be implemented by content | {blue}Content gives AnswerVideoReader and ShownFirstService.read; the adapters sit in libs/assistant (B3). The CUS-04 owner confirms{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
