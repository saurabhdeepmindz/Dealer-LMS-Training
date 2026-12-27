# Sub-tasks · US-CUS02-005 Platform saves progress after every step

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-005 Platform saves progress after every step |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 9 (5 security) |
| Contracts | API-PRG-04 |
| Items decided later (TBD) | TBD-CUS02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-005-01 | AC-CUS-02-X-01 | Given the customer is signed in, when each step is completed (tip seen, skipped or done, answer saved), then the platform stores it at once (API-PRG-04) so that closing the screen loses nothing. | TC-CUS02-005-J01 | TC-CUS02-005-P01 | ST-CUS02-005-BE-01, ST-CUS02-005-BE-04 |
| {blue}AC-US-CUS02-005-02{/blue} | AC-CUS-02-X-03 | {blue}Given two screens use the same Customer ID at the same time, when both save, then the later saved result is kept, and a lesson already done is not set back (open point P-7).{/blue} | TC-CUS02-005-J02 | TC-CUS02-005-P02 | ST-CUS02-005-BE-01, ST-CUS02-005-BE-04 |
| AC-US-CUS02-005-03 | AC-CUS-23-03 | Given answers made offline are sent when the connection returns, when the platform receives them, then each is saved once and progress is the same on every device. | TC-CUS02-005-J03 | TC-CUS02-005-P03 | ST-CUS02-005-BE-01, ST-CUS02-005-BE-04 |
| AC-US-CUS02-005-04 | AC-CUS-23-10 | Given a save failed earlier, when it is sent again with the same key, then the step is saved once and no step is lost. | TC-CUS02-005-J04 | TC-CUS02-005-P04 | ST-CUS02-005-BE-01, ST-CUS02-005-BE-04 |
| AC-US-CUS02-005-05 | AC-SEC-CUS-02-X-01 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-005-S01 (security) | - | ST-CUS02-005-BE-01 |
| AC-US-CUS02-005-06 | AC-SEC-CUS-02-X-02 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-005-S02 (security) | - | ST-CUS02-005-BE-04 |
| AC-US-CUS02-005-07 | AC-SEC-CUS-02-X-03 | Given a progress save with a wrong type, length or value (for example a state other than seen, skipped or done), when it is sent, then it is refused naming the field and nothing is saved. | TC-CUS02-005-S03 (security) | - | ST-CUS02-005-BE-02 |
| AC-US-CUS02-005-08 | AC-SEC-CUS-02-X-04 | Given a progress save sent twice, when the second arrives with the same idempotency key, then it has no second effect. | TC-CUS02-005-S04 (security) | - | ST-CUS02-005-BE-01 |
| AC-US-CUS02-005-09 | AC-SEC-CUS-02-X-05 | Given progress is saved by the customer, when the data is stored, then it is encrypted at rest and a read response marks it as not to be stored by browsers. | TC-CUS02-005-S05 (security) | - | ST-CUS02-005-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-04 | TC-CUS02-005-C04 | ST-CUS02-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS02-005-BE-04 |
| EncryptionBaseline | ST-PLT01-014-IN-02 | ST-CUS02-005-BE-04 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS02-005-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS02-005-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS02-005-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS02-005-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS02-005-BE-01, ST-CUS02-005-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS02-005-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ProgressRepository | ST-CUS02-004-BE-05 | ST-CUS02-005-BE-04 |
| StageStatePort | ST-CUS02-004-BE-06 | ST-CUS02-005-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS02-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-005-BE-06 | supporting unit test | LessonReaderPort: find |
| 2 | ST-CUS02-005-BE-07 | supporting unit test | InMemoryLessonReader: find, seed |
| 3 | ST-CUS02-005-BE-05 | supporting unit test | LaterWinsPolicy: resolve |
| 4 | ST-CUS02-005-BE-04 | TC-CUS02-005-J01, TC-CUS02-005-J02, TC-CUS02-005-J03, TC-CUS02-005-J04, TC-CUS02-005-S02, TC-CUS02-005-S05 | ProgressSaveService: save |
| 5 | ST-CUS02-005-BE-02 | TC-CUS02-005-S03 | ProgressSaveDto: fields |
| 6 | ST-CUS02-005-BE-03 | supporting unit test | ProgressSaveTransformer: toResponse |
| 7 | ST-CUS02-005-BE-01 | TC-CUS02-005-P01, TC-CUS02-005-P02, TC-CUS02-005-P03, TC-CUS02-005-P04, TC-CUS02-005-S01, TC-CUS02-005-S04, TC-CUS02-005-C04 | ProgressSaveController: save |

