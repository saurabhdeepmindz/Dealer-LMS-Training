# Sub-tasks · US-CNT03-004 Platform lists the questions the assistant could not answer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-004 Platform lists the questions the assistant could not answer (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 6 (4 security) |
| Contracts | API-CNT-22 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-004-01 | AC-CNT03-32-01 | Given a Content Owner, when the page loads (API-CNT-22), then the Unanswered tab lists, for the tenant only, each question that had no approved answer with how many times it was asked, the last date and the dealer, and shows the count on the tab. | TC-CNT03-004-J01 | TC-CNT03-004-P01 | ST-CNT03-004-BE-01, ST-CNT03-004-BE-03 |
| AC-US-CNT03-004-02 | AC-CNT03-32-04 | Given the dealer and period filters, when a dealer or period is chosen, then only records of that dealer and period are returned (API-CNT-22); the default is all dealers and the last 30 days. | TC-CNT03-004-J02 | TC-CNT03-004-P02 | ST-CNT03-004-BE-01, ST-CNT03-004-BE-03 |
| AC-US-CNT03-004-03 | AC-SEC-CNT03-32-01 | Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | TC-CNT03-004-S01 (security) | - | ST-CNT03-004-BE-01, ST-CNT03-004-BE-03 |
| AC-US-CNT03-004-04 | AC-SEC-CNT03-32-03 | Given a rider question that contains a phone number or name, when it is stored and shown in the list or the log, then the personal value is masked and no customer name is shown. | TC-CNT03-004-S02 (security) | - | ST-CNT03-004-BE-01 |
| AC-US-CNT03-004-05 | AC-SEC-CNT03-32-04 | Given question text with markup or script, when it is listed on the page, then it is shown as plain text. | TC-CNT03-004-S03 (security) | - | ST-CNT03-004-BE-05 |
| AC-US-CNT03-004-06 | AC-SEC-CNT03-32-05 | Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-CNT03-004-S04 (security) | - | ST-CNT03-004-BE-02, ST-CNT03-004-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-22 | TC-CNT03-004-C22 | ST-CNT03-004-BE-03 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT03-004-BE-01 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CNT03-004-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT03-004-BE-02 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT03-004-BE-02 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT03-004-BE-05 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-004-BE-03 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CNT03-004-BE-02 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT03-004-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT03-004-BE-04 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT03-004-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedAnswerService | ST-CNT03-002-BE-01 | ST-CNT03-004-BE-01 |
| SafetyNotifierPort | ST-CNT03-005-BE-01 | ST-CNT03-004-BE-01 |
| UnansweredTransitions | ST-CNT03-005-BE-03 | ST-CNT03-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT03-004-BE-03: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-004-BE-03 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-004-BE-02 | TC-CNT03-004-S04 | UnansweredListPolicy: assertSort, assertFilter, assertPage |
| 2 | ST-CNT03-004-BE-01 | TC-CNT03-004-J01, TC-CNT03-004-J02, TC-CNT03-004-S01, TC-CNT03-004-S02 | UnansweredReviewService: list, resolve, flag |
| 3 | ST-CNT03-004-BE-04 | TC-CNT03-004-S04 | ListUnansweredQueryDto: (tab, limit, cursor, sort, status, period) |
| 4 | ST-CNT03-004-BE-05 | TC-CNT03-004-S03 | UnansweredTransformer: toItem, toModelAnswer |
| 5 | ST-CNT03-004-BE-03 | TC-CNT03-004-P01, TC-CNT03-004-P02, TC-CNT03-004-S01, TC-CNT03-004-C22 | UnansweredController: list |

## 5. The sub-tasks

