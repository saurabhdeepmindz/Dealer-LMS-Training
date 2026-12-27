# Sub-tasks · US-CUS05-006 Platform records a question with no approved answer, without personal details

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-006 Platform records a question with no approved answer, without personal details |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 6 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-03, TBD-CUS05-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-006-01 | AC-CUS-05-X-09 | Given a question has no approved answer, when the answer is given (or refused), then the platform stores one record with the question text, the dealer and the date and no personal details, and the content owner sees it with its count and the action Create approved answer (FR-046); the dealer console follows later (FR-040). | TC-CUS05-006-J01 | TC-CUS05-006-P01 | ST-CUS05-006-BE-01 |
| AC-US-CUS05-006-02 | AC-CUS-05-X-10 | Given the same question text is asked again, when the record is stored, then the count of that record increases and no second record is made. (How questions are grouped: open point P-5.) | TC-CUS05-006-J02 | TC-CUS05-006-P02 | ST-CUS05-006-BE-01 |
| AC-US-CUS05-006-03 | AC-SEC-CUS-05-X-01 | Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | TC-CUS05-006-S01 (security) | - | ST-CUS05-006-BE-01 |
| AC-US-CUS05-006-04 | AC-SEC-CUS-05-X-02 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-006-S02 (security) | - | ST-CUS05-006-BE-01, ST-CUS05-006-BE-03 |
| AC-US-CUS05-006-05 | AC-SEC-CUS-05-X-05 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-006-S03 (security) | - | ST-CUS05-006-BE-01, ST-CUS05-006-BE-04, ST-CUS05-006-BE-07 |
| AC-US-CUS05-006-06 | AC-SEC-CUS-05-X-08 | Given a question or label that contains hostile strings or markup, when it is stored, shown to the content owner or shown to the customer, then it is plain text and no query or script runs. | TC-CUS05-006-S04 (security) | - | ST-CUS05-006-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS05-006-BE-06 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS05-006-BE-02, ST-CUS05-006-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS05-006-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS05-006-BE-01, ST-CUS05-006-BE-03 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS05-006-BE-06 |

## 4. Work order (test first)

Start with card ST-CUS05-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-006-BE-01 | TC-CUS05-006-J01, TC-CUS05-006-P01, TC-CUS05-006-J02, TC-CUS05-006-P02, TC-CUS05-006-S01, TC-CUS05-006-S02, TC-CUS05-006-S03 | CreateUnansweredQuestionMigration: up, down |
| 2 | ST-CUS05-006-BE-02 | supporting unit test | UnansweredQuestionModel: (model, extends BaseModel) |
| 3 | ST-CUS05-006-BE-07 | TC-CUS05-006-S03 | MaskingFailedException: toBody |
| 4 | ST-CUS05-006-BE-03 | TC-CUS05-006-S02 | UnansweredQuestionRepository: findByNormalised, insert, increment, listPaged |
| 5 | ST-CUS05-006-BE-04 | TC-CUS05-006-S03 | FreeTextMasker: mask |
| 6 | ST-CUS05-006-BE-05 | supporting unit test | QuestionNormaliser: normalise |
| 7 | ST-CUS05-006-BE-06 | TC-CUS05-006-S04 | UnansweredQuestionRecorder: record |

## 5. The sub-tasks

