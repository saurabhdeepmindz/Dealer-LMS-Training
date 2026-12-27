# Sub-tasks · US-PLT01-016 · Platform calls outside systems only at configured addresses and fails safely when they are slow

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-016 · Platform calls outside systems only at configured addresses and fails safely when they are slow |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 16; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 8 cards (7 BE, 1 IN) |
| Criteria | 3 (3 security) |
| Test closer | ST-PLT01-016-IN-01 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-016-01 | AC-SEC-PLT-60 | Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. | - | `TC-PLT01-016-S01` (S01) | ST-PLT01-016-BE-02, ST-PLT01-016-BE-03, ST-PLT01-016-IN-01 |
| AC-US-PLT01-016-02 | AC-SEC-PLT-61 | Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. | - | `TC-PLT01-016-S02` (S02) | ST-PLT01-016-BE-01, ST-PLT01-016-BE-07 |
| AC-US-PLT01-016-03 | AC-SEC-PLT-62 | Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped. | - | `TC-PLT01-016-S03` (S03) | ST-PLT01-016-BE-01, ST-PLT01-016-BE-04, ST-PLT01-016-BE-05, ST-PLT01-016-BE-06 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-016-IN-01** writes the placeholder for each security test of this story (TC-PLT01-016-S01, TC-PLT01-016-S02, TC-PLT01-016-S03) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-016-BE-02 | TC-PLT01-016-S01 · `address-allow-list.policy.spec.ts` | `address-allow-list.policy.ts`: AddressAllowList |
| 2 | ST-PLT01-016-BE-03 | TC-PLT01-016-S01 · `outside-addresses.spec.ts` | `outside-addresses.ts`: OutsideAddresses |
| 3 | ST-PLT01-016-BE-04 | TC-PLT01-016-S03 · `retry.policy.spec.ts` | `retry.policy.ts`: RetryPolicy |
| 4 | ST-PLT01-016-BE-05 | TC-PLT01-016-S03 · `circuit-breaker.service.spec.ts` | `circuit-breaker.service.ts`: CircuitBreaker |
| 5 | ST-PLT01-016-BE-06 | TC-PLT01-016-S03 · `concurrency-cap.service.spec.ts` | `concurrency-cap.service.ts`: ConcurrencyCap |
| 6 | ST-PLT01-016-BE-01 | TC-PLT01-016-S02, TC-PLT01-016-S03 · `outside-call-client.service.spec.ts` | `outside-call-client.service.ts`: OutsideCallClient |
| 7 | ST-PLT01-016-BE-07 | TC-PLT01-016-S02 · `outside-call-failed.exception.spec.ts` | `outside-call-failed.exception.ts`: OutsideCallFailedException |
| 8 | ST-PLT01-016-IN-01 | TC-PLT01-016-S01 | `outside-call-rules.yml`: SemgrepOutsideCallRules |

## 5. The sub-tasks

