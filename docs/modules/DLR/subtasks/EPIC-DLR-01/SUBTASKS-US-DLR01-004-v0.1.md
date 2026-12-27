# Sub-tasks · US-DLR01-004 Dealer users read the dealer's unanswered questions

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-004 Dealer users read the dealer's unanswered questions |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 6 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-004-01 | AC-DLR01-X-20 | Given a Dealer Administrator or Dealer Staff, when they list unanswered questions of their dealer, then each row shows the question as asked, the number of times asked in the period and the date, and no customer name, phone number or other personal detail. | TC-DLR01-004-J01 | TC-DLR01-004-P01 | ST-DLR01-004-BE-01, ST-DLR01-004-BE-04 |
| AC-US-DLR01-004-02 | AC-DLR01-X-21 | Given the same question asked three times at the dealer in the period, when the list is read, then it shows one row with times asked 3. | TC-DLR01-004-J02 | TC-DLR01-004-P02 | ST-DLR01-004-BE-01, ST-DLR01-004-BE-04 |
| AC-US-DLR01-004-03 | AC-DLR01-X-22 | Given a question asked at dealer D2, when D1 lists its questions, then it is not in the list and its count is not added to D1's. | TC-DLR01-004-J03 | TC-DLR01-004-P03 | ST-DLR01-004-BE-01, ST-DLR01-004-BE-04 |
| {blue}AC-US-DLR01-004-04{/blue} | AC-DLR01-X-23 | {blue}Given a question text that carries a phone number, e-mail address or similar personal detail, when it is shown in the dealer list, then that detail is masked.{/blue} | TC-DLR01-004-J04 | TC-DLR01-004-P04 | ST-DLR01-004-BE-01, ST-DLR01-004-BE-04 |
| AC-US-DLR01-004-05 | AC-SEC-DLR01-X-06 | Given an unanswered list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data; the same holds in logs. | TC-DLR01-004-S01 (security) | - | ST-DLR01-004-BE-01 |
| AC-US-DLR01-004-06 | AC-SEC-DLR01-X-13 | Given a question text typed by a customer, when it is shown in the dealer list, then it is shown as plain text and any markup or script in it does not run. | TC-DLR01-004-S02 (security) | - | ST-DLR01-004-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-05 | TC-DLR01-004-C05 | ST-DLR01-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-DLR01-004-BE-05 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-DLR01-004-BE-03 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-004-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionMarkRepository | ST-DLR01-005-BE-07 | ST-DLR01-004-BE-04 |
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-004-BE-04 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-004-BE-04 |

## 4. Work order (test first)

Start with card ST-DLR01-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-004-BE-06 | supporting unit test | UnansweredQuestionReaderPort: forDealer |
| 2 | ST-DLR01-004-BE-07 | supporting unit test | InMemoryUnansweredQuestionReader: seed, forDealer |
| 3 | ST-DLR01-004-BE-04 | TC-DLR01-004-J01, TC-DLR01-004-J02, TC-DLR01-004-J03, TC-DLR01-004-J04 | DealerUnansweredQuery: list |
| 4 | ST-DLR01-004-BE-05 | supporting unit test | QuestionTextMasker: mask |
| 5 | ST-DLR01-004-BE-02 | supporting unit test | UnansweredQueryDto: rules |
| 6 | ST-DLR01-004-BE-03 | TC-DLR01-004-S02 | UnansweredQuestionTransformer: toBody |
| 7 | ST-DLR01-004-BE-01 | TC-DLR01-004-P01, TC-DLR01-004-P02, TC-DLR01-004-P03, TC-DLR01-004-P04, TC-DLR01-004-S01, TC-DLR01-004-C05 | DealerUnansweredController: list |
| 8 | ST-DLR01-004-BE-08 | supporting unit test | DealerUnansweredSpec: assertNoPersonalDetail, assertMarkupStaysText, assertOwnDealerOnly |

## 5. The sub-tasks

