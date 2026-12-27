# Sub-tasks · US-CUS05-009 Content owner and safety team audit the answers before launch

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-009 Content owner and safety team audit the answers before launch |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-009-01 | AC-CUS-05-X-11 | Given the answer audit before launch, when answers are sampled, including fallback answers, then at least 98 percent are correct and none is unsafe; the sample and the result are kept. | - | TC-CUS05-009-P01 | ST-CUS05-009-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS05-009-BE-02, ST-CUS05-009-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS05-009-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS05-009-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerLogRepository | ST-CUS05-007-BE-03 | ST-CUS05-009-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS05-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-009-BE-01 | TC-CUS05-009-E01, TC-CUS05-009-P01 | CreateAnswerAuditMigration: up, down |
| 2 | ST-CUS05-009-BE-02 | supporting unit test | AnswerAuditModel: (model, extends BaseModel) |
| 3 | ST-CUS05-009-BE-05 | supporting unit test | AuditNotPassedException: toBody |
| 4 | ST-CUS05-009-BE-03 | supporting unit test | AnswerAuditRepository: insert, find |
| 5 | ST-CUS05-009-BE-04 | supporting unit test | AnswerAuditSample: draw, mark, close |
| 6 | ST-CUS05-009-BE-06 | supporting unit test | AnswerAuditCommand: run |
| 7 | ST-CUS05-009-IN-01 | supporting unit test | AnswerAuditSheet: record |

## 5. The sub-tasks

### ST-CUS05-009-BE-01 CreateAnswerAuditMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_answer_audit.ts` (new). |
| Classes and methods | CreateAnswerAuditMigration: up, down |
| What to do | `up`: Create table answer_audit_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop answer_audit_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS05-009-E01, TC-CUS05-009-P01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_answer_audit.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-009-E01, TC-CUS05-009-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-BE-02 AnswerAuditModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/models/answer-audit.model.ts` (new). Test file: `backend/libs/assistant/src/models/answer-audit.model.spec.ts`. |
| Classes and methods | AnswerAuditModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/models/answer-audit.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-BE-03 AnswerAuditRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/repositories/answer-audit/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assistant/src/repositories/answer-audit/contract.spec.ts`. |
| Classes and methods | AnswerAuditRepository: insert, find |
| What to do | `insert`:<br>1. Insert the row(s) for table answer_audit; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, sample (answer ids), marks, correct_share, unsafe_count, signer, signed_on, result<br>`find`:<br>1. Read table answer_audit by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, sample (answer ids), marks, correct_share, unsafe_count, signer, signed_on, result |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/repositories/answer-audit/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-BE-04 AnswerAuditSample

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/answer-audit-sample.service.ts` (new). Test file: `backend/libs/assistant/src/services/answer-audit-sample.service.spec.ts`. |
| Classes and methods | AnswerAuditSample: draw, mark, close |
| What to do | `draw`: AnswerLogRepository.sample of at least the agreed number of answers (100, tenant confirms, P-8 of the stories), masked.<br>`mark`: record each answer as correct, wrong or unsafe.<br>`close`: compute the share of correct answers and the number of unsafe ones, keep the sample, the result, the signer and the date; the stored result is never changed; a failed audit raises AuditNotPassedException and the launch waits. The run is repeated when the content or the fallback changes materially. |
| Depends on | AnswerLogRepository.sample (ST-CUS05-007-BE-03); AnswerAuditRepository.insert (ST-CUS05-009-BE-03); AuditNotPassedException (ST-CUS05-009-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/answer-audit-sample.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-BE-05 AuditNotPassedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/audit-not-passed.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/audit-not-passed.exception.spec.ts`. |
| Classes and methods | AuditNotPassedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/audit-not-passed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-BE-06 AnswerAuditCommand

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/control-panel/src/commands/answer-audit.command.ts` (new). Test file: `backend/apps/control-panel/src/commands/answer-audit.command.spec.ts`. |
| Classes and methods | AnswerAuditCommand: run |
| What to do | `run`:<br>1. Call AnswerAuditSample.draw for the agreed number of answers, wait for the marks, then AnswerAuditSample.close; print the share of correct answers and the number of unsafe ones only.<br>2. A failed audit prints that the launch waits (AuditNotPassedException); no question text is printed. |
| Depends on | AnswerAuditSample.draw (ST-CUS05-009-BE-04); AuditNotPassedException (ST-CUS05-009-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/apps/control-panel/src/commands/answer-audit.command.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-009-IN-01 AnswerAuditSheet

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `docs/foundation/answer-audit-sheet.md` (new). |
| Classes and methods | AnswerAuditSheet: record |
| What to do | 1. One row for each answer in the sample (answer id, correct, wrong or unsafe), then the share of correct answers, the number of unsafe ones, the signer and the date.<br>2. Kept after the run and never changed; a new run makes a new sheet. |
| Depends on | none (can start at once) |
| Test first | Review: the reviewer signs the document once; no test code. No case id of its own: it carries US-CUS05-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/docs/foundation/answer-audit-sheet.md` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-009-BE-01 | AC-US-CUS05-009-01 | TC-CUS05-009-E01, TC-CUS05-009-P01 | `backend/migrations/YYYYMMDDHHmm_create_answer_audit.ts` | section 6, slice 9 |
| ST-CUS05-009-BE-02 | - | - | `backend/libs/assistant/src/models/answer-audit.model.ts` | section 6, slice 9 |
| ST-CUS05-009-BE-03 | - | - | `backend/libs/assistant/src/repositories/answer-audit/contract.ts` | section 6, slice 9 |
| ST-CUS05-009-BE-04 | - | - | `backend/libs/assistant/src/services/answer-audit-sample.service.ts` | section 6, slice 9 |
| ST-CUS05-009-BE-05 | - | - | `backend/libs/assistant/src/errors/audit-not-passed.exception.ts` | section 6, slice 9 |
| ST-CUS05-009-BE-06 | - | - | `backend/apps/control-panel/src/commands/answer-audit.command.ts` | section 6, slice 9 |
| ST-CUS05-009-IN-01 | - | - | `docs/foundation/answer-audit-sheet.md` | section 6, slice 9 |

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
| P-10 | AnswerAuditSample as a command in apps/control-panel | {blue}Accept; no screen is planned for it{/blue} | open |
| TBD-CUS05-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
