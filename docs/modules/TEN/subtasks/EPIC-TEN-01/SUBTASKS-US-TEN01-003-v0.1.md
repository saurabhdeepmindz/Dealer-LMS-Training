# Sub-tasks · US-TEN01-003 Platform reads and saves the programme settings of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-003 Platform reads and saves the programme settings of a tenant (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 18 (5 security) |
| Contracts | API-SET-03, API-SET-04 |
| Items decided later (TBD) | TBD-TEN01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-003-01 | AC-TEN01-34-01 | Given a Tenant Administrator calls API-SET-03, then the pass mark, quiz length, right-answer switch, idle time, notice, languages, modules, unlock order, certificate switch, quiz vehicle types, avatar window values and question limits of their own tenant are returned. | TC-TEN01-003-J01 | TC-TEN01-003-P01 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-02 | AC-TEN01-34-02 | Given API-SET-04 with a pass mark from 1 to 10, then it is saved; a value below 1, above 10 or not a whole number is refused with a field error. | TC-TEN01-003-J02 | TC-TEN01-003-P02 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| {blue}AC-US-TEN01-003-03{/blue} | AC-TEN01-34-03 | {blue}Given the quiz length, then the default is 10 questions; a tenant's own number is saved only if the chosen question types hold at least that many questions.{/blue} | TC-TEN01-003-J03 | TC-TEN01-003-P03 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-04 | AC-TEN01-34-04 | Given the switch 'right answer after each question', then it is saved and is off by default. | TC-TEN01-003-J04 | TC-TEN01-003-P04 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| {blue}AC-US-TEN01-003-05{/blue} | AC-TEN01-34-05 | {blue}Given the idle time and the notice in seconds, then the defaults are 90 and 20; a value that is empty, not a whole number or below 1 is refused with a field error.{/blue} | TC-TEN01-003-J05 | TC-TEN01-003-P05 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-06 | AC-TEN01-34-06 | Given the unlock order, then 'in sequence' is the default; 'all open' is saved only when chosen. | TC-TEN01-003-J06 | TC-TEN01-003-P06 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| {blue}AC-US-TEN01-003-07{/blue} | AC-TEN01-34-07 | {blue}Given the switch 'Issue the Safety Ready certificate' is turned off, when API-SET-04 is saved, then no new certificate is issued for the tenant from the next session.{/blue} | TC-TEN01-003-J07 | TC-TEN01-003-P07 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-08 | AC-TEN01-34-08 | Given the question types switched on hold fewer than ten questions in total, when API-SET-04 is called, then it is refused with a message that says how many questions the chosen types hold. | TC-TEN01-003-J08 | TC-TEN01-003-P08 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| {blue}AC-US-TEN01-003-09{/blue} | AC-TEN01-34-09 | {blue}Given API-SET-04 with languages, then English and Hindi can each be on or off, at least one must stay on, and a language is accepted only if its lessons and questions are translated and approved.{/blue} | TC-TEN01-003-J09 | TC-TEN01-003-P09 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| {blue}AC-US-TEN01-003-10{/blue} | AC-TEN01-34-10 | {blue}Given API-SET-04 with the modules switched on, then the nine modules are saved on or off and the customer app shows only those on.{/blue} | TC-TEN01-003-J10 | TC-TEN01-003-P10 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-11 | AC-TEN01-34-11 | Given suggested questions shown first, then a whole number from 3 to 8 is saved; a value outside the range is refused. | TC-TEN01-003-J11 | TC-TEN01-003-P11 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-12 | AC-TEN01-34-12 | Given the voice conversation length, then a whole number from 30 to 1800 seconds is saved (default 300); a value outside the range is refused with 'From 30 to 1800'. | TC-TEN01-003-J12 | TC-TEN01-003-P12 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-13 | AC-TEN01-34-13 | Given the longest typed question, the longest spoken question, the outside questions in a row before examples and the rude messages before the reset message, then they default to 300 characters, 30 seconds, 2 and 3 and are saved as whole numbers above zero; an invalid value is refused with a field error. | TC-TEN01-003-J13 | TC-TEN01-003-P13 | ST-TEN01-003-BE-08, ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-14 | AC-SEC-TEN01-34-01 | Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | TC-TEN01-003-S01 (security) | - | ST-TEN01-003-BE-12 |
| AC-US-TEN01-003-15 | AC-SEC-TEN01-34-02 | Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | TC-TEN01-003-S02 (security) | - | ST-TEN01-003-BE-08 |
| AC-US-TEN01-003-16 | AC-SEC-TEN01-34-03 | Given any value of the wrong type, length, format or range, when it is sent, then it is refused with a field error and nothing is saved. | TC-TEN01-003-S03 (security) | - | ST-TEN01-003-BE-07, ST-TEN01-003-BE-09 |
| AC-US-TEN01-003-17 | AC-SEC-TEN01-34-09 | Given a role changed to one that cannot edit settings, when the user makes the next save, then it is refused. | TC-TEN01-003-S04 (security) | - | ST-TEN01-003-BE-08 |
| AC-US-TEN01-003-18 | AC-SEC-TEN01-X-02 | Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | TC-TEN01-003-S05 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-03 | TC-TEN01-003-C03 | ST-TEN01-003-BE-12 |
| API-SET-04 | TC-TEN01-003-C04 | ST-TEN01-003-BE-12 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN01-003-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN01-003-BE-12 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-TEN01-003-BE-08 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN01-003-BE-11 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN01-003-BE-12 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN01-003-BE-09, ST-TEN01-003-BE-10, ST-TEN01-003-BE-12 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN01-003-BE-02 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TEN01-003-BE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SettingsSaveService | ST-TEN01-001-BE-06 | ST-TEN01-003-BE-08 |