### ST-DLR01-004-BE-01 DealerUnansweredController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.spec.ts`. |
| Classes and methods | DealerUnansweredController: list |
| What to do | `list`:<br>1. Route needs dealer.console.questions (RequirePermission); Dealer Administrator and Dealer Staff pass, any other caller is refused and logged.<br>2. Validate the query with UnansweredQueryDto; call DealerUnansweredQuery.list with the dealer from the session.<br>3. Return the page through UnansweredQuestionTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); UnansweredQueryDto (ST-DLR01-004-BE-02); DealerUnansweredQuery.list (ST-DLR01-004-BE-04); UnansweredQuestionTransformer (ST-DLR01-004-BE-03) |
| Test first | Cases TC-DLR01-004-C05, TC-DLR01-004-P01, TC-DLR01-004-P02, TC-DLR01-004-P03, TC-DLR01-004-P04, TC-DLR01-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.ts` |
| OWASP | A02 · AC-SEC-DLR01-X-06 · It carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-004-C05, TC-DLR01-004-P01, TC-DLR01-004-P02, TC-DLR01-004-P03, TC-DLR01-004-P04, TC-DLR01-004-S01). The security test TC-DLR01-004-S01 of AC-SEC-DLR01-X-06 passes, and `@owasp A02 AC-SEC-DLR01-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-02 UnansweredQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.spec.ts`. |
| Classes and methods | UnansweredQueryDto: rules |
| What to do | `rules`:<br>1. period: this_month, last_month or custom with from and to as for the dashboard; handled: yes, no or all; sort: timesAsked or lastAsked.<br>2. page and pageSize: whole numbers, pageSize within the limit; no dealer id field. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-004. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-03 UnansweredQuestionTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/transformer/unanswered-question.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/unanswered-question.transformer.spec.ts`. |
| Classes and methods | UnansweredQuestionTransformer: toBody |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`toBody`: The text is returned as plain text in a JSON field; markup or script in it is never interpreted by the platform, and the screens (phase 2) show it through OutputEncoder.render. |
| Depends on | OutputEncoder.render (front end) (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-DLR01-004-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/unanswered-question.transformer.ts` |
| OWASP | A03 · AC-SEC-DLR01-X-13 · It is shown as plain text and any markup or script in it does not run |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-004-S02). The security test TC-DLR01-004-S02 of AC-SEC-DLR01-X-13 passes, and `@owasp A03 AC-SEC-DLR01-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-04 DealerUnansweredQuery

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/dealer-unanswered-query.service.ts` (new). Test file: `libs/reports/src/services/dealer-unanswered-query.service.spec.ts`. |
| Classes and methods | DealerUnansweredQuery: list |
| What to do | `list`:<br>1. DealerScope.requireDealer (Dealer Administrator and Dealer Staff).<br>2. UnansweredQuestionReaderPort.forDealer(dealer, period): the same text is grouped with times asked and dates.<br>3. QuestionTextMasker.mask on every text.<br>4. Read the handled and pass-on marks (QuestionMarkRepository, slice 5).<br>5. DealerConsoleAudit.record('unanswered list read'). |
| Depends on | DealerScope.requireDealer (ST-DLR01-009-BE-01); UnansweredQuestionReaderPort.forDealer (ST-DLR01-004-BE-06); QuestionTextMasker.mask (ST-DLR01-004-BE-05); QuestionMarkRepository.marksOf (ST-DLR01-005-BE-07); DealerConsoleAudit.record (ST-DLR01-010-BE-01) |
| Test first | Cases TC-DLR01-004-J01, TC-DLR01-004-J02, TC-DLR01-004-J03, TC-DLR01-004-J04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-unanswered-query.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-004-J01, TC-DLR01-004-J02, TC-DLR01-004-J03, TC-DLR01-004-J04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-05 QuestionTextMasker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/services/question-text-masker.service.ts` (new). Test file: `libs/reports/src/services/question-text-masker.service.spec.ts`. |
| Classes and methods | QuestionTextMasker: mask |
| What to do | `mask`: Mask phone numbers, e-mail addresses and similar personal details in the typed text (LogMasker.maskLine); nothing personal is shown or logged. The chat sends only the question text; the platform masks before storing or showing (P-6). |
| Depends on | LogMasker.maskLine (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-004. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/question-text-masker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-06 UnansweredQuestionReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/unanswered-question-reader.port.ts` (new). Test file: `libs/reports/src/ports/unanswered-question-reader.port.spec.ts`. |
| Classes and methods | UnansweredQuestionReaderPort: forDealer |
| What to do | 1. Input: tenant, dealer, period, handled filter and page. Answer: rows of question key, text already masked, times asked and last asked date, for this dealer only.<br>2. The chat code base is not touched: only the records are read. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-004. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/unanswered-question-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-07 InMemoryUnansweredQuestionReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/unanswered-question-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/unanswered-question-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryUnansweredQuestionReader: seed, forDealer |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`forDealer`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-004. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/unanswered-question-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-004-BE-08 DealerUnansweredSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-unanswered.spec.ts` (new). Test file: `tests/api/dealer-unanswered.spec.spec.ts`. |
| Classes and methods | DealerUnansweredSpec: assertNoPersonalDetail, assertMarkupStaysText, assertOwnDealerOnly |
| What to do | `assertNoPersonalDetail`:<br>1. Seed a question with a phone number, an e-mail address and a 12-digit number; read the list.<br>2. Expect all three masked and no customer name or id in the row.<br>`assertMarkupStaysText`:<br>1. Seed a question with <script>alert(1)</script>; read the list.<br>2. Expect the text returned as plain text (escaped) with the content type of data, never as markup.<br>`assertOwnDealerOnly`:<br>1. Seed the same question at dealer D1 and D2; read as D1.<br>2. Expect times asked of D1 only and none of D2 added. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-004. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-unanswered.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-004-BE-01 | AC-US-DLR01-004-01, AC-US-DLR01-004-02, AC-US-DLR01-004-03, {blue}AC-US-DLR01-004-04, AC-US-DLR01-004-05 | TC-DLR01-004-P01, TC-DLR01-004-P02, TC-DLR01-004-P03, TC-DLR01-004-P04, TC-DLR01-004-S01, TC-DLR01-004-C05 | `apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-02 | - | - | `apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-03 | AC-US-DLR01-004-06 | TC-DLR01-004-S02 | `apps/admin-api/src/transformer/unanswered-question.transformer.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-04 | AC-US-DLR01-004-01, AC-US-DLR01-004-02, AC-US-DLR01-004-03, {blue}AC-US-DLR01-004-04 | TC-DLR01-004-J01, TC-DLR01-004-J02, TC-DLR01-004-J03, TC-DLR01-004-J04 | `libs/reports/src/services/dealer-unanswered-query.service.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-05 | - | - | `libs/reports/src/services/question-text-masker.service.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-06 | - | - | `libs/reports/src/ports/unanswered-question-reader.port.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-07 | - | - | `libs/reports/src/ports/unanswered-question-reader.fakes.ts` | section 6, slice 4 |
| ST-DLR01-004-BE-08 | - | - | `tests/api/dealer-unanswered.spec.ts` | section 6, slice 4 |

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
| P-6 | Unanswered text masked by the platform before storing or showing | {blue}Show-time masking in QuestionTextMasker; storage masking is the chat side's call{/blue} | open |
| TBD-DLR01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