## 5. The sub-tasks

### ST-CUS02-005-BE-01 ProgressSaveController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/programme/progress-save.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/progress-save.controller.spec.ts`. |
| Classes and methods | ProgressSaveController: save |
| What to do | **Call SessionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>**Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`save`:<br>1. Signed-in route; IdempotencyInterceptor (Idempotency-Key header): the same key sent twice has no second effect.<br>2. ProgressSaveDto through StrictValidationPipe: lessonId path, state seen, skipped or done, tipIndex integer 0 or more; a wrong type, length or value is refused naming the field and nothing is saved.<br>3. @RateLimit with LearningLimits.saveRule of LLD-EPIC-CUS-03.<br>4. ProgressSaveService.save.<br>5. ProgressSaveTransformer returns lessonId, state, tipIndex, savedAt, stageState.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ProgressSaveService.save (ST-CUS02-005-BE-04); ProgressSaveDto (ST-CUS02-005-BE-02); ProgressSaveTransformer (ST-CUS02-005-BE-03) |
| Test first | Cases TC-CUS02-005-C04, TC-CUS02-005-P01, TC-CUS02-005-P02, TC-CUS02-005-P03, TC-CUS02-005-P04, TC-CUS02-005-S01, TC-CUS02-005-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress-save.controller.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-02-X-01; AC-SEC-CUS-02-X-04 · Progress save without a valid session is refused and logged; A progress save sent twice with the same key has no second effect |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-005-C04, TC-CUS02-005-P01, TC-CUS02-005-P02, TC-CUS02-005-P03, TC-CUS02-005-P04, TC-CUS02-005-S01, TC-CUS02-005-S04). The security test TC-CUS02-005-S01 of AC-SEC-CUS-02-X-01 passes, and `@owasp A01 AC-SEC-CUS-02-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-005-S04 of AC-SEC-CUS-02-X-04 passes, and `@owasp A04 AC-SEC-CUS-02-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-02 ProgressSaveDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/programme/progress-save.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/progress-save.dto.spec.ts`. |
| Classes and methods | ProgressSaveDto: fields |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>1. The fields of API-PRG-04 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field lessonId (path) : string : required yes : An id of a lesson of this tenant's programme<br>4. field state : seen / skipped / done : required yes : Any other value is refused naming the field<br>5. field tipIndex : integer, 0 or more : required no : The tip the customer reached<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS02-005-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/dtos/programme/progress-save.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-02-X-03 · A save with a wrong type, length or value is refused naming the field and nothing is saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-005-S03). The security test TC-CUS02-005-S03 of AC-SEC-CUS-02-X-03 passes, and `@owasp A03 AC-SEC-CUS-02-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-03 ProgressSaveTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/progress-save.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/progress-save.transformer.spec.ts`. |
| Classes and methods | ProgressSaveTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{lessonId, state, tipIndex, savedAt, stageState}} (suggested shape; the contract file leaves data open)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS02-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress-save.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-04 ProgressSaveService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/progress-save.service.ts` (new). Test file: `backend/libs/learning/src/services/progress-save.service.spec.ts`. |
| Classes and methods | ProgressSaveService: save |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call EncryptionBaseline.encryptAtRest** (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02) for control A02; do not rebuild it.<br>`save`:<br>1. LessonReaderPort.find inside the tenant; a lesson of another tenant or unknown gives LessonNotFoundException (404, LLD-EPIC-CUS-03).<br>2. In one TransactionHelper.run: ProgressRepository.findForUpdate (row lock); the state chosen by LaterWinsPolicy.resolve (the later saved result wins, a lesson already done never goes back); LessonProgressService.applyStep for the tip rules (a wrong state or tip number is refused naming the field); ProgressRepository.upsertStep; then StageStatePort.refresh so that the stage state is written with the step. Nothing is half saved.<br>3. The row is held against the customer id inside the tenant and is encrypted at rest (storage level).<br>4. Return the saved state with the stage state. |
| Depends on | LessonReaderPort.find (ST-CUS02-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ProgressRepository.findForUpdate (ST-CUS02-004-BE-05); LaterWinsPolicy.resolve (ST-CUS02-005-BE-05); LessonProgressService.applyStep (owner epic or framework; use the stand-in port until it exists); StageStatePort.refresh (ST-CUS02-004-BE-06); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02) |
| Test first | Cases TC-CUS02-005-J01, TC-CUS02-005-J02, TC-CUS02-005-J03, TC-CUS02-005-J04, TC-CUS02-005-S02, TC-CUS02-005-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress-save.service.ts` |
| OWASP | A01, A02 · AC-SEC-CUS-02-X-02; AC-SEC-CUS-02-X-05 · A progress save with another customer's identifier changes nothing of that customer; Progress is encrypted at rest when saved |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS02-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-005-J01, TC-CUS02-005-J02, TC-CUS02-005-J03, TC-CUS02-005-J04, TC-CUS02-005-S02, TC-CUS02-005-S05). The security test TC-CUS02-005-S02 of AC-SEC-CUS-02-X-02 passes, and `@owasp A01 AC-SEC-CUS-02-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-005-S05 of AC-SEC-CUS-02-X-05 passes, and `@owasp A02 AC-SEC-CUS-02-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-05 LaterWinsPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/policies/later-wins.policy.ts` (new). Test file: `backend/libs/learning/src/policies/later-wins.policy.spec.ts`. |
| Classes and methods | LaterWinsPolicy: resolve |
| What to do | `resolve`:<br>1. Compare the saved-at time of the stored row with the incoming save of the same lesson.<br>2. The later one is kept; a lesson already done never goes back to started (suggested, open point P-7 of the stories).<br>3. Return the row to keep; the caller writes it inside its transaction. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS02-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/later-wins.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-06 LessonReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/lesson-reader.port.ts` (new). Test file: `backend/libs/learning/src/ports/lesson-reader.port.spec.ts`. |
| Classes and methods | LessonReaderPort: find |
| What to do | Contract of find: input, answer and refusals as in the register of LLD section 3 (Implemented by ContentLessonReader of EPIC-CUS-03 (written).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/lesson-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-005-BE-07 InMemoryLessonReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/lesson-reader.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/lesson-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryLessonReader: find, seed |
| What to do | `find`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/lesson-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-005-BE-01 | AC-US-CUS02-005-01, {blue}AC-US-CUS02-005-02, AC-US-CUS02-005-03, AC-US-CUS02-005-04, AC-US-CUS02-005-05, AC-US-CUS02-005-08 | TC-CUS02-005-P01, TC-CUS02-005-P02, TC-CUS02-005-P03, TC-CUS02-005-P04, TC-CUS02-005-S01, TC-CUS02-005-S04, TC-CUS02-005-C04 | `backend/apps/customer-api/src/controllers/programme/progress-save.controller.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-02 | AC-US-CUS02-005-07 | TC-CUS02-005-S03 | `backend/apps/customer-api/src/dtos/programme/progress-save.dto.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-03 | - | - | `backend/apps/customer-api/src/transformer/progress-save.transformer.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-04 | AC-US-CUS02-005-01, {blue}AC-US-CUS02-005-02, AC-US-CUS02-005-03, AC-US-CUS02-005-04, AC-US-CUS02-005-06, AC-US-CUS02-005-09 | TC-CUS02-005-J01, TC-CUS02-005-J02, TC-CUS02-005-J03, TC-CUS02-005-J04, TC-CUS02-005-S02, TC-CUS02-005-S05 | `backend/libs/learning/src/services/progress-save.service.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-05 | - | - | `backend/libs/learning/src/policies/later-wins.policy.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-06 | - | - | `backend/libs/learning/src/ports/lesson-reader.port.ts` | section 6, slice 5 |
| ST-CUS02-005-BE-07 | - | - | `backend/libs/learning/src/ports/lesson-reader.fakes.ts` | section 6, slice 5 |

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
| P-9 | ResultsPort (scoresFor, rewardsFor) and CertificateStatePort (isEarned) method names | {blue}Owners of EPIC-CUS-06, RWD-01 and CUS-07 confirm; the methods are the minimum this epic needs. StageStatePort and LessonReaderPort are already implemented in LLD-EPIC-CUS-03{/blue} | open |
| P-11 | The story rule 'later save wins' and the tip transition table of EPIC-CUS-03 (seen to skipped refused) overlap | {blue}Order in the transaction: LaterWinsPolicy.resolve (two saves at the same moment, under a row lock), then LessonProgressService.applyStep (tip rules), then StageStatePort.refresh; the applyStep call asked for in CUS-03 P-10 is accepted; owners of CUS-02 and CUS-03 confirm{/blue} | open |
| TBD-CUS02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