## 4. Work order (test first)

Start with card ST-TEN01-003-BE-12: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-003-BE-12 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-003-BE-01 | supporting unit test | ProgrammeDefaults: values |
| 2 | ST-TEN01-003-BE-02 | supporting unit test | CreateProgrammeSettingsMigration: up, down |
| 3 | ST-TEN01-003-BE-03 | supporting unit test | ProgrammeSettingsModel: (table model) |
| 4 | ST-TEN01-003-BE-05 | supporting unit test | ContentReadinessPort: countsPerType, translationStatus |
| 5 | ST-TEN01-003-BE-06 | supporting unit test | InMemoryContentReadiness: countsPerType, translationStatus, seed |
| 6 | ST-TEN01-003-BE-07 | TC-TEN01-003-S03 | ProgrammeSettingsPolicy: assertValid |
| 7 | ST-TEN01-003-BE-04 | supporting unit test | ProgrammeSettingsRepository: read, replace |
| 8 | ST-TEN01-003-BE-08 | TC-TEN01-003-J01, TC-TEN01-003-J02, TC-TEN01-003-J03, TC-TEN01-003-J04, TC-TEN01-003-J05, TC-TEN01-003-J06, TC-TEN01-003-J07, TC-TEN01-003-J08, TC-TEN01-003-J09, TC-TEN01-003-J10, TC-TEN01-003-J11, TC-TEN01-003-J12, TC-TEN01-003-J13, TC-TEN01-003-S02, TC-TEN01-003-S04 | ProgrammeSettingsService: read, save |
| 9 | ST-TEN01-003-BE-09 | TC-TEN01-003-S03 | ProgrammeSettingsDto: schema |
| 10 | ST-TEN01-003-BE-10 | supporting unit test | ProgrammeSettingsResponseDto: (response shape) |
| 11 | ST-TEN01-003-BE-11 | supporting unit test | ProgrammeSettingsTransformer: toSettings |
| 12 | ST-TEN01-003-BE-12 | TC-TEN01-003-P01, TC-TEN01-003-P02, TC-TEN01-003-P03, TC-TEN01-003-P04, TC-TEN01-003-P05, TC-TEN01-003-P06, TC-TEN01-003-P07, TC-TEN01-003-P08, TC-TEN01-003-P09, TC-TEN01-003-P10, TC-TEN01-003-P11, TC-TEN01-003-P12, TC-TEN01-003-P13, TC-TEN01-003-S01, TC-TEN01-003-C03, TC-TEN01-003-C04 | ProgrammeSettingsController: read, save |

## 5. The sub-tasks

