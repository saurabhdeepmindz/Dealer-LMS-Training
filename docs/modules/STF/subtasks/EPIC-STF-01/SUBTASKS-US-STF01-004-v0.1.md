# Sub-tasks · US-STF01-004 Staff ask for a password reset and set a new password (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-004 Staff ask for a password reset and set a new password (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 8 (5 security) |
| Contracts | API-STA-05, API-STA-06 |
| Items decided later (TBD) | TBD-STF01-01, TBD-STF01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-004-01 | AC-STF01-41-09 | Given a Platform Administrator who has lost the password, when they ask for a reset (API-STA-05), then the answer is the same for a known and an unknown e-mail and a single-use link is sent only to a known one. | TC-STF01-004-J01 | TC-STF01-004-P01 | ST-STF01-004-BE-01, ST-STF01-004-BE-04 |
| {blue}AC-US-STF01-004-02{/blue} | AC-STF01-25-11 | {blue}Given a person who asks for a reset (API-STA-05), when the e-mail is known, then a single-use link valid for 24 hours is sent; when it is unknown, the same answer is returned and nothing is sent.{/blue} | TC-STF01-004-J02 | TC-STF01-004-P02 | ST-STF01-004-BE-01, ST-STF01-004-BE-04 |
| {blue}AC-US-STF01-004-03{/blue} | AC-STF01-25-12 | {blue}Given a reset link, when the person sets a password (API-STA-06), then the password must be 12 characters or more and not on the common list, and the link works once.{/blue} | TC-STF01-004-J03 | TC-STF01-004-P03 | ST-STF01-004-BE-01, ST-STF01-004-BE-04 |
| AC-US-STF01-004-04 | AC-SEC-STF01-41-01 | Given many reset requests from one address or for one account, when the rate limit is passed, then they are limited, and the answer never says whether the account exists. | TC-STF01-004-S01 (security) | - | ST-STF01-004-BE-01, ST-STF01-004-BE-04 |
| AC-US-STF01-004-05 | AC-SEC-STF01-25-01 | Given repeated sign-in or reset requests, when the limit is passed, then they are limited and the answer does not say whether the account exists. | TC-STF01-004-S02 (security) | - | ST-STF01-004-BE-01, ST-STF01-004-BE-02, ST-STF01-004-BE-04 |
| AC-US-STF01-004-06 | AC-SEC-STF01-25-02 | Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | TC-STF01-004-S03 (security) | - | ST-STF01-004-BE-03, ST-STF01-004-BE-05 |
| AC-US-STF01-004-07 | AC-SEC-STF01-25-05 | Given a reset link, when it is used twice or after 24 hours, then the second use is refused. | TC-STF01-004-S04 (security) | - | ST-STF01-004-BE-04 |
| AC-US-STF01-004-08 | AC-SEC-STF01-25-04 | Given a reset, when the new password is stored, then only a salted hash is written, and the password appears in no response or log. | TC-STF01-004-S05 (security) | - | ST-STF01-004-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-05 | TC-STF01-004-C05 | ST-STF01-004-BE-01 |
| API-STA-06 | TC-STF01-004-C06 | ST-STF01-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-004-BE-04 |
| LogMasker | ST-PLT01-011-BE-02 | ST-STF01-004-BE-05 |
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-STF01-004-BE-04 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-STF01-004-BE-04 |
| PasswordHasher | ST-PLT01-008-BE-02 | ST-STF01-004-BE-05 |
| PasswordHistoryRepository | ST-PLT01-009-BE-06 | ST-STF01-004-BE-05 |
| PasswordPolicy | ST-PLT01-009-BE-04 | ST-STF01-004-BE-05 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-STF01-004-BE-04 |
| ResetLinkService | ST-PLT01-009-BE-07 | ST-STF01-004-BE-04 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-STF01-004-BE-04 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-STF01-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-004-BE-02, ST-STF01-004-BE-03 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-STF01-004-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SignInScopeResolver | ST-STF01-001-BE-05 | ST-STF01-004-BE-04 |
| StaffUserRepository | ST-STF01-001-BE-11 | ST-STF01-004-BE-05 |
| PlatformStaffRepository | ST-STF01-001-BE-12 | ST-STF01-004-BE-05 |
| StaffMailSender | ST-STF01-010-BE-01 | ST-STF01-004-BE-04 |

