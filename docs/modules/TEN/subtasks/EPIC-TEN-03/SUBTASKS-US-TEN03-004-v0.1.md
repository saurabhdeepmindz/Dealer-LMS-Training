# Sub-tasks · US-TEN03-004 Platform revokes a certificate with a written reason (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-004 Platform revokes a certificate with a written reason (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 11 (7 security) |
| Contracts | API-RES-05 |
| Items decided later (TBD) | TBD-TEN03-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-004-01 | AC-TEN03-37-12 | Given a Valid certificate and a written reason of at least 5 characters, when the Tenant Administrator revokes it (API-RES-05), then its status becomes Revoked, the reason and the time are stored, and an audit entry is written. | TC-TEN03-004-J01 | TC-TEN03-004-P01 | ST-TEN03-004-BE-04, ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-02 | AC-TEN03-37-13 | Given a revoke without a reason or with fewer than 5 characters, when it is sent, then it is refused naming the reason field and the status stays Valid. | TC-TEN03-004-J02 | TC-TEN03-004-P02 | ST-TEN03-004-BE-04, ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-03 | AC-TEN03-37-14 | Given a certificate that is already Revoked, when a revoke is sent again, then it is refused with a conflict and nothing changes. | TC-TEN03-004-J03 | TC-TEN03-004-P03 | ST-TEN03-004-BE-04, ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-04 | AC-TEN03-37-15 | Given a certificate that was revoked, when anyone opens its public check page, then the page says the certificate is not valid. | TC-TEN03-004-J04 | TC-TEN03-004-P04 | ST-TEN03-004-BE-04, ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-05 | AC-SEC-TEN03-37-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-004-S01 (security) | - | ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-06 | AC-SEC-TEN03-37-02 | Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | TC-TEN03-004-S02 (security) | - | ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-07 | AC-SEC-TEN03-37-03 | Given a certificate that is Revoked, when a change back to Valid is asked for through the same operation, then it is refused as not an allowed transition. | TC-TEN03-004-S03 (security) | - | ST-TEN03-004-BE-04 |
| AC-US-TEN03-004-08 | AC-SEC-TEN03-37-04 | Given the revoke is sent twice (double click or retry), when the second arrives, then it has no second effect. | TC-TEN03-004-S04 (security) | - | ST-TEN03-004-BE-06 |
| AC-US-TEN03-004-09 | AC-SEC-TEN03-37-05 | Given a reason with quote, comment or markup characters or line breaks, when it is saved and shown, then it is stored and shown as plain text. | TC-TEN03-004-S05 (security) | - | ST-TEN03-004-BE-03, ST-TEN03-004-BE-05 |
| AC-US-TEN03-004-10 | AC-SEC-TEN03-37-06 | Given a revoke, when it happens, then an audit entry names who revoked which serial number, with the reason, when and the result. | TC-TEN03-004-S06 (security) | - | ST-TEN03-004-BE-04 |
| AC-US-TEN03-004-11 | AC-SEC-TEN03-37-07 | Given the certificate was signed, when its public check is made after a revoke, then the signature still verifies but the status shows not valid. | TC-TEN03-004-S07 (security) | - | ST-TEN03-004-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-05 | TC-TEN03-004-C05 | ST-TEN03-004-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN03-004-BE-04 |
| DocumentSigner | ST-PLT01-004-BE-07 | ST-TEN03-004-BE-04 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN03-004-BE-06 |
| IllegalTransitionException | ST-PLT01-005-BE-06 | ST-TEN03-004-BE-02, ST-TEN03-004-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN03-004-BE-06 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-TEN03-004-BE-02, ST-TEN03-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN03-004-BE-05, ST-TEN03-004-BE-06 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN03-004-BE-04 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TEN03-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateStorePort | ST-TEN03-003-BE-01 | ST-TEN03-004-BE-04 |

## 4. Work order (test first)

