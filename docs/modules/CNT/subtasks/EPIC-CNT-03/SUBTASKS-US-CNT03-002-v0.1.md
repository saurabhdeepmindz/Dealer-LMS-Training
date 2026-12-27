# Sub-tasks · US-CNT03-002 Platform adds, edits and publishes an approved answer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-002 Platform adds, edits and publishes an approved answer (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 13 (7 security) |
| Contracts | API-CNT-19, API-CNT-20 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-002-01 | AC-CNT03-31-03 | Given a new approved answer, when it is created (API-CNT-19), then it needs a customer question, an English answer, and at least one language; it is stored for the caller's tenant with the state Draft or In review as chosen, and the person and date are recorded. | TC-CNT03-002-J01 | TC-CNT03-002-P01 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| {blue}AC-US-CNT03-002-02{/blue} | AC-CNT03-31-04 | {blue}Given an answer text shorter than 10 characters, when it is saved, then the API refuses it and names the field.{/blue} | TC-CNT03-002-J02 | TC-CNT03-002-P02 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-03 | AC-CNT03-31-06 | Given an answer with no Hindi text, when a user asks to publish it (API-CNT-20), then the API refuses with a message that the Hindi answer is missing; saving it as a draft is allowed. | TC-CNT03-002-J03 | TC-CNT03-002-P03 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-04 | AC-CNT03-31-07 | Given an answer in the state Draft, In review or Retired, when the chat adapter asks for answers, then that answer is not returned; only answers in the state Approved or Published of the same tenant are returned. | TC-CNT03-002-J04 | TC-CNT03-002-P04 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-05 | AC-CNT03-31-09 | Given an approved answer, when a topic is chosen from the tenant's topic list (API-CNT-19, API-CNT-20), then the topic is stored with the answer; a topic that is not in the tenant's list is refused; the tenant can add a topic at any time. | TC-CNT03-002-J05 | TC-CNT03-002-P05 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-06 | AC-CNT03-31-12 | Given an answer, when it is marked as a suggested question of the avatar window (API-CNT-29 (US-CNT04-004)), then the mark is stored; the limit of 8 and the order are kept by EPIC-CNT-04. | TC-CNT03-002-J06 | TC-CNT03-002-P06 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-07 | AC-SEC-CNT03-31-01 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-002-S01 (security) | - |  |
| AC-US-CNT03-002-08 | AC-SEC-CNT03-31-02 | Given a role that is not Tenant Administrator or Content Owner (or a Dealer Administrator), when it calls API-SET-06 (US-TEN01-006) or API-CNT-19, then the call is refused and logged, even if the button is hidden. | TC-CNT03-002-S02 (security) | - | ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-09 | AC-SEC-CNT03-31-03 | Given a question or answer text with markup or script, when it is saved and shown in the table or the customer chat, then it is shown as plain text. | TC-CNT03-002-S03 (security) | - |  |
| {blue}AC-US-CNT03-002-10{/blue} | AC-SEC-CNT03-31-04 | {blue}Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error.{/blue} | TC-CNT03-002-S04 (security) | - | ST-CNT03-002-BE-06, ST-CNT03-002-BE-07, ST-CNT03-002-BE-08 |
| AC-US-CNT03-002-11 | AC-SEC-CNT03-31-06 | Given an answer in a state, when a change that is not an allowed step is asked (for example Retired to Published without review), then it is refused and the state is unchanged. | TC-CNT03-002-S05 (security) | - | ST-CNT03-002-BE-04 |
| AC-US-CNT03-002-12 | AC-SEC-CNT03-31-07 | Given a save sent twice by a double click, when the second arrives, then it has no second effect. | TC-CNT03-002-S06 (security) | - | ST-CNT03-002-BE-06 |
| AC-US-CNT03-002-13 | AC-SEC-CNT03-31-08 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-002-S07 (security) | - | ST-CNT03-002-BE-01, ST-CNT03-002-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-19 | TC-CNT03-002-C19 | ST-CNT03-002-BE-06 |
| API-CNT-20 | TC-CNT03-002-C20 | ST-CNT03-002-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT03-002-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT03-002-BE-06 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-002-BE-06 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CNT03-002-BE-06 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT03-002-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT03-002-BE-06, ST-CNT03-002-BE-07, ST-CNT03-002-BE-08 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-002-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT03-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedAnswerRepository | ST-CNT03-001-BE-03 | ST-CNT03-002-BE-01, ST-CNT03-002-BE-02, ST-CNT03-002-BE-03 |
| VideoFlagReaderPort | ST-CNT03-001-BE-05 | ST-CNT03-002-BE-03 |

