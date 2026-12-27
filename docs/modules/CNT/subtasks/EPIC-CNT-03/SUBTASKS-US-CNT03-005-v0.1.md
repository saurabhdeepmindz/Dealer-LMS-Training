# Sub-tasks · US-CNT03-005 Platform turns an unanswered question into a draft answer or flags a model answer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-005 Platform turns an unanswered question into a draft answer or flags a model answer (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 9 (4 security) |
| Contracts | API-CNT-23, API-CNT-24 |
| Items decided later (TBD) | TBD-CNT03-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CNT03-005-01{/blue} | AC-CNT03-32-07 | {blue}Given Add as approved answer, when the Content Owner saves English text of at least 10 characters (API-CNT-23), then a draft approved answer is created, linked to the question, and it is not returned to the chat until it is reviewed and published.{/blue} | TC-CNT03-005-J01 | TC-CNT03-005-P01 | ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-02 | AC-CNT03-32-09 | Given a draft with no Hindi text, when a user tries to publish it, then the API refuses it; Hindi riders do not receive the answer. | TC-CNT03-005-J02 | TC-CNT03-005-P02 | ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-03 | AC-CNT03-32-10 | Given Not relevant, when it is chosen for a question (API-CNT-23), then the record leaves the Unanswered list and stays stored with who and when. | TC-CNT03-005-J03 | TC-CNT03-005-P03 | ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-04 | AC-CNT03-32-11 | Given Flag for safety review on a language-model answer (API-CNT-24), when it is saved, then the answer is marked Flagged (shown in red), stays in the list and a Remove flag action is shown; no e-mail is sent in the first release (C-D7, to confirm, P-6). | TC-CNT03-005-J04 | TC-CNT03-005-P04 | ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-05 | AC-CNT03-32-12 | Given a language-model answer, when Add as approved answer is used, then the same draft is created as for an unanswered question. | TC-CNT03-005-J05 | TC-CNT03-005-P05 | ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-06 | AC-SEC-CNT03-32-01 | Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | TC-CNT03-005-S01 (security) | - |  |
| AC-US-CNT03-005-07 | AC-SEC-CNT03-32-02 | Given a role that is not Content Owner, Tenant Administrator or Platform Administrator, when it calls API-CNT-23 or API-CNT-24, then the call is refused and logged. | TC-CNT03-005-S02 (security) | - | ST-CNT03-005-BE-04, ST-CNT03-005-BE-05, ST-CNT03-005-BE-06 |
| AC-US-CNT03-005-08 | AC-SEC-CNT03-32-06 | Given an item already resolved or flagged, when the same action is sent again, then it has no second effect and the status does not change. | TC-CNT03-005-S03 (security) | - | ST-CNT03-005-BE-03, ST-CNT03-005-BE-04 |
| AC-US-CNT03-005-09 | AC-SEC-CNT03-32-07 | Given add as answer, not relevant, flag or remove flag, when it is done, then the audit log records who, what and when. | TC-CNT03-005-S04 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-23 | TC-CNT03-005-C23 | ST-CNT03-005-BE-04 |
| API-CNT-24 | TC-CNT03-005-C24 | ST-CNT03-005-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT03-005-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-005-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT03-005-BE-04, ST-CNT03-005-BE-05, ST-CNT03-005-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| UnansweredReviewService | ST-CNT03-004-BE-01 | ST-CNT03-005-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT03-005-BE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-005-BE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-005-BE-01 | supporting unit test | SafetyNotifierPort: flagged |
| 2 | ST-CNT03-005-BE-02 | supporting unit test | NoOpSafetyNotifier: flagged |
| 3 | ST-CNT03-005-BE-03 | TC-CNT03-005-S03 | UnansweredTransitions: table |
| 4 | ST-CNT03-005-BE-05 | TC-CNT03-005-S02 | ResolveUnansweredDto: (action: addAsAnswer or notRelevant, text, topic) |
| 5 | ST-CNT03-005-BE-06 | TC-CNT03-005-S02 | FlagUnansweredDto: (flagged: true or false) |
| 6 | ST-CNT03-005-BE-04 | TC-CNT03-005-J01, TC-CNT03-005-P01, TC-CNT03-005-J02, TC-CNT03-005-P02, TC-CNT03-005-J03, TC-CNT03-005-P03, TC-CNT03-005-J04, TC-CNT03-005-P04, TC-CNT03-005-J05, TC-CNT03-005-P05, TC-CNT03-005-S02, TC-CNT03-005-S03, TC-CNT03-005-C23, TC-CNT03-005-C24 | UnansweredActionController: resolve, flag |

