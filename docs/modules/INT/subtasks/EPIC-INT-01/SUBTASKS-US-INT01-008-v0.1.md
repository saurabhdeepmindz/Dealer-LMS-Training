# Sub-tasks · US-INT01-008 A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-008 A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 6 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-008-01 | AC-INT01-X-23 | Given a key with only the action 'read progress', when it calls an operation for another action (for example issue a certificate), then the call is refused and logged; when it calls a read-progress operation, then the answer is given for its own tenant only. | TC-INT01-008-J01 | TC-INT01-008-P01 | ST-INT01-008-BE-01 |
| {blue}AC-US-INT01-008-02{/blue} | AC-INT01-X-27 | {blue}Given each key has a call rate limit (a default of 60 calls a minute, set per key by the Tenant Administrator within the tenant limit), when a call exceeds it, then it is refused with the limit error and the limit headers (X-RateLimit-Limit, X-RateLimit-Remaining, suggested names in the contract) and the next call after the window is accepted.{/blue} | TC-INT01-008-J02 | TC-INT01-008-P02 | ST-INT01-008-BE-01 |
| AC-US-INT01-008-03 | AC-INT01-X-28 | Given a key is used, when a call is accepted, then the use count of the key goes up by one and its last used time is updated; a refused call is counted separately. | TC-INT01-008-J03 | TC-INT01-008-P03 | ST-INT01-008-BE-01 |
| AC-US-INT01-008-04 | AC-SEC-INT01-X-11 | Given calls above the rate limit of a key, a page size above the maximum, or a request above the size limit, when they are sent, then they are refused or limited with the standard error. | TC-INT01-008-S01 (security) | - | ST-INT01-008-BE-03 |
| AC-US-INT01-008-05 | AC-SEC-INT01-X-16 | Given an outside call with an expired, revoked or unknown key, when it is made, then the answer does not say which of the three it is. | TC-INT01-008-S02 (security) | - | ST-INT01-008-BE-02 |
| AC-US-INT01-008-06 | AC-SEC-INT01-X-17 | Given many failed calls with wrong keys from one source, when the limit is passed, then further calls from it are limited and an alert is raised. | TC-INT01-008-S03 (security) | - | ST-INT01-008-BE-05 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT01-008-BE-01 |
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-INT01-008-BE-02 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-INT01-008-BE-03, ST-INT01-008-BE-05 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-INT01-008-BE-03 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-INT01-008-BE-05 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT01-008-BE-08 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-INT01-008-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantFromCredential | ST-INT01-002-BE-01 | ST-INT01-008-BE-01 |
| ApiKeyRepository | ST-INT01-005-BE-03 | ST-INT01-008-BE-02 |

## 4. Work order (test first)

Start with card ST-INT01-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-008-BE-08 | supporting unit test | CreateApiKeyUsageMigration: up, down |
| 2 | ST-INT01-008-BE-06 | supporting unit test | ApiKeyUsage: (model) |
| 3 | ST-INT01-008-BE-07 | supporting unit test | ApiKeyUsageRepository: increment, readPeriod |
| 4 | ST-INT01-008-BE-01 | TC-INT01-008-J01, TC-INT01-008-P01, TC-INT01-008-J02, TC-INT01-008-P02, TC-INT01-008-J03, TC-INT01-008-P03 | ApiKeyGuard: canActivate |
| 5 | ST-INT01-008-BE-02 | TC-INT01-008-S02 | ApiKeyAuthService: authenticate, checkAction |
| 6 | ST-INT01-008-BE-03 | TC-INT01-008-S01 | KeyRateLimiter: hit, remaining |
| 7 | ST-INT01-008-BE-04 | supporting unit test | UsageCounter: recordAccepted, recordRefused, read |
| 8 | ST-INT01-008-BE-05 | TC-INT01-008-S03 | FailedKeyWatch: recordFailure |

## 5. The sub-tasks

