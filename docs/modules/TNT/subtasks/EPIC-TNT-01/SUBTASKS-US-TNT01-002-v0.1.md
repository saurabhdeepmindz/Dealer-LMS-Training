# Sub-tasks · US-TNT01-002 Platform administrator creates a tenant and invites its first administrator (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-002 Platform administrator creates a tenant and invites its first administrator (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 14 |
| Acceptance criteria | 13 (8 security) |
| Contracts | API-PLT-02 |
| Items decided later (TBD) | TBD-TNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-002-01 | AC-TNT01-43-03 | Given a short code of 3 to 6 letters not used by any tenant, when it is checked, then it is accepted; given any other value, then API-PLT-02 refuses it with the standard error naming the field. | TC-TNT01-002-J01 | TC-TNT01-002-P01 | ST-TNT01-002-BE-01, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-02 | AC-TNT01-43-07 | Given a valid request, when API-PLT-02 is called, then the tenant is created Active with its company name, short code, primary contact, region, default language and programme name, a default programme is created, the first tenant administrator is invited, and a history row is written. | TC-TNT01-002-J02 | TC-TNT01-002-P02 | ST-TNT01-002-BE-01, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-03 | AC-TNT01-43-09 | Given a short code that already exists, when API-PLT-02 is called, then it is refused with the duplicate error, no tenant is created, and the answer names the tenant that has the code. | TC-TNT01-002-J03 | TC-TNT01-002-P03 | ST-TNT01-002-BE-01, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-04 | AC-TNT01-43-11 | Given a tenant created but the invitation e-mail could not be sent, when API-PLT-02 answers, then the tenant exists, the failure is stated in the answer, and the invitation can be sent again (API-ACC-03 (US-STF01-005)). | TC-TNT01-002-J04 | TC-TNT01-002-P04 | ST-TNT01-002-BE-01, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-05 | AC-TNT01-X-02 | Given a tenant is created, when the first tenant is set up, then it is created by the same API-PLT-02 (or the same service call) as any other tenant. | TC-TNT01-002-J05 | TC-TNT01-002-P05 | ST-TNT01-002-BE-01, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-06 | AC-SEC-TNT01-43-01 | Given a caller who is not a Platform Administrator, when API-PLT-02 is called, then it is refused and logged. | TC-TNT01-002-S01 (security) | - | ST-TNT01-002-BE-01 |
| AC-US-TNT01-002-07 | AC-SEC-TNT01-43-02 | Given a wrong type, length, format or range in any field, when it is sent, then it is refused naming the field and nothing is saved. | TC-TNT01-002-S02 (security) | - | ST-TNT01-002-BE-02, ST-TNT01-002-BE-05, ST-TNT01-002-BE-06 |
| AC-US-TNT01-002-08 | AC-SEC-TNT01-43-03 | Given text with markup in the company or programme name, when it is shown on any screen or e-mail, then it is shown as text and does not run. | TC-TNT01-002-S03 (security) | - | ST-TNT01-002-BE-02, ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-09 | AC-SEC-TNT01-43-04 | Given Create sent twice (double click or retry), when the second arrives, then only one tenant and one invitation exist. | TC-TNT01-002-S04 (security) | - | ST-TNT01-002-BE-01 |
| AC-US-TNT01-002-10 | AC-SEC-TNT01-43-05 | Given a step that fails inside Create, when it fails, then the tenant, the programme and the invitation are all undone, or the e-mail is sent only after the data is committed. | TC-TNT01-002-S05 (security) | - | ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-11 | AC-SEC-TNT01-43-06 | Given the first administrator's name and e-mail, when stored and logged, then the e-mail is masked in logs and shown only to platform administrators and that tenant's administrators. | TC-TNT01-002-S06 (security) | - | ST-TNT01-002-BE-03 |
| AC-US-TNT01-002-12 | AC-SEC-TNT01-43-07 | Given the invitation link, when it is created, then it is unguessable, single use and expires. | TC-TNT01-002-S07 (security) | - | ST-TNT01-002-BE-04 |
| AC-US-TNT01-002-13 | AC-SEC-TNT01-43-09 | Given a tenant is created, when it is saved, then an audit entry is written with who, what, when and result. | TC-TNT01-002-S08 (security) | - | ST-TNT01-002-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-02 | TC-TNT01-002-C02 | ST-TNT01-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT01-002-BE-04 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-TNT01-002-BE-09, ST-TNT01-002-BE-11 |
| LogMasker | ST-PLT01-011-BE-02 | ST-TNT01-002-BE-03 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT01-002-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT01-002-BE-03 |
| SafeHeaderValue | ST-PLT01-002-BE-03 | ST-TNT01-002-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT01-002-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT01-002-BE-14 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT01-002-BE-04 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TNT01-002-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantRepository | ST-TNT01-001-BE-07 | ST-TNT01-002-BE-05, ST-TNT01-002-BE-06 |
| FirstAdministratorHandoff | ST-TNT01-008-BE-01 | ST-TNT01-002-BE-04 |