## 4. Work order (test first)

Start with card ST-STF01-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-004-BE-04 | TC-STF01-004-J01, TC-STF01-004-J02, TC-STF01-004-J03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S04 | PasswordResetService: requestReset, reset |
| 2 | ST-STF01-004-BE-05 | TC-STF01-004-S03, TC-STF01-004-S05 | StaffPasswordWriter: store |
| 3 | ST-STF01-004-BE-02 | TC-STF01-004-S02 | ForgotPasswordRequestDto: (request class) |
| 4 | ST-STF01-004-BE-03 | TC-STF01-004-S03 | ResetPasswordRequestDto: (request class) |
| 5 | ST-STF01-004-BE-01 | TC-STF01-004-P01, TC-STF01-004-P02, TC-STF01-004-P03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-C05, TC-STF01-004-C06 | StaffPasswordController: forgot, reset |

## 5. The sub-tasks

### ST-STF01-004-BE-01 StaffPasswordController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/staff/staff-password.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/staff-password.controller.spec.ts`. |
| Classes and methods | StaffPasswordController: forgot, reset |
| What to do | **Call RateLimitGuard, NeutralAnswerPolicy** (LLD-EPIC-PLT-01) for control A07; do not rebuild it.<br>`forgot`:<br>1. Route: POST /api/admin/v1/auth/password/forgot (contract API-STA-05).<br>2. Refusals the contract names: 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`reset`:<br>1. Route: POST /api/admin/v1/auth/password/forgot (contract API-STA-05).<br>2. Refusals the contract names: 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ForgotPasswordRequestDto (ST-STF01-004-BE-02); ResetPasswordRequestDto (ST-STF01-004-BE-03) |
| Test first | Cases TC-STF01-004-C05, TC-STF01-004-C06, TC-STF01-004-P01, TC-STF01-004-P02, TC-STF01-004-P03, TC-STF01-004-S01, TC-STF01-004-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-password.controller.ts` |
| OWASP | A07 · AC-SEC-STF01-25-01; AC-SEC-STF01-41-01 · Reset and sign-in requests are limited and never say whether an account exists; Also proved here, built in another card: AC-SEC-STF01-41-01 Sign-in and reset limited by account and by address; one answer for a known and an unknown account (built in ST-STF01-001-BE-01, Reuse RateLimitGuard, NeutralAnswerPolicy (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-004-C05, TC-STF01-004-C06, TC-STF01-004-P01, TC-STF01-004-P02, TC-STF01-004-P03, TC-STF01-004-S01, TC-STF01-004-S02). The security test TC-STF01-004-S02 of AC-SEC-STF01-25-01 passes, and `@owasp A07 AC-SEC-STF01-25-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-004-BE-02 ForgotPasswordRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/staff/forgot-password.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/forgot-password.dto.spec.ts`. |
| Classes and methods | ForgotPasswordRequestDto: (request class) |
| What to do | 1. LLD says: (request class)<br>2. The fields of API-STA-05 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field email : string, e-mail format : required yes : Known or unknown: the answer is the same<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-004-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/forgot-password.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-004-BE-03 ResetPasswordRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/reset-password.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/reset-password.dto.spec.ts`. |
| Classes and methods | ResetPasswordRequestDto: (request class) |
| What to do | 1. LLD says: (request class)<br>2. The fields of API-STA-06 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field token : string : required yes : From the link; works once and for 24 hours<br>5. field newPassword : string, 12 to 128 : required yes : Not on the list of common or breached passwords; not one of the last passwords<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-004-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/reset-password.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-004-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-004-BE-04 PasswordResetService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/password-reset.service.ts` (new). Test file: `backend/libs/staff/src/services/password-reset.service.spec.ts`. |
| Classes and methods | PasswordResetService: requestReset, reset |
| What to do | **Call ResetLinkService** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-07) for control A07; do not rebuild it.<br>`requestReset`:<br>1. Limit by address and by account (global guard plus RateLimiter.hit on the account key).<br>2. SignInScopeResolver.resolve; read the user.<br>3. When found: ResetLinkService.create (hash only, expiry from SecurityConfig) and hand the mail to StaffMailSender through OutboxWriter.add.<br>4. Always answer 202 after the same pause (NeutralAnswerPolicy.respond).<br>`reset`:<br>1. In one transaction (TransactionHelper.run): ResetLinkService.redeem (single use, 24 hours), StaffPasswordWriter.store.<br>2. SessionEnd.end for the account's other sessions.<br>3. Audit entry. A used or old link gives one standard error. |
| Depends on | RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); ResetLinkService.create (LLD-EPIC-PLT-01, ST-PLT01-009-BE-07); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StaffPasswordWriter.store (ST-STF01-004-BE-05); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SignInScopeResolver.resolve (ST-STF01-001-BE-05); SecurityConfig (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); StaffMailSender (ST-STF01-010-BE-01) |
| Test first | Cases TC-STF01-004-J01, TC-STF01-004-J02, TC-STF01-004-J03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/password-reset.service.ts` |
| OWASP | A07 · AC-SEC-STF01-25-05 · A reset link works once and ends after 24 hours |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-STF01-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-004-J01, TC-STF01-004-J02, TC-STF01-004-J03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S04). The security test TC-STF01-004-S04 of AC-SEC-STF01-25-05 passes, and `@owasp A07 AC-SEC-STF01-25-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-004-BE-05 StaffPasswordWriter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/staff-password-writer.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-password-writer.service.spec.ts`. |
| Classes and methods | StaffPasswordWriter: store |
| What to do | **Call PasswordHasher** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02) for control A02; do not rebuild it.<br>**Call PasswordPolicy** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04) for control A07; do not rebuild it.<br>`store`:<br>1. PasswordPolicy.check (length, common-password list, history).<br>2. PasswordHasher.hash (salted); only the hash is stored.<br>3. Set password_changed_at; PasswordHistoryRepository.add through the policy.<br>4. Never log the password (LogMasker). |
| Depends on | PasswordPolicy.check (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04); PasswordHasher.hash (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); StaffUserRepository.setPassword (ST-STF01-001-BE-11); PlatformStaffRepository.setPassword (ST-STF01-001-BE-12); PasswordHistoryRepository.add (LLD-EPIC-PLT-01, ST-PLT01-009-BE-06); LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-STF01-004-S03, TC-STF01-004-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-password-writer.service.ts` |
| OWASP | A02, A07 · AC-SEC-STF01-25-02; AC-SEC-STF01-25-04 · Only salted hashes of passwords are stored; none appears in a response or log; A new password must follow the policy and not be on the common-password list |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-004-S03, TC-STF01-004-S05). The security test TC-STF01-004-S03 of AC-SEC-STF01-25-02 passes, and `@owasp A07 AC-SEC-STF01-25-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-004-S05 of AC-SEC-STF01-25-04 passes, and `@owasp A02 AC-SEC-STF01-25-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-004-BE-01 | AC-US-STF01-004-01, {blue}AC-US-STF01-004-02, {blue}AC-US-STF01-004-03, AC-US-STF01-004-04, AC-US-STF01-004-05 | TC-STF01-004-P01, TC-STF01-004-P02, TC-STF01-004-P03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-C05, TC-STF01-004-C06 | `backend/apps/admin-api/src/controllers/staff/staff-password.controller.ts` | section 6, slice 4 |
| ST-STF01-004-BE-02 | AC-US-STF01-004-05 | TC-STF01-004-S02 | `backend/apps/admin-api/src/dtos/staff/forgot-password.dto.ts` | section 6, slice 4 |
| ST-STF01-004-BE-03 | AC-US-STF01-004-06 | TC-STF01-004-S03 | `backend/apps/admin-api/src/dtos/staff/reset-password.dto.ts` | section 6, slice 4 |
| ST-STF01-004-BE-04 | AC-US-STF01-004-01, {blue}AC-US-STF01-004-02, {blue}AC-US-STF01-004-03, AC-US-STF01-004-04, AC-US-STF01-004-05, AC-US-STF01-004-07 | TC-STF01-004-J01, TC-STF01-004-J02, TC-STF01-004-J03, TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S04 | `backend/libs/staff/src/services/password-reset.service.ts` | section 6, slice 4 |
| ST-STF01-004-BE-05 | AC-US-STF01-004-06, AC-US-STF01-004-08 | TC-STF01-004-S03, TC-STF01-004-S05 | `backend/libs/staff/src/services/staff-password-writer.service.ts` | section 6, slice 4 |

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
| TBD-STF01-01/TBD-STF01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