### ST-INT01-008-BE-01 ApiKeyGuard

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/security/src/guards/api-key.guard.ts` (FailClosedRunner, SecurityHeadersInterceptor). Test file: `libs/security/src/guards/api-key.guard.spec.ts`. |
| Classes and methods | ApiKeyGuard: canActivate |
| What to do | `canActivate`:<br>1. Read the key from the header.<br>2. ApiKeyAuthService.authenticate.<br>3. TenantFromCredential.fix sets the tenant from the key.<br>4. checkAction for the operation.<br>5. KeyRateLimiter.hit.<br>6. Any error inside these steps is a refusal (FailClosedRunner.run).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ApiKeyAuthService.authenticate (ST-INT01-008-BE-02); TenantFromCredential.fix (ST-INT01-002-BE-01); KeyRateLimiter.hit (ST-INT01-008-BE-03); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Cases TC-INT01-008-J01, TC-INT01-008-J02, TC-INT01-008-J03, TC-INT01-008-P01, TC-INT01-008-P02, TC-INT01-008-P03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/api-key.guard.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-008-J01, TC-INT01-008-J02, TC-INT01-008-J03, TC-INT01-008-P01, TC-INT01-008-P02, TC-INT01-008-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-02 ApiKeyAuthService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/api-key-auth.service.ts` (TokenFactory, NeutralAnswerPolicy, TenantContext). Test file: `libs/integrations/src/services/api-key-auth.service.spec.ts`. |
| Classes and methods | ApiKeyAuthService: authenticate, checkAction |
| What to do | **Call NeutralAnswerPolicy.respond** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11) for control A07; do not rebuild it.<br>`authenticate`:<br>1. TokenFactory.hashForStore over the presented key; look up by hash (ApiKeyRepository.findByHash).<br>2. Refuse an unknown, expired or revoked key with one neutral answer that does not say which (NeutralAnswerPolicy.respond).<br>3. Check the tenant of the data against the key's tenant and the allowed action.<br>4. FailedKeyWatch.recordFailure on a miss.<br>`checkAction`:<br>1. Take the operation id of the call and the allowedActions of the key.<br>2. When the operation is not in the list throw ActionNotAllowedException (403) and write a security-log entry naming the key id, not the key.<br>3. Check that the tenant of the data asked for is the tenant of the key; a mismatch returns nothing, as for a missing record. |
| Depends on | TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); ApiKeyRepository.findByHash (ST-INT01-005-BE-03); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); FailedKeyWatch.recordFailure (ST-INT01-008-BE-05) |
| Test first | Cases TC-INT01-008-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key-auth.service.ts` |
| OWASP | A07 · AC-SEC-INT01-X-16 · An expired, revoked or unknown key gets one answer that does not say which |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-008-S02). The security test TC-INT01-008-S02 of AC-SEC-INT01-X-16 passes, and `@owasp A07 AC-SEC-INT01-X-16` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-03 KeyRateLimiter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/key-rate-limiter.service.ts` (RateLimiter, RequestLimitsPolicy, CachePort). Test file: `libs/integrations/src/services/key-rate-limiter.service.spec.ts`. |
| Classes and methods | KeyRateLimiter: hit, remaining |
| What to do | **Call RateLimiter.hit** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01) for control A04; do not rebuild it.<br>`hit`:<br>1. Window of the key's own rate per minute (RateLimiter.hit with the key id); above it the call is refused with 429 and the rate-limit headers.<br>2. Page size above 100 or a body above the limit is refused (RequestLimitsPolicy.assertWithin).<br>3. UsageCounter.recordAccepted raises the use count and last used time; recordRefused counts a refused call separately.<br>`remaining`:<br>1. Read the window counter of the key (RateLimiter.peek) and subtract it from the key's rate.<br>2. Return the number left and the seconds until the window ends, for the headers X-RateLimit-Limit and X-RateLimit-Remaining (names suggested). |
| Depends on | RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); UsageCounter.recordAccepted (ST-INT01-008-BE-04) |
| Test first | Cases TC-INT01-008-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/key-rate-limiter.service.ts` |
| OWASP | A04 · AC-SEC-INT01-X-11 · Calls above the key's rate, page size above the maximum or a request above the size limit are refused or limited |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-008-S01). The security test TC-INT01-008-S01 of AC-SEC-INT01-X-11 passes, and `@owasp A04 AC-SEC-INT01-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-04 UsageCounter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/usage-counter.service.ts` (CachePort). Test file: `libs/integrations/src/services/usage-counter.service.spec.ts`. |
| Classes and methods | UsageCounter: recordAccepted, recordRefused, read |
| What to do | `recordAccepted`:<br>1. Raise calls by one in api_key_usage for the key and today (ApiKeyUsageRepository.increment) and set last_used_at on the key.<br>2. Do it after the answer is decided and never let a failure here change the answer of the call.<br>`recordRefused`: Raise refused by one for the key and today; a call with an unknown key has no key id and is counted by FailedKeyWatch instead.<br>`read`:<br>1. Read the rows of the key for the period (ApiKeyUsageRepository.readPeriod) and add calls and refused.<br>2. A key never used returns 0, 0 and lastUsedAt empty. |
| Depends on | ApiKeyUsageRepository.increment (ST-INT01-008-BE-07); FailedKeyWatch (ST-INT01-008-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/usage-counter.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-05 FailedKeyWatch

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/failed-key-watch.service.ts` (RateLimiter, SecurityEventEmitter). Test file: `libs/integrations/src/services/failed-key-watch.service.spec.ts`. |
| Classes and methods | FailedKeyWatch: recordFailure |
| What to do | **Call SecurityEventEmitter.emit** (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) for control A07; do not rebuild it.<br>`recordFailure`:<br>1. RateLimiter.hit per source address on failed keys; past the limit further calls from it are limited.<br>2. SecurityEventEmitter.emit raises the alert when the number of failed keys passes the threshold. |
| Depends on | RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-INT01-008-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/failed-key-watch.service.ts` |
| OWASP | A07 · AC-SEC-INT01-X-17 · Many failed keys from one source are limited and raise an alert |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-008-S03). The security test TC-INT01-008-S03 of AC-SEC-INT01-X-17 passes, and `@owasp A07 AC-SEC-INT01-X-17` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-06 ApiKeyUsage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/api-key-usage.model.ts` (BaseModel). Test file: `libs/integrations/src/models/api-key-usage.model.spec.ts`. |
| Classes and methods | ApiKeyUsage: (model) |
| What to do | 1. Table api_key_usage: key_id, tenant_id, day, calls, refused<br>2. Rule: One row per key and day; counters raised on every call |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT01-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/api-key-usage.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-07 ApiKeyUsageRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/repositories/api-key-usage/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/api-key-usage/contract.spec.ts`. |
| Classes and methods | ApiKeyUsageRepository: increment, readPeriod |
| What to do | `increment`:<br>1. Raise the counter of table api_key_usage by one with one conditional update (the WHERE clause holds the limit not yet reached), so that two callers at the same moment cannot pass the limit.<br>2. Say how many rows changed; 0 means the limit was used up.<br>3. No raw SQL text is built from input. Columns are in LLD section 5: key_id, tenant_id, day, calls, refused<br>`readPeriod`:<br>1. List rows of table api_key_usage for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: key_id, tenant_id, day, calls, refused |
| Depends on | ApiKeyUsage (ST-INT01-008-BE-06) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT01-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/repositories/api-key-usage/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-008-BE-08 CreateApiKeyUsageMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_api_key_usage.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateApiKeyUsageMigration: up, down |
| What to do | `up`:<br>1. Create table api_key_usage with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of api_key_usage: key_id, tenant_id, day, calls, refused<br>`down`: Drop api_key_usage in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT01-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_api_key_usage.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-008-BE-01 | AC-US-INT01-008-01, {blue}AC-US-INT01-008-02, AC-US-INT01-008-03 | TC-INT01-008-J01, TC-INT01-008-P01, TC-INT01-008-J02, TC-INT01-008-P02, TC-INT01-008-J03, TC-INT01-008-P03 | `libs/security/src/guards/api-key.guard.ts` | section 6, slice 8 |
| ST-INT01-008-BE-02 | AC-US-INT01-008-05 | TC-INT01-008-S02 | `libs/integrations/src/services/api-key-auth.service.ts` | section 6, slice 8 |
| ST-INT01-008-BE-03 | AC-US-INT01-008-04 | TC-INT01-008-S01 | `libs/integrations/src/services/key-rate-limiter.service.ts` | section 6, slice 8 |
| ST-INT01-008-BE-04 | - | - | `libs/integrations/src/services/usage-counter.service.ts` | section 6, slice 8 |
| ST-INT01-008-BE-05 | AC-US-INT01-008-06 | TC-INT01-008-S03 | `libs/integrations/src/services/failed-key-watch.service.ts` | section 6, slice 8 |
| ST-INT01-008-BE-06 | - | - | `libs/integrations/src/models/api-key-usage.model.ts` | section 6, slice 8 |
| ST-INT01-008-BE-07 | - | - | `libs/integrations/src/repositories/api-key-usage/contract.ts` | section 6, slice 8 |
| ST-INT01-008-BE-08 | - | - | `migrations/YYYYMMDDHHmm_create_api_key_usage.ts` | section 6, slice 8 |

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
| TBD-INT01-C01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
