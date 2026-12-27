# Sub-tasks · US-STF01-006 Invited staff member opens the link and chooses a password (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-006 Invited staff member opens the link and chooses a password (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 3 (2 security) |
| Contracts | API-STA-07 |
| Items decided later (TBD) | TBD-STF01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-006-01 | AC-STF01-39-08 | Given an invitation link past its validity, when the person opens it, then API-STA-07 returns the invitation-expired error and the answer says a new one can be requested from a tenant administrator. | TC-STF01-006-J01 | TC-STF01-006-P01 | ST-STF01-006-BE-01, ST-STF01-006-BE-03 |
| AC-US-STF01-006-02 | AC-SEC-STF01-25-02 | Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | TC-STF01-006-S01 (security) | - | ST-STF01-006-BE-01, ST-STF01-006-BE-02, ST-STF01-006-BE-03 |
| AC-US-STF01-006-03 | AC-SEC-STF01-39-07 | Given an invitation link, when it is opened a second time or after its validity, then it is refused: it is unguessable, works once and ends at its validity time. | TC-STF01-006-S02 (security) | - | ST-STF01-006-BE-03, ST-STF01-006-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-07 | TC-STF01-006-C07 | ST-STF01-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-006-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-006-BE-02 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-STF01-006-BE-03 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-STF01-006-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffPasswordWriter | ST-STF01-004-BE-05 | ST-STF01-006-BE-03 |
| InvitationRepository | ST-STF01-005-BE-05 | ST-STF01-006-BE-03 |

## 4. Work order (test first)

Start with card ST-STF01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-006-BE-04 | TC-STF01-006-S02 | InvitationInvalidException: (410 INVITATION_INVALID) |
| 2 | ST-STF01-006-BE-03 | TC-STF01-006-J01, TC-STF01-006-S01, TC-STF01-006-S02 | InvitationAcceptService: accept |
| 3 | ST-STF01-006-BE-02 | TC-STF01-006-S01 | AcceptInvitationRequestDto: (request class) |
| 4 | ST-STF01-006-BE-01 | TC-STF01-006-P01, TC-STF01-006-S01, TC-STF01-006-C07 | InvitationAcceptController: accept |

## 5. The sub-tasks

### ST-STF01-006-BE-01 InvitationAcceptController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/staff/invitation-accept.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/invitation-accept.controller.spec.ts`. |
| Classes and methods | InvitationAcceptController: accept |
| What to do | `accept`:<br>1. Route: POST /api/admin/v1/auth/invitations/accept (contract API-STA-07).<br>2. Refusals the contract names: 410 INVITATION_EXPIRED; 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AcceptInvitationRequestDto (ST-STF01-006-BE-02) |
| Test first | Cases TC-STF01-006-C07, TC-STF01-006-P01, TC-STF01-006-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/invitation-accept.controller.ts` |
| OWASP | A07 · AC-SEC-STF01-25-02; AC-SEC-STF01-39-07 · Also proved here, built in another card: AC-SEC-STF01-25-02 A new password must follow the policy and not be on the common-password list (built in ST-STF01-004-BE-05, Reuse PasswordPolicy (LLD-EPIC-PLT-01)); AC-SEC-STF01-39-07 An invitation link is unguessable, works once and ends at its time (built in ST-STF01-005-BE-03, Reuse TokenFactory (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-006-C07, TC-STF01-006-P01, TC-STF01-006-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-006-BE-02 AcceptInvitationRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.spec.ts`. |
| Classes and methods | AcceptInvitationRequestDto: (request class) |
| What to do | 1. LLD says: (request class)<br>2. The fields of API-STA-07 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field token : string : required yes : From the invitation e-mail; works once<br>5. field password : string, 12 to 128 : required yes : Same password policy as a reset<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-006-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-006-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-006-BE-03 InvitationAcceptService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/invitation-accept.service.ts` (new). Test file: `backend/libs/staff/src/services/invitation-accept.service.spec.ts`. |
| Classes and methods | InvitationAcceptService: accept |
| What to do | `accept`:<br>1. Rate limit by address (global guard).<br>2. TokenFactory.hashForStore the presented value; InvitationRepository.findByHash.<br>3. Refuse when used, old, invalidated or its user is deactivated: one error for all four.<br>4. In one transaction: StaffPasswordWriter.store (policy, hash), set Active, InvitationRepository.markUsed.<br>5. Audit entry. The user then signs in; no session is issued here. |
| Depends on | TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); InvitationRepository.findByHash (ST-STF01-005-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StaffPasswordWriter.store (ST-STF01-004-BE-05); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-STF01-006-J01, TC-STF01-006-S01, TC-STF01-006-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/invitation-accept.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-STF01-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-006-J01, TC-STF01-006-S01, TC-STF01-006-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-006-BE-04 InvitationInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/invitation-invalid.exception.ts` (new). Test file: `backend/libs/staff/src/errors/invitation-invalid.exception.spec.ts`. |
| Classes and methods | InvitationInvalidException: (410 INVITATION_INVALID) |
| What to do | 1. LLD says: (410 INVITATION_INVALID)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-006-S02. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/invitation-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-006-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-006-BE-01 | AC-US-STF01-006-01, AC-US-STF01-006-02 | TC-STF01-006-P01, TC-STF01-006-S01, TC-STF01-006-C07 | `backend/apps/admin-api/src/controllers/staff/invitation-accept.controller.ts` | section 6, slice 6 |
| ST-STF01-006-BE-02 | AC-US-STF01-006-02 | TC-STF01-006-S01 | `backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.ts` | section 6, slice 6 |
| ST-STF01-006-BE-03 | AC-US-STF01-006-01, AC-US-STF01-006-02, AC-US-STF01-006-03 | TC-STF01-006-J01, TC-STF01-006-S01, TC-STF01-006-S02 | `backend/libs/staff/src/services/invitation-accept.service.ts` | section 6, slice 6 |
| ST-STF01-006-BE-04 | AC-US-STF01-006-03 | TC-STF01-006-S02 | `backend/libs/staff/src/errors/invitation-invalid.exception.ts` | section 6, slice 6 |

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
| TBD-STF01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
