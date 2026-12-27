# Sub-tasks · US-DLR01-005 Dealer staff mark a question handled or pass it to the content owner

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-005 Dealer staff mark a question handled or pass it to the content owner |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 5 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-005-01 | AC-DLR01-X-24 | Given a staff member of the dealer, when they mark a question handled, then the mark, the staff member and the time are stored for that dealer's row; marking it again changes nothing and gives no error. | TC-DLR01-005-J01 | TC-DLR01-005-P01 | ST-DLR01-005-BE-01, ST-DLR01-005-BE-03 |
| AC-US-DLR01-005-02 | AC-DLR01-X-25 | Given a handled question, when staff clear the mark, then it is shown as not handled again and the change is recorded. | TC-DLR01-005-J02 | TC-DLR01-005-P02 | ST-DLR01-005-BE-01, ST-DLR01-005-BE-03 |
| {blue}AC-US-DLR01-005-03{/blue} | AC-DLR01-X-26 | {blue}Given a staff member of the dealer, when they pass a question to the content owner, then one item is added to the tenant's unanswered-question review with no dealer staff name or customer data; a second pass of the same question for the same period adds no second item.{/blue} | TC-DLR01-005-J03 | TC-DLR01-005-P03 | ST-DLR01-005-BE-01, ST-DLR01-005-BE-03 |
| AC-US-DLR01-005-04 | AC-DLR01-X-27 | Given a question passed on, when the Content Owner resolves or flags it, then the dealer's row shows that it was passed and, where known, its outcome. | TC-DLR01-005-J04 | TC-DLR01-005-P04 | ST-DLR01-005-BE-01, ST-DLR01-005-BE-03 |
| AC-US-DLR01-005-05 | AC-SEC-DLR01-X-10 | Given the handled mark or the pass-on is sent twice (double click, retry), when the second arrives, then it has no second effect. | TC-DLR01-005-S01 (security) | - | ST-DLR01-005-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-06 | TC-DLR01-005-C06 | ST-DLR01-005-BE-01 |
| TBD-DLR01-07 | TC-DLR01-005-C07 | ST-DLR01-005-BE-01 |
| TBD-DLR01-08 | TC-DLR01-005-C08 | ST-DLR01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-DLR01-005-BE-09 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-DLR01-005-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| UnansweredQuestionReaderPort | ST-DLR01-004-BE-06 | ST-DLR01-005-BE-03 |
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-005-BE-03 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-005-BE-03 |

## 4. Work order (test first)

Start with card ST-DLR01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-005-BE-09 | supporting unit test | CreateDealerQuestionMarkMigration: up, down |
| 2 | ST-DLR01-005-BE-06 | supporting unit test | DealerQuestionMarkModel: (table dealer_question_mark, extends BaseModel) |
| 3 | ST-DLR01-005-BE-08 | supporting unit test | QuestionNotFoundException: toBody |
| 4 | ST-DLR01-005-BE-04 | supporting unit test | ReviewItemPort: addDealerReference |
| 5 | ST-DLR01-005-BE-05 | supporting unit test | InMemoryReviewItem: seed, addDealerReference |
| 6 | ST-DLR01-005-BE-07 | supporting unit test | QuestionMarkRepository: marksOf, set, clear, findPassOn |
| 7 | ST-DLR01-005-BE-03 | TC-DLR01-005-J01, TC-DLR01-005-J02, TC-DLR01-005-J03, TC-DLR01-005-J04, TC-DLR01-005-S01 | DealerQuestionMarkService: markHandled, clearHandled, passOn |
| 8 | ST-DLR01-005-BE-02 | supporting unit test | QuestionMarkDto: rules |
| 9 | ST-DLR01-005-BE-01 | TC-DLR01-005-P01, TC-DLR01-005-P02, TC-DLR01-005-P03, TC-DLR01-005-P04, TC-DLR01-005-C06, TC-DLR01-005-C07, TC-DLR01-005-C08 | DealerQuestionMarkController: markHandled, clearHandled, passOn |
| 10 | ST-DLR01-005-BE-10 | supporting unit test | QuestionMarkRepeatSpec: assertRepeatNoSecondEffect, assertOtherDealerNotFound |

## 5. The sub-tasks