### ST-PLT01-016-BE-01 · OutsideCallClient

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/messaging/src/services/outside-call-client.service.ts` (new file) |
| Classes and methods | OutsideCallClient: call · story US-PLT01-016 · contract none (platform) |
| What to do | call: 1) AddressAllowList.assertAllowed(target). 2) CircuitBreaker.allow; if open refuse at once. 3) ConcurrencyCap.acquire. 4) Call with the configured time-out. 5) On failure RetryPolicy.nextDelay and retry up to the limit, then CircuitBreaker.recordFailure and throw OutsideCallFailedException without provider detail. 6) Release the cap. |
| Depends on | ST-PLT01-016-BE-02 (AddressAllowList.assertAllowed); ST-PLT01-016-BE-05 (CircuitBreaker.allow); ST-PLT01-016-BE-06 (ConcurrencyCap.acquire); ST-PLT01-016-BE-04 (RetryPolicy.nextDelay); ST-PLT01-016-BE-05 (CircuitBreaker.recordFailure) |
| Test first | `TC-PLT01-016-S02`, `TC-PLT01-016-S03`; unit test `outside-call-client.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outside-call-client.service.ts` |
| OWASP | A10 · AC-SEC-PLT-61 · Outside call times out and fails without internal detail |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-016-S02, TC-PLT01-016-S03 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-61), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-016-BE-02 · AddressAllowList

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/policies/address-allow-list.policy.ts` (new file) |
| Classes and methods | AddressAllowList: assertAllowed · story US-PLT01-016 · contract none (platform) |
| What to do | assertAllowed: 1) Make AC-SEC-PLT-60 true: Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S01`; unit test `address-allow-list.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/address-allow-list.policy.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-016-BE-03 · OutsideAddresses

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/config/outside-addresses.ts` (new file) |
| Classes and methods | OutsideAddresses: (constant) · story US-PLT01-016 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-60 true: Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S01`; unit test `outside-addresses.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/outside-addresses.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-016-BE-04 · RetryPolicy

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/messaging/src/policies/retry.policy.ts` (new file) |
| Classes and methods | RetryPolicy: nextDelay, canRetry · story US-PLT01-016 · contract none (platform) |
| What to do | nextDelay: 1) Make AC-SEC-PLT-62 true: Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped.<br>canRetry: 1) Helper of RetryPolicy.nextDelay: do the part of the work its name says, as the steps of those methods need it (LLD slice 16). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S03`; unit test `retry.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/retry.policy.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-016-BE-05 · CircuitBreaker

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/messaging/src/services/circuit-breaker.service.ts` (new file) |
| Classes and methods | CircuitBreaker: allow, recordSuccess, recordFailure · story US-PLT01-016 · contract none (platform) |
| What to do | allow: 1) Make the control true (A10 AC-SEC-PLT-62): Retries wait longer and stop; breaker; cap on calls at once<br>recordSuccess: 1) Helper of CircuitBreaker.allow, CircuitBreaker.recordFailure: do the part of the work its name says, as the steps of those methods need it (LLD slice 16).<br>recordFailure: 1) Helper of CircuitBreaker.allow, CircuitBreaker.recordSuccess: do the part of the work its name says, as the steps of those methods need it (LLD slice 16). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S03`; unit test `circuit-breaker.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/circuit-breaker.service.ts` |
| OWASP | A10 · AC-SEC-PLT-62 · Retries wait longer and stop; breaker; cap on calls at once |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-62), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-016-BE-06 · ConcurrencyCap

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/messaging/src/services/concurrency-cap.service.ts` (new file) |
| Classes and methods | ConcurrencyCap: acquire, release · story US-PLT01-016 · contract none (platform) |
| What to do | acquire: 1) Make AC-SEC-PLT-62 true: Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped.<br>release: 1) Helper of ConcurrencyCap.acquire: do the part of the work its name says, as the steps of those methods need it (LLD slice 16). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S03`; unit test `concurrency-cap.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/concurrency-cap.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-016-BE-07 · OutsideCallFailedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/errors/outside-call-failed.exception.ts` (new file) |
| Classes and methods | OutsideCallFailedException: (standard error) · story US-PLT01-016 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-61 true: Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S02`; unit test `outside-call-failed.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/errors/outside-call-failed.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-016-IN-01 · SemgrepOutsideCallRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/semgrep/outside-call-rules.yml` (new file) |
| Classes and methods | SemgrepOutsideCallRules: noUserUrlFetch · story US-PLT01-016 · contract none (platform) |
| What to do | noUserUrlFetch: 1) Make the control true (A10 AC-SEC-PLT-60): Server fetches only addresses in its configuration |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-016-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/outside-call-rules.yml` |
| OWASP | A10 · AC-SEC-PLT-60 · Server fetches only addresses in its configuration |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-60), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. All security tests of the story (TC-PLT01-016-S01, TC-PLT01-016-S02, TC-PLT01-016-S03) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-016-BE-01 | AC-US-PLT01-016-02, AC-US-PLT01-016-03 (AC-SEC-PLT-61, AC-SEC-PLT-62) | TC-PLT01-016-S02, TC-PLT01-016-S03 | `backend/libs/messaging/src/services/outside-call-client.service.ts` | EPIC-PLT-01 section 6, slice 16, section 7a |
| ST-PLT01-016-BE-02 | AC-US-PLT01-016-01 (AC-SEC-PLT-60) | TC-PLT01-016-S01 | `backend/libs/messaging/src/policies/address-allow-list.policy.ts` | EPIC-PLT-01 section 6, slice 16 |
| ST-PLT01-016-BE-03 | AC-US-PLT01-016-01 (AC-SEC-PLT-60) | TC-PLT01-016-S01 | `backend/config/outside-addresses.ts` | EPIC-PLT-01 section 6, slice 16 |
| ST-PLT01-016-BE-04 | AC-US-PLT01-016-03 (AC-SEC-PLT-62) | TC-PLT01-016-S03 | `backend/libs/messaging/src/policies/retry.policy.ts` | EPIC-PLT-01 section 6, slice 16 |
| ST-PLT01-016-BE-05 | AC-US-PLT01-016-03 (AC-SEC-PLT-62) | TC-PLT01-016-S03 | `backend/libs/messaging/src/services/circuit-breaker.service.ts` | EPIC-PLT-01 section 6, slice 16, section 7a |
| ST-PLT01-016-BE-06 | AC-US-PLT01-016-03 (AC-SEC-PLT-62) | TC-PLT01-016-S03 | `backend/libs/messaging/src/services/concurrency-cap.service.ts` | EPIC-PLT-01 section 6, slice 16 |
| ST-PLT01-016-BE-07 | AC-US-PLT01-016-02 (AC-SEC-PLT-61) | TC-PLT01-016-S02 | `backend/libs/messaging/src/errors/outside-call-failed.exception.ts` | EPIC-PLT-01 section 6, slice 16 |
| ST-PLT01-016-IN-01 | AC-US-PLT01-016-01 (AC-SEC-PLT-60) | TC-PLT01-016-S01 | `infra/semgrep/outside-call-rules.yml` | EPIC-PLT-01 section 6, slice 16, section 7a |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-016-IN-01 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
