# Sub-tasks · US-STF01-002 Platform and tenant administrators pass a second sign-in step (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-002 Platform and tenant administrators pass a second sign-in step (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 6 (2 security) |
| Contracts | API-STA-02 |
| Items decided later (TBD) | TBD-STF01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-002-01 | AC-STF01-41-02 | Given a Platform Administrator with the right password and a valid one-time code, when they call API-STA-01 and then API-STA-02, then the token carries role Platform Administrator and no tenant. | TC-STF01-002-J01 | TC-STF01-002-P01 | ST-STF01-002-BE-01, ST-STF01-002-BE-03 |
| AC-US-STF01-002-02 | AC-STF01-41-03 | Given a Platform Administrator, when API-STA-01 succeeds on the password alone, then no token is issued until API-STA-02 succeeds. | TC-STF01-002-J02 | TC-STF01-002-P02 | ST-STF01-002-BE-01, ST-STF01-002-BE-03 |
| AC-US-STF01-002-03 | AC-STF01-41-05 | Given a one-time code that is not accepted, when the person calls API-STA-02, then the API refuses with one standard error that does not say whether the user name, the password or the code was wrong. | TC-STF01-002-J03 | TC-STF01-002-P03 | ST-STF01-002-BE-01, ST-STF01-002-BE-03 |
| {blue}AC-US-STF01-002-04{/blue} | AC-STF01-25-03 | {blue}Given a Tenant Administrator, when the second step is confirmed for this role, then API-STA-01 answers that a second step is needed and the token is issued only after API-STA-02 succeeds.{/blue} | TC-STF01-002-J04 | TC-STF01-002-P04 | ST-STF01-002-BE-01, ST-STF01-002-BE-03 |
| AC-US-STF01-002-05 | AC-SEC-STF01-41-02 | Given a person with the Platform Administrator role, when they sign in, then a second proof is required before any token is issued. | TC-STF01-002-S01 (security) | - | ST-STF01-002-BE-01, ST-STF01-002-BE-02, ST-STF01-002-BE-03 |
| AC-US-STF01-002-06 | AC-SEC-STF01-41-04 | Given a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the code is never written. | TC-STF01-002-S02 (security) | - | ST-STF01-002-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-02 | TC-STF01-002-C02 | ST-STF01-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-002-BE-03 |
| LockoutPolicy | ST-PLT01-009-BE-01 | ST-STF01-002-BE-03 |
| SecondStepCheck | ST-PLT01-009-BE-09 | ST-STF01-002-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-002-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| FirstStepProofService | ST-STF01-001-BE-07 | ST-STF01-002-BE-03 |
| StaffSessionIssuer | ST-STF01-001-BE-08 | ST-STF01-002-BE-03 |

## 4. Work order (test first)

Start with card ST-STF01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-002-BE-04 | supporting unit test | SecondStepEnrolmentPort: enrol |
| 2 | ST-STF01-002-BE-05 | supporting unit test | InMemorySecondStepEnrolment: enrol, seed |
| 3 | ST-STF01-002-BE-03 | TC-STF01-002-J01, TC-STF01-002-J02, TC-STF01-002-J03, TC-STF01-002-J04, TC-STF01-002-S01, TC-STF01-002-S02 | SecondStepService: verify |
| 4 | ST-STF01-002-BE-02 | TC-STF01-002-S01 | SecondStepRequestDto: (request class; result is SignInResultDto) |
| 5 | ST-STF01-002-BE-01 | TC-STF01-002-P01, TC-STF01-002-P02, TC-STF01-002-P03, TC-STF01-002-P04, TC-STF01-002-S01, TC-STF01-002-C02 | StaffSecondStepController: verify |

## 5. The sub-tasks

