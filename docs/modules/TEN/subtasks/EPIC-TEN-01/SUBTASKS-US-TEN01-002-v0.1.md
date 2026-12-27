# Sub-tasks · US-TEN01-002 Platform reads and saves the branding of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-002 Platform reads and saves the branding of a tenant (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 17 (5 security) |
| Contracts | API-SET-01, API-SET-02 |
| Items decided later (TBD) | TBD-TEN01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-002-01 | AC-TEN01-33-01 | Given a Tenant Administrator calls API-SET-01, then the tenant name, programme name, logo, primary colour, certificate title and wording, language shown first and the switch between English and Hindi are returned for their own tenant. | TC-TEN01-002-J01 | TC-TEN01-002-P01 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-02 | AC-TEN01-33-02 | Given API-SET-02 with a tenant name and a programme name, then both are saved and the customer app header and the certificate show them. | TC-TEN01-002-J02 | TC-TEN01-002-P02 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-03 | AC-TEN01-33-03 | Given API-SET-02 with an empty tenant name or programme name, then it is refused with a field error and nothing is saved. | TC-TEN01-002-J03 | TC-TEN01-002-P03 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| {blue}AC-US-TEN01-002-04{/blue} | AC-TEN01-33-04 | {blue}Given a primary colour with a valid code that gives at least 4.5 to 1 contrast with white text, when API-SET-02 is called, then it is saved and used for the app header, the main button and the certificate.{/blue} | TC-TEN01-002-J04 | TC-TEN01-002-P04 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-05 | AC-TEN01-33-05 | Given a colour code that is not a valid six-digit hex code, when API-SET-02 is called, then it is refused with the field error on the colour code and the old colour stays. | TC-TEN01-002-J05 | TC-TEN01-002-P05 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| {blue}AC-US-TEN01-002-06{/blue} | AC-TEN01-33-06 | {blue}Given a valid colour whose contrast with white text is below 4.5 to 1, when API-SET-02 is called, then it is refused, the message gives the measured ratio and says at least 4.5 to 1 is needed, and the old colour stays.{/blue} | TC-TEN01-002-J06 | TC-TEN01-002-P06 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-07 | AC-TEN01-33-07 | Given a logo uploaded through API-FIL-01 (US-CNT01-005) and API-FIL-02 (US-CNT01-005), when API-SET-02 refers to it, then the logo is saved and shown in the customer header. | TC-TEN01-002-J07 | TC-TEN01-002-P07 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-08 | AC-TEN01-33-08 | Given API-SET-02 with the logo removed, then the logo is cleared and the customer header shows the programme name without a logo. | TC-TEN01-002-J08 | TC-TEN01-002-P08 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-09 | AC-TEN01-33-09 | Given certificate wording that holds {name}, {programme} and {tenant}, when API-SET-02 is called, then it is saved and each certificate fills the three in; a placeholder that is not one of the three is refused. | TC-TEN01-002-J09 | TC-TEN01-002-P09 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-10 | AC-TEN01-33-10 | Given an empty certificate title or empty wording, then API-SET-02 refuses it with a field error. | TC-TEN01-002-J10 | TC-TEN01-002-P10 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-11 | AC-TEN01-33-11 | Given a language shown first and the switch 'customers can switch between English and Hindi', when API-SET-02 is called, then they are saved; a first language that is not switched on is refused. | TC-TEN01-002-J11 | TC-TEN01-002-P11 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| {blue}AC-US-TEN01-002-12{/blue} | AC-TEN01-X-07 | {blue}Given the welcome text, then it is saved per tenant and language and shown on the customer welcome screen.{/blue} | TC-TEN01-002-J12 | TC-TEN01-002-P12 | ST-TEN01-002-BE-09, ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-13 | AC-SEC-TEN01-33-01 | Given a caller who is not a Tenant Administrator (or the role allowed to edit branding) of this tenant, when they call API-SET-02, then it is refused with the standard error and a security-log entry. | TC-TEN01-002-S01 (security) | - | ST-TEN01-002-BE-13 |
| AC-US-TEN01-002-14 | AC-SEC-TEN01-33-02 | Given a Tenant Administrator changes a tenant id in the request, when API-SET-01 or API-SET-02 is called, then only their own tenant's branding is read or saved. | TC-TEN01-002-S02 (security) | - | ST-TEN01-002-BE-09 |
| AC-US-TEN01-002-15 | AC-SEC-TEN01-33-03 | Given a name, wording or colour of the wrong type, length or format, when it is sent, then it is refused with a field error. | TC-TEN01-002-S03 (security) | - | ST-TEN01-002-BE-10 |
| AC-US-TEN01-002-16 | AC-SEC-TEN01-33-04 | Given a name or certificate wording that holds markup or script, when it is shown on any customer screen, the preview or the certificate, then it is shown as plain text. | TC-TEN01-002-S04 (security) | - | ST-TEN01-002-BE-07 |
| AC-US-TEN01-002-17 | AC-SEC-TEN01-33-05 | Given a logo file of a wrong type (by content), too large, with an unsafe name or damaged, when it is uploaded, then it is refused and not stored. A script inside an SVG logo is removed or the file is refused. | TC-TEN01-002-S05 (security) | - | ST-TEN01-002-BE-08 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-01 | TC-TEN01-002-C01 | ST-TEN01-002-BE-13 |
| API-SET-02 | TC-TEN01-002-C02 | ST-TEN01-002-BE-13 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN01-002-BE-02 |
| FileChecker | ST-PLT01-004-BE-01 | ST-TEN01-002-BE-08 |
| FileStore | ST-PLT01-004-BE-04 | ST-TEN01-002-BE-08 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN01-002-BE-13 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN01-002-BE-07 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN01-002-BE-12 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN01-002-BE-13 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN01-002-BE-10, ST-TEN01-002-BE-11, ST-TEN01-002-BE-13 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN01-002-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN01-002-BE-01 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TEN01-002-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SettingsSaveService | ST-TEN01-001-BE-06 | ST-TEN01-002-BE-09 |

