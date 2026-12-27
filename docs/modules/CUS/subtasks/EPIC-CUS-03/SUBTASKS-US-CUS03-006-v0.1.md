# Sub-tasks · US-CUS03-006 Platform tells what a finished stage means and opens the next one

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-006 Platform tells what a finished stage means and opens the next one |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 15 (5 security) |
| Contracts | API-PRG-06 |
| Items decided later (TBD) | TBD-CUS03-06, TBD-CUS03-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-006-01 | AC-CUS-08-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. | TC-CUS03-006-J01 | TC-CUS03-006-P01 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-02 | AC-CUS-08-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. | TC-CUS03-006-J02 | TC-CUS03-006-P02 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-03 | AC-CUS-08-04 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. | TC-CUS03-006-J03 | TC-CUS03-006-P03 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-04 | AC-CUS-08-05 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. | TC-CUS03-006-J04 | TC-CUS03-006-P04 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-05 | AC-CUS-08-07 | Given a stage is complete, when the dealer and tenant reports are built, then the completion is available to them (FR-042 later); reward tiers are not part of the MVP (FR-033). | TC-CUS03-006-J05 | TC-CUS03-006-P05 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-06 | AC-CUS-08-08 | Given the MVP, when CUS-08 shows, then no points or badges are shown. | TC-CUS03-006-J06 | TC-CUS03-006-P06 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-07 | AC-CUS-08-12 | Given Education is complete, when the completion is read, then Awareness and Education are done, Assessment is open and the next step leads to the quiz. | TC-CUS03-006-J07 | TC-CUS03-006-P07 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| {blue}AC-US-CUS03-006-08{/blue} | AC-CUS-08-14 | {blue}Given the Assessment stage is finished, when the completion is read, then the next step is the quiz result (score, pass mark) and the three stages show done.{/blue} | TC-CUS03-006-J08 | TC-CUS03-006-P08 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-09 | AC-CUS-08-15 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). | TC-CUS03-006-J09 | TC-CUS03-006-P09 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-10 | AC-CUS-03-X-21 | Given a customer's progress, when the dealer and tenant report data is read, then stage completion per customer is available (FR-042). | TC-CUS03-006-J10 | TC-CUS03-006-P10 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-11 | AC-SEC-CUS-08-01 | Given a stage-complete request for a stage the customer has not completed (API-PRG-06), when it is sent, then the server returns no completion and no next stage is opened. | TC-CUS03-006-S01 (security) | - | ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-12 | AC-SEC-CUS-08-02 | Given a stage-complete request for another customer's progress or another tenant's stage, when it is sent, then nothing is returned. | TC-CUS03-006-S02 (security) | - | ST-CUS03-006-BE-01 |
| AC-US-CUS03-006-13 | AC-SEC-CUS-08-03 | Given a stage becomes complete and the next stage opens, when a database step fails, then neither the completion nor the unlock is saved and the customer receives the standard error. | TC-CUS03-006-S03 (security) | - | ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-14 | AC-SEC-CUS-08-04 | Given a stage is completed, when the completion is saved, then an entry with who, what, when and result is written to the audit log. | TC-CUS03-006-S04 (security) | - | ST-CUS03-006-BE-04 |
| AC-US-CUS03-006-15 | AC-SEC-CUS-08-05 | Given the customer's name on the guide message, when it is logged or sent in a response, then it appears only where the screen needs it and is masked in logs. | TC-CUS03-006-S05 (security) | - | ST-CUS03-006-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-06 | TC-CUS03-006-C06 | ST-CUS03-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS03-006-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS03-006-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS03-006-BE-05 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS03-006-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-006-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS03-006-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-006-BE-01, ST-CUS03-006-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS03-006-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageProgressService | ST-CUS03-002-BE-01 | ST-CUS03-006-BE-04 |
| StageUnlockPolicy | ST-CUS03-002-BE-02 | ST-CUS03-006-BE-04 |
| StageStateRepository | ST-CUS03-002-BE-06 | ST-CUS03-006-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS03-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-006-BE-08 | supporting unit test | StageNotCompleteException: (409 standard error) |
| 2 | ST-CUS03-006-BE-06 | supporting unit test | AssessmentResultPort: resultFor |
| 3 | ST-CUS03-006-BE-07 | supporting unit test | InMemoryAssessmentResult: resultFor, seed |
| 4 | ST-CUS03-006-BE-04 | TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04 | StageCompletionService: complete, summary |
| 5 | ST-CUS03-006-BE-05 | TC-CUS03-006-S05 | StageSummaryBuilder: build |
| 6 | ST-CUS03-006-BE-02 | supporting unit test | StageCompletionResponseDto: (dto: counts, three stage states, next step) |
| 7 | ST-CUS03-006-BE-03 | supporting unit test | StageCompletionTransformer: toResponse |
| 8 | ST-CUS03-006-BE-01 | TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02, TC-CUS03-006-C06 | StageCompletionController: getCompletion |
| 9 | ST-CUS03-006-IN-01 | supporting unit test | StageCompletionApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-006-BE-01 StageCompletionController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/stage-completion.controller.spec.ts`. |
| Classes and methods | StageCompletionController: getCompletion |
| What to do | **Call RouteGuard, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`getCompletion`:<br>1. Guards run first; the stage id of the path is checked by StrictValidationPipe.<br>2. One call to StageCompletionService.summary (read) or complete (when the last tip was just seen, called by the save, not by this route).<br>3. The customer id comes from the session: another customer's progress or another tenant's stage returns nothing.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StageCompletionService.summary (ST-CUS03-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); StageCompletionResponseDto (ST-CUS03-006-BE-02); StageCompletionTransformer (ST-CUS03-006-BE-03) |
| Test first | Cases TC-CUS03-006-C06, TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-08-02 · Another customer's progress or another tenant's stage returns nothing |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-006-C06, TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02). The security test TC-CUS03-006-S02 of AC-SEC-CUS-08-02 passes, and `@owasp A01 AC-SEC-CUS-08-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-02 StageCompletionResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.spec.ts`. |
| Classes and methods | StageCompletionResponseDto: (dto: counts, three stage states, next step) |
| What to do | 1. LLD says: (dto: counts, three stage states, next step)<br>2. The fields of API-PRG-06 (name, type, required, rule):<br>3. field stageId (path) : string : required yes : A stage of this tenant<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-03 StageCompletionTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/stage-completion.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/stage-completion.transformer.spec.ts`. |
| Classes and methods | StageCompletionTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{stageId, order, tipsSeen, tipsTotal, stages:[{stageId, name, state}], next:{kind: stage / assessment / result / certificate, stageId, label}}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-04 StageCompletionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/stage-completion.service.ts` (new). Test file: `backend/libs/learning/src/services/stage-completion.service.spec.ts`. |
| Classes and methods | StageCompletionService: complete, summary |
| What to do | **Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>**Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`complete`:<br>1. Count the tips seen of the stage.<br>2. When the stage is not complete throw StageNotCompleteException (409): no completion is returned and no next stage is opened.<br>3. TransactionHelper.run: save the completion (stage_state done), open the next stage by StageUnlockPolicy and write the AuditWriter.record entry (who, what, when, result) in the same transaction; when any step fails nothing is saved and the standard error is returned.<br>4. Return the summary through StageSummaryBuilder.<br>`summary`:<br>1. Read the tip states of the stage; refuse with 409 when the stage is not complete.<br>2. Return the count of tips seen (skipped tips are not counted), the three stage states and the next stage id.<br>3. No mobile number or name is returned. |
| Depends on | StageProgressService.statesFor (ST-CUS03-002-BE-01); StageUnlockPolicy.openStages (ST-CUS03-002-BE-02); StageStateRepository.upsert (ST-CUS03-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageNotCompleteException (ST-CUS03-006-BE-08); StageSummaryBuilder (ST-CUS03-006-BE-05) |
| Test first | Cases TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-completion.service.ts` |
| OWASP | A04, A09 · AC-SEC-CUS-08-01; AC-SEC-CUS-08-03; AC-SEC-CUS-08-04 · A stage not completed returns no completion and opens no next stage; Completion and unlock are saved together or not at all; A completed stage writes an audit entry with who, what, when and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS03-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04). The security test TC-CUS03-006-S01 of AC-SEC-CUS-08-01 passes, and `@owasp A04 AC-SEC-CUS-08-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-006-S03 of AC-SEC-CUS-08-03 passes, and `@owasp A04 AC-SEC-CUS-08-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-006-S04 of AC-SEC-CUS-08-04 passes, and `@owasp A09 AC-SEC-CUS-08-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-05 StageSummaryBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/services/stage-summary-builder.service.ts` (new). Test file: `backend/libs/learning/src/services/stage-summary-builder.service.spec.ts`. |
| Classes and methods | StageSummaryBuilder: build |
| What to do | **Call LogMasker** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A02; do not rebuild it.<br>`build`:<br>1. Build the three stage states and the next step.<br>2. For the Assessment stage ask AssessmentResultPort.resultFor and return the result instead of the summary.<br>3. The customer's first name is returned only for the assistant message and masked in logs (LogMasker.mask). |
| Depends on | AssessmentResultPort.resultFor (ST-CUS03-006-BE-06); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-CUS03-006-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-summary-builder.service.ts` |
| OWASP | A02 · AC-SEC-CUS-08-05 · The customer's name is returned only where the screen needs it and masked in logs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-006-S05). The security test TC-CUS03-006-S05 of AC-SEC-CUS-08-05 passes, and `@owasp A02 AC-SEC-CUS-08-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-06 AssessmentResultPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/assessment-result.port.ts` (new). Test file: `backend/libs/learning/src/ports/assessment-result.port.spec.ts`. |
| Classes and methods | AssessmentResultPort: resultFor |
| What to do | Contract of resultFor: input, answer and refusals as in the register of LLD section 3 (Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use InMemoryAssessmentResult.). |
| Depends on | InMemoryAssessmentResult (ST-CUS03-006-BE-07) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-07 InMemoryAssessmentResult

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/assessment-result.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/assessment-result.fakes.spec.ts`. |
| Classes and methods | InMemoryAssessmentResult: resultFor, seed |
| What to do | `resultFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-BE-08 StageNotCompleteException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/stage-not-complete.exception.ts` (new). Test file: `backend/libs/learning/src/errors/stage-not-complete.exception.spec.ts`. |
| Classes and methods | StageNotCompleteException: (409 standard error) |
| What to do | 1. LLD says: (409 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-not-complete.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-006-IN-01 StageCompletionApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/stage-completion.api.spec.ts` (new). Test file: `backend/tests/api/stage-completion.api.spec.spec.ts`. |
| Classes and methods | StageCompletionApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-06 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-completion.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-006-BE-01 | AC-US-CUS03-006-01, AC-US-CUS03-006-02, AC-US-CUS03-006-03, AC-US-CUS03-006-04, AC-US-CUS03-006-05, AC-US-CUS03-006-06, AC-US-CUS03-006-07, {blue}AC-US-CUS03-006-08, AC-US-CUS03-006-09, AC-US-CUS03-006-10, AC-US-CUS03-006-12 | TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02, TC-CUS03-006-C06 | `backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-02 | - | - | `backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-03 | - | - | `backend/apps/customer-api/src/transformer/stage-completion.transformer.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-04 | AC-US-CUS03-006-01, AC-US-CUS03-006-02, AC-US-CUS03-006-03, AC-US-CUS03-006-04, AC-US-CUS03-006-05, AC-US-CUS03-006-06, AC-US-CUS03-006-07, {blue}AC-US-CUS03-006-08, AC-US-CUS03-006-09, AC-US-CUS03-006-10, AC-US-CUS03-006-11, AC-US-CUS03-006-13, AC-US-CUS03-006-14 | TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04 | `backend/libs/learning/src/services/stage-completion.service.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-05 | AC-US-CUS03-006-15 | TC-CUS03-006-S05 | `backend/libs/learning/src/services/stage-summary-builder.service.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-06 | - | - | `backend/libs/learning/src/ports/assessment-result.port.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-07 | - | - | `backend/libs/learning/src/ports/assessment-result.fakes.ts` | section 6, slice 6 |
| ST-CUS03-006-BE-08 | - | - | `backend/libs/learning/src/errors/stage-not-complete.exception.ts` | section 6, slice 6 |
| ST-CUS03-006-IN-01 | - | - | `backend/tests/api/stage-completion.api.spec.ts` | section 6, slice 6 |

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
| TBD-CUS03-06/TBD-CUS03-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