## 4. Work order (test first)

Start with card ST-CNT03-002-BE-06: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-002-BE-06 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-002-BE-04 | TC-CNT03-002-S05 | ApprovedAnswerTransitions: table |
| 2 | ST-CNT03-002-BE-01 | TC-CNT03-002-J01, TC-CNT03-002-J02, TC-CNT03-002-J03, TC-CNT03-002-J04, TC-CNT03-002-J05, TC-CNT03-002-J06, TC-CNT03-002-S07 | ApprovedAnswerService: create, save, retire |
| 3 | ST-CNT03-002-BE-02 | supporting unit test | ApprovedAnswerReader: publishedFor, publishedPage, find |
| 4 | ST-CNT03-002-BE-03 | supporting unit test | ApprovedAnswerReaderAdapter: withVideo |
| 5 | ST-CNT03-002-BE-05 | TC-CNT03-002-S07 | AnswerChangeSummary: between |
| 6 | ST-CNT03-002-BE-07 | TC-CNT03-002-S04 | CreateAnswerDto: (question, text per language, topic, suggested) |
| 7 | ST-CNT03-002-BE-08 | TC-CNT03-002-S04 | UpdateAnswerDto: (baseVersion, fields, status) |
| 8 | ST-CNT03-002-BE-06 | TC-CNT03-002-P01, TC-CNT03-002-P02, TC-CNT03-002-P03, TC-CNT03-002-P04, TC-CNT03-002-P05, TC-CNT03-002-P06, TC-CNT03-002-S02, TC-CNT03-002-S04, TC-CNT03-002-S06, TC-CNT03-002-C19, TC-CNT03-002-C20 | ApprovedAnswerWriteController: create, update |

## 5. The sub-tasks

