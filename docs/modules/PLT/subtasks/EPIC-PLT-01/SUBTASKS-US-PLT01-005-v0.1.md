# Sub-tasks · US-PLT01-005 · Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-005 · Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 5; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 9 cards (7 BE, 2 IN) |
| Criteria | 3 (3 security) |
| Test closer | ST-PLT01-005-IN-02 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-005-01 | AC-SEC-PLT-20 | Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. | - | `TC-PLT01-005-S01` (S01) | ST-PLT01-005-BE-01, ST-PLT01-005-BE-02, ST-PLT01-005-BE-06 |
| AC-US-PLT01-005-02 | AC-SEC-PLT-21 | Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. | - | `TC-PLT01-005-S02` (S02) | ST-PLT01-005-BE-03, ST-PLT01-005-BE-04, ST-PLT01-005-BE-05, ST-PLT01-005-BE-07 |
| AC-US-PLT01-005-03 | AC-SEC-PLT-23 | Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. | - | `TC-PLT01-005-S03` (S03) | ST-PLT01-005-IN-01, ST-PLT01-005-IN-02 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-001-BE-12 | TenantPolicyBuilder | ST-PLT01-005-BE-07 |

## 4. Work order (test first)

Step 0: **ST-PLT01-005-IN-02** writes the placeholder for each security test of this story (TC-PLT01-005-S01, TC-PLT01-005-S02, TC-PLT01-005-S03) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-005-BE-01 | TC-PLT01-005-S01 · `status-transition.policy.spec.ts` | `status-transition.policy.ts`: StatusTransitionPolicy |
| 2 | ST-PLT01-005-BE-02 | TC-PLT01-005-S01 · `transition-table.interface.spec.ts` | `transition-table.interface.ts`: TransitionTable |
| 3 | ST-PLT01-005-BE-04 | TC-PLT01-005-S02 · `contract.spec.ts` | `contract.ts`: IdempotencyRecordRepository |
| 4 | ST-PLT01-005-BE-03 | TC-PLT01-005-S02 · `idempotency.interceptor.spec.ts` | `idempotency.interceptor.ts`: IdempotencyInterceptor |
| 5 | ST-PLT01-005-BE-05 | TC-PLT01-005-S02 · `idempotency-record.model.spec.ts` | `idempotency-record.model.ts`: IdempotencyRecord |
| 6 | ST-PLT01-005-BE-06 | TC-PLT01-005-S01 · `illegal-transition.exception.spec.ts` | `illegal-transition.exception.ts`: IllegalTransitionException |
| 7 | ST-PLT01-005-BE-07 | TC-PLT01-005-S02 · `YYYYMMDDHHmm_create_idempotency_record.spec.ts` | `YYYYMMDDHHmm_create_idempotency_record.ts`: CreateIdempotencyRecordMigration |
| 8 | ST-PLT01-005-IN-01 | TC-PLT01-005-S03 | `THREAT-NOTE-TEMPLATE.md`: ThreatNoteTemplate |
| 9 | ST-PLT01-005-IN-02 | TC-PLT01-005-S03 | `check-threat-notes.cjs`: ThreatNoteCheck |

## 5. The sub-tasks