### ST-CNT03-004-BE-01 UnansweredReviewService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/unanswered-review.service.ts` (new). Test file: `backend/libs/assistant/src/services/unanswered-review.service.spec.ts`. |
| Classes and methods | UnansweredReviewService: list, resolve, flag |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call FreeTextMasker.mask (LLD-EPIC-CUS-05)** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**Call MaskedLogger.log** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) for control A02; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`list`:<br>1. Tab unanswered: UnansweredQuestionRepository.listPaged(tenant, filter) of EPIC-CUS-05 (tenant condition, paged).<br>2. Tab model answers: AnswerLogRepository.listModelAnswers (point P-5).<br>3. Return masked text only, the count, last date, dealer and status; the text was masked with FreeTextMasker.mask when stored and no customer id or name is read.<br>4. Anything logged goes through MaskedLogger.<br>`resolve`:<br>1. Read the item of the tenant (another tenant: not found).<br>2. StatusTransitionPolicy.assertAllowed with UnansweredTransitions.table; an item already resolved is refused without change.<br>3. addAsAnswer: ApprovedAnswerService.create linked to the item (Draft). notRelevant: mark resolved with who and when.<br>4. One TransactionHelper.run with AuditWriter.record (who, what, when).<br>`flag`:<br>1. Read the model answer of the tenant.<br>2. FallbackReviewQueue.flag (EPIC-CUS-05) sets or clears the flag.<br>3. SafetyNotifierPort.flagged on set (TBD-CNT03-05; stand-in does nothing).<br>4. AuditWriter.record in the same transaction. |
| Depends on | UnansweredQuestionRepository.listPaged (owner epic or framework; use the stand-in port until it exists); AnswerLogRepository.listModelAnswers (owner epic or framework; use the stand-in port until it exists); FreeTextMasker.mask (owner epic or framework; use the stand-in port until it exists); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); UnansweredTransitions.table (ST-CNT03-005-BE-03); ApprovedAnswerService.create (ST-CNT03-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SafetyNotifierPort.flagged (ST-CNT03-005-BE-01) |
| Test first | Cases TC-CNT03-004-J01, TC-CNT03-004-J02, TC-CNT03-004-S01, TC-CNT03-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/services/unanswered-review.service.ts` |
| OWASP | A01, A02, A09 · AC-SEC-CNT03-32-01; AC-SEC-CNT03-32-03; AC-SEC-CNT03-32-07 · A user of another tenant gets nothing from this tenant when listing or acting on unanswered items; A phone number or name in a rider question is masked when stored and shown; no customer name is shown; Add as answer, not relevant, flag and remove flag are audited with who, what and when |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT03-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-004-J01, TC-CNT03-004-J02, TC-CNT03-004-S01, TC-CNT03-004-S02). The security test TC-CNT03-004-S01 of AC-SEC-CNT03-32-01 passes, and `@owasp A01 AC-SEC-CNT03-32-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT03-004-S02 of AC-SEC-CNT03-32-03 passes, and `@owasp A02 AC-SEC-CNT03-32-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-004-BE-02 UnansweredListPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/policies/unanswered-list.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/unanswered-list.policy.spec.ts`. |
| Classes and methods | UnansweredListPolicy: assertSort, assertFilter, assertPage |
| What to do | **Call SortFilterWhitelist.assertSort** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>`assertSort`: SortFilterWhitelist.assertSort with the allowed names of the tab (count, last date, status); anything else is refused (list of allowed names).<br>`assertFilter`: SortFilterWhitelist.assertFilter for status and period; refuse an unknown value.<br>`assertPage`: RequestLimitsPolicy.assertWithin refuses a page size over the limit; RateLimitGuard stays on the route. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) |
| Test first | Cases TC-CNT03-004-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/policies/unanswered-list.policy.ts` |
| OWASP | A03 · AC-SEC-CNT03-32-05 · A sort or filter name not on the allowed list is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-004-S04). The security test TC-CNT03-004-S04 of AC-SEC-CNT03-32-05 passes, and `@owasp A03 AC-SEC-CNT03-32-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-004-BE-03 UnansweredController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/unanswered.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/unanswered.controller.spec.ts`. |
| Classes and methods | UnansweredController: list |
| What to do | `list`:<br>1. Role check (Content Owner, Tenant Administrator, Platform Administrator).<br>2. UnansweredListPolicy checks the tab (unanswered or model answers), sort, filter and page (list of allowed names).<br>3. UnansweredReviewService.list.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); UnansweredListPolicy.assertSort (ST-CNT03-004-BE-02); UnansweredReviewService.list (ST-CNT03-004-BE-01); ListUnansweredQueryDto (ST-CNT03-004-BE-04); UnansweredTransformer (ST-CNT03-004-BE-05) |
| Test first | Cases TC-CNT03-004-C22, TC-CNT03-004-P01, TC-CNT03-004-P02, TC-CNT03-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/unanswered.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-004-C22, TC-CNT03-004-P01, TC-CNT03-004-P02, TC-CNT03-004-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-004-BE-04 ListUnansweredQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.spec.ts`. |
| Classes and methods | ListUnansweredQueryDto: (tab, limit, cursor, sort, status, period) |
| What to do | 1. LLD says: (tab, limit, cursor, sort, status, period)<br>2. The fields of API-CNT-22 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the question list), maximum 100<br>4. field cursor (query) : string : required no : From the previous page<br>5. field search (query) : string up to 100 : required no : Plain text; quotes and script are treated as text<br>6. field tab (query) : unanswered / modelAnswers : required yes : Which list<br>7. field dealer (query) : string : required no : Default all dealers<br>8. field days (query) : 1 / 7 / 30 : required no : Default 30<br>9. field sort (query) : timesAsked / lastAsked / date : required no : Only names on the allow-list<br>10. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-004-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-004-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-004-BE-05 UnansweredTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/unanswered.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/unanswered.transformer.spec.ts`. |
| Classes and methods | UnansweredTransformer: toItem, toModelAnswer |
| What to do | **Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>`toItem`:<br>1. Return only what the contract answers: 200 {data:[{itemId, question, timesAsked, lastAsked, dealer, status: toReview / flagged, answerGiven}], meta:{nextCursor, counts:{unanswered, modelAnswers}}}; personal values in a question are masked<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toModelAnswer`:<br>1. Return only what the contract answers: 200 {data:[{itemId, question, timesAsked, lastAsked, dealer, status: toReview / flagged, answerGiven}], meta:{nextCursor, counts:{unanswered, modelAnswers}}}; personal values in a question are masked<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CNT03-004-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/transformer/unanswered.transformer.ts` |
| OWASP | A03 · AC-SEC-CNT03-32-04 · Question text with markup or script is shown as text on the page |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-004-S03). The security test TC-CNT03-004-S03 of AC-SEC-CNT03-32-04 passes, and `@owasp A03 AC-SEC-CNT03-32-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-004-BE-01 | AC-US-CNT03-004-01, AC-US-CNT03-004-02, AC-US-CNT03-004-03, AC-US-CNT03-004-04 | TC-CNT03-004-J01, TC-CNT03-004-J02, TC-CNT03-004-S01, TC-CNT03-004-S02 | `backend/libs/assistant/src/services/unanswered-review.service.ts` | section 6, slice 4 |
| ST-CNT03-004-BE-02 | AC-US-CNT03-004-06 | TC-CNT03-004-S04 | `backend/libs/assistant/src/policies/unanswered-list.policy.ts` | section 6, slice 4 |
| ST-CNT03-004-BE-03 | AC-US-CNT03-004-01, AC-US-CNT03-004-02, AC-US-CNT03-004-03 | TC-CNT03-004-P01, TC-CNT03-004-P02, TC-CNT03-004-S01, TC-CNT03-004-C22 | `backend/apps/admin-api/src/controllers/content/unanswered.controller.ts` | section 6, slice 4 |
| ST-CNT03-004-BE-04 | AC-US-CNT03-004-06 | TC-CNT03-004-S04 | `backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.ts` | section 6, slice 4 |
| ST-CNT03-004-BE-05 | AC-US-CNT03-004-05 | TC-CNT03-004-S03 | `backend/apps/admin-api/src/transformer/unanswered.transformer.ts` | section 6, slice 4 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