### ST-CNT03-002-BE-01 ApprovedAnswerService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/approved-answer.service.ts` (new). Test file: `backend/libs/content/src/services/approved-answer.service.spec.ts`. |
| Classes and methods | ApprovedAnswerService: create, save, retire |
| What to do | **Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`create`:<br>1. TopicRepository (CNT-02) checks the topic is in the tenant's list.<br>2. ApprovedAnswerRepository.nextCode gives A-nn.<br>3. In TransactionHelper.run: insert the answer (Draft) and version 1, AuditWriter.record with the new value.<br>`save`:<br>1. Read the answer (tenant filter).<br>2. ContentVersionService.assertBase refuses an older base version.<br>3. StatusTransitionPolicy.assertAllowed(ApprovedAnswerTransitions.table).<br>4. For approved: PublishPolicy.assertMayPublish and HindiRulePolicy.assertReadyToPublish.<br>5. In one transaction: update, new version with ContentVersionService.nextNumber, AuditWriter.record with AnswerChangeSummary.between(old, new) (who, what, when, old and new).<br>`retire`:<br>1. Read the answer of the tenant.<br>2. In one transaction set Retired, keep every version, AuditWriter.record.<br>3. The assistant stops using it at once because ApprovedAnswerReader returns approved answers only. |
| Depends on | TopicRepository.listForTenant (owner epic or framework; use the stand-in port until it exists); ApprovedAnswerRepository.nextCode (ST-CNT03-001-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ContentVersionService.assertBase (owner epic or framework; use the stand-in port until it exists); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); PublishPolicy.assertMayPublish (owner epic or framework; use the stand-in port until it exists); HindiRulePolicy.assertReadyToPublish (owner epic or framework; use the stand-in port until it exists); AnswerChangeSummary.between (ST-CNT03-002-BE-05); ApprovedAnswerTransitions.table (ST-CNT03-002-BE-04); ApprovedAnswerReader (ST-CNT03-002-BE-02) |
| Test first | Cases TC-CNT03-002-J01, TC-CNT03-002-J02, TC-CNT03-002-J03, TC-CNT03-002-J04, TC-CNT03-002-J05, TC-CNT03-002-J06, TC-CNT03-002-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/approved-answer.service.ts` |
| OWASP | A09 · AC-SEC-CNT03-31-08 · Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT03-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-J01, TC-CNT03-002-J02, TC-CNT03-002-J03, TC-CNT03-002-J04, TC-CNT03-002-J05, TC-CNT03-002-J06, TC-CNT03-002-S07). The security test TC-CNT03-002-S07 of AC-SEC-CNT03-31-08 passes, and `@owasp A09 AC-SEC-CNT03-31-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-02 ApprovedAnswerReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/approved-answer-reader.service.ts` (new). Test file: `backend/libs/content/src/services/approved-answer-reader.service.spec.ts`. |
| Classes and methods | ApprovedAnswerReader: publishedFor, publishedPage, find |
| What to do | `publishedFor`: Return the approved version of each answer of the tenant in one language (question, text, code, topic); status approved only; tenant from TenantContext.requireTenant, never from a parameter.<br>`publishedPage`:<br>1. Tenant from TenantContext.requireTenant, never a parameter.<br>2. ApprovedAnswerRepository.listPublished with cursor and limit; status approved only; return the approved version text.<br>`find`: Read the answer of the tenant; return the approved version only when status is approved, else none. |
| Depends on | ApprovedAnswerRepository.listPublished (ST-CNT03-001-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT03-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/approved-answer-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-03 ApprovedAnswerReaderAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/approved-answer-reader.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/approved-answer-reader.adapter.spec.ts`. |
| Classes and methods | ApprovedAnswerReaderAdapter: withVideo |
| What to do | `withVideo`: Filter the given answer ids to the approved ones and keep those with a published video, using VideoFlagReaderPort.flagsFor. |
| Depends on | ApprovedAnswerRepository.findForTenant (ST-CNT03-001-BE-03); VideoFlagReaderPort.flagsFor (ST-CNT03-001-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT03-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/adapters/approved-answer-reader.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-04 ApprovedAnswerTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/approved-answer-transitions.policy.ts` (new). Test file: `backend/libs/content/src/policies/approved-answer-transitions.policy.spec.ts`. |
| Classes and methods | ApprovedAnswerTransitions: table |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`: Draft to InReview, InReview to Draft (returned), InReview to Approved, Approved to Draft (new version), and Draft, InReview or Approved to Retired; Retired is final. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CNT03-002-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/approved-answer-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CNT03-31-06 · A status change that is not an allowed step (retired to approved without review) is refused and the state is unchanged |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-S05). The security test TC-CNT03-002-S05 of AC-SEC-CNT03-31-06 passes, and `@owasp A04 AC-SEC-CNT03-31-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-05 AnswerChangeSummary

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/answer-change-summary.service.ts` (new). Test file: `backend/libs/content/src/services/answer-change-summary.service.spec.ts`. |
| Classes and methods | AnswerChangeSummary: between |
| What to do | `between`: Compare question, text in each language, topic and status of the two versions; return the changed fields with old and new value, no more. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CNT03-002-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/answer-change-summary.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-S07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-06 ApprovedAnswerWriteController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/approved-answer-write.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/approved-answer-write.controller.spec.ts`. |
| Classes and methods | ApprovedAnswerWriteController: create, update |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`create`:<br>1. Role check (role check: Tenant Administrator or Content Owner only).<br>2. StrictValidationPipe refuses a wrong type, length or range (field named).<br>3. Idempotency-Key required (a double click has no second effect).<br>4. Errors go to StandardErrorFilter.<br>`update`:<br>1. Role check (role check: Tenant Administrator or Content Owner only).<br>2. StrictValidationPipe refuses a wrong type, length or range (field named).<br>3. Idempotency-Key required (a double click has no second effect).<br>4. Errors go to StandardErrorFilter.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); CreateAnswerDto (ST-CNT03-002-BE-07); UpdateAnswerDto (ST-CNT03-002-BE-08) |
| Test first | Cases TC-CNT03-002-C19, TC-CNT03-002-C20, TC-CNT03-002-P01, TC-CNT03-002-P02, TC-CNT03-002-P03, TC-CNT03-002-P04, TC-CNT03-002-P05, TC-CNT03-002-P06, TC-CNT03-002-S02, TC-CNT03-002-S04, TC-CNT03-002-S06. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/approved-answer-write.controller.ts` |
| OWASP | A01, A03, A04 · AC-SEC-CNT03-31-01; AC-SEC-CNT03-31-02; AC-SEC-CNT03-31-03; AC-SEC-CNT03-31-04; AC-SEC-CNT03-31-07 · A role that is not Tenant Administrator or Content Owner (or a Dealer Administrator) is refused on API-CNT-19 and the settings save; A wrong type, length or range in any field is refused with the standard error (answers here; name and limit in the settings save of LLD-EPIC-TEN-01); A save sent twice by a double click has no second effect; Also proved here, built in another card: AC-SEC-CNT03-31-01 A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) (built in ST-CNT03-001-BE-03, Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)); AC-SEC-CNT03-31-03 Question and answer text with markup or script is shown as text in the table and the customer chat (built in ST-CNT03-001-BE-11, Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-C19, TC-CNT03-002-C20, TC-CNT03-002-P01, TC-CNT03-002-P02, TC-CNT03-002-P03, TC-CNT03-002-P04, TC-CNT03-002-P05, TC-CNT03-002-P06, TC-CNT03-002-S02, TC-CNT03-002-S04, TC-CNT03-002-S06). The security test TC-CNT03-002-S02 of AC-SEC-CNT03-31-02 passes, and `@owasp A01 AC-SEC-CNT03-31-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT03-002-S04 of AC-SEC-CNT03-31-04 passes, and `@owasp A03 AC-SEC-CNT03-31-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT03-002-S06 of AC-SEC-CNT03-31-07 passes, and `@owasp A04 AC-SEC-CNT03-31-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-07 CreateAnswerDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/create-answer.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/create-answer.dto.spec.ts`. |
| Classes and methods | CreateAnswerDto: (question, text per language, topic, suggested) |
| What to do | 1. LLD says: (question, text per language, topic, suggested)<br>2. The fields of API-CNT-19 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field question : {en: string 3 to 300, hi: string 0 to 300} : required yes : The customer question wording, English required<br>5. field text : {en: string 10 to 1000, hi: string 0 to 1000} : required yes : English required, at least 10 characters<br>6. field topic : string : required no : From the tenant's topic list; a topic not in the list is refused<br>7. field status : draft / inReview : required no : Default draft<br>8. field fromItemId : string : required no : The unanswered item this answer came from (API-CNT-23)<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/create-answer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-002-BE-08 UpdateAnswerDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/update-answer.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/update-answer.dto.spec.ts`. |
| Classes and methods | UpdateAnswerDto: (baseVersion, fields, status) |
| What to do | 1. LLD says: (baseVersion, fields, status)<br>2. The fields of API-CNT-19 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field question : {en: string 3 to 300, hi: string 0 to 300} : required yes : The customer question wording, English required<br>5. field text : {en: string 10 to 1000, hi: string 0 to 1000} : required yes : English required, at least 10 characters<br>6. field topic : string : required no : From the tenant's topic list; a topic not in the list is refused<br>7. field status : draft / inReview : required no : Default draft<br>8. field fromItemId : string : required no : The unanswered item this answer came from (API-CNT-23)<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/update-answer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-002-BE-01 | AC-US-CNT03-002-01, {blue}AC-US-CNT03-002-02, AC-US-CNT03-002-03, AC-US-CNT03-002-04, AC-US-CNT03-002-05, AC-US-CNT03-002-06, AC-US-CNT03-002-13 | TC-CNT03-002-J01, TC-CNT03-002-J02, TC-CNT03-002-J03, TC-CNT03-002-J04, TC-CNT03-002-J05, TC-CNT03-002-J06, TC-CNT03-002-S07 | `backend/libs/content/src/services/approved-answer.service.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-02 | - | - | `backend/libs/content/src/services/approved-answer-reader.service.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-03 | - | - | `backend/libs/content/src/adapters/approved-answer-reader.adapter.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-04 | AC-US-CNT03-002-11 | TC-CNT03-002-S05 | `backend/libs/content/src/policies/approved-answer-transitions.policy.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-05 | AC-US-CNT03-002-13 | TC-CNT03-002-S07 | `backend/libs/content/src/services/answer-change-summary.service.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-06 | AC-US-CNT03-002-01, {blue}AC-US-CNT03-002-02, AC-US-CNT03-002-03, AC-US-CNT03-002-04, AC-US-CNT03-002-05, AC-US-CNT03-002-06, AC-US-CNT03-002-08, {blue}AC-US-CNT03-002-10, AC-US-CNT03-002-12 | TC-CNT03-002-P01, TC-CNT03-002-P02, TC-CNT03-002-P03, TC-CNT03-002-P04, TC-CNT03-002-P05, TC-CNT03-002-P06, TC-CNT03-002-S02, TC-CNT03-002-S04, TC-CNT03-002-S06, TC-CNT03-002-C19, TC-CNT03-002-C20 | `backend/apps/admin-api/src/controllers/content/approved-answer-write.controller.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-07 | {blue}AC-US-CNT03-002-10 | TC-CNT03-002-S04 | `backend/apps/admin-api/src/dtos/content/create-answer.dto.ts` | section 6, slice 2 |
| ST-CNT03-002-BE-08 | {blue}AC-US-CNT03-002-10 | TC-CNT03-002-S04 | `backend/apps/admin-api/src/dtos/content/update-answer.dto.ts` | section 6, slice 2 |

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
| P-4 | Ports defined in higher libraries are said to be 'implemented by content' (ApprovedQuestionSourcePort, VehicleModelSourcePort) | {blue}Content gives ApprovedAnswerReader and VehicleModelService; the adapters sit in libs/assistant and libs/learning (B3). The two owners confirm{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
