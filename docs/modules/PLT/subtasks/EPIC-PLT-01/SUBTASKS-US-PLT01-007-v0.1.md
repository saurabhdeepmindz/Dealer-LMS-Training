# Sub-tasks · US-PLT01-007 · Platform limits oversized and too frequent requests and refuses when a security check fails

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-007 · Platform limits oversized and too frequent requests and refuses when a security check fails |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 7; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 9 cards (8 BE, 1 IN) |
| Criteria | 2 (2 security) |
| Test closer | ST-PLT01-007-IN-01 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-007-01 | AC-SEC-PLT-22 | Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. | - | `TC-PLT01-007-S01` (S01) | ST-PLT01-007-BE-01, ST-PLT01-007-BE-02, ST-PLT01-007-BE-03, ST-PLT01-007-BE-05, ST-PLT01-007-BE-06, ST-PLT01-007-BE-07, ST-PLT01-007-IN-01 |
| AC-US-PLT01-007-02 | AC-SEC-PLT-24 | Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. | - | `TC-PLT01-007-S02` (S02) | ST-PLT01-007-BE-04, ST-PLT01-007-BE-08 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-013-BE-01 | SecurityEventEmitter | ST-PLT01-007-BE-04 |

## 4. Work order (test first)

Step 0: **ST-PLT01-007-IN-01** writes the placeholder for each security test of this story (TC-PLT01-007-S01, TC-PLT01-007-S02) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-007-BE-02 | TC-PLT01-007-S01 · `rate-limit.guard.spec.ts` | `rate-limit.guard.ts`: RateLimitGuard |
| 2 | ST-PLT01-007-BE-03 | TC-PLT01-007-S01 · `request-limits.policy.spec.ts` | `request-limits.policy.ts`: RequestLimitsPolicy |
| 3 | ST-PLT01-007-BE-04 | TC-PLT01-007-S02 · `fail-closed-runner.service.spec.ts` | `fail-closed-runner.service.ts`: FailClosedRunner |
| 4 | ST-PLT01-007-BE-05 | TC-PLT01-007-S01 · `cache.port.spec.ts` | `cache.port.ts`: CachePort |
| 5 | ST-PLT01-007-BE-01 | TC-PLT01-007-S01 · `rate-limiter.service.spec.ts` | `rate-limiter.service.ts`: RateLimiter |
| 6 | ST-PLT01-007-BE-06 | TC-PLT01-007-S01 · `redis-cache.adapter.spec.ts` | `redis-cache.adapter.ts`: RedisCacheAdapter |
| 7 | ST-PLT01-007-BE-07 | TC-PLT01-007-S01 · `rate-limited.exception.spec.ts` | `rate-limited.exception.ts`: RateLimitedException |
| 8 | ST-PLT01-007-BE-08 | TC-PLT01-007-S02 · `check-failed.exception.spec.ts` | `check-failed.exception.ts`: CheckFailedException |
| 9 | ST-PLT01-007-IN-01 | TC-PLT01-007-S01 | `waf-rules.tf`: WafRules |

## 5. The sub-tasks