## 4. Work order (test first)

Start with card ST-TNT01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-002-BE-13 | supporting unit test | TenantsConfig: values |
| 2 | ST-TNT01-002-BE-14 | supporting unit test | CreateTenantHistoryMigration: up, down |
| 3 | ST-TNT01-002-BE-11 | supporting unit test | TenantHistory: (model, platform-owned, append only) |
| 4 | ST-TNT01-002-BE-12 | supporting unit test | ShortCodeTakenException: (409 SHORT_CODE_TAKEN, names the owner) |
| 5 | ST-TNT01-002-BE-07 | supporting unit test | DefaultProgrammePort: create |
| 6 | ST-TNT01-002-BE-08 | supporting unit test | InMemoryDefaultProgramme: create |
| 7 | ST-TNT01-002-BE-06 | TC-TNT01-002-S02 | ShortCodePolicy: assertFormat, assertFree, matches |
| 8 | ST-TNT01-002-BE-10 | supporting unit test | TenantHistoryRepository: append, lastHash, listNewestFirst |
| 9 | ST-TNT01-002-BE-04 | TC-TNT01-002-J01, TC-TNT01-002-J02, TC-TNT01-002-J03, TC-TNT01-002-J04, TC-TNT01-002-J05, TC-TNT01-002-S03, TC-TNT01-002-S05, TC-TNT01-002-S07, TC-TNT01-002-S08 | CreateTenantService: create |
| 10 | ST-TNT01-002-BE-05 | TC-TNT01-002-S02 | TenantRegistrationService: register |
| 11 | ST-TNT01-002-BE-09 | supporting unit test | TenantHistoryWriter: append |
| 12 | ST-TNT01-002-BE-02 | TC-TNT01-002-S02, TC-TNT01-002-S03 | CreateTenantDto: (request and result classes) |
| 13 | ST-TNT01-002-BE-03 | TC-TNT01-002-S06 | TenantCreateTransformer: toResult |
| 14 | ST-TNT01-002-BE-01 | TC-TNT01-002-P01, TC-TNT01-002-P02, TC-TNT01-002-P03, TC-TNT01-002-P04, TC-TNT01-002-P05, TC-TNT01-002-S01, TC-TNT01-002-S04, TC-TNT01-002-C02 | TenantCreateController: create |

## 5. The sub-tasks

