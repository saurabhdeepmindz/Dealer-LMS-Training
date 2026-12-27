# Sub-tasks · US-CUS05-007 Platform logs every answer with its source for audit

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-007 Platform logs every answer with its source for audit |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 5 (4 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-007-01 | AC-CUS-05-X-12 | Given any answer is given, when it is shown, then the answer log holds the question, the version of the approved answer or the model used, and the time. | TC-CUS05-007-J01 | TC-CUS05-007-P01 | ST-CUS05-007-BE-01 |
| AC-US-CUS05-007-02 | AC-SEC-CUS-05-X-02 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-007-S01 (security) | - | ST-CUS05-007-BE-01 |
| AC-US-CUS05-007-03 | AC-SEC-CUS-05-X-05 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-007-S02 (security) | - | ST-CUS05-007-BE-01 |
| AC-US-CUS05-007-04 | AC-SEC-CUS-05-X-09 | Given the same question sent twice, when the second arrives, then it has no second effect: one answer log entry and one count increase. | TC-CUS05-007-S03 (security) | - | ST-CUS05-007-BE-01, ST-CUS05-007-BE-03, ST-CUS05-007-BE-04 |
| AC-US-CUS05-007-05 | AC-SEC-CUS-05-X-14 | Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | TC-CUS05-007-S04 (security) | - | ST-CUS05-007-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS05-007-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS05-007-BE-02, ST-CUS05-007-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS05-007-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS05-007-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| FreeTextMasker | ST-CUS05-006-BE-04 | ST-CUS05-007-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS05-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-007-BE-01 | TC-CUS05-007-J01, TC-CUS05-007-P01, TC-CUS05-007-S01, TC-CUS05-007-S02, TC-CUS05-007-S03 | CreateAnswerLogMigration: up, down |
| 2 | ST-CUS05-007-BE-02 | supporting unit test | AnswerLogModel: (model, extends BaseModel) |
| 3 | ST-CUS05-007-BE-05 | supporting unit test | AnswerLogWriteException: toBody |
| 4 | ST-CUS05-007-BE-03 | TC-CUS05-007-S03 | AnswerLogRepository: insert, findByKey, sample, markUnsafe |
| 5 | ST-CUS05-007-BE-04 | TC-CUS05-007-S03, TC-CUS05-007-S04 | AssistantAnswerLog: append |

## 5. The sub-tasks

### ST-CUS05-007-BE-01 CreateAnswerLogMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_answer_log.ts` (new). |
| Classes and methods | CreateAnswerLogMigration: up, down |
| What to do | `up`: Create table answer_log_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop answer_log_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS05-007-J01, TC-CUS05-007-P01, TC-CUS05-007-S01, TC-CUS05-007-S02, TC-CUS05-007-S03. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_answer_log.ts` |
| OWASP | A01, A02 · AC-SEC-CUS-05-X-02; AC-SEC-CUS-05-X-05 · A signed-in user of one tenant - when they change an id to another tenant's question record or answer : it is not returned; unanswered questions and the answer log are visible only inside the tenant.; A speech clip, a typed question or a stored record - when it is read from storage or from a log line : no voice recording, name or mobile number is present and sensitive fields are masked. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-007-J01, TC-CUS05-007-P01, TC-CUS05-007-S01, TC-CUS05-007-S02, TC-CUS05-007-S03). The security test TC-CUS05-007-S01 of AC-SEC-CUS-05-X-02 passes, and `@owasp A01 AC-SEC-CUS-05-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-007-S02 of AC-SEC-CUS-05-X-05 passes, and `@owasp A02 AC-SEC-CUS-05-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-007-BE-02 AnswerLogModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/models/answer-log.model.ts` (new). Test file: `backend/libs/assistant/src/models/answer-log.model.spec.ts`. |
| Classes and methods | AnswerLogModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS05-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/models/answer-log.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-007-BE-03 AnswerLogRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/repositories/answer-log/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assistant/src/repositories/answer-log/contract.spec.ts`. |
| Classes and methods | AnswerLogRepository: insert, findByKey, sample, markUnsafe |
| What to do | `insert`:<br>1. Insert the row(s) for table answer_log; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at<br>`findByKey`:<br>1. Read table answer_log by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at<br>`sample`:<br>1. Query table answer_log through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at<br>`markUnsafe`:<br>1. Change table answer_log with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CUS05-007-S03. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/repositories/answer-log/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-007-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-007-BE-04 AssistantAnswerLog

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/assistant-answer-log.service.ts` (new). Test file: `backend/libs/assistant/src/services/assistant-answer-log.service.spec.ts`. |
| Classes and methods | AssistantAnswerLog: append |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`append`:<br>1. FreeTextMasker.mask on the question (control: no name, number or recording in the entry).<br>2. AnswerLogRepository.findByKey with the idempotency key: when seen, return the first entry (control: one entry and one count for the same question sent twice).<br>3. AnswerLogRepository.insert with the answer kind and the version of the approved answer or the model reference (insert only: the application user has no update or delete right).<br>4. AuditWriter.record who, what, when, result (control, also for a fallback review in slice 8).<br>5. A write error throws AnswerLogWriteException and the answer is not shown as logged. |
| Depends on | FreeTextMasker.mask (ST-CUS05-006-BE-04); AnswerLogRepository.findByKey (ST-CUS05-007-BE-03); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AnswerLogWriteException (ST-CUS05-007-BE-05) |
| Test first | Cases TC-CUS05-007-S03, TC-CUS05-007-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/assistant-answer-log.service.ts` |
| OWASP | A04, A09 · AC-SEC-CUS-05-X-09; AC-SEC-CUS-05-X-14 · The same question sent twice - when the second arrives : it has no second effect: one answer log entry and one count increase.; An answer, a fallback review or a setting change (switch, limit, label) - when it happens : an entry with who, what, when and result is written to the audit log. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-007-S03, TC-CUS05-007-S04). The security test TC-CUS05-007-S03 of AC-SEC-CUS-05-X-09 passes, and `@owasp A04 AC-SEC-CUS-05-X-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-007-S04 of AC-SEC-CUS-05-X-14 passes, and `@owasp A09 AC-SEC-CUS-05-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-007-BE-05 AnswerLogWriteException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/answer-log-write.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/answer-log-write.exception.spec.ts`. |
| Classes and methods | AnswerLogWriteException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/answer-log-write.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-007-BE-01 | AC-US-CUS05-007-01, AC-US-CUS05-007-02, AC-US-CUS05-007-03, AC-US-CUS05-007-04 | TC-CUS05-007-J01, TC-CUS05-007-P01, TC-CUS05-007-S01, TC-CUS05-007-S02, TC-CUS05-007-S03 | `backend/migrations/YYYYMMDDHHmm_create_answer_log.ts` | section 6, slice 7 |
| ST-CUS05-007-BE-02 | - | - | `backend/libs/assistant/src/models/answer-log.model.ts` | section 6, slice 7 |
| ST-CUS05-007-BE-03 | AC-US-CUS05-007-04 | TC-CUS05-007-S03 | `backend/libs/assistant/src/repositories/answer-log/contract.ts` | section 6, slice 7 |
| ST-CUS05-007-BE-04 | AC-US-CUS05-007-04, AC-US-CUS05-007-05 | TC-CUS05-007-S03, TC-CUS05-007-S04 | `backend/libs/assistant/src/services/assistant-answer-log.service.ts` | section 6, slice 7 |
| ST-CUS05-007-BE-05 | - | - | `backend/libs/assistant/src/errors/answer-log-write.exception.ts` | section 6, slice 7 |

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
| P-1 | EPIC-CUS-04 stories 007, 015, 016 name UnansweredQuestionRecorder, AssistantAnswerLog, ChatGatewayAdapter and the speech adapter as this epic's stories 003 to 007 do | {blue}This LLD owns the four classes; the LLD of EPIC-CUS-04 already cites them and writes QuestionIntakeService, SpeechIntakeService, AnswerRecordingService, SpeechCallRunner. The owner confirms{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
