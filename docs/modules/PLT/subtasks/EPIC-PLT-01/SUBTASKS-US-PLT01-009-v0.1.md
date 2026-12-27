# Sub-tasks · US-PLT01-009 · Platform locks an account after repeated failures and keeps staff passwords and the second step strong

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-009 · Platform locks an account after repeated failures and keeps staff passwords and the second step strong |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 9; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 14 cards (14 BE) |
| Criteria | 5 (5 security) |
| Test closer | ST-PLT01-009-BE-14 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-009-01 | AC-SEC-PLT-39 | Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. | - | `TC-PLT01-009-S01` (S01) | ST-PLT01-009-BE-01, ST-PLT01-009-BE-02, ST-PLT01-009-BE-03, ST-PLT01-009-BE-12, ST-PLT01-009-BE-13 |
| AC-US-PLT01-009-02 | AC-SEC-PLT-40 | Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. | - | `TC-PLT01-009-S02` (S02) | ST-PLT01-009-BE-04, ST-PLT01-009-BE-06, ST-PLT01-009-BE-07, ST-PLT01-009-BE-08, ST-PLT01-009-BE-13 |
| AC-US-PLT01-009-03 | AC-SEC-PLT-42 | Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. | - | `TC-PLT01-009-S03` (S03) | ST-PLT01-009-BE-11 |
| AC-US-PLT01-009-04 | AC-SEC-PLT-44 | Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. | - | `TC-PLT01-009-S04` (S04) | ST-PLT01-009-BE-04, ST-PLT01-009-BE-05, ST-PLT01-009-BE-14 |
| AC-US-PLT01-009-05 | AC-SEC-PLT-45 | Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). | - | `TC-PLT01-009-S05` (S05) | ST-PLT01-009-BE-09, ST-PLT01-009-BE-10, ST-PLT01-009-BE-13 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-008-BE-02 | PasswordHasher | ST-PLT01-009-BE-04 |
| ST-PLT01-008-BE-03 | TokenFactory | ST-PLT01-009-BE-07 |
| ST-PLT01-010-BE-06 | SessionEnd | ST-PLT01-009-BE-07 |
| ST-PLT01-012-BE-01 | AuditWriter | ST-PLT01-009-BE-01 |
| ST-PLT01-014-BE-01 | SecurityConfig | ST-PLT01-009-BE-01 |

## 4. Work order (test first)

Step 0: **ST-PLT01-009-BE-14** writes the placeholder for each security test of this story (TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S03, TC-PLT01-009-S04, TC-PLT01-009-S05) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-009-BE-02 | TC-PLT01-009-S01 · `contract.spec.ts` | `contract.ts`: SignInAttemptStateRepository |
| 2 | ST-PLT01-009-BE-01 | TC-PLT01-009-S01 · `lockout.policy.spec.ts` | `lockout.policy.ts`: LockoutPolicy |
| 3 | ST-PLT01-009-BE-03 | TC-PLT01-009-S01 · `sign-in-attempt-state.model.spec.ts` | `sign-in-attempt-state.model.ts`: SignInAttemptState |
| 4 | ST-PLT01-009-BE-05 | TC-PLT01-009-S04 · `breached-password-list.service.spec.ts` | `breached-password-list.service.ts`: BreachedPasswordList |
| 5 | ST-PLT01-009-BE-06 | TC-PLT01-009-S02 · `contract.spec.ts` | `contract.ts`: PasswordHistoryRepository |
| 6 | ST-PLT01-009-BE-04 | TC-PLT01-009-S02, TC-PLT01-009-S04 · `password-policy.service.spec.ts` | `password-policy.service.ts`: PasswordPolicy |
| 7 | ST-PLT01-009-BE-08 | TC-PLT01-009-S02 · `contract.spec.ts` | `contract.ts`: ResetLinkRepository |
| 8 | ST-PLT01-009-BE-07 | TC-PLT01-009-S02 · `reset-link.service.spec.ts` | `reset-link.service.ts`: ResetLinkService |
| 9 | ST-PLT01-009-BE-09 | TC-PLT01-009-S05 · `second-step-check.service.spec.ts` | `second-step-check.service.ts`: SecondStepCheck |
| 10 | ST-PLT01-009-BE-10 | TC-PLT01-009-S05 · `contract.spec.ts` | `contract.ts`: SecondStepSecretRepository |
| 11 | ST-PLT01-009-BE-11 | TC-PLT01-009-S03 · `neutral-answer.policy.spec.ts` | `neutral-answer.policy.ts`: NeutralAnswerPolicy |
| 12 | ST-PLT01-009-BE-12 | TC-PLT01-009-S01 · `account-locked.exception.spec.ts` | `account-locked.exception.ts`: AccountLockedException |
| 13 | ST-PLT01-009-BE-13 | TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S05 · `YYYYMMDDHHmm_create_staff_sign_in_tables.spec.ts` | `YYYYMMDDHHmm_create_staff_sign_in_tables.ts`: CreateStaffSignInTablesMigration |
| 14 | ST-PLT01-009-BE-14 | TC-PLT01-009-S04 | `common-passwords.txt`: CommonPasswordFile |