### ST-DLR01-005-BE-01 DealerQuestionMarkController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-question-mark.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-question-mark.controller.spec.ts`. |
| Classes and methods | DealerQuestionMarkController: markHandled, clearHandled, passOn |
| What to do | `markHandled`:<br>1. Route needs dealer.console.questions; take the question id from the path and the Idempotency-Key from the header.<br>2. Call DealerQuestionMarkService.markHandled; a repeat answers the same without a second change.<br>`clearHandled`: Same guard and key; call DealerQuestionMarkService.clearHandled; clearing a question not marked answers the same, no error.<br>`passOn`:<br>1. Same guard and key; call DealerQuestionMarkService.passOn.<br>2. Answer with the state 'passed on' and, where the content owner has resolved it, the outcome.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | DealerQuestionMarkService.markHandled (ST-DLR01-005-BE-03); QuestionMarkDto (ST-DLR01-005-BE-02) |
| Test first | Cases TC-DLR01-005-C06, TC-DLR01-005-C07, TC-DLR01-005-C08, TC-DLR01-005-P01, TC-DLR01-005-P02, TC-DLR01-005-P03, TC-DLR01-005-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-question-mark.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-005-C06, TC-DLR01-005-C07, TC-DLR01-005-C08, TC-DLR01-005-P01, TC-DLR01-005-P02, TC-DLR01-005-P03, TC-DLR01-005-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-02 QuestionMarkDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/dealer-console/question-mark.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/question-mark.dto.spec.ts`. |
| Classes and methods | QuestionMarkDto: rules |
| What to do | `rules`:<br>1. questionId: UUID from the path; an id of another dealer is not a validation error, the service answers 404.<br>2. Idempotency-Key: 16 to 64 characters, required (missing is 400). No body field is accepted. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/question-mark.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-03 DealerQuestionMarkService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/dealer-question-mark.service.ts` (new). Test file: `libs/reports/src/services/dealer-question-mark.service.spec.ts`. |
| Classes and methods | DealerQuestionMarkService: markHandled, clearHandled, passOn |
| What to do | **Call IdempotencyInterceptor, TransactionHelper** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`markHandled`:<br>1. DealerScope.requireDealer.<br>2. Find the question for the session's dealer through UnansweredQuestionReaderPort; not found or another dealer's: QuestionNotFoundException (404).<br>3. QuestionMarkRepository.set with staff member and time; a repeat finds the mark and changes nothing (unique on question, dealer and kind; the Idempotency-Key makes a repeated request return the first result).<br>4. DealerConsoleAudit.record('handled mark').<br>`clearHandled`: Same checks; remove the handled mark; a repeat has no second effect.<br>`passOn`:<br>1. Same checks.<br>2. QuestionMarkRepository.findPassOn: already passed on for this period, return the first result.<br>3. In one transaction (TransactionHelper.run): set the pass-on mark and ReviewItemPort.addDealerReference (the single item for this question and period gets the dealer reference only, no personal detail).<br>4. Audit. The content owner sees the dealer count (P-7). |
| Depends on | DealerScope.requireDealer (ST-DLR01-009-BE-01); UnansweredQuestionReaderPort.forDealer (ST-DLR01-004-BE-06); QuestionMarkRepository.set (ST-DLR01-005-BE-07); DealerConsoleAudit.record (ST-DLR01-010-BE-01); ReviewItemPort.addDealerReference (ST-DLR01-005-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); QuestionNotFoundException (ST-DLR01-005-BE-08) |
| Test first | Cases TC-DLR01-005-J01, TC-DLR01-005-J02, TC-DLR01-005-J03, TC-DLR01-005-J04, TC-DLR01-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-question-mark.service.ts` |
| OWASP | A04 · AC-SEC-DLR01-X-10 · It has no second effect |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-DLR01-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-005-J01, TC-DLR01-005-J02, TC-DLR01-005-J03, TC-DLR01-005-J04, TC-DLR01-005-S01). The security test TC-DLR01-005-S01 of AC-SEC-DLR01-X-10 passes, and `@owasp A04 AC-SEC-DLR01-X-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-04 ReviewItemPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/review-item.port.ts` (new). Test file: `libs/reports/src/ports/review-item.port.spec.ts`. |
| Classes and methods | ReviewItemPort: addDealerReference |
| What to do | 1. Input: tenant, question key, period and dealer id. Answer: the item id.<br>2. Finds the one item for the question and period or creates it, and adds the dealer reference only: no staff name, no customer data, no phone number. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/review-item.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-05 InMemoryReviewItem

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/review-item.fakes.ts` (new). Test file: `libs/reports/src/ports/review-item.fakes.spec.ts`. |
| Classes and methods | InMemoryReviewItem: seed, addDealerReference |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`addDealerReference`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/review-item.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-06 DealerQuestionMarkModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/models/dealer-question-mark.model.ts` (new). Test file: `libs/reports/src/models/dealer-question-mark.model.spec.ts`. |
| Classes and methods | DealerQuestionMarkModel: (table dealer_question_mark, extends BaseModel) |
| What to do | 1. Table dealer_question_mark: id, tenant_id, dealer_id, question_key, kind (handled, passed_on), staff_id, marked_at<br>2. Rule: Unique on tenant, dealer, question and kind |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/dealer-question-mark.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-07 QuestionMarkRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/repositories/dealer-question-mark/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/reports/src/repositories/dealer-question-mark/contract.spec.ts`. |
| Classes and methods | QuestionMarkRepository: marksOf, set, clear, findPassOn |
| What to do | `marksOf`: Read the marks (handled, passed_on) of the dealer for a list of question keys in one query; tenant and dealer filters stay on.<br>`set`: Insert the mark of the kind for the dealer and question; the unique key (tenant, dealer, question, kind) makes a repeat change nothing; say whether a row was added.<br>`clear`: Delete the handled mark of the dealer and question in one statement; say how many rows were removed (0 is a normal answer).<br>`findPassOn`: Read the pass-on mark of the dealer and question; return nothing when absent. |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/repositories/dealer-question-mark/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-08 QuestionNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/question-not-found.exception.ts` (new). Test file: `libs/reports/src/errors/question-not-found.exception.spec.ts`. |
| Classes and methods | QuestionNotFoundException: toBody |
| What to do | `toBody`:<br>1. Raised when: Question of another dealer or unknown. What the caller gets: 404.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/question-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-09 CreateDealerQuestionMarkMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261231_create_dealer_question_mark.ts` (new). |
| Classes and methods | CreateDealerQuestionMarkMigration: up, down |
| What to do | `up`: Create table dealer_question_mark_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop dealer_question_mark_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/migrations/20261231_create_dealer_question_mark.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-005-BE-10 QuestionMarkRepeatSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/question-mark-repeat.spec.ts` (new). Test file: `tests/api/question-mark-repeat.spec.spec.ts`. |
| Classes and methods | QuestionMarkRepeatSpec: assertRepeatNoSecondEffect, assertOtherDealerNotFound |
| What to do | `assertRepeatNoSecondEffect`:<br>1. Mark handled twice, clear twice, pass on twice in one period.<br>2. Expect one mark row and one item for the content owner; no error on the repeat.<br>`assertOtherDealerNotFound`:<br>1. Call each mark route with a question id of dealer D2 as the staff of D1.<br>2. Expect 404 and no row written. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-005. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/question-mark-repeat.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-005-BE-01 | AC-US-DLR01-005-01, AC-US-DLR01-005-02, {blue}AC-US-DLR01-005-03, AC-US-DLR01-005-04 | TC-DLR01-005-P01, TC-DLR01-005-P02, TC-DLR01-005-P03, TC-DLR01-005-P04, TC-DLR01-005-C06, TC-DLR01-005-C07, TC-DLR01-005-C08 | `apps/admin-api/src/controllers/dealer-console/dealer-question-mark.controller.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-02 | - | - | `apps/admin-api/src/dtos/dealer-console/question-mark.dto.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-03 | AC-US-DLR01-005-01, AC-US-DLR01-005-02, {blue}AC-US-DLR01-005-03, AC-US-DLR01-005-04, AC-US-DLR01-005-05 | TC-DLR01-005-J01, TC-DLR01-005-J02, TC-DLR01-005-J03, TC-DLR01-005-J04, TC-DLR01-005-S01 | `libs/reports/src/services/dealer-question-mark.service.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-04 | - | - | `libs/reports/src/ports/review-item.port.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-05 | - | - | `libs/reports/src/ports/review-item.fakes.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-06 | - | - | `libs/reports/src/models/dealer-question-mark.model.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-07 | - | - | `libs/reports/src/repositories/dealer-question-mark/contract.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-08 | - | - | `libs/reports/src/errors/question-not-found.exception.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-09 | - | - | `migrations/20261231_create_dealer_question_mark.ts` | section 6, slice 5 |
| ST-DLR01-005-BE-10 | - | - | `tests/api/question-mark-repeat.spec.ts` | section 6, slice 5 |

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
| TBD-DLR01-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
