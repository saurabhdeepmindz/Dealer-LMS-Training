# Sub-tasks · US-TNT02-009 Platform gives the conversation chat the set, limits and switches and receives each use (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-009 Platform gives the conversation chat the set, limits and switches and receives each use (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 5 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TNT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-009-01 | AC-TNT02-45-04 | Given the platform default set is saved or a mapping changed, when a tenant starts its next session, then the chat receives the new set; a session already running keeps the set it started with. | - | TC-TNT02-009-P01 | ST-TNT02-009-BE-01, ST-TNT02-009-BE-02 |
| AC-US-TNT02-009-02 | AC-TNT02-45-10 | Given any set, default or own, when the chat asks for the session settings, then the answer has no field that can switch off the safety rules: answers only from the tenant's approved content, introduced as an AI, subtitles always on. | - | TC-TNT02-009-P02 | ST-TNT02-009-BE-01, ST-TNT02-009-BE-02 |
| AC-US-TNT02-009-03 | AC-TNT02-45-13 | Given no tenant value, when a voice conversation starts, then the chat receives 300 seconds, the platform default. | - | TC-TNT02-009-P03 | ST-TNT02-009-BE-01, ST-TNT02-009-BE-02 |
| AC-US-TNT02-009-04 | AC-TNT02-46-04 | Given a switch for the language-model fallback, WhatsApp sharing or public API access is off for a tenant, when the chat or a customer uses it, then it is refused at once. | - | TC-TNT02-009-P04 | ST-TNT02-009-BE-01, ST-TNT02-009-BE-02 |
| AC-US-TNT02-009-05 | AC-TNT02-46-09 | Given the language-model fallback limit of a tenant is reached or its switch is off, when a question has no approved answer, then the chat is told to answer only from the standard answers. | - | TC-TNT02-009-P05 | ST-TNT02-009-BE-01, ST-TNT02-009-BE-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-TNT02-009-BE-01 |
| ReplayGuard | ST-PLT01-017-BE-02 | ST-TNT02-009-BE-02 |
| SignatureGuard | ST-PLT01-017-BE-03 | ST-TNT02-009-BE-02 |
| SignatureVerifier | ST-PLT01-017-BE-01 | ST-TNT02-009-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ModelCatalogueService | ST-TNT02-001-BE-04 | ST-TNT02-009-BE-01 |
| TenantModelMappingService | ST-TNT02-002-BE-03 | ST-TNT02-009-BE-01 |
| TenantLimitService | ST-TNT02-003-BE-03 | ST-TNT02-009-BE-01 |
| UsageMeter | ST-TNT02-004-BE-01 | ST-TNT02-009-BE-01 |
| LimitChecker | ST-TNT02-005-BE-01 | ST-TNT02-009-BE-01 |

## 4. Work order (test first)

Start with card ST-TNT02-009-BE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-009-BE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-009-BE-01 | supporting unit test | ChatPolicyService: session, mayUse, reportUse |
| 2 | ST-TNT02-009-BE-02 | TC-TNT02-009-E01, TC-TNT02-009-P01, TC-TNT02-009-E02, TC-TNT02-009-P02, TC-TNT02-009-E03, TC-TNT02-009-P03, TC-TNT02-009-E04, TC-TNT02-009-P04, TC-TNT02-009-E05, TC-TNT02-009-P05 | ChatPolicyController: session, mayUse, reportUse |

## 5. The sub-tasks

### ST-TNT02-009-BE-01 ChatPolicyService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/chat-policy.service.ts` (new). Test file: `backend/libs/tenants/src/services/chat-policy.service.spec.ts`. |
| Classes and methods | ChatPolicyService: session, mayUse, reportUse |
| What to do | `session`: Read the tenant from the chat's session; return the active set (TenantModelMappingService.read or the default), the voice length and the switches (TenantLimitService.read). No provider key is ever returned.<br>`mayUse`: Call LimitChecker.mayUse; on any failure return 'not allowed' for the paid capabilities.<br>`reportUse`: Pass the use to UsageMeter.record once per use id. |
| Depends on | TenantModelMappingService.read (ST-TNT02-002-BE-03); ModelCatalogueService.readDefault (ST-TNT02-001-BE-04); TenantLimitService.read (ST-TNT02-003-BE-03); LimitChecker.mayUse (ST-TNT02-005-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); UsageMeter.record (ST-TNT02-004-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/chat-policy.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-009-BE-02 ChatPolicyController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/voice-gateway/src/controllers/chat-policy.controller.ts` (new). Test file: `backend/apps/voice-gateway/src/controllers/chat-policy.controller.spec.ts`. |
| Classes and methods | ChatPolicyController: session, mayUse, reportUse |
| What to do | `session`:<br>1. Check the signature with SignatureGuard (SignatureVerifier and ReplayGuard of the platform); refuse an unsigned or replayed call.<br>2. Take the tenant from the verified chat session; call ChatPolicyService.session; return names and numbers only, never a provider key.<br>`mayUse`: Check the signature as above; call ChatPolicyService.mayUse with tenant and capability from the session; any failure answers 'not allowed' for the paid capabilities (fail closed).<br>`reportUse`: Check the signature as above; the body carries use id, capability, engine and amount only; call ChatPolicyService.reportUse once; a use id seen before gives the first answer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); ChatPolicyService.session (ST-TNT02-009-BE-01) |
| Test first | Cases TC-TNT02-009-E01, TC-TNT02-009-E02, TC-TNT02-009-E03, TC-TNT02-009-E04, TC-TNT02-009-E05, TC-TNT02-009-P01, TC-TNT02-009-P02, TC-TNT02-009-P03, TC-TNT02-009-P04, TC-TNT02-009-P05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/voice-gateway/src/controllers/chat-policy.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-009-E01, TC-TNT02-009-E02, TC-TNT02-009-E03, TC-TNT02-009-E04, TC-TNT02-009-E05, TC-TNT02-009-P01, TC-TNT02-009-P02, TC-TNT02-009-P03, TC-TNT02-009-P04, TC-TNT02-009-P05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-009-BE-01 | AC-US-TNT02-009-01, AC-US-TNT02-009-02, AC-US-TNT02-009-03, AC-US-TNT02-009-04, AC-US-TNT02-009-05 | - | `backend/libs/tenants/src/services/chat-policy.service.ts` | section 6, slice 9 |
| ST-TNT02-009-BE-02 | AC-US-TNT02-009-01, AC-US-TNT02-009-02, AC-US-TNT02-009-03, AC-US-TNT02-009-04, AC-US-TNT02-009-05 | TC-TNT02-009-E01, TC-TNT02-009-P01, TC-TNT02-009-E02, TC-TNT02-009-P02, TC-TNT02-009-E03, TC-TNT02-009-P03, TC-TNT02-009-E04, TC-TNT02-009-P04, TC-TNT02-009-E05, TC-TNT02-009-P05 | `backend/apps/voice-gateway/src/controllers/chat-policy.controller.ts` | section 6, slice 9 |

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
| TBD-TNT02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