## 5. The sub-tasks

### ST-CNT03-005-BE-01 SafetyNotifierPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/safety-notifier.port.ts` (new). Test file: `backend/libs/assistant/src/ports/safety-notifier.port.spec.ts`. |
| Classes and methods | SafetyNotifierPort: flagged |
| What to do | Contract of flagged: input, answer and refusals as in the register of LLD section 3 (Implemented later by the safety notification (TBD-CNT03-05); only UnansweredReviewService.flag calls it.). |
| Depends on | UnansweredReviewService.flag (ST-CNT03-004-BE-01) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT03-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/ports/safety-notifier.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-005-BE-02 NoOpSafetyNotifier

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/safety-notifier.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/safety-notifier.fakes.spec.ts`. |
| Classes and methods | NoOpSafetyNotifier: flagged |
| What to do | `flagged`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT03-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/ports/safety-notifier.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-005-BE-03 UnansweredTransitions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/policies/unanswered-transitions.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/unanswered-transitions.policy.spec.ts`. |
| Classes and methods | UnansweredTransitions: table |
| What to do | `table`: ToReview to AddedAsDraft (resolve addAsAnswer), ToReview to NotRelevant (resolve notRelevant), ToReview to Flagged and Flagged to ToReview (flag); AddedAsDraft and NotRelevant are final, so a repeat is refused without change. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CNT03-005-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/policies/unanswered-transitions.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-005-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-005-BE-04 UnansweredActionController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/unanswered-action.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/unanswered-action.controller.spec.ts`. |
| Classes and methods | UnansweredActionController: resolve, flag |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call IdempotencyInterceptor.intercept, StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`resolve`:<br>1. Role check (role check; refusal logged).<br>2. StrictValidationPipe on the DTO.<br>3. IdempotencyInterceptor (a repeat has no second effect).<br>`flag`:<br>1. Role check (role check; refusal logged).<br>2. StrictValidationPipe on the DTO.<br>3. IdempotencyInterceptor (a repeat has no second effect).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); ResolveUnansweredDto (ST-CNT03-005-BE-05); FlagUnansweredDto (ST-CNT03-005-BE-06) |
| Test first | Cases TC-CNT03-005-C23, TC-CNT03-005-C24, TC-CNT03-005-J01, TC-CNT03-005-J02, TC-CNT03-005-J03, TC-CNT03-005-J04, TC-CNT03-005-J05, TC-CNT03-005-P01, TC-CNT03-005-P02, TC-CNT03-005-P03, TC-CNT03-005-P04, TC-CNT03-005-P05, TC-CNT03-005-S02, TC-CNT03-005-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/unanswered-action.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-CNT03-32-01; AC-SEC-CNT03-32-02; AC-SEC-CNT03-32-06; AC-SEC-CNT03-32-07 · A role that is not Content Owner, Tenant Administrator or Platform Administrator is refused on API-CNT-23 and 24 and logged; An item already resolved or flagged does not change when the same action is sent again; Also proved here, built in another card: AC-SEC-CNT03-32-01 A user of another tenant gets nothing from this tenant when listing or acting on unanswered items (built in ST-CNT03-004-BE-01, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) through UnansweredQuestionRepository.listPaged (LLD-EPIC-CUS-05)); AC-SEC-CNT03-32-07 Add as answer, not relevant, flag and remove flag are audited with who, what and when (built in ST-CNT03-004-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-005-C23, TC-CNT03-005-C24, TC-CNT03-005-J01, TC-CNT03-005-J02, TC-CNT03-005-J03, TC-CNT03-005-J04, TC-CNT03-005-J05, TC-CNT03-005-P01, TC-CNT03-005-P02, TC-CNT03-005-P03, TC-CNT03-005-P04, TC-CNT03-005-P05, TC-CNT03-005-S02, TC-CNT03-005-S03). The security test TC-CNT03-005-S02 of AC-SEC-CNT03-32-02 passes, and `@owasp A01 AC-SEC-CNT03-32-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT03-005-S03 of AC-SEC-CNT03-32-06 passes, and `@owasp A04 AC-SEC-CNT03-32-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-005-BE-05 ResolveUnansweredDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.spec.ts`. |
| Classes and methods | ResolveUnansweredDto: (action: addAsAnswer or notRelevant, text, topic) |
| What to do | 1. LLD says: (action: addAsAnswer or notRelevant, text, topic)<br>2. The fields of API-CNT-23 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field itemId (path) : string : required yes : An unanswered or model-answer item of the tenant<br>5. field action : addAsAnswer / notRelevant : required yes : Turns the item into a draft approved answer, or removes it from the list<br>6. field text : {en: string 10 to 1000, hi: string 0 to 1000} : required when addAsAnswer : English at least 10 characters; Hindi may be empty for a draft<br>7. field topic : string : required no : From the tenant's list<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-005-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-005-BE-06 FlagUnansweredDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/flag-unanswered.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/flag-unanswered.dto.spec.ts`. |
| Classes and methods | FlagUnansweredDto: (flagged: true or false) |
| What to do | 1. LLD says: (flagged: true or false)<br>2. The fields of API-CNT-23 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field itemId (path) : string : required yes : An unanswered or model-answer item of the tenant<br>5. field action : addAsAnswer / notRelevant : required yes : Turns the item into a draft approved answer, or removes it from the list<br>6. field text : {en: string 10 to 1000, hi: string 0 to 1000} : required when addAsAnswer : English at least 10 characters; Hindi may be empty for a draft<br>7. field topic : string : required no : From the tenant's list<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-005-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/flag-unanswered.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-005-BE-01 | - | - | `backend/libs/assistant/src/ports/safety-notifier.port.ts` | section 6, slice 5 |
| ST-CNT03-005-BE-02 | - | - | `backend/libs/assistant/src/ports/safety-notifier.fakes.ts` | section 6, slice 5 |
| ST-CNT03-005-BE-03 | AC-US-CNT03-005-08 | TC-CNT03-005-S03 | `backend/libs/assistant/src/policies/unanswered-transitions.policy.ts` | section 6, slice 5 |
| ST-CNT03-005-BE-04 | {blue}AC-US-CNT03-005-01, AC-US-CNT03-005-02, AC-US-CNT03-005-03, AC-US-CNT03-005-04, AC-US-CNT03-005-05, AC-US-CNT03-005-07, AC-US-CNT03-005-08 | TC-CNT03-005-J01, TC-CNT03-005-P01, TC-CNT03-005-J02, TC-CNT03-005-P02, TC-CNT03-005-J03, TC-CNT03-005-P03, TC-CNT03-005-J04, TC-CNT03-005-P04, TC-CNT03-005-J05, TC-CNT03-005-P05, TC-CNT03-005-S02, TC-CNT03-005-S03, TC-CNT03-005-C23, TC-CNT03-005-C24 | `backend/apps/admin-api/src/controllers/content/unanswered-action.controller.ts` | section 6, slice 5 |
| ST-CNT03-005-BE-05 | AC-US-CNT03-005-07 | TC-CNT03-005-S02 | `backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.ts` | section 6, slice 5 |
| ST-CNT03-005-BE-06 | AC-US-CNT03-005-07 | TC-CNT03-005-S02 | `backend/apps/admin-api/src/dtos/content/flag-unanswered.dto.ts` | section 6, slice 5 |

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
| P-10 | Flagging a model answer should tell the safety team (TBD-CNT03-05) | {blue}Port SafetyNotifierPort with a no-op stand-in; the audit entry is written either way{/blue} | open |
| TBD-CNT03-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