### ST-TNT01-002-BE-01 TenantCreateController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.spec.ts`. |
| Classes and methods | TenantCreateController: create |
| What to do | **Call RouteGuard, RequirePermission** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`create`:<br>1. Route: POST /api/admin/v1/platform/tenants (contract API-PLT-02).<br>2. Refusals the contract names: 409 SHORT_CODE_TAKEN; 409 CONFLICT; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CreateTenantDto (ST-TNT01-002-BE-02); TenantCreateTransformer (ST-TNT01-002-BE-03) |
| Test first | Cases TC-TNT01-002-C02, TC-TNT01-002-P01, TC-TNT01-002-P02, TC-TNT01-002-P03, TC-TNT01-002-P04, TC-TNT01-002-P05, TC-TNT01-002-S01, TC-TNT01-002-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.ts` |
| OWASP | A01, A04 · AC-SEC-TNT01-43-01; AC-SEC-TNT01-43-04 · Only a Platform Administrator may create a tenant; others are refused and logged; Create sent twice makes one tenant and one invitation |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-C02, TC-TNT01-002-P01, TC-TNT01-002-P02, TC-TNT01-002-P03, TC-TNT01-002-P04, TC-TNT01-002-P05, TC-TNT01-002-S01, TC-TNT01-002-S04). The security test TC-TNT01-002-S01 of AC-SEC-TNT01-43-01 passes, and `@owasp A01 AC-SEC-TNT01-43-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-002-S04 of AC-SEC-TNT01-43-04 passes, and `@owasp A04 AC-SEC-TNT01-43-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-02 CreateTenantDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.spec.ts`. |
| Classes and methods | CreateTenantDto: (request and result classes) |
| What to do | 1. LLD says: (request and result classes)<br>2. The fields of API-PLT-02 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field companyName : string 2 to 120 : required yes : Trading name of the manufacturer; plain text<br>5. field shortCode : string, 3 to 6 letters : required yes : Letters only, stored upper case, compared without case; a reserved list such as ADMIN is refused (open point P-7)<br>6. field region : india : required yes : India is the only value now; stored so more can be added later<br>7. field defaultLanguage : en / hi / en_hi : required yes : English, Hindi, or English and Hindi<br>8. field programmeName : string 2 to 80 : required yes : The name customers see<br>9. field useDefaultModels : boolean : required no : true: the platform default models and avatar (the only choice at creation)<br>10. field firstAdministrator : {name: string 2 to 80, email: e-mail} : required yes : Also the primary contact (open point P-4); invited through API-ACC-02 logic<br>11. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT01-002-S02, TC-TNT01-002-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-S02, TC-TNT01-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-03 TenantCreateTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/tenant-create.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/tenant-create.transformer.spec.ts`. |
| Classes and methods | TenantCreateTransformer: toResult |
| What to do | **Call ResponseMapper, LogMasker** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`toResult`: Return only id, short code, name and invitationSent; the administrator's e-mail is not repeated, is masked in logs (LogMasker) and shown only to platform administrators and that tenant's administrators. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-TNT01-002-S06. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-create.transformer.ts` |
| OWASP | A02 · AC-SEC-TNT01-43-06 · The administrator's e-mail is masked in logs and shown only to platform administrators and that tenant's administrators |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-S06). The security test TC-TNT01-002-S06 of AC-SEC-TNT01-43-06 passes, and `@owasp A02 AC-SEC-TNT01-43-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-04 CreateTenantService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/services/create-tenant.service.ts` (new). Test file: `backend/apps/admin-api/src/services/create-tenant.service.spec.ts`. |
| Classes and methods | CreateTenantService: create |
| What to do | **Call SafeHeaderValue, OutputEncoder** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>**Call TransactionHelper, OutboxWriter** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>**Call TokenFactory** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03) for control A07; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`create`:<br>1. Role check by the route; fields checked by the DTO (type, length, format, range) and ShortCodePolicy.assertFormat (letters only, 3 to 6): a wrong field is refused with its name and nothing is saved.<br>2. ShortCodePolicy.assertFree (ignores case; the answer names the owner).<br>3. In one transaction (TransactionHelper.run): TenantRegistrationService.register, TenantHistoryWriter.append, DefaultProgrammePort.create, InvitationService.inviteFirstAdministrator, AuditWriter.record: a failing step undoes all of them.<br>4. After the commit FirstAdministratorHandoff.send(ticket) (slice 8).<br>5. Names go through SafeHeaderValue.clean before any e-mail; screens show them through OutputEncoder.<br>6. A repeat with the same Idempotency-Key returns the first answer: one tenant, one invitation. |
| Depends on | ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantRegistrationService.register (ST-TNT01-002-BE-05); TenantHistoryWriter.append (ST-TNT01-002-BE-09); DefaultProgrammePort.create (ST-TNT01-002-BE-07); InvitationService.inviteFirstAdministrator (owner epic or framework; use the stand-in port until it exists); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); FirstAdministratorHandoff.send (ST-TNT01-008-BE-01); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TNT01-002-J01, TC-TNT01-002-J02, TC-TNT01-002-J03, TC-TNT01-002-J04, TC-TNT01-002-J05, TC-TNT01-002-S03, TC-TNT01-002-S05, TC-TNT01-002-S07, TC-TNT01-002-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/create-tenant.service.ts` |
| OWASP | A03, A04, A07, A09 · AC-SEC-TNT01-43-03; AC-SEC-TNT01-43-05; AC-SEC-TNT01-43-07; AC-SEC-TNT01-43-09 · Markup in the company or programme name is shown as text on any screen or e-mail; A failing step undoes the tenant, the programme and the invitation; the e-mail goes only after the commit; The invitation link is unguessable, single use and expires; A created tenant is audited with who, what, when and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT01-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-J01, TC-TNT01-002-J02, TC-TNT01-002-J03, TC-TNT01-002-J04, TC-TNT01-002-J05, TC-TNT01-002-S03, TC-TNT01-002-S05, TC-TNT01-002-S07, TC-TNT01-002-S08). The security test TC-TNT01-002-S03 of AC-SEC-TNT01-43-03 passes, and `@owasp A03 AC-SEC-TNT01-43-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-002-S05 of AC-SEC-TNT01-43-05 passes, and `@owasp A04 AC-SEC-TNT01-43-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-002-S07 of AC-SEC-TNT01-43-07 passes, and `@owasp A07 AC-SEC-TNT01-43-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-002-S08 of AC-SEC-TNT01-43-09 passes, and `@owasp A09 AC-SEC-TNT01-43-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-05 TenantRegistrationService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/services/tenant-registration.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-registration.service.spec.ts`. |
| Classes and methods | TenantRegistrationService: register |
| What to do | `register`:<br>1. Inside the caller's transaction: ShortCodePolicy.assertFormat and assertFree; TenantRepository.insert with state Active, region and language; return the tenant id.<br>2. No write outside the transaction; the caller adds history, programme and first administrator. |
| Depends on | ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); TenantRepository.insert (ST-TNT01-001-BE-07) |
| Test first | Cases TC-TNT01-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-registration.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-06 ShortCodePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/short-code.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/short-code.policy.spec.ts`. |
| Classes and methods | ShortCodePolicy: assertFormat, assertFree, matches |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertFormat`: Letters only, length from TenantsConfig (3 to 6); a wrong code throws ValidationFailedException naming the field short code; nothing is saved (AC-SEC-TNT01-43-02).<br>`assertFree`: Look up the code ignoring case (TenantRepository.findByShortCode); when found throw ShortCodeTakenException (SHORT_CODE_TAKEN) with the name of the owner tenant.<br>`matches`: Compare the typed text with the stored code ignoring case and surrounding spaces; return true or false; used by offboarding as the typed confirmation. |
| Depends on | TenantsConfig (ST-TNT01-002-BE-13); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); TenantRepository.findByShortCode (ST-TNT01-001-BE-07); ShortCodeTakenException (ST-TNT01-002-BE-12) |
| Test first | Cases TC-TNT01-002-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/short-code.policy.ts` |
| OWASP | A03 · AC-SEC-TNT01-43-02 · A wrong type, length, format or range names the field and saves nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-002-S02). The security test TC-TNT01-002-S02 of AC-SEC-TNT01-43-02 passes, and `@owasp A03 AC-SEC-TNT01-43-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-07 DefaultProgrammePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/default-programme.port.ts` (new). Test file: `backend/libs/tenants/src/ports/default-programme.port.spec.ts`. |
| Classes and methods | DefaultProgrammePort: create |
| What to do | Contract of create: input, answer and refusals as in the register of LLD section 3 (Writes the tenant's default programme; written over ProgrammeDefaults (LLD-EPIC-TEN-01, ST-TEN01-003-BE-01) and ProgrammeSettingsService.save (ST-TEN01-003-BE-08); LLD-EPIC-TEN-01 has no create operation of this name (point P-11).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/default-programme.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-08 InMemoryDefaultProgramme

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/default-programme.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/default-programme.fakes.spec.ts`. |
| Classes and methods | InMemoryDefaultProgramme: create |
| What to do | `create`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/default-programme.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-09 TenantHistoryWriter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/services/tenant-history-writer.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-history-writer.service.spec.ts`. |
| Classes and methods | TenantHistoryWriter: append |
| What to do | `append`: Write one row per change (change, who, when, why) chained to the previous row: the hash covers the previous hash and the row, signed with HmacSigner.sign. Append only. |
| Depends on | TenantHistoryRepository.lastHash (ST-TNT01-002-BE-10); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-history-writer.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-10 TenantHistoryRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/tenant-history/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant-history/contract.spec.ts`. |
| Classes and methods | TenantHistoryRepository: append, lastHash, listNewestFirst |
| What to do | `append`:<br>1. Query table tenant_history through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash<br>`lastHash`:<br>1. Query table tenant_history through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash<br>`listNewestFirst`:<br>1. Query table tenant_history through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash |
| Depends on | TenantHistory (ST-TNT01-002-BE-11) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/repositories/tenant-history/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-11 TenantHistory

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant-history.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant-history.model.spec.ts`. |
| Classes and methods | TenantHistory: (model, platform-owned, append only) |
| What to do | 1. LLD says: (model, platform-owned, append only)<br>2. Table tenant_history: id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash<br>3. Rule: Append only; every row chained to the one before with HmacSigner |
| Depends on | HmacSigner (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant-history.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-12 ShortCodeTakenException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/errors/short-code-taken.exception.ts` (new). Test file: `backend/libs/tenants/src/errors/short-code-taken.exception.spec.ts`. |
| Classes and methods | ShortCodeTakenException: (409 SHORT_CODE_TAKEN, names the owner) |
| What to do | 1. LLD says: (409 SHORT_CODE_TAKEN, names the owner)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/errors/short-code-taken.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-13 TenantsConfig

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/tenants.ts` (new). Test file: `backend/config/tenants.spec.ts`. |
| Classes and methods | TenantsConfig: values |
| What to do | Per the LLD slice 2: values |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/config/tenants.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-002-BE-14 CreateTenantHistoryMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant_history.ts` (new). |
| Classes and methods | CreateTenantHistoryMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_history with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_history: id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash<br>`down`: Drop tenant_history in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT01-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_history.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-002-BE-01 | AC-US-TNT01-002-01, AC-US-TNT01-002-02, AC-US-TNT01-002-03, AC-US-TNT01-002-04, AC-US-TNT01-002-05, AC-US-TNT01-002-06, AC-US-TNT01-002-09 | TC-TNT01-002-P01, TC-TNT01-002-P02, TC-TNT01-002-P03, TC-TNT01-002-P04, TC-TNT01-002-P05, TC-TNT01-002-S01, TC-TNT01-002-S04, TC-TNT01-002-C02 | `backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-02 | AC-US-TNT01-002-07, AC-US-TNT01-002-08 | TC-TNT01-002-S02, TC-TNT01-002-S03 | `backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-03 | AC-US-TNT01-002-11 | TC-TNT01-002-S06 | `backend/apps/admin-api/src/transformer/tenant-create.transformer.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-04 | AC-US-TNT01-002-01, AC-US-TNT01-002-02, AC-US-TNT01-002-03, AC-US-TNT01-002-04, AC-US-TNT01-002-05, AC-US-TNT01-002-08, AC-US-TNT01-002-10, AC-US-TNT01-002-12, AC-US-TNT01-002-13 | TC-TNT01-002-J01, TC-TNT01-002-J02, TC-TNT01-002-J03, TC-TNT01-002-J04, TC-TNT01-002-J05, TC-TNT01-002-S03, TC-TNT01-002-S05, TC-TNT01-002-S07, TC-TNT01-002-S08 | `backend/apps/admin-api/src/services/create-tenant.service.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-05 | AC-US-TNT01-002-07 | TC-TNT01-002-S02 | `backend/libs/tenants/src/services/tenant-registration.service.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-06 | AC-US-TNT01-002-07 | TC-TNT01-002-S02 | `backend/libs/tenants/src/policies/short-code.policy.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-07 | - | - | `backend/libs/tenants/src/ports/default-programme.port.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-08 | - | - | `backend/libs/tenants/src/ports/default-programme.fakes.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-09 | - | - | `backend/libs/tenants/src/services/tenant-history-writer.service.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-10 | - | - | `backend/libs/tenants/src/repositories/tenant-history/contract.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-11 | - | - | `backend/libs/tenants/src/models/tenant-history.model.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-12 | - | - | `backend/libs/tenants/src/errors/short-code-taken.exception.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-13 | - | - | `backend/config/tenants.ts` | section 6, slice 2 |
| ST-TNT01-002-BE-14 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant_history.ts` | section 6, slice 2 |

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
| P-6 | The control-panel command create-tenant (structure 2.3) and the screen both create tenants | {blue}Both call CreateTenantService; the command is designed at the foundation epic{/blue} | open |
| P-7 | Retention period (Q-020) and who may shorten it | {blue}90 days in TenantsConfig; owner decides{/blue} | open |
| P-11 | Alignment with written LLDs: (a) LLD-EPIC-TEN-01 has no DefaultProgrammePort.create; (b) LLD-EPIC-CUS-01 has no customer count per tenant; (c) no LLD holds a TenantErasureStepPort step; (d) LLD-EPIC-INT-01 revokes one key at a time, no revokeAll; (e) LLD-EPIC-PLT-02 expects the open operation to call TenantReadiness.assertCanOpen (ST-PLT02-003-BE-02) and this epic has no such operation | {blue}(a) adapter over ProgrammeDefaults and ProgrammeSettingsService.save; (b) add countByTenant to CustomerRepository; (c) each owner adds a step row; (d) INT-01 adds revokeAllForTenant; (e) CreateTenantService calls assertCanOpen before it sets Active{/blue} | open |
| TBD-TNT01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