## 5. The sub-tasks

### ST-PLT01-009-BE-01 · LockoutPolicy

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/policies/lockout.policy.ts` (new file) |
| Classes and methods | LockoutPolicy: recordFailure, isLocked, unlock · story US-PLT01-009 · contract none (platform) |
| What to do | recordFailure: 1) Increment the failed count (reset the count when the last failure is older than the window). 2) When the count reaches the limit set locked_until (limit and time from SecurityConfig). 3) Write AuditWriter.record. unlock clears both and is called by an administrator action or when the time passes.<br>isLocked: 1) Helper of LockoutPolicy.recordFailure, LockoutPolicy.unlock: do the part of the work its name says, as the steps of those methods need it (LLD slice 9).<br>unlock: 1) Helper of LockoutPolicy.recordFailure, LockoutPolicy.isLocked: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | ST-PLT01-009-BE-02 (SignInAttemptStateRepository.increment); ST-PLT01-014-BE-01 (SecurityConfig.lockout); ST-PLT01-012-BE-01 (AuditWriter.record) |
| Test first | `TC-PLT01-009-S01`; unit test `lockout.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/lockout.policy.ts` |
| OWASP | A07 · AC-SEC-PLT-39 · Account locked after the stated failures; way to unlock |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-39), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-009-BE-02 · SignInAttemptStateRepository

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts` (new file) |
| Classes and methods | SignInAttemptStateRepository: find, increment, reset · story US-PLT01-009 · contract none (platform) |
| What to do | find: 1) Make AC-SEC-PLT-39 true: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it.<br>increment: 1) Helper of SignInAttemptStateRepository.find, SignInAttemptStateRepository.reset: do the part of the work its name says, as the steps of those methods need it (LLD slice 9).<br>reset: 1) Helper of SignInAttemptStateRepository.find, SignInAttemptStateRepository.increment: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S01`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-03 · SignInAttemptState

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/models/sign-in-attempt-state.model.ts` (new file) |
| Classes and methods | SignInAttemptState: (model) · story US-PLT01-009 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-39 true: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S01`; unit test `sign-in-attempt-state.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/sign-in-attempt-state.model.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-04 · PasswordPolicy

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/password-policy.service.ts` (new file) |
| Classes and methods | PasswordPolicy: check · story US-PLT01-009 · contract none (platform) |
| What to do | check: 1) Length at least the configured minimum. 2) Not on BreachedPasswordList. 3) Not equal to any of the recent hashes (PasswordHasher.verify against PasswordHistoryRepository.recent). 4) Return the rule broken in words for the user. |
| Depends on | ST-PLT01-008-BE-02 (PasswordHasher.verify); ST-PLT01-009-BE-05 (BreachedPasswordList.contains); ST-PLT01-009-BE-06 (PasswordHistoryRepository.recent) |
| Test first | `TC-PLT01-009-S02`, `TC-PLT01-009-S04`; unit test `password-policy.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/password-policy.service.ts` |
| OWASP | A07 · AC-SEC-PLT-44 · Common or breached password refused with the rule stated |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-44), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-009-BE-05 · BreachedPasswordList

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/services/breached-password-list.service.ts` (new file) |
| Classes and methods | BreachedPasswordList: contains · story US-PLT01-009 · contract none (platform) |
| What to do | contains: 1) Make AC-SEC-PLT-44 true: Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S04`; unit test `breached-password-list.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/breached-password-list.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-06 · PasswordHistoryRepository

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/repositories/password-history/contract.ts` (new file) |
| Classes and methods | PasswordHistoryRepository: recent, add · story US-PLT01-009 · contract none (platform) |
| What to do | recent: 1) Make AC-SEC-PLT-40 true: Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires.<br>add: 1) Helper of PasswordHistoryRepository.recent: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S02`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/password-history/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-07 · ResetLinkService

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/reset-link.service.ts` (new file) |
| Classes and methods | ResetLinkService: create, redeem · story US-PLT01-009 · contract none (platform) |
| What to do | create: 1) Helper of ResetLinkService.redeem: do the part of the work its name says, as the steps of those methods need it (LLD slice 9).<br>redeem: 1) Hash the presented value (TokenFactory.hashForStore). 2) Find an unused, unexpired record. 3) Mark used in the same transaction as the password change. 4) Session end for the account (SessionEnd.end, slice 10). |
| Depends on | ST-PLT01-008-BE-03 (TokenFactory.hashForStore); ST-PLT01-009-BE-08 (ResetLinkRepository.markUsed); ST-PLT01-010-BE-06 (SessionEnd.end) |
| Test first | `TC-PLT01-009-S02`; unit test `reset-link.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/reset-link.service.ts` |
| OWASP | A07 · AC-SEC-PLT-40 · Policy-breaking or recent password refused; reset link once and expiring |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | make the second write fail and show the first is undone (TC-PLT01-009-S02) |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-009-S02 |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-40), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-009-BE-08 · ResetLinkRepository

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/repositories/reset-link/contract.ts` (new file) |
| Classes and methods | ResetLinkRepository: save, findByHash, markUsed · story US-PLT01-009 · contract none (platform) |
| What to do | save: 1) Make AC-SEC-PLT-40 true: Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires.<br>findByHash: 1) Helper of ResetLinkRepository.save, ResetLinkRepository.markUsed: do the part of the work its name says, as the steps of those methods need it (LLD slice 9).<br>markUsed: 1) Helper of ResetLinkRepository.save, ResetLinkRepository.findByHash: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S02`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/reset-link/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-09 · SecondStepCheck

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/second-step-check.service.ts` (new file) |
| Classes and methods | SecondStepCheck: isRequired, verify · story US-PLT01-009 · contract none (platform) |
| What to do | isRequired: 1) Make the control true (A07 AC-SEC-PLT-45): Second proof for the most privileged roles<br>verify: 1) Helper of SecondStepCheck.isRequired: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S05`; unit test `second-step-check.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/second-step-check.service.ts` |
| OWASP | A07 · AC-SEC-PLT-45 · Second proof for the most privileged roles |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-45), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-009-BE-10 · SecondStepSecretRepository

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/repositories/second-step-secret/contract.ts` (new file) |
| Classes and methods | SecondStepSecretRepository: find · story US-PLT01-009 · contract none (platform) |
| What to do | find: 1) Make AC-SEC-PLT-45 true: Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S05`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/second-step-secret/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-11 · NeutralAnswerPolicy

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/policies/neutral-answer.policy.ts` (new file) |
| Classes and methods | NeutralAnswerPolicy: respond · story US-PLT01-009 · contract none (platform) |
| What to do | respond: 1) Make the control true (A07 AC-SEC-PLT-42): Sign-in and reset requests limited; answer never says whether the account exists |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S03`; unit test `neutral-answer.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/neutral-answer.policy.ts` |
| OWASP | A07 · AC-SEC-PLT-42 · Sign-in and reset requests limited; answer never says whether the account exists |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-42), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-009-BE-12 · AccountLockedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/account-locked.exception.ts` (new file) |
| Classes and methods | AccountLockedException: (423) · story US-PLT01-009 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-39 true: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S01`; unit test `account-locked.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/account-locked.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-13 · CreateStaffSignInTablesMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts` (new file) |
| Classes and methods | CreateStaffSignInTablesMigration: up, down · story US-PLT01-009 · contract none (platform) |
| What to do | up: 1) Make AC-SEC-PLT-39 true: Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. 2) Make AC-SEC-PLT-40 true: Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. 3) Make AC-SEC-PLT-45 true: Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not).<br>down: 1) Helper of CreateStaffSignInTablesMigration.up: do the part of the work its name says, as the steps of those methods need it (LLD slice 9). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S01`, `TC-PLT01-009-S02`, `TC-PLT01-009-S05`; unit test `YYYYMMDDHHmm_create_staff_sign_in_tables.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-009-BE-14 · CommonPasswordFile

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/resources/common-passwords.txt` (new file) |
| Classes and methods | CommonPasswordFile: (resource) · story US-PLT01-009 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-44 true: Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-009-S04`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/resources/common-passwords.txt` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S03, TC-PLT01-009-S04, TC-PLT01-009-S05) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-009-BE-01 | AC-US-PLT01-009-01 (AC-SEC-PLT-39) | TC-PLT01-009-S01 | `backend/libs/identity/src/policies/lockout.policy.ts` | EPIC-PLT-01 section 6, slice 9, section 7a |
| ST-PLT01-009-BE-02 | AC-US-PLT01-009-01 (AC-SEC-PLT-39) | TC-PLT01-009-S01 | `backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-03 | AC-US-PLT01-009-01 (AC-SEC-PLT-39) | TC-PLT01-009-S01 | `backend/libs/identity/src/models/sign-in-attempt-state.model.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-04 | AC-US-PLT01-009-02, AC-US-PLT01-009-04 (AC-SEC-PLT-40, AC-SEC-PLT-44) | TC-PLT01-009-S02, TC-PLT01-009-S04 | `backend/libs/identity/src/services/password-policy.service.ts` | EPIC-PLT-01 section 6, slice 9, section 7a |
| ST-PLT01-009-BE-05 | AC-US-PLT01-009-04 (AC-SEC-PLT-44) | TC-PLT01-009-S04 | `backend/libs/identity/src/services/breached-password-list.service.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-06 | AC-US-PLT01-009-02 (AC-SEC-PLT-40) | TC-PLT01-009-S02 | `backend/libs/identity/src/repositories/password-history/contract.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-07 | AC-US-PLT01-009-02 (AC-SEC-PLT-40) | TC-PLT01-009-S02 | `backend/libs/identity/src/services/reset-link.service.ts` | EPIC-PLT-01 section 6, slice 9, section 7a |
| ST-PLT01-009-BE-08 | AC-US-PLT01-009-02 (AC-SEC-PLT-40) | TC-PLT01-009-S02 | `backend/libs/identity/src/repositories/reset-link/contract.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-09 | AC-US-PLT01-009-05 (AC-SEC-PLT-45) | TC-PLT01-009-S05 | `backend/libs/identity/src/services/second-step-check.service.ts` | EPIC-PLT-01 section 6, slice 9, section 7a |
| ST-PLT01-009-BE-10 | AC-US-PLT01-009-05 (AC-SEC-PLT-45) | TC-PLT01-009-S05 | `backend/libs/identity/src/repositories/second-step-secret/contract.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-11 | AC-US-PLT01-009-03 (AC-SEC-PLT-42) | TC-PLT01-009-S03 | `backend/libs/identity/src/policies/neutral-answer.policy.ts` | EPIC-PLT-01 section 6, slice 9, section 7a |
| ST-PLT01-009-BE-12 | AC-US-PLT01-009-01 (AC-SEC-PLT-39) | TC-PLT01-009-S01 | `backend/libs/identity/src/errors/account-locked.exception.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-13 | AC-US-PLT01-009-01, AC-US-PLT01-009-02, AC-US-PLT01-009-05 (AC-SEC-PLT-39, AC-SEC-PLT-40, AC-SEC-PLT-45) | TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S05 | `backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts` | EPIC-PLT-01 section 6, slice 9 |
| ST-PLT01-009-BE-14 | AC-US-PLT01-009-04 (AC-SEC-PLT-44) | TC-PLT01-009-S04 | `backend/resources/common-passwords.txt` | EPIC-PLT-01 section 6, slice 9 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-009-BE-14 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