## 4. Work order (test first)

Start with card ST-TEN01-002-BE-13: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-002-BE-13 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-002-BE-01 | supporting unit test | CreateBrandingMigration: up, down |
| 2 | ST-TEN01-002-BE-02 | supporting unit test | BrandingModel: (table model) |
| 3 | ST-TEN01-002-BE-04 | supporting unit test | LogoFilePort: assertOwnedAccepted, shortAddress |
| 4 | ST-TEN01-002-BE-05 | supporting unit test | InMemoryLogoFile: assertOwnedAccepted, shortAddress, seed |
| 5 | ST-TEN01-002-BE-06 | supporting unit test | ContrastPolicy: ratio, assertReadable |
| 6 | ST-TEN01-002-BE-07 | TC-TEN01-002-S04 | CertificateWordingPolicy: assertPlaceholders |
| 7 | ST-TEN01-002-BE-08 | TC-TEN01-002-S05 | LogoFileGuard: assertOwnChecked |
| 8 | ST-TEN01-002-BE-03 | supporting unit test | BrandingRepository: read, replace |
| 9 | ST-TEN01-002-BE-09 | TC-TEN01-002-J01, TC-TEN01-002-J02, TC-TEN01-002-J03, TC-TEN01-002-J04, TC-TEN01-002-J05, TC-TEN01-002-J06, TC-TEN01-002-J07, TC-TEN01-002-J08, TC-TEN01-002-J09, TC-TEN01-002-J10, TC-TEN01-002-J11, TC-TEN01-002-J12, TC-TEN01-002-S02 | BrandingService: read, save |
| 10 | ST-TEN01-002-BE-10 | TC-TEN01-002-S03 | BrandingDto: schema |
| 11 | ST-TEN01-002-BE-11 | supporting unit test | BrandingResponseDto: (response shape) |
| 12 | ST-TEN01-002-BE-12 | supporting unit test | BrandingTransformer: toBranding |
| 13 | ST-TEN01-002-BE-13 | TC-TEN01-002-P01, TC-TEN01-002-P02, TC-TEN01-002-P03, TC-TEN01-002-P04, TC-TEN01-002-P05, TC-TEN01-002-P06, TC-TEN01-002-P07, TC-TEN01-002-P08, TC-TEN01-002-P09, TC-TEN01-002-P10, TC-TEN01-002-P11, TC-TEN01-002-P12, TC-TEN01-002-S01, TC-TEN01-002-C01, TC-TEN01-002-C02 | BrandingController: read, save |