Start with card ST-TEN03-004-BE-06: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-004-BE-06 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-004-BE-01 | supporting unit test | AddCertificateRevokeColumnsMigration: up, down |
| 2 | ST-TEN03-004-BE-02 | supporting unit test | CertificateStatusTransitions: table |
| 3 | ST-TEN03-004-BE-03 | TC-TEN03-004-S05 | RevokeReasonPolicy: assertReason |
| 4 | ST-TEN03-004-BE-04 | TC-TEN03-004-J01, TC-TEN03-004-J02, TC-TEN03-004-J03, TC-TEN03-004-J04, TC-TEN03-004-S03, TC-TEN03-004-S06, TC-TEN03-004-S07 | CertificateRevokeService: revoke |
| 5 | ST-TEN03-004-BE-05 | TC-TEN03-004-S05 | RevokeCertificateDto: schema |
| 6 | ST-TEN03-004-BE-06 | TC-TEN03-004-P01, TC-TEN03-004-P02, TC-TEN03-004-P03, TC-TEN03-004-P04, TC-TEN03-004-S01, TC-TEN03-004-S02, TC-TEN03-004-S04, TC-TEN03-004-C05 | CertificateRevokeController: revoke |

## 5. The sub-tasks

### ST-TEN03-004-BE-01 AddCertificateRevokeColumnsMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_add_certificate_revoke_columns.ts` (new). |
| Classes and methods | AddCertificateRevokeColumnsMigration: up, down |
| What to do | `up`: Create the tables of this story with tenant_id and the row-level policy.<br>`down`: Drop the tables in reverse order of creation (policy first, then table). |
| Depends on | none (can start at once) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN03-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_certificate_revoke_columns.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-004-BE-02 CertificateStatusTransitions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/policies/certificate-status-transitions.ts` (new). Test file: `backend/libs/certificates/src/policies/certificate-status-transitions.spec.ts`. |
| Classes and methods | CertificateStatusTransitions: table |
| What to do | `table`: Return one step only: Valid to Revoked. A change back to Valid, or a repeat of Revoked, is refused by StatusTransitionPolicy.assertAllowed with IllegalTransitionException (409); there is no undo in the first release (point P-7). |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN03-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/policies/certificate-status-transitions.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-004-BE-03 RevokeReasonPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/policies/revoke-reason.policy.ts` (new). Test file: `backend/libs/certificates/src/policies/revoke-reason.policy.spec.ts`. |
| Classes and methods | RevokeReasonPolicy: assertReason |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`assertReason`: Reason of at least 5 characters, plain text, quote, comment and markup characters kept as text and line breaks removed; stored and shown as text |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TEN03-004-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/policies/revoke-reason.policy.ts` |
| OWASP | A03 · AC-SEC-TEN03-37-05 · A revoke reason with quote, comment or markup characters or line breaks is stored and shown as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-004-S05). The security test TC-TEN03-004-S05 of AC-SEC-TEN03-37-05 passes, and `@owasp A03 AC-SEC-TEN03-37-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-004-BE-04 CertificateRevokeService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/services/certificate-revoke.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-revoke.service.spec.ts`. |
| Classes and methods | CertificateRevokeService: revoke |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>**Call DocumentSigner.verify** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07) for control A08; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`revoke`:<br>1. Read the certificate of the tenant (CertificateStorePort.findOne; another tenant's id gives not found).<br>2. Check the step against the table (StatusTransitionPolicy.assertAllowed(CertificateStatusTransitions.table, from, to): Valid to Revoked only; a change back to Valid or a repeat is IllegalTransitionException, 409).<br>3. In one transaction set the status, store the reason, the time and the user (CertificateStorePort.markRevoked) and write the audit entry naming who revoked which serial number, with the reason, when and the result (AuditWriter.record, TransactionHelper.run).<br>4. The signed document is not touched: DocumentSigner.verify of the same certificate still passes, only the status shows not valid (the check page of the certificate epic reads the status).<br>5. Return the revoked certificate |
| Depends on | CertificateStorePort.findOne (ST-TEN03-003-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DocumentSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07); CertificateStatusTransitions.table (ST-TEN03-004-BE-02); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Cases TC-TEN03-004-J01, TC-TEN03-004-J02, TC-TEN03-004-J03, TC-TEN03-004-J04, TC-TEN03-004-S03, TC-TEN03-004-S06, TC-TEN03-004-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/services/certificate-revoke.service.ts` |
| OWASP | A04, A08, A09 · AC-SEC-TEN03-37-03; AC-SEC-TEN03-37-06; AC-SEC-TEN03-37-07 · A revoked certificate cannot be changed back to Valid through the same operation; After a revoke the signature of the certificate still verifies but the public check shows it as not valid; A revoke writes an audit entry naming who revoked which serial number, with the reason, when and the result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN03-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-004-J01, TC-TEN03-004-J02, TC-TEN03-004-J03, TC-TEN03-004-J04, TC-TEN03-004-S03, TC-TEN03-004-S06, TC-TEN03-004-S07). The security test TC-TEN03-004-S03 of AC-SEC-TEN03-37-03 passes, and `@owasp A04 AC-SEC-TEN03-37-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN03-004-S06 of AC-SEC-TEN03-37-06 passes, and `@owasp A09 AC-SEC-TEN03-37-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN03-004-S07 of AC-SEC-TEN03-37-07 passes, and `@owasp A08 AC-SEC-TEN03-37-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-004-BE-05 RevokeCertificateDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.spec.ts`. |
| Classes and methods | RevokeCertificateDto: schema |
| What to do | `schema`:<br>1. The fields of API-RES-05 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field certificateId (path) : string : required yes : A certificate of the signed-in tenant<br>4. field reason : string, at least 5 characters : required yes : Plain text, line breaks removed<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN03-004-S05. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-004-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-004-BE-06 CertificateRevokeController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/reports/certificate-revoke.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/certificate-revoke.controller.spec.ts`. |
| Classes and methods | CertificateRevokeController: revoke |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`revoke`: Role check; repeat key gives the first answer so that a double click or a retry has no second effect (IdempotencyInterceptor); the certificate id in the path is looked up inside the tenant only<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); CertificateRevokeService.revoke (ST-TEN03-004-BE-04); RevokeCertificateDto (ST-TEN03-004-BE-05) |
| Test first | Cases TC-TEN03-004-C05, TC-TEN03-004-P01, TC-TEN03-004-P02, TC-TEN03-004-P03, TC-TEN03-004-P04, TC-TEN03-004-S01, TC-TEN03-004-S02, TC-TEN03-004-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/certificate-revoke.controller.ts` |
| OWASP | A01, A04 · AC-SEC-TEN03-37-01; AC-SEC-TEN03-37-02; AC-SEC-TEN03-37-04 · A revoke sent twice (double click or retry) has no second effect; Also proved here, built in another card: AC-SEC-TEN03-37-01 Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written (built in ST-TEN03-003-BE-08, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN03-37-02 A certificate id of another tenant is not found and not changed (built in ST-TEN03-003-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-004-C05, TC-TEN03-004-P01, TC-TEN03-004-P02, TC-TEN03-004-P03, TC-TEN03-004-P04, TC-TEN03-004-S01, TC-TEN03-004-S02, TC-TEN03-004-S04). The security test TC-TEN03-004-S04 of AC-SEC-TEN03-37-04 passes, and `@owasp A04 AC-SEC-TEN03-37-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-004-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_add_certificate_revoke_columns.ts` | section 6, slice 4 |
| ST-TEN03-004-BE-02 | - | - | `backend/libs/certificates/src/policies/certificate-status-transitions.ts` | section 6, slice 4 |
| ST-TEN03-004-BE-03 | AC-US-TEN03-004-09 | TC-TEN03-004-S05 | `backend/libs/certificates/src/policies/revoke-reason.policy.ts` | section 6, slice 4 |
| ST-TEN03-004-BE-04 | AC-US-TEN03-004-01, AC-US-TEN03-004-02, AC-US-TEN03-004-03, AC-US-TEN03-004-04, AC-US-TEN03-004-07, AC-US-TEN03-004-10, AC-US-TEN03-004-11 | TC-TEN03-004-J01, TC-TEN03-004-J02, TC-TEN03-004-J03, TC-TEN03-004-J04, TC-TEN03-004-S03, TC-TEN03-004-S06, TC-TEN03-004-S07 | `backend/libs/certificates/src/services/certificate-revoke.service.ts` | section 6, slice 4 |
| ST-TEN03-004-BE-05 | AC-US-TEN03-004-09 | TC-TEN03-004-S05 | `backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.ts` | section 6, slice 4 |
| ST-TEN03-004-BE-06 | AC-US-TEN03-004-01, AC-US-TEN03-004-02, AC-US-TEN03-004-03, AC-US-TEN03-004-04, AC-US-TEN03-004-05, AC-US-TEN03-004-06, AC-US-TEN03-004-08 | TC-TEN03-004-P01, TC-TEN03-004-P02, TC-TEN03-004-P03, TC-TEN03-004-P04, TC-TEN03-004-S01, TC-TEN03-004-S02, TC-TEN03-004-S04, TC-TEN03-004-C05 | `backend/apps/admin-api/src/controllers/reports/certificate-revoke.controller.ts` | section 6, slice 4 |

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
| TBD-TEN03-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
