# Sub-tasks · US-CUS05-002 Platform decides whether the fallback answer may be used and counts its use per tenant

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-002 Platform decides whether the fallback answer may be used and counts its use per tenant |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-01, TBD-CUS05-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-002-01 | AC-CUS-05-X-15 | Given the tenant has switched the fallback off, when no approved answer fits, then no question goes to the language model and the customer is answered only from approved answers. | TC-CUS05-002-J01 | TC-CUS05-002-P01 | ST-CUS05-002-BE-01 |
| AC-US-CUS05-002-02 | AC-CUS-05-X-16 | Given the tenant's fallback usage limit (FR-006) is reached, when the next question has no approved answer, then no question goes to the language model; the usage count is per tenant and not shared with other tenants. | TC-CUS05-002-J02 | TC-CUS05-002-P02 | ST-CUS05-002-BE-01 |
| AC-US-CUS05-002-03 | AC-SEC-CUS-05-X-10 | Given a tenant's fallback usage limit and a request rate beyond the stated rate, when a question is sent, then the fallback is not called past the limit and the request is limited with the standard error. | TC-CUS05-002-S01 (security) | - | ST-CUS05-002-BE-01 |
| AC-US-CUS05-002-04 | AC-SEC-CUS-05-X-11 | Given an error inside the answer check or the settings lookup, when the question is handled, then the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. | TC-CUS05-002-S02 (security) | - | ST-CUS05-002-BE-01, ST-CUS05-002-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS05-002-BE-01 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS05-002-BE-01 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-CUS05-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantSettingsProvider | ST-CUS05-001-BE-02 | ST-CUS05-002-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS05-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-002-BE-04 | TC-CUS05-002-S02 | FallbackNotAllowedException: toBody |
| 2 | ST-CUS05-002-BE-02 | supporting unit test | ChatPolicyPort: mayUse, reportUse |
| 3 | ST-CUS05-002-BE-03 | supporting unit test | InMemoryChatPolicy: mayUse, reportUse, seed |
| 4 | ST-CUS05-002-BE-01 | TC-CUS05-002-J01, TC-CUS05-002-P01, TC-CUS05-002-J02, TC-CUS05-002-P02, TC-CUS05-002-S01, TC-CUS05-002-S02 | FallbackLimitPolicy: isAllowed, recordUse |

## 5. The sub-tasks

### ST-CUS05-002-BE-01 FallbackLimitPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/policies/fallback-limit.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/fallback-limit.policy.spec.ts`. |
| Classes and methods | FallbackLimitPolicy: isAllowed, recordUse |
| What to do | **Call RateLimiter** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01) for control A04; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`isAllowed`:<br>1. Run inside FailClosedRunner.run (control: any error in this check or in the settings lookup means not allowed, the failure is logged without personal data and nothing is counted).<br>2. AssistantSettingsProvider.read for the switch and the recorded acceptance; switch off or no acceptance means not allowed.<br>3. RateLimiter.hit on the session's fallback rule (control: a rate beyond the stated rate means not allowed).<br>4. ChatPolicyPort.mayUse(tenant, 'model_calls') answers from the live counter of EPIC-TNT-02; at the limit answer not allowed and write AuditWriter.record.<br>5. Otherwise allowed.<br>`recordUse`: ChatPolicyPort.reportUse with the use id of the answer when the fallback answer is actually given; the same id twice counts once (UsageMeter of EPIC-TNT-02). This epic keeps no count of its own.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); AssistantSettingsProvider.read (ST-CUS05-001-BE-02); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); ChatPolicyPort.mayUse (ST-CUS05-002-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CUS05-002-J01, TC-CUS05-002-J02, TC-CUS05-002-P01, TC-CUS05-002-P02, TC-CUS05-002-S01, TC-CUS05-002-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/fallback-limit.policy.ts` |
| OWASP | A04 · AC-SEC-CUS-05-X-10; AC-SEC-CUS-05-X-11 · A tenant's fallback usage limit and a request rate beyond the stated rate - when a question is sent : the fallback is not called past the limit and the request is limited with the standard error.; An error inside the answer check or the settings lookup - when the question is handled : the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-002-J01, TC-CUS05-002-J02, TC-CUS05-002-P01, TC-CUS05-002-P02, TC-CUS05-002-S01, TC-CUS05-002-S02). The security test TC-CUS05-002-S01 of AC-SEC-CUS-05-X-10 passes, and `@owasp A04 AC-SEC-CUS-05-X-10` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-002-S02 of AC-SEC-CUS-05-X-11 passes, and `@owasp A04 AC-SEC-CUS-05-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-002-BE-02 ChatPolicyPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/chat-policy.port.ts` (new). Test file: `backend/libs/assistant/src/ports/chat-policy.port.spec.ts`. |
| Classes and methods | ChatPolicyPort: mayUse, reportUse |
| What to do | Contract of mayUse: input, answer and refusals as in the register of LLD section 3 (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.).<br>`mayUse`: Contract of reportUse: input, answer and refusals as in the register of LLD section 3 (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.). |
| Depends on | InMemoryChatPolicy (ST-CUS05-002-BE-03) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS05-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/chat-policy.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-002-BE-03 InMemoryChatPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/ports/chat-policy.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/chat-policy.fakes.spec.ts`. |
| Classes and methods | InMemoryChatPolicy: mayUse, reportUse, seed |
| What to do | `mayUse`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`reportUse`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS05-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/chat-policy.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-002-BE-04 FallbackNotAllowedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/fallback-not-allowed.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/fallback-not-allowed.exception.spec.ts`. |
| Classes and methods | FallbackNotAllowedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-002-S02. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/fallback-not-allowed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-002-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-002-BE-01 | AC-US-CUS05-002-01, AC-US-CUS05-002-02, AC-US-CUS05-002-03, AC-US-CUS05-002-04 | TC-CUS05-002-J01, TC-CUS05-002-P01, TC-CUS05-002-J02, TC-CUS05-002-P02, TC-CUS05-002-S01, TC-CUS05-002-S02 | `backend/libs/assistant/src/policies/fallback-limit.policy.ts` | section 6, slice 2 |
| ST-CUS05-002-BE-02 | - | - | `backend/libs/assistant/src/ports/chat-policy.port.ts` | section 6, slice 2 |
| ST-CUS05-002-BE-03 | - | - | `backend/libs/assistant/src/ports/chat-policy.fakes.ts` | section 6, slice 2 |
| ST-CUS05-002-BE-04 | AC-US-CUS05-002-04 | TC-CUS05-002-S02 | `backend/libs/assistant/src/errors/fallback-not-allowed.exception.ts` | section 6, slice 2 |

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
| TBD-CUS05-01/TBD-CUS05-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