### ST-TEN01-003-BE-01 ProgrammeDefaults

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/programme-defaults.ts` (new). Test file: `backend/config/programme-defaults.spec.ts`. |
| Classes and methods | ProgrammeDefaults: values |
| What to do | Per the LLD slice 3: values |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/config/programme-defaults.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-02 CreateProgrammeSettingsMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_programme_settings.ts` (new). |
| Classes and methods | CreateProgrammeSettingsMigration: up, down |
| What to do | `up`: Create table programme_settings_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop programme_settings_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_programme_settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-03 ProgrammeSettingsModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/models/programme-settings.model.ts` (new). Test file: `backend/libs/tenants/src/models/programme-settings.model.spec.ts`. |
| Classes and methods | ProgrammeSettingsModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/programme-settings.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-04 ProgrammeSettingsRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/programme-settings/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/programme-settings/.spec.ts`. |
| Classes and methods | ProgrammeSettingsRepository: read, replace |
| What to do | `read`:<br>1. Query table programme_settings through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), pass mark, quiz length, show right answer, idle and notice seconds, languages, modules, unlock order, certificate on, quiz types and counts, suggested shown, voice seconds, input limits, version<br>`replace`:<br>1. Query table programme_settings through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), pass mark, quiz length, show right answer, idle and notice seconds, languages, modules, unlock order, certificate on, quiz types and counts, suggested shown, voice seconds, input limits, version |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/repositories/programme-settings/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-05 ContentReadinessPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/content-readiness.port.ts` (new). Test file: `backend/libs/tenants/src/ports/content-readiness.port.spec.ts`. |
| Classes and methods | ContentReadinessPort: countsPerType, translationStatus |
| What to do | Contract of countsPerType: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library: question counts per quiz type and the translation status per language.).<br>`countsPerType`: Contract of translationStatus: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library: question counts per quiz type and the translation status per language.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/content-readiness.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-06 InMemoryContentReadiness

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/ports/in-memory-content-readiness.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/in-memory-content-readiness.fakes.spec.ts`. |
| Classes and methods | InMemoryContentReadiness: countsPerType, translationStatus, seed |
| What to do | `countsPerType`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`translationStatus`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/in-memory-content-readiness.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-07 ProgrammeSettingsPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/programme-settings.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/programme-settings.policy.spec.ts`. |
| Classes and methods | ProgrammeSettingsPolicy: assertValid |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`assertValid`: Type, length, format and range of each value (pass mark 1 to 10, idle and notice seconds in the range of the HF page, limits in their ranges, unlock order a permutation of the three stages); skipping counts as not correct (a fixed rule, not a setting); the nine module toggles and Hinglish are saved when sent (point P-7) |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TEN01-003-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/programme-settings.policy.ts` |
| OWASP | A03 · AC-SEC-TEN01-34-03 · A value of the wrong type, length, format or range is refused with a field error and nothing is saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-003-S03). The security test TC-TEN01-003-S03 of AC-SEC-TEN01-34-03 passes, and `@owasp A03 AC-SEC-TEN01-34-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-08 ProgrammeSettingsService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/programme-settings.service.ts` (new). Test file: `backend/libs/tenants/src/services/programme-settings.service.spec.ts`. |
| Classes and methods | ProgrammeSettingsService: read, save |
| What to do | **Call TenantContext.requireTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>**Call PermissionResolver.resolve** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) for control A01; do not rebuild it.<br>`read`: Read the row or, when the tenant has none, ProgrammeDefaults.values; add the question counts per type and the translation status (ContentReadinessPort); return with the version. No customer personal data and no secret is in the answer or the log<br>`save`:<br>1. Read the current role on this call (PermissionResolver.resolve): a user whose role was changed to one that cannot edit is refused on the very next save.<br>2. Validate every field and collect every wrong field; if any, refuse with the list and save nothing (ProgrammeSettingsPolicy.assertValid).<br>3. Check the question count of each chosen type and the translation status of each chosen language (ContentReadinessPort).<br>4. Hand the values to SettingsSaveService.save with ProgrammeSettingsRepository.replace as the apply step (all values are saved together or none).<br>5. Return the saved values and the time |
| Depends on | ProgrammeSettingsRepository.read (ST-TEN01-003-BE-04); ProgrammeDefaults.values (ST-TEN01-003-BE-01); ContentReadinessPort.countsPerType (ST-TEN01-003-BE-05); PermissionResolver.resolve (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); ProgrammeSettingsPolicy.assertValid (ST-TEN01-003-BE-07); SettingsSaveService.save (ST-TEN01-001-BE-06) |
| Test first | Cases TC-TEN01-003-J01, TC-TEN01-003-J02, TC-TEN01-003-J03, TC-TEN01-003-J04, TC-TEN01-003-J05, TC-TEN01-003-J06, TC-TEN01-003-J07, TC-TEN01-003-J08, TC-TEN01-003-J09, TC-TEN01-003-J10, TC-TEN01-003-J11, TC-TEN01-003-J12, TC-TEN01-003-J13, TC-TEN01-003-S02, TC-TEN01-003-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/programme-settings.service.ts` |
| OWASP | A01 · AC-SEC-TEN01-34-02; AC-SEC-TEN01-34-09 · Only the signed-in tenant's values are read or saved; a tenant id changed in the request is ignored; A user whose role was changed to one that cannot edit settings is refused on the next save |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-003-J01, TC-TEN01-003-J02, TC-TEN01-003-J03, TC-TEN01-003-J04, TC-TEN01-003-J05, TC-TEN01-003-J06, TC-TEN01-003-J07, TC-TEN01-003-J08, TC-TEN01-003-J09, TC-TEN01-003-J10, TC-TEN01-003-J11, TC-TEN01-003-J12, TC-TEN01-003-J13, TC-TEN01-003-S02, TC-TEN01-003-S04). The security test TC-TEN01-003-S02 of AC-SEC-TEN01-34-02 passes, and `@owasp A01 AC-SEC-TEN01-34-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-003-S04 of AC-SEC-TEN01-34-09 passes, and `@owasp A01 AC-SEC-TEN01-34-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-09 ProgrammeSettingsDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/settings/programme-settings.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/programme-settings.dto.spec.ts`. |
| Classes and methods | ProgrammeSettingsDto: schema |
| What to do | `schema`:<br>1. The fields of API-SET-04 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field version : string : required yes : The version the page read; a save with an older version is refused as a conflict (the contract has no field for it yet)<br>4. field passMark : integer 1 to 10 : required yes : Skipping counts as not correct<br>5. field quizLength : integer, default 10 : required no : Saved only if the chosen question types hold at least that many questions (open point P-2)<br>6. field showRightAnswer : boolean, default off : required no : -<br>7. field idleSeconds, noticeSeconds : integers, default 90 and 20 : required yes : The HF page asks for 30 to 600 and a notice shorter than the idle time; the epic says whole number above 0 (see the gap list)<br>8. field languages : {en, hi} : required yes : At least one on; a language is on only when its lessons and questions are translated and approved<br>9. field modules : [{key, on}] (nine modules) : required no : Not drawn on a page (open point P-7)<br>10. field unlockOrder : in-sequence / all-open : required yes : Default in-sequence<br>11. field certificateEnabled : boolean : required yes : Off: no new certificate from the next session<br>12. field quizTypes : [{type, on}] : required yes : The chosen types must hold at least the quiz length<br>13. field suggestedShown : integer 3 to 8 : required yes : -<br>14. field voiceSeconds : integer 30 to 1800, default 300 : required yes : -<br>15. field limits : {typedChars 300, spokenSeconds 30, outsideInRow 2, rudeBeforeReset 3} : required yes : Whole numbers above zero<br>16. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN01-003-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/programme-settings.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-003-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-10 ProgrammeSettingsResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/settings/programme-settings-response.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/programme-settings-response.dto.spec.ts`. |
| Classes and methods | ProgrammeSettingsResponseDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-SET-03 (name, type, required, rule):<br>3. field (none) : - : required - : The tenant comes from the token<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/programme-settings-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-11 ProgrammeSettingsTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/programme-settings.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/programme-settings.transformer.spec.ts`. |
| Classes and methods | ProgrammeSettingsTransformer: toSettings |
| What to do | `toSettings`:<br>1. Return only what the contract answers: 200 {data:{passMark, quizLength, showRightAnswer, idleSeconds, noticeSeconds, languages:{en, hi}, modules:[{key, on}], unlockOrder, certificateEnabled, quizTypes:[{type, on, count}], suggestedShown, voiceSeconds, limits:{typedChars, spokenSeconds, outsideInRow, rudeBeforeReset}, version, savedAt}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TEN01-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/programme-settings.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-003-BE-12 ProgrammeSettingsController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/settings/programme-settings.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/settings/programme-settings.controller.spec.ts`. |
| Classes and methods | ProgrammeSettingsController: read, save |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`read`:<br>1. Route: GET /api/admin/v1/settings/programme (contract API-SET-03).<br>2. Refusals the contract names: 404 NOT_FOUND; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`save`: Role check (Tenant Administrator or the role allowed to edit settings); tenant from the token (a tenant id sent is ignored); validate; repeat key gives the first answer; one call to the service<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ProgrammeSettingsService.save (ST-TEN01-003-BE-08); ProgrammeSettingsDto (ST-TEN01-003-BE-09); ProgrammeSettingsResponseDto (ST-TEN01-003-BE-10); ProgrammeSettingsTransformer (ST-TEN01-003-BE-11) |
| Test first | Cases TC-TEN01-003-C03, TC-TEN01-003-C04, TC-TEN01-003-P01, TC-TEN01-003-P02, TC-TEN01-003-P03, TC-TEN01-003-P04, TC-TEN01-003-P05, TC-TEN01-003-P06, TC-TEN01-003-P07, TC-TEN01-003-P08, TC-TEN01-003-P09, TC-TEN01-003-P10, TC-TEN01-003-P11, TC-TEN01-003-P12, TC-TEN01-003-P13, TC-TEN01-003-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/controllers/settings/programme-settings.controller.ts` |
| OWASP | A01, A02 · AC-SEC-TEN01-34-01; AC-SEC-TEN01-X-02 · Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may save settings or messages; Also proved here, built in another card: AC-SEC-TEN01-X-02 No settings response, audit entry or log holds customer personal data or a secret (built in ST-TEN01-001-BE-05, Reuse LogMasker.mask (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-003-C03, TC-TEN01-003-C04, TC-TEN01-003-P01, TC-TEN01-003-P02, TC-TEN01-003-P03, TC-TEN01-003-P04, TC-TEN01-003-P05, TC-TEN01-003-P06, TC-TEN01-003-P07, TC-TEN01-003-P08, TC-TEN01-003-P09, TC-TEN01-003-P10, TC-TEN01-003-P11, TC-TEN01-003-P12, TC-TEN01-003-P13, TC-TEN01-003-S01). The security test TC-TEN01-003-S01 of AC-SEC-TEN01-34-01 passes, and `@owasp A01 AC-SEC-TEN01-34-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-003-BE-01 | - | - | `backend/config/programme-defaults.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-02 | - | - | `backend/migrations/YYYYMMDDHHmm_create_programme_settings.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-03 | - | - | `backend/libs/tenants/src/models/programme-settings.model.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-04 | - | - | `backend/libs/tenants/src/repositories/programme-settings/` | section 6, slice 3 |
| ST-TEN01-003-BE-05 | - | - | `backend/libs/tenants/src/ports/content-readiness.port.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-06 | - | - | `backend/libs/tenants/src/ports/in-memory-content-readiness.fakes.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-07 | AC-US-TEN01-003-16 | TC-TEN01-003-S03 | `backend/libs/tenants/src/policies/programme-settings.policy.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-08 | AC-US-TEN01-003-01, AC-US-TEN01-003-02, {blue}AC-US-TEN01-003-03, AC-US-TEN01-003-04, {blue}AC-US-TEN01-003-05, AC-US-TEN01-003-06, {blue}AC-US-TEN01-003-07, AC-US-TEN01-003-08, {blue}AC-US-TEN01-003-09, {blue}AC-US-TEN01-003-10, AC-US-TEN01-003-11, AC-US-TEN01-003-12, AC-US-TEN01-003-13, AC-US-TEN01-003-15, AC-US-TEN01-003-17 | TC-TEN01-003-J01, TC-TEN01-003-J02, TC-TEN01-003-J03, TC-TEN01-003-J04, TC-TEN01-003-J05, TC-TEN01-003-J06, TC-TEN01-003-J07, TC-TEN01-003-J08, TC-TEN01-003-J09, TC-TEN01-003-J10, TC-TEN01-003-J11, TC-TEN01-003-J12, TC-TEN01-003-J13, TC-TEN01-003-S02, TC-TEN01-003-S04 | `backend/libs/tenants/src/services/programme-settings.service.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-09 | AC-US-TEN01-003-16 | TC-TEN01-003-S03 | `backend/apps/admin-api/src/dtos/settings/programme-settings.dto.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-10 | - | - | `backend/apps/admin-api/src/dtos/settings/programme-settings-response.dto.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-11 | - | - | `backend/apps/admin-api/src/transformer/programme-settings.transformer.ts` | section 6, slice 3 |
| ST-TEN01-003-BE-12 | AC-US-TEN01-003-01, AC-US-TEN01-003-02, {blue}AC-US-TEN01-003-03, AC-US-TEN01-003-04, {blue}AC-US-TEN01-003-05, AC-US-TEN01-003-06, {blue}AC-US-TEN01-003-07, AC-US-TEN01-003-08, {blue}AC-US-TEN01-003-09, {blue}AC-US-TEN01-003-10, AC-US-TEN01-003-11, AC-US-TEN01-003-12, AC-US-TEN01-003-13, AC-US-TEN01-003-14 | TC-TEN01-003-P01, TC-TEN01-003-P02, TC-TEN01-003-P03, TC-TEN01-003-P04, TC-TEN01-003-P05, TC-TEN01-003-P06, TC-TEN01-003-P07, TC-TEN01-003-P08, TC-TEN01-003-P09, TC-TEN01-003-P10, TC-TEN01-003-P11, TC-TEN01-003-P12, TC-TEN01-003-P13, TC-TEN01-003-S01, TC-TEN01-003-C03, TC-TEN01-003-C04 | `backend/apps/admin-api/src/controllers/settings/programme-settings.controller.ts` | section 6, slice 3 |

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
| TBD-TEN01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
