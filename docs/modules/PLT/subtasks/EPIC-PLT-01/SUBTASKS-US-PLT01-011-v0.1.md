# Sub-tasks · US-PLT01-011 · Platform keeps sensitive values out of responses and logs and never leaks failure detail

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-011 · Platform keeps sensitive values out of responses and logs and never leaks failure detail |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 11; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 9 cards (8 BE, 1 IN) |
| Criteria | 4 (4 security) |
| Test closer | ST-PLT01-011-IN-01 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-011-01 | AC-SEC-PLT-10 | Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. | - | `TC-PLT01-011-S01` (S01) | ST-PLT01-011-BE-01, ST-PLT01-011-BE-02, ST-PLT01-011-BE-03, ST-PLT01-011-BE-04 |
| AC-US-PLT01-011-02 | AC-SEC-PLT-11 | Given a response that carries sensitive data (sign-in, personal data, documents, tokens), when it is returned, then it tells browsers and proxies not to store it. | - | `TC-PLT01-011-S02` (S02) | ST-PLT01-011-BE-05 |
| AC-US-PLT01-011-03 | AC-SEC-PLT-30 | Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. | - | `TC-PLT01-011-S03` (S03) | ST-PLT01-011-BE-06, ST-PLT01-011-BE-07, ST-PLT01-011-BE-08 |
| AC-US-PLT01-011-04 | AC-SEC-PLT-56 | Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. | - | `TC-PLT01-011-S04` (S04) | ST-PLT01-011-BE-02, ST-PLT01-011-BE-03, ST-PLT01-011-IN-01 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-011-IN-01** writes the placeholder for each security test of this story (TC-PLT01-011-S01, TC-PLT01-011-S02, TC-PLT01-011-S03, TC-PLT01-011-S04) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-011-BE-01 | TC-PLT01-011-S01 · `sensitive-fields.constant.spec.ts` | `sensitive-fields.constant.ts`: SensitiveFieldList |
| 2 | ST-PLT01-011-BE-02 | TC-PLT01-011-S01, TC-PLT01-011-S04 · `log-masker.service.spec.ts` | `log-masker.service.ts`: LogMasker |
| 3 | ST-PLT01-011-BE-03 | TC-PLT01-011-S01, TC-PLT01-011-S04 · `masked-logger.service.spec.ts` | `masked-logger.service.ts`: MaskedLogger |
| 4 | ST-PLT01-011-BE-04 | TC-PLT01-011-S01 · `response-mapper.service.spec.ts` | `response-mapper.service.ts`: ResponseMapper |
| 5 | ST-PLT01-011-BE-05 | TC-PLT01-011-S02 · `no-store.interceptor.spec.ts` | `no-store.interceptor.ts`: NoStoreInterceptor |
| 6 | ST-PLT01-011-BE-07 | TC-PLT01-011-S03 · `base.exception.spec.ts` | `base.exception.ts`: BaseException |
| 7 | ST-PLT01-011-BE-06 | TC-PLT01-011-S03 · `standard-error.filter.spec.ts` | `standard-error.filter.ts`: StandardErrorFilter |
| 8 | ST-PLT01-011-BE-08 | TC-PLT01-011-S03 · `internal-error.exception.spec.ts` | `internal-error.exception.ts`: InternalErrorException |
| 9 | ST-PLT01-011-IN-01 | TC-PLT01-011-S04 | `scan-test-logs.cjs`: LogScan |

## 5. The sub-tasks