### ST-STF01-002-BE-01 StaffSecondStepController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.spec.ts`. |
| Classes and methods | StaffSecondStepController: verify |
| What to do | `verify`:<br>1. Route: POST /api/admin/v1/auth/second-step (contract API-STA-02).<br>2. Refusals the contract names: 401 CODE_INVALID; 423 ACCOUNT_LOCKED; 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SecondStepRequestDto (ST-STF01-002-BE-02) |
| Test first | Cases TC-STF01-002-C02, TC-STF01-002-P01, TC-STF01-002-P02, TC-STF01-002-P03, TC-STF01-002-P04, TC-STF01-002-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-002-C02, TC-STF01-002-P01, TC-STF01-002-P02, TC-STF01-002-P03, TC-STF01-002-P04, TC-STF01-002-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-002-BE-02 SecondStepRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/staff/second-step.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/second-step.dto.spec.ts`. |
| Classes and methods | SecondStepRequestDto: (request class; result is SignInResultDto) |
| What to do | 1. LLD says: (request class; result is SignInResultDto)<br>2. The fields of API-STA-02 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field code : string, exactly 6 digits (pattern ^[0-9]{6}$) : required yes : Time-based code; a code already used is refused<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-002-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/second-step.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-002-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-002-BE-03 SecondStepService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/second-step.service.ts` (new). Test file: `backend/libs/staff/src/services/second-step.service.spec.ts`. |
| Classes and methods | SecondStepService: verify |
| What to do | **Call SecondStepCheck** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-09) for control A07; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`verify`:<br>1. FirstStepProofService.consume (single use, refuse when absent, used or older than the proof seconds).<br>2. SecondStepCheck.verify(account, code) for the time window and the used-code check.<br>3. On a miss: LockoutPolicy.recordFailure, audit entry without the code.<br>4. On success StaffSessionIssuer.issue and an audit entry. |
| Depends on | FirstStepProofService.consume (ST-STF01-001-BE-07); SecondStepCheck.verify (LLD-EPIC-PLT-01, ST-PLT01-009-BE-09); LockoutPolicy.recordFailure (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); StaffSessionIssuer.issue (ST-STF01-001-BE-08); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-STF01-002-J01, TC-STF01-002-J02, TC-STF01-002-J03, TC-STF01-002-J04, TC-STF01-002-S01, TC-STF01-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/second-step.service.ts` |
| OWASP | A07, A09 · AC-SEC-STF01-41-02; AC-SEC-STF01-41-04 · Platform administrators need a second proof before any session value is issued; A second-step failure is audited and the code is never written |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-002-J01, TC-STF01-002-J02, TC-STF01-002-J03, TC-STF01-002-J04, TC-STF01-002-S01, TC-STF01-002-S02). The security test TC-STF01-002-S01 of AC-SEC-STF01-41-02 passes, and `@owasp A07 AC-SEC-STF01-41-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-002-S02 of AC-SEC-STF01-41-04 passes, and `@owasp A09 AC-SEC-STF01-41-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-002-BE-04 SecondStepEnrolmentPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/ports/second-step-enrolment.port.ts` (new). Test file: `backend/libs/staff/src/ports/second-step-enrolment.port.spec.ts`. |
| Classes and methods | SecondStepEnrolmentPort: enrol |
| What to do | Contract of enrol: input, answer and refusals as in the register of LLD section 3 (TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation yet.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-STF01-002. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/ports/second-step-enrolment.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-002-BE-05 InMemorySecondStepEnrolment

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/ports/second-step-enrolment.fakes.ts` (new). Test file: `backend/libs/staff/src/ports/second-step-enrolment.fakes.spec.ts`. |
| Classes and methods | InMemorySecondStepEnrolment: enrol, seed |
| What to do | `enrol`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-STF01-002. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/ports/second-step-enrolment.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-002-BE-01 | AC-US-STF01-002-01, AC-US-STF01-002-02, AC-US-STF01-002-03, {blue}AC-US-STF01-002-04, AC-US-STF01-002-05 | TC-STF01-002-P01, TC-STF01-002-P02, TC-STF01-002-P03, TC-STF01-002-P04, TC-STF01-002-S01, TC-STF01-002-C02 | `backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.ts` | section 6, slice 2 |
| ST-STF01-002-BE-02 | AC-US-STF01-002-05 | TC-STF01-002-S01 | `backend/apps/admin-api/src/dtos/staff/second-step.dto.ts` | section 6, slice 2 |
| ST-STF01-002-BE-03 | AC-US-STF01-002-01, AC-US-STF01-002-02, AC-US-STF01-002-03, {blue}AC-US-STF01-002-04, AC-US-STF01-002-05, AC-US-STF01-002-06 | TC-STF01-002-J01, TC-STF01-002-J02, TC-STF01-002-J03, TC-STF01-002-J04, TC-STF01-002-S01, TC-STF01-002-S02 | `backend/libs/staff/src/services/second-step.service.ts` | section 6, slice 2 |
| ST-STF01-002-BE-04 | - | - | `backend/libs/staff/src/ports/second-step-enrolment.port.ts` | section 6, slice 2 |
| ST-STF01-002-BE-05 | - | - | `backend/libs/staff/src/ports/second-step-enrolment.fakes.ts` | section 6, slice 2 |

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
| TBD-STF01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