### ST-CUS05-006-BE-01 CreateUnansweredQuestionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_unanswered_question.ts` (new). |
| Classes and methods | CreateUnansweredQuestionMigration: up, down |
| What to do | `up`: Create table unanswered_question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop unanswered_question_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS05-006-J01, TC-CUS05-006-J02, TC-CUS05-006-P01, TC-CUS05-006-P02, TC-CUS05-006-S01, TC-CUS05-006-S02, TC-CUS05-006-S03. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_unanswered_question.ts` |
| OWASP | A01, A02 · AC-SEC-CUS-05-X-01; AC-SEC-CUS-05-X-05 · A caller without a signed-in session - when they call an assistant operation or read unanswered questions : the server refuses with the standard error and writes a security-log entry.; A speech clip, a typed question or a stored record - when it is read from storage or from a log line : no voice recording, name or mobile number is present and sensitive fields are masked. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-006-J01, TC-CUS05-006-J02, TC-CUS05-006-P01, TC-CUS05-006-P02, TC-CUS05-006-S01, TC-CUS05-006-S02, TC-CUS05-006-S03). The security test TC-CUS05-006-S01 of AC-SEC-CUS-05-X-01 passes, and `@owasp A01 AC-SEC-CUS-05-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-006-S03 of AC-SEC-CUS-05-X-05 passes, and `@owasp A02 AC-SEC-CUS-05-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-02 UnansweredQuestionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/models/unanswered-question.model.ts` (new). Test file: `backend/libs/assistant/src/models/unanswered-question.model.spec.ts`. |
| Classes and methods | UnansweredQuestionModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS05-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/models/unanswered-question.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-03 UnansweredQuestionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/repositories/unanswered-question/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assistant/src/repositories/unanswered-question/contract.spec.ts`. |
| Classes and methods | UnansweredQuestionRepository: findByNormalised, insert, increment, listPaged |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call TenantContext** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>`findByNormalised`: Built from UnansweredQuestionModel through BaseModel.forTenant (control: only the tenant's own records; row-level policy by TenantPolicyBuilder.apply in the migration).<br>`insert`:<br>1. Insert the row(s) for table unanswered_question; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, normalised_text, text_masked, dealer_id, count, first_seen, last_seen, status<br>`increment`:<br>1. Query table unanswered_question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, normalised_text, text_masked, dealer_id, count, first_seen, last_seen, status<br>`listPaged`:<br>1. Query table unanswered_question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, normalised_text, text_masked, dealer_id, count, first_seen, last_seen, status |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UnansweredQuestionModel (ST-CUS05-006-BE-02); TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS05-006-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/repositories/unanswered-question/contract.ts` |
| OWASP | A01 · AC-SEC-CUS-05-X-02 · A signed-in user of one tenant - when they change an id to another tenant's question record or answer : it is not returned; unanswered questions and the answer log are visible only inside the tenant. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-006-S02). The security test TC-CUS05-006-S02 of AC-SEC-CUS-05-X-02 passes, and `@owasp A01 AC-SEC-CUS-05-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-04 FreeTextMasker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/common/src/services/free-text-masker.service.ts` (new). Test file: `backend/libs/common/src/services/free-text-masker.service.spec.ts`. |
| Classes and methods | FreeTextMasker: mask |
| What to do | `mask`:<br>1. Remove mobile numbers, other long digit runs and names found in the text; replace each with a fixed mark.<br>2. When masking cannot be done throw MaskingFailedException; the caller stores nothing.<br>3. Return the masked text; the original is never returned or logged. |
| Depends on | MaskingFailedException (ST-CUS05-006-BE-07) |
| Test first | Cases TC-CUS05-006-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/common/src/services/free-text-masker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-006-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-05 QuestionNormaliser

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/services/question-normaliser.service.ts` (new). Test file: `backend/libs/assistant/src/services/question-normaliser.service.spec.ts`. |
| Classes and methods | QuestionNormaliser: normalise |
| What to do | `normalise`:<br>1. Trim, lower-case and join the spaces; exact match after that ({blue}to confirm: TBD of the stories{/blue}).<br>2. Return the normalised text; it is used only to find the record, never shown. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/question-normaliser.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-06 UnansweredQuestionRecorder

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/unanswered-question-recorder.service.ts` (new). Test file: `backend/libs/assistant/src/services/unanswered-question-recorder.service.spec.ts`. |
| Classes and methods | UnansweredQuestionRecorder: record |
| What to do | **New control A03, built here:** A question or label that contains hostile strings or markup - when it is stored, shown to the content owner or shown to the customer : it is plain text and no query or script runs..<br>`record`:<br>1. Take the question text, dealer and date from the answered question; there is no customer id.<br>2. FreeTextMasker.mask removes numbers and names (control: when masking fails nothing is stored, MaskingFailedException).<br>3. QuestionNormaliser.normalise (trim and lower-case, exact match after that, to confirm).<br>4. In TransactionHelper.run: UnansweredQuestionRepository.findByNormalised for the tenant; add one to the count, or insert a record with count 1 (the text is kept as plain data and never interpreted; control).<br>5. AuditWriter.record. Nothing is returned to the customer. |
| Depends on | FreeTextMasker.mask (ST-CUS05-006-BE-04); QuestionNormaliser.normalise (ST-CUS05-006-BE-05); UnansweredQuestionRepository.findByNormalised (ST-CUS05-006-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); MaskingFailedException (ST-CUS05-006-BE-07) |
| Test first | Cases TC-CUS05-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/unanswered-question-recorder.service.ts` |
| OWASP | A03 · AC-SEC-CUS-05-X-08 · A question or label that contains hostile strings or markup - when it is stored, shown to the content owner or shown to the customer : it is plain text and no query or script runs. |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS05-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-006-S04). The security test TC-CUS05-006-S04 of AC-SEC-CUS-05-X-08 passes, and `@owasp A03 AC-SEC-CUS-05-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-006-BE-07 MaskingFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/masking-failed.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/masking-failed.exception.spec.ts`. |
| Classes and methods | MaskingFailedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-006-S03. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/masking-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-006-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-006-BE-01 | AC-US-CUS05-006-01, AC-US-CUS05-006-02, AC-US-CUS05-006-03, AC-US-CUS05-006-04, AC-US-CUS05-006-05 | TC-CUS05-006-J01, TC-CUS05-006-P01, TC-CUS05-006-J02, TC-CUS05-006-P02, TC-CUS05-006-S01, TC-CUS05-006-S02, TC-CUS05-006-S03 | `backend/migrations/YYYYMMDDHHmm_create_unanswered_question.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-02 | - | - | `backend/libs/assistant/src/models/unanswered-question.model.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-03 | AC-US-CUS05-006-04 | TC-CUS05-006-S02 | `backend/libs/assistant/src/repositories/unanswered-question/contract.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-04 | AC-US-CUS05-006-05 | TC-CUS05-006-S03 | `backend/libs/common/src/services/free-text-masker.service.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-05 | - | - | `backend/libs/assistant/src/services/question-normaliser.service.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-06 | AC-US-CUS05-006-06 | TC-CUS05-006-S04 | `backend/libs/assistant/src/services/unanswered-question-recorder.service.ts` | section 6, slice 6 |
| ST-CUS05-006-BE-07 | AC-US-CUS05-006-05 | TC-CUS05-006-S03 | `backend/libs/assistant/src/errors/masking-failed.exception.ts` | section 6, slice 6 |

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
| TBD-CUS05-03/TBD-CUS05-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