### ST-PLT01-007-BE-01 · RateLimiter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/rate-limiter.service.ts` (new file) |
| Classes and methods | RateLimiter: hit, peek · story US-PLT01-007 · contract none (platform) |
| What to do | hit: 1) Build the key (rule name and caller key). 2) CachePort.incrementWithExpiry. 3) When the count passes the limit throw RateLimitedException with the limit headers. 4) The answer is the same for known and unknown accounts.<br>peek: 1) Helper of RateLimiter.hit: do the part of the work its name says, as the steps of those methods need it (LLD slice 7). |
| Depends on | ST-PLT01-007-BE-05 (CachePort.incrementWithExpiry) |
| Test first | `TC-PLT01-007-S01`; unit test `rate-limiter.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/rate-limiter.service.ts` |
| OWASP | A04 · AC-SEC-PLT-22 · Size, page-size and rate limits with the standard error |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-22), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-007-BE-02 · RateLimitGuard

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/guards/rate-limit.guard.ts` (new file) |
| Classes and methods | RateLimitGuard: canActivate · story US-PLT01-007 · contract none (platform) |
| What to do | canActivate: 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; unit test `rate-limit.guard.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/rate-limit.guard.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-007-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-BE-03 · RequestLimitsPolicy

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/policies/request-limits.policy.ts` (new file) |
| Classes and methods | RequestLimitsPolicy: assertWithin · story US-PLT01-007 · contract none (platform) |
| What to do | assertWithin: 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; unit test `request-limits.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/policies/request-limits.policy.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-BE-04 · FailClosedRunner

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/fail-closed-runner.service.ts` (new file) |
| Classes and methods | FailClosedRunner: run · story US-PLT01-007 · contract none (platform) |
| What to do | run: 1) Run the check. 2) On any thrown error, timeout or empty result return refuse. 3) Write the security-event line (no detail to the caller). |
| Depends on | ST-PLT01-013-BE-01 (SecurityEventEmitter.emit) |
| Test first | `TC-PLT01-007-S02`; unit test `fail-closed-runner.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/fail-closed-runner.service.ts` |
| OWASP | A04 · AC-SEC-PLT-24 · Error inside a security check means refuse |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-24), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-007-BE-05 · CachePort

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/ports/cache.port.ts` (new file) |
| Classes and methods | CachePort: incrementWithExpiry, setIfAbsent, get · story US-PLT01-007 · contract none (platform) |
| What to do | incrementWithExpiry: 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.<br>setIfAbsent: 1) Helper of CachePort.incrementWithExpiry, CachePort.get: do the part of the work its name says, as the steps of those methods need it (LLD slice 7).<br>get: 1) Helper of CachePort.incrementWithExpiry, CachePort.setIfAbsent: do the part of the work its name says, as the steps of those methods need it (LLD slice 7). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; unit test `cache.port.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/cache.port.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-BE-06 · RedisCacheAdapter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/adapters/redis-cache.adapter.ts` (new file) |
| Classes and methods | RedisCacheAdapter: incrementWithExpiry, setIfAbsent, get · story US-PLT01-007 · contract none (platform) |
| What to do | incrementWithExpiry: 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.<br>setIfAbsent: 1) Helper of RedisCacheAdapter.incrementWithExpiry, RedisCacheAdapter.get: do the part of the work its name says, as the steps of those methods need it (LLD slice 7).<br>get: 1) Helper of RedisCacheAdapter.incrementWithExpiry, RedisCacheAdapter.setIfAbsent: do the part of the work its name says, as the steps of those methods need it (LLD slice 7). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; unit test `redis-cache.adapter.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/redis-cache.adapter.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-BE-07 · RateLimitedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/errors/rate-limited.exception.ts` (new file) |
| Classes and methods | RateLimitedException: (429) · story US-PLT01-007 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; unit test `rate-limited.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/rate-limited.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-BE-08 · CheckFailedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/errors/check-failed.exception.ts` (new file) |
| Classes and methods | CheckFailedException: (refusal) · story US-PLT01-007 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-24 true: Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S02`; unit test `check-failed.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/check-failed.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-007-IN-01 · WafRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/waf-rules.tf` (new file) |
| Classes and methods | WafRules: (edge rate rules) · story US-PLT01-007 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-007-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/waf-rules.tf` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-007-S01, TC-PLT01-007-S02) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-007-BE-01 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/security/src/services/rate-limiter.service.ts` | EPIC-PLT-01 section 6, slice 7, section 7a |
| ST-PLT01-007-BE-02 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/security/src/guards/rate-limit.guard.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-BE-03 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/security/src/policies/request-limits.policy.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-BE-04 | AC-US-PLT01-007-02 (AC-SEC-PLT-24) | TC-PLT01-007-S02 | `backend/libs/security/src/services/fail-closed-runner.service.ts` | EPIC-PLT-01 section 6, slice 7, section 7a |
| ST-PLT01-007-BE-05 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/infrastructure/src/ports/cache.port.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-BE-06 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/infrastructure/src/adapters/redis-cache.adapter.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-BE-07 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `backend/libs/security/src/errors/rate-limited.exception.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-BE-08 | AC-US-PLT01-007-02 (AC-SEC-PLT-24) | TC-PLT01-007-S02 | `backend/libs/security/src/errors/check-failed.exception.ts` | EPIC-PLT-01 section 6, slice 7 |
| ST-PLT01-007-IN-01 | AC-US-PLT01-007-01 (AC-SEC-PLT-22) | TC-PLT01-007-S01 | `infra/terraform/waf-rules.tf` | EPIC-PLT-01 section 6, slice 7 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-007-IN-01 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
