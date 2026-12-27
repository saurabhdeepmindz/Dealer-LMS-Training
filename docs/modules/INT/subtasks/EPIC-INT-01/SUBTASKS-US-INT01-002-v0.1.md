# Sub-tasks · US-INT01-002 The tenant of every call comes from the token or key, never from the request (Phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-002 The tenant of every call comes from the token or key, never from the request (Phase 1) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 5 (2 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-002-01 | AC-INT01-X-08 | Given a signed-in user of tenant A, when they call any operation, then the tenant is read from the signed token and never from the body, the query or the address; a tenant id sent by the caller is ignored or refused. | TC-INT01-002-J01 | TC-INT01-002-P01 | ST-INT01-002-BE-01 |
| AC-US-INT01-002-02 | AC-INT01-X-09 | Given a call for a record of tenant B with a valid token of tenant A, when it is made (by id or by search), then nothing is returned or changed and the answer is the same as for a record that does not exist. | TC-INT01-002-J02 | TC-INT01-002-P02 | ST-INT01-002-BE-01 |
| AC-US-INT01-002-03 | AC-INT01-X-10 | Given a list operation, when it is called, then only records of the caller's tenant are returned and the total counts only those records. | TC-INT01-002-J03 | TC-INT01-002-P03 | ST-INT01-002-BE-01 |
| AC-US-INT01-002-04 | AC-SEC-INT01-X-01 | Given a caller without a valid token or key, when they call a protected operation, then the call is refused with the standard error and a security entry is written. | TC-INT01-002-S01 (security) | - | ST-INT01-002-BE-01 |
| AC-US-INT01-002-05 | AC-SEC-INT01-X-02 | Given a signed-in user or key of tenant A, when they change an id in the request to a record of tenant B, then nothing is returned or changed. | TC-INT01-002-S02 (security) | - | ST-INT01-002-BE-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-INT01-002-BE-01 |
| AccessTokenService | ST-PLT01-010-BE-01 | ST-INT01-002-BE-01 |
| BaseModel | ST-PLT01-001-BE-10 | ST-INT01-002-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-INT01-002-BE-01 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-INT01-002-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT01-002-BE-01 |

## 4. Work order (test first)

Start with card ST-INT01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-002-BE-01 | TC-INT01-002-J01, TC-INT01-002-P01, TC-INT01-002-J02, TC-INT01-002-P02, TC-INT01-002-J03, TC-INT01-002-P03, TC-INT01-002-S01 | TenantFromCredential: fix, refuseRequestTenant |
| 2 | ST-INT01-002-BE-02 | TC-INT01-002-S02 | IntegrationsTenancyProbe: crossTenantRead, crossTenantWrite |

## 5. The sub-tasks

### ST-INT01-002-BE-01 TenantFromCredential

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/security/src/services/tenant-from-credential.service.ts` (TenantContext, AccessTokenService, SecurityEventEmitter, AccessDeniedException). Test file: `libs/security/src/services/tenant-from-credential.service.spec.ts`. |
| Classes and methods | TenantFromCredential: fix, refuseRequestTenant |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`fix`:<br>1. Take the tenant from the verified token or key (never from the request).<br>2. When no valid credential exists: refuse with the standard error and write the security entry (SecurityEventEmitter.emit).<br>3. Fix the tenant for the rest of the request with TenantContext.run.<br>4. Call refuseRequestTenant.<br>`refuseRequestTenant`:<br>1. Look for a tenant id in the body, query and address.<br>2. Drop it, or refuse the call with the standard error when it differs from the credential's tenant.<br>3. Every read, search and count already carries the tenant filter (BaseModel.forTenant); a foreign record gives the same answer as a missing one.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15) |
| Test first | Cases TC-INT01-002-J01, TC-INT01-002-J02, TC-INT01-002-J03, TC-INT01-002-P01, TC-INT01-002-P02, TC-INT01-002-P03, TC-INT01-002-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/services/tenant-from-credential.service.ts` |
| OWASP | A01 · AC-SEC-INT01-X-01 · Call without a valid token or key is refused with the standard error and a security entry |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-002-J01, TC-INT01-002-J02, TC-INT01-002-J03, TC-INT01-002-P01, TC-INT01-002-P02, TC-INT01-002-P03, TC-INT01-002-S01). The security test TC-INT01-002-S01 of AC-SEC-INT01-X-01 passes, and `@owasp A01 AC-SEC-INT01-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-002-BE-02 IntegrationsTenancyProbe

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/tenancy/integrations-tenancy.spec.ts` (TenancyProbe). Test file: `tests/tenancy/integrations-tenancy.spec.spec.ts`. |
| Classes and methods | IntegrationsTenancyProbe: crossTenantRead, crossTenantWrite |
| What to do | **Call TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) for control A01; do not rebuild it.<br>`crossTenantRead`: Add each tenant-owned resource of this epic (api_key, api_key_usage, webhook_subscription, webhook_message) to the platform tenancy probe: a caller or key of tenant A asks for the id of a record of tenant B and gets nothing.<br>`crossTenantWrite`:<br>1. Create a key and a web address for tenant B; as the Tenant Administrator of tenant A send a revoke, a change and a removal naming those ids.<br>2. Expect 404 each time, the same as for an id that does not exist, and no change in tenant B's rows. |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | Cases TC-INT01-002-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/tenancy/integrations-tenancy.spec.ts` |
| OWASP | A01 · AC-SEC-INT01-X-02 · A tenant id in the request is ignored or refused; another tenant's record is never returned or changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-002-S02). The security test TC-INT01-002-S02 of AC-SEC-INT01-X-02 passes, and `@owasp A01 AC-SEC-INT01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-002-BE-01 | AC-US-INT01-002-01, AC-US-INT01-002-02, AC-US-INT01-002-03, AC-US-INT01-002-04 | TC-INT01-002-J01, TC-INT01-002-P01, TC-INT01-002-J02, TC-INT01-002-P02, TC-INT01-002-J03, TC-INT01-002-P03, TC-INT01-002-S01 | `libs/security/src/services/tenant-from-credential.service.ts` | section 6, slice 2 |
| ST-INT01-002-BE-02 | AC-US-INT01-002-05 | TC-INT01-002-S02 | `tests/tenancy/integrations-tenancy.spec.ts` | section 6, slice 2 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