## 5. The sub-tasks

### ST-TEN01-002-BE-01 CreateBrandingMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_branding.ts` (new). |
| Classes and methods | CreateBrandingMigration: up, down |
| What to do | `up`: Create table branding_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop branding_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_branding.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-02 BrandingModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/models/branding.model.ts` (new). Test file: `backend/libs/tenants/src/models/branding.model.spec.ts`. |
| Classes and methods | BrandingModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/branding.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-03 BrandingRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/branding/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/branding/.spec.ts`. |
| Classes and methods | BrandingRepository: read, replace |
| What to do | `read`:<br>1. Query table branding through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), tenant name, programme name, logo file id, primary colour, certificate title and wording (English; Hindi TBD-TEN01-02), welcome text (en, hi), language first, customers may switch, version<br>`replace`:<br>1. Query table branding through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), tenant name, programme name, logo file id, primary colour, certificate title and wording (English; Hindi TBD-TEN01-02), welcome text (en, hi), language first, customers may switch, version |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/repositories/branding/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-04 LogoFilePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/logo-file.port.ts` (new). Test file: `backend/libs/tenants/src/ports/logo-file.port.spec.ts`. |
| Classes and methods | LogoFilePort: assertOwnedAccepted, shortAddress |
| What to do | Contract of assertOwnedAccepted: input, answer and refusals as in the register of LLD section 3 (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and FileAddressService.forStaff of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted and have the purpose tenant-logo; the address is short-lived and bound to the tenant.).<br>`assertOwnedAccepted`: Contract of shortAddress: input, answer and refusals as in the register of LLD section 3 (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and FileAddressService.forStaff of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted and have the purpose tenant-logo; the address is short-lived and bound to the tenant.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/logo-file.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-05 InMemoryLogoFile

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/ports/in-memory-logo-file.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/in-memory-logo-file.fakes.spec.ts`. |
| Classes and methods | InMemoryLogoFile: assertOwnedAccepted, shortAddress, seed |
| What to do | `assertOwnedAccepted`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`shortAddress`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/in-memory-logo-file.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-06 ContrastPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/contrast.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/contrast.policy.spec.ts`. |
| Classes and methods | ContrastPolicy: ratio, assertReadable |
| What to do | `ratio`:<br>1. Read the six-digit colour code; compute the relative luminance of the colour and of white as the web accessibility rule defines it; return (1.05) divided by (luminance of the colour + 0.05) (suggested: the standard WCAG formula).<br>2. Contrast is measured against white text only (point P-8).<br>`assertReadable`:<br>1. First check the format of the code (six hexadecimal digits); a wrong format is a field error.<br>2. Then call ratio; below 4.5 to 1 throw ValidationFailedException with a field error that carries the measured value (HF state: colour too light for white text).<br>3. The server measures again whatever the page showed. |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/contrast.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-07 CertificateWordingPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/certificate-wording.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/certificate-wording.policy.spec.ts`. |
| Classes and methods | CertificateWordingPolicy: assertPlaceholders |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`assertPlaceholders`: Allow only the placeholders {name}, {programme}, {tenant}; markup or script is stored as plain text and shown as text by the customer pages, the preview and the certificate (OutputEncoder.render on every screen) |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TEN01-002-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/certificate-wording.policy.ts` |
| OWASP | A03 · AC-SEC-TEN01-33-04 · A name or certificate wording with markup or script is stored and shown as plain text on every customer screen, the preview and the certificate |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-002-S04). The security test TC-TEN01-002-S04 of AC-SEC-TEN01-33-04 passes, and `@owasp A03 AC-SEC-TEN01-33-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-08 LogoFileGuard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/logo-file.guard.ts` (new). Test file: `backend/libs/tenants/src/policies/logo-file.guard.spec.ts`. |
| Classes and methods | LogoFileGuard: assertOwnChecked |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`assertOwnChecked`: Call LogoFilePort.assertOwnedAccepted (the file belongs to the tenant, is accepted and has the purpose tenant-logo); check the type by content, the size and the name again (FileChecker.check, FileStore.get); a logo of another tenant, a wrong type, too large, an unsafe name or a damaged file is refused and not linked |
| Depends on | LogoFilePort.assertOwnedAccepted (ST-TEN01-002-BE-04); FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04) |
| Test first | Cases TC-TEN01-002-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/logo-file.guard.ts` |
| OWASP | A03 · AC-SEC-TEN01-33-05 · A logo of the wrong type (by content), too large, with an unsafe name or damaged is refused and not stored |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-002-S05). The security test TC-TEN01-002-S05 of AC-SEC-TEN01-33-05 passes, and `@owasp A03 AC-SEC-TEN01-33-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-09 BrandingService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/branding.service.ts` (new). Test file: `backend/libs/tenants/src/services/branding.service.spec.ts`. |
| Classes and methods | BrandingService: read, save |
| What to do | **Call TenantContext.requireTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>`read`: Read the tenant from the context; read the branding row (tenant filter); add the logo's short address (LogoFilePort.shortAddress) and the contrast ratio (ContrastPolicy.ratio); return with the version<br>`save`:<br>1. Validate every field (names and wording are plain text within their limits; a wrong type, length or format is refused with a field error).<br>2. Refuse a colour whose contrast with white text is below 4.5 to 1 (ContrastPolicy.assertReadable; two steps: format, then contrast).<br>3. Check the placeholders of the certificate wording (CertificateWordingPolicy.assertPlaceholders).<br>4. If a logo id is sent, check it belongs to the tenant and passed the file checks (LogoFileGuard.assertOwnChecked; null removes the logo).<br>5. Hand the values to SettingsSaveService.save with BrandingRepository.replace as the apply step.<br>6. Return the saved values |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BrandingRepository.read (ST-TEN01-002-BE-03); LogoFilePort.shortAddress (ST-TEN01-002-BE-04); ContrastPolicy.ratio (ST-TEN01-002-BE-06); CertificateWordingPolicy.assertPlaceholders (ST-TEN01-002-BE-07); LogoFileGuard.assertOwnChecked (ST-TEN01-002-BE-08); SettingsSaveService.save (ST-TEN01-001-BE-06) |
| Test first | Cases TC-TEN01-002-J01, TC-TEN01-002-J02, TC-TEN01-002-J03, TC-TEN01-002-J04, TC-TEN01-002-J05, TC-TEN01-002-J06, TC-TEN01-002-J07, TC-TEN01-002-J08, TC-TEN01-002-J09, TC-TEN01-002-J10, TC-TEN01-002-J11, TC-TEN01-002-J12, TC-TEN01-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/branding.service.ts` |
| OWASP | A01 · AC-SEC-TEN01-33-02 · Only the signed-in tenant's branding is read or saved; a tenant id changed in the request is ignored |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-002-J01, TC-TEN01-002-J02, TC-TEN01-002-J03, TC-TEN01-002-J04, TC-TEN01-002-J05, TC-TEN01-002-J06, TC-TEN01-002-J07, TC-TEN01-002-J08, TC-TEN01-002-J09, TC-TEN01-002-J10, TC-TEN01-002-J11, TC-TEN01-002-J12, TC-TEN01-002-S02). The security test TC-TEN01-002-S02 of AC-SEC-TEN01-33-02 passes, and `@owasp A01 AC-SEC-TEN01-33-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-10 BrandingDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/settings/branding.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/branding.dto.spec.ts`. |
| Classes and methods | BrandingDto: schema |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. The fields of API-SET-02 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field version : string : required yes : The version the page read; a save with an older version is refused as a conflict (the contract has no field for it yet)<br>4. field tenantName, programmeName : string 2 to 80, required : required yes : Plain text; shown in the customer header and on the certificate<br>5. field logoFileId : string or null : required no : A file made by API-FIL-01 and API-FIL-02 (owner EPIC-CNT-01); null removes the logo<br>6. field primaryColour : string, # and six hex digits : required yes : Contrast with white text at least 4.5 to 1 (open point P-6)<br>7. field certificateTitle, certificateWording : string, required : required yes : Placeholders allowed: {name}, {programme}, {tenant}; any other placeholder is refused<br>8. field welcomeText : {en, hi} : required no : Per language; not drawn on any page (open point P-1)<br>9. field languageFirst : en / hi : required yes : Must be a language switched on<br>10. field customersMaySwitch : boolean : required yes : English and Hindi<br>11. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN01-002-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/branding.dto.ts` |
| OWASP | A03 · AC-SEC-TEN01-33-03 · A name, wording or colour of the wrong type, length or format is refused with a field error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-002-S03). The security test TC-TEN01-002-S03 of AC-SEC-TEN01-33-03 passes, and `@owasp A03 AC-SEC-TEN01-33-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-11 BrandingResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/settings/branding-response.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/branding-response.dto.spec.ts`. |
| Classes and methods | BrandingResponseDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-SET-01 (name, type, required, rule):<br>3. field (none) : - : required - : The tenant comes from the token<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/branding-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-12 BrandingTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/branding.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/branding.transformer.spec.ts`. |
| Classes and methods | BrandingTransformer: toBranding |
| What to do | `toBranding`:<br>1. Return only what the contract answers: 200 {data:{tenantName, programmeName, logoFileId, logoAddress, primaryColour, contrastRatio, certificateTitle, certificateWording, welcomeText:{en, hi}, languageFirst, customersMaySwitch, version, savedAt}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TEN01-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/branding.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-002-BE-13 BrandingController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/settings/branding.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/settings/branding.controller.spec.ts`. |
| Classes and methods | BrandingController: read, save |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`read`:<br>1. Route: GET /api/admin/v1/settings/branding (contract API-SET-01).<br>2. Refusals the contract names: 404 NOT_FOUND; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`save`: Role check (Tenant Administrator, or the role allowed to edit branding) by RouteGuard; tenant from the token (a tenant id sent is ignored); validate the body (StrictValidationPipe); one call to BrandingService.save<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); BrandingService.save (ST-TEN01-002-BE-09); BrandingDto (ST-TEN01-002-BE-10); BrandingResponseDto (ST-TEN01-002-BE-11); BrandingTransformer (ST-TEN01-002-BE-12) |
| Test first | Cases TC-TEN01-002-C01, TC-TEN01-002-C02, TC-TEN01-002-P01, TC-TEN01-002-P02, TC-TEN01-002-P03, TC-TEN01-002-P04, TC-TEN01-002-P05, TC-TEN01-002-P06, TC-TEN01-002-P07, TC-TEN01-002-P08, TC-TEN01-002-P09, TC-TEN01-002-P10, TC-TEN01-002-P11, TC-TEN01-002-P12, TC-TEN01-002-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/controllers/settings/branding.controller.ts` |
| OWASP | A01 · AC-SEC-TEN01-33-01 · Only the Tenant Administrator (or the role allowed to edit branding) of this tenant may save branding; any other caller is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-002-C01, TC-TEN01-002-C02, TC-TEN01-002-P01, TC-TEN01-002-P02, TC-TEN01-002-P03, TC-TEN01-002-P04, TC-TEN01-002-P05, TC-TEN01-002-P06, TC-TEN01-002-P07, TC-TEN01-002-P08, TC-TEN01-002-P09, TC-TEN01-002-P10, TC-TEN01-002-P11, TC-TEN01-002-P12, TC-TEN01-002-S01). The security test TC-TEN01-002-S01 of AC-SEC-TEN01-33-01 passes, and `@owasp A01 AC-SEC-TEN01-33-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-002-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_create_branding.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-02 | - | - | `backend/libs/tenants/src/models/branding.model.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-03 | - | - | `backend/libs/tenants/src/repositories/branding/` | section 6, slice 2 |
| ST-TEN01-002-BE-04 | - | - | `backend/libs/tenants/src/ports/logo-file.port.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-05 | - | - | `backend/libs/tenants/src/ports/in-memory-logo-file.fakes.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-06 | - | - | `backend/libs/tenants/src/policies/contrast.policy.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-07 | AC-US-TEN01-002-16 | TC-TEN01-002-S04 | `backend/libs/tenants/src/policies/certificate-wording.policy.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-08 | AC-US-TEN01-002-17 | TC-TEN01-002-S05 | `backend/libs/tenants/src/policies/logo-file.guard.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-09 | AC-US-TEN01-002-01, AC-US-TEN01-002-02, AC-US-TEN01-002-03, {blue}AC-US-TEN01-002-04, AC-US-TEN01-002-05, {blue}AC-US-TEN01-002-06, AC-US-TEN01-002-07, AC-US-TEN01-002-08, AC-US-TEN01-002-09, AC-US-TEN01-002-10, AC-US-TEN01-002-11, {blue}AC-US-TEN01-002-12, AC-US-TEN01-002-14 | TC-TEN01-002-J01, TC-TEN01-002-J02, TC-TEN01-002-J03, TC-TEN01-002-J04, TC-TEN01-002-J05, TC-TEN01-002-J06, TC-TEN01-002-J07, TC-TEN01-002-J08, TC-TEN01-002-J09, TC-TEN01-002-J10, TC-TEN01-002-J11, TC-TEN01-002-J12, TC-TEN01-002-S02 | `backend/libs/tenants/src/services/branding.service.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-10 | AC-US-TEN01-002-15 | TC-TEN01-002-S03 | `backend/apps/admin-api/src/dtos/settings/branding.dto.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-11 | - | - | `backend/apps/admin-api/src/dtos/settings/branding-response.dto.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-12 | - | - | `backend/apps/admin-api/src/transformer/branding.transformer.ts` | section 6, slice 2 |
| ST-TEN01-002-BE-13 | AC-US-TEN01-002-01, AC-US-TEN01-002-02, AC-US-TEN01-002-03, {blue}AC-US-TEN01-002-04, AC-US-TEN01-002-05, {blue}AC-US-TEN01-002-06, AC-US-TEN01-002-07, AC-US-TEN01-002-08, AC-US-TEN01-002-09, AC-US-TEN01-002-10, AC-US-TEN01-002-11, {blue}AC-US-TEN01-002-12, AC-US-TEN01-002-13 | TC-TEN01-002-P01, TC-TEN01-002-P02, TC-TEN01-002-P03, TC-TEN01-002-P04, TC-TEN01-002-P05, TC-TEN01-002-P06, TC-TEN01-002-P07, TC-TEN01-002-P08, TC-TEN01-002-P09, TC-TEN01-002-P10, TC-TEN01-002-P11, TC-TEN01-002-P12, TC-TEN01-002-S01, TC-TEN01-002-C01, TC-TEN01-002-C02 | `backend/apps/admin-api/src/controllers/settings/branding.controller.ts` | section 6, slice 2 |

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
| TBD-TEN01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