### ST-PLT01-005-BE-01 · StatusTransitionPolicy

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/policies/status-transition.policy.ts` (new file) |
| Classes and methods | StatusTransitionPolicy: assertAllowed · story US-PLT01-005 · contract none (platform) |
| What to do | assertAllowed: 1) Look up (from, to) in the table; throw IllegalTransitionException when absent; the status is not changed. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S01`; unit test `status-transition.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/policies/status-transition.policy.ts` |
| OWASP | A04 · AC-SEC-PLT-20 · Status changes only by an allowed step |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-20), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-005-BE-02 · TransitionTable

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/interfaces/transition-table.interface.ts` (new file) |
| Classes and methods | TransitionTable: (interface) · story US-PLT01-005 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-20 true: Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S01`; unit test `transition-table.interface.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interfaces/transition-table.interface.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-005-BE-03 · IdempotencyInterceptor

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/interceptors/idempotency.interceptor.ts` (new file) |
| Classes and methods | IdempotencyInterceptor: intercept · story US-PLT01-005 · contract none (platform) |
| What to do | intercept: 1) Read the key header (and the route and caller). 2) When a record exists return its stored first result. 3) Otherwise run the action. 4) Save the result under the key (kept 24 hours, suggested). 5) A second request that arrives while the first runs waits or gets 409. |
| Depends on | ST-PLT01-005-BE-04 (IdempotencyRecordRepository.find); ST-PLT01-005-BE-04 (IdempotencyRecordRepository.save) |
| Test first | `TC-PLT01-005-S02`; unit test `idempotency.interceptor.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interceptors/idempotency.interceptor.ts` |
| OWASP | A04 · AC-SEC-PLT-21 · Repeated action has no second effect |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-005-S02 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-21), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-005-BE-04 · IdempotencyRecordRepository

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/repositories/idempotency-record/contract.ts` (new file) |
| Classes and methods | IdempotencyRecordRepository: find, save, purgeOlderThan · story US-PLT01-005 · contract none (platform) |
| What to do | find: 1) Make AC-SEC-PLT-21 true: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.<br>save: 1) Helper of IdempotencyRecordRepository.find, IdempotencyRecordRepository.purgeOlderThan: do the part of the work its name says, as the steps of those methods need it (LLD slice 5).<br>purgeOlderThan: 1) Helper of IdempotencyRecordRepository.find, IdempotencyRecordRepository.save: do the part of the work its name says, as the steps of those methods need it (LLD slice 5). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S02`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/repositories/idempotency-record/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-005-BE-05 · IdempotencyRecord

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/models/idempotency-record.model.ts` (new file) |
| Classes and methods | IdempotencyRecord: (model) · story US-PLT01-005 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-21 true: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S02`; unit test `idempotency-record.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/models/idempotency-record.model.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-005-BE-06 · IllegalTransitionException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/errors/illegal-transition.exception.ts` (new file) |
| Classes and methods | IllegalTransitionException: (409) · story US-PLT01-005 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-20 true: Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S01`; unit test `illegal-transition.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/illegal-transition.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-005-BE-07 · CreateIdempotencyRecordMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts` (new file) |
| Classes and methods | CreateIdempotencyRecordMigration: up, down · story US-PLT01-005 · contract none (platform) |
| What to do | up: 1) Create table idempotency_record (owner libs/core): id, tenant_id, key, route, caller_id, result_status, result_body_ref, created_at. Rule: Unique on tenant, caller, route, key; purged after 24 hours 2) Add the tenant row-level policy with TenantPolicyBuilder.apply for idempotency_record when it has a tenant column. 3) Make AC-SEC-PLT-21 true: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.<br>down: 1) Drop table idempotency_record (the reverse of up, in the reverse order). |
| Depends on | ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply) |
| Test first | `TC-PLT01-005-S02`; unit test `YYYYMMDDHHmm_create_idempotency_record.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-005-IN-01 · ThreatNoteTemplate

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md` (new file) |
| Classes and methods | ThreatNoteTemplate: (document) · story US-PLT01-005 · contract none (platform) |
| What to do | copyFor: 1) Make the control true (A04 AC-SEC-PLT-23): Threat note exists for each sensitive flow |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md` |
| OWASP | A04 · AC-SEC-PLT-23 · Threat note exists for each sensitive flow |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-23), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-005-IN-02 · ThreatNoteCheck

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/check-threat-notes.cjs` (new file) |
| Classes and methods | ThreatNoteCheck: run · story US-PLT01-005 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-23 true: Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-005-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-threat-notes.cjs` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-005-S01, TC-PLT01-005-S02, TC-PLT01-005-S03) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-005-BE-01 | AC-US-PLT01-005-01 (AC-SEC-PLT-20) | TC-PLT01-005-S01 | `backend/libs/core/src/policies/status-transition.policy.ts` | EPIC-PLT-01 section 6, slice 5, section 7a |
| ST-PLT01-005-BE-02 | AC-US-PLT01-005-01 (AC-SEC-PLT-20) | TC-PLT01-005-S01 | `backend/libs/core/src/interfaces/transition-table.interface.ts` | EPIC-PLT-01 section 6, slice 5 |
| ST-PLT01-005-BE-03 | AC-US-PLT01-005-02 (AC-SEC-PLT-21) | TC-PLT01-005-S02 | `backend/libs/core/src/interceptors/idempotency.interceptor.ts` | EPIC-PLT-01 section 6, slice 5, section 7a |
| ST-PLT01-005-BE-04 | AC-US-PLT01-005-02 (AC-SEC-PLT-21) | TC-PLT01-005-S02 | `backend/libs/core/src/repositories/idempotency-record/contract.ts` | EPIC-PLT-01 section 6, slice 5 |
| ST-PLT01-005-BE-05 | AC-US-PLT01-005-02 (AC-SEC-PLT-21) | TC-PLT01-005-S02 | `backend/libs/core/src/models/idempotency-record.model.ts` | EPIC-PLT-01 section 6, slice 5 |
| ST-PLT01-005-BE-06 | AC-US-PLT01-005-01 (AC-SEC-PLT-20) | TC-PLT01-005-S01 | `backend/libs/core/src/errors/illegal-transition.exception.ts` | EPIC-PLT-01 section 6, slice 5 |
| ST-PLT01-005-BE-07 | AC-US-PLT01-005-02 (AC-SEC-PLT-21) | TC-PLT01-005-S02 | `backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts` | EPIC-PLT-01 section 6, slice 5 |
| ST-PLT01-005-IN-01 | AC-US-PLT01-005-03 (AC-SEC-PLT-23) | TC-PLT01-005-S03 | `docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md` | EPIC-PLT-01 section 6, slice 5, section 7a |
| ST-PLT01-005-IN-02 | AC-US-PLT01-005-03 (AC-SEC-PLT-23) | TC-PLT01-005-S03 | `scripts/security-gates/check-threat-notes.cjs` | EPIC-PLT-01 section 6, slice 5 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-005-IN-02 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