### ST-PLT01-011-BE-01 · SensitiveFieldList

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/constants/sensitive-fields.constant.ts` (new file) |
| Classes and methods | SensitiveFieldList: (constant) · story US-PLT01-011 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-10 true: Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S01`; unit test `sensitive-fields.constant.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/constants/sensitive-fields.constant.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-011-BE-02 · LogMasker

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/common/src/services/log-masker.service.ts` (new file) |
| Classes and methods | LogMasker: mask, maskLine · story US-PLT01-011 · contract none (platform) |
| What to do | mask: 1) Walk the object; replace values of SensitiveFieldList names with the masked form (last four digits for a mobile number) or drop them.<br>maskLine: 1) Make AC-SEC-PLT-10 true: Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S01`, `TC-PLT01-011-S04`; unit test `log-masker.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/log-masker.service.ts` |
| OWASP | A09 · AC-SEC-PLT-56 · Test-run logs scanned for secrets and unmasked values |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-56), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-011-BE-03 · MaskedLogger

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/observability/src/services/masked-logger.service.ts` (new file) |
| Classes and methods | MaskedLogger: log, warn, error · story US-PLT01-011 · contract none (platform) |
| What to do | log: 1) Make AC-SEC-PLT-10 true: Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. 2) Make AC-SEC-PLT-56 true: Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present.<br>warn: 1) Helper of MaskedLogger.log, MaskedLogger.error: do the part of the work its name says, as the steps of those methods need it (LLD slice 11).<br>error: 1) Helper of MaskedLogger.log, MaskedLogger.warn: do the part of the work its name says, as the steps of those methods need it (LLD slice 11). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S01`, `TC-PLT01-011-S04`; unit test `masked-logger.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/masked-logger.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-011-BE-04 · ResponseMapper

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/services/response-mapper.service.ts` (new file) |
| Classes and methods | ResponseMapper: map · story US-PLT01-011 · contract none (platform) |
| What to do | map: 1) Make the control true (A02 AC-SEC-PLT-10): Sensitive fields masked or left out of responses and logs |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S01`; unit test `response-mapper.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/response-mapper.service.ts` |
| OWASP | A02 · AC-SEC-PLT-10 · Sensitive fields masked or left out of responses and logs |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-10), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-011-BE-05 · NoStoreInterceptor

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/interceptors/no-store.interceptor.ts` (new file) |
| Classes and methods | NoStoreInterceptor: intercept · story US-PLT01-011 · contract none (platform) |
| What to do | intercept: 1) Make the control true (A02 AC-SEC-PLT-11): No-store header on responses that carry tokens, personal data or documents |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S02`; unit test `no-store.interceptor.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/no-store.interceptor.ts` |
| OWASP | A02 · AC-SEC-PLT-11 · No-store header on responses that carry tokens, personal data or documents |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-011-S02 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-11), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-011-BE-06 · StandardErrorFilter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/filters/standard-error.filter.ts` (new file) |
| Classes and methods | StandardErrorFilter: catch · story US-PLT01-011 · contract none (platform) |
| What to do | catch: 1) Map the exception to its fixed code and status (BaseException.toBody). 2) Unknown error: log the detail with the request id through MaskedLogger and answer the standard 500 body without detail. 3) Always include requestId. |
| Depends on | ST-PLT01-011-BE-07 (BaseException.toBody); ST-PLT01-011-BE-03 (MaskedLogger.error) |
| Test first | `TC-PLT01-011-S03`; unit test `standard-error.filter.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/filters/standard-error.filter.ts` |
| OWASP | A05 · AC-SEC-PLT-30 · Failure answer is the standard body without detail |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-011-S03 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-30), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-011-BE-07 · BaseException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/errors/base.exception.ts` (new file) |
| Classes and methods | BaseException: toBody · story US-PLT01-011 · contract none (platform) |
| What to do | toBody: 1) Make AC-SEC-PLT-30 true: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S03`; unit test `base.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/base.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-011-BE-08 · InternalErrorException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/errors/internal-error.exception.ts` (new file) |
| Classes and methods | InternalErrorException: (500) · story US-PLT01-011 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-30 true: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S03`; unit test `internal-error.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/internal-error.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-011-IN-01 · LogScan

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/scan-test-logs.cjs` (new file) |
| Classes and methods | LogScan: run · story US-PLT01-011 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-56 true: Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-011-S04`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/scan-test-logs.cjs` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-011-S01, TC-PLT01-011-S02, TC-PLT01-011-S03, TC-PLT01-011-S04) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-011-BE-01 | AC-US-PLT01-011-01 (AC-SEC-PLT-10) | TC-PLT01-011-S01 | `backend/libs/common/src/constants/sensitive-fields.constant.ts` | EPIC-PLT-01 section 6, slice 11 |
| ST-PLT01-011-BE-02 | AC-US-PLT01-011-01, AC-US-PLT01-011-04 (AC-SEC-PLT-10, AC-SEC-PLT-56) | TC-PLT01-011-S01, TC-PLT01-011-S04 | `backend/libs/common/src/services/log-masker.service.ts` | EPIC-PLT-01 section 6, slice 11, section 7a |
| ST-PLT01-011-BE-03 | AC-US-PLT01-011-01, AC-US-PLT01-011-04 (AC-SEC-PLT-10, AC-SEC-PLT-56) | TC-PLT01-011-S01, TC-PLT01-011-S04 | `backend/libs/observability/src/services/masked-logger.service.ts` | EPIC-PLT-01 section 6, slice 11 |
| ST-PLT01-011-BE-04 | AC-US-PLT01-011-01 (AC-SEC-PLT-10) | TC-PLT01-011-S01 | `backend/libs/core/src/services/response-mapper.service.ts` | EPIC-PLT-01 section 6, slice 11, section 7a |
| ST-PLT01-011-BE-05 | AC-US-PLT01-011-02 (AC-SEC-PLT-11) | TC-PLT01-011-S02 | `backend/libs/security/src/interceptors/no-store.interceptor.ts` | EPIC-PLT-01 section 6, slice 11, section 7a |
| ST-PLT01-011-BE-06 | AC-US-PLT01-011-03 (AC-SEC-PLT-30) | TC-PLT01-011-S03 | `backend/libs/core/src/filters/standard-error.filter.ts` | EPIC-PLT-01 section 6, slice 11, section 7a |
| ST-PLT01-011-BE-07 | AC-US-PLT01-011-03 (AC-SEC-PLT-30) | TC-PLT01-011-S03 | `backend/libs/common/src/errors/base.exception.ts` | EPIC-PLT-01 section 6, slice 11 |
| ST-PLT01-011-BE-08 | AC-US-PLT01-011-03 (AC-SEC-PLT-30) | TC-PLT01-011-S03 | `backend/libs/core/src/errors/internal-error.exception.ts` | EPIC-PLT-01 section 6, slice 11 |
| ST-PLT01-011-IN-01 | AC-US-PLT01-011-04 (AC-SEC-PLT-56) | TC-PLT01-011-S04 | `scripts/security-gates/scan-test-logs.cjs` | EPIC-PLT-01 section 6, slice 11 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-011-IN-01 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
