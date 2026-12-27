# Sub-tasks · US-TEN01-001 Platform keeps every settings save for one tenant, audited and versioned (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-001 Platform keeps every settings save for one tenant, audited and versioned (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 10 (7 security) |
| Contracts | API-SET-02 |
| Items decided later (TBD) | TBD-TEN01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-001-01 | AC-TEN01-33-12 | Given an API-SET-02 save, then the change applies to this tenant only, the record holds who made it and when, and the earlier values are kept. | TC-TEN01-001-J01 | TC-TEN01-001-P01 | ST-TEN01-001-BE-01 |
| AC-US-TEN01-001-02 | AC-TEN01-34-16 | Given every field is valid, when API-SET-04 is called, then all values are saved together or none are, the response shows the saved values and the time, and an audit record keeps who and the earlier values. | TC-TEN01-001-J02 | TC-TEN01-001-P02 | ST-TEN01-001-BE-01 |
| AC-US-TEN01-001-03 | AC-TEN01-34-17 | Given a save, then the change applies to this tenant only and no other tenant's settings change. | TC-TEN01-001-J03 | TC-TEN01-001-P03 | ST-TEN01-001-BE-01 |
| AC-US-TEN01-001-04 | AC-SEC-TEN01-33-06 | Given a branding save, when it is stored, then the audit log shows who, which fields, old and new values, and when. | TC-TEN01-001-S01 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-05 | AC-SEC-TEN01-33-07 | Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | TC-TEN01-001-S02 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-06 | AC-SEC-TEN01-34-05 | Given a save, when it is stored, then the audit log shows who, which fields, old and new values, and when; earlier values are kept and cannot be edited. | TC-TEN01-001-S03 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-07 | AC-SEC-TEN01-34-06 | Given the same save sent twice, when the second arrives, then it gives the same result and one audit entry per real change. | TC-TEN01-001-S04 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-08 | AC-SEC-TEN01-34-07 | Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | TC-TEN01-001-S05 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-09 | AC-SEC-TEN01-34-08 | Given a failure while saving several fields, when one step fails, then no field is changed. | TC-TEN01-001-S06 (security) | - | ST-TEN01-001-BE-06 |
| AC-US-TEN01-001-10 | AC-SEC-TEN01-X-02 | Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | TC-TEN01-001-S07 (security) | - | ST-TEN01-001-BE-05 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ActionFailedException | ST-PLT01-006-BE-07 | ST-TEN01-001-BE-06 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN01-001-BE-06 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN01-001-BE-02 |
| CachePort | ST-PLT01-007-BE-05 | ST-TEN01-001-BE-07 |
| LogMasker | ST-PLT01-011-BE-02 | ST-TEN01-001-BE-05 |
| RbacMatrix | ST-PLT01-001-BE-17 | ST-TEN01-001-IN-01 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-TEN01-001-IN-03 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-TEN01-001-BE-06 |
| SensitiveFieldList | ST-PLT01-011-BE-01 | ST-TEN01-001-BE-05 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-TEN01-001-IN-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN01-001-BE-06, ST-TEN01-001-BE-07 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN01-001-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN01-001-BE-06 |

## 4. Work order (test first)

Start with card ST-TEN01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-001-BE-01 | TC-TEN01-001-J01, TC-TEN01-001-P01, TC-TEN01-001-J02, TC-TEN01-001-P02, TC-TEN01-001-J03, TC-TEN01-001-P03 | CreateSettingsVersionMigration: up, down |
| 2 | ST-TEN01-001-BE-02 | supporting unit test | SettingsVersionModel: (table model) |
| 3 | ST-TEN01-001-BE-04 | supporting unit test | SettingsVersionRepository: current, append, history |
| 4 | ST-TEN01-001-BE-03 | supporting unit test | SettingsArea: (enum: branding, programme, messages, assistant) |
| 5 | ST-TEN01-001-BE-05 | TC-TEN01-001-S07 | SettingsChangeDiff: diff |
| 6 | ST-TEN01-001-BE-06 | TC-TEN01-001-S01, TC-TEN01-001-S02, TC-TEN01-001-S03, TC-TEN01-001-S04, TC-TEN01-001-S05, TC-TEN01-001-S06 | SettingsSaveService: save |
| 7 | ST-TEN01-001-BE-07 | supporting unit test | TenantSettingsReader: read, branding, programme, messages, assistant, hasSaved, lookFor, sessionTimes, retentionDays |
| 8 | ST-TEN01-001-IN-01 | supporting unit test | SettingsRbacEntries: register |
| 9 | ST-TEN01-001-IN-02 | supporting unit test | SettingsProbeEntries: register |
| 10 | ST-TEN01-001-IN-03 | supporting unit test | SettingsRouteEntries: register |

## 5. The sub-tasks

### ST-TEN01-001-BE-01 CreateSettingsVersionMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_settings_version.ts` (new). |
| Classes and methods | CreateSettingsVersionMigration: up, down |
| What to do | `up`: Create table settings_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop settings_version_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-TEN01-001-J01, TC-TEN01-001-J02, TC-TEN01-001-J03, TC-TEN01-001-P01, TC-TEN01-001-P02, TC-TEN01-001-P03. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_settings_version.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-001-J01, TC-TEN01-001-J02, TC-TEN01-001-J03, TC-TEN01-001-P01, TC-TEN01-001-P02, TC-TEN01-001-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-02 SettingsVersionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/models/settings-version.model.ts` (new). Test file: `backend/libs/tenants/src/models/settings-version.model.spec.ts`. |
| Classes and methods | SettingsVersionModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/settings-version.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-03 SettingsArea

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/enums/settings-area.enum.ts` (new). Test file: `backend/libs/tenants/src/enums/settings-area.enum.spec.ts`. |
| Classes and methods | SettingsArea: (enum: branding, programme, messages, assistant) |
| What to do | 1. LLD says: (enum: branding, programme, messages, assistant)<br>2. Per the LLD slice 1: (enum: branding, programme, messages, assistant) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/enums/settings-area.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-04 SettingsVersionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/settings-version/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/settings-version/.spec.ts`. |
| Classes and methods | SettingsVersionRepository: current, append, history |
| What to do | `current`:<br>1. Query table settings_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, area (branding, programme, messages, assistant), version number, values (JSON), changed fields, saved by, saved at<br>`append`:<br>1. Query table settings_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, area (branding, programme, messages, assistant), version number, values (JSON), changed fields, saved by, saved at<br>`history`:<br>1. Query table settings_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, area (branding, programme, messages, assistant), version number, values (JSON), changed fields, saved by, saved at |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/repositories/settings-version/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-05 SettingsChangeDiff

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/settings-change-diff.service.ts` (new). Test file: `backend/libs/tenants/src/services/settings-change-diff.service.spec.ts`. |
| Classes and methods | SettingsChangeDiff: diff |
| What to do | **Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A02; do not rebuild it.<br>`diff`: Compare old and new values field by field; a field on the sensitive list is masked and no customer personal data or secret is placed in the entry (LogMasker.mask, SensitiveFieldList) |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01) |
| Test first | Cases TC-TEN01-001-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/settings-change-diff.service.ts` |
| OWASP | A02 · AC-SEC-TEN01-X-02 · No settings response, audit entry or log holds customer personal data or a secret |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-001-S07). The security test TC-TEN01-001-S07 of AC-SEC-TEN01-X-02 passes, and `@owasp A02 AC-SEC-TEN01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-06 SettingsSaveService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/settings-save.service.ts` (new). Test file: `backend/libs/tenants/src/services/settings-save.service.spec.ts`. |
| Classes and methods | SettingsSaveService: save |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**New control A04, built here:** A save with an old version is refused as a conflict when two saves arrive together.<br>**New control A04, built here:** A save with an old version is refused as a conflict.<br>`save`:<br>1. Read the tenant (TenantContext.requireTenant) and the user from the token.<br>2. Open one transaction (TransactionHelper.run).<br>3. Read the current version of the area with a row lock (SettingsVersionRepository.current).<br>4. If the version sent is older than the current one, refuse with VersionConflictException (409) and write nothing; count it (SecurityEventEmitter.emit).<br>5. If the values equal the current ones, return the current answer and write no audit entry (a repeated save changes nothing).<br>6. Compute the changed fields with old and new values (SettingsChangeDiff.diff).<br>7. Append the version row (SettingsVersionRepository.append), run the area's apply callback to switch the active values, write one audit entry with who, which fields, old and new values, when (AuditWriter.record).<br>8. On any failure undo every step and return the standard error (ActionFailedException; no field is changed).<br>9. After commit drop the cached copy (TransactionHelper.afterCommit, TenantSettingsReader).<br>10. Return the saved values, the new version and the time |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); SettingsVersionRepository.current (ST-TEN01-001-BE-04); SettingsChangeDiff.diff (ST-TEN01-001-BE-05); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); ActionFailedException (LLD-EPIC-PLT-01, ST-PLT01-006-BE-07); TenantSettingsReader (ST-TEN01-001-BE-07) |
| Test first | Cases TC-TEN01-001-S01, TC-TEN01-001-S02, TC-TEN01-001-S03, TC-TEN01-001-S04, TC-TEN01-001-S05, TC-TEN01-001-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/settings-save.service.ts` |
| OWASP | A04, A09 · AC-SEC-TEN01-33-06; AC-SEC-TEN01-33-07; AC-SEC-TEN01-34-05; AC-SEC-TEN01-34-06; AC-SEC-TEN01-34-07; AC-SEC-TEN01-34-08 · A save with an old version is refused as a conflict when two saves arrive together; The same save sent twice gives the same result and one audit entry per real change; A save with an old version is refused as a conflict; A failure while saving several fields leaves every field unchanged; A branding save shows in the audit log who, which fields, old and new values and when; Every save shows in the audit log who, which fields, old and new values and when; earlier values are kept and cannot be edited |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN01-001. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-001-S01, TC-TEN01-001-S02, TC-TEN01-001-S03, TC-TEN01-001-S04, TC-TEN01-001-S05, TC-TEN01-001-S06). The security test TC-TEN01-001-S01 of AC-SEC-TEN01-33-06 passes, and `@owasp A09 AC-SEC-TEN01-33-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-001-S02 of AC-SEC-TEN01-33-07 passes, and `@owasp A04 AC-SEC-TEN01-33-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-001-S03 of AC-SEC-TEN01-34-05 passes, and `@owasp A09 AC-SEC-TEN01-34-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-001-S04 of AC-SEC-TEN01-34-06 passes, and `@owasp A04 AC-SEC-TEN01-34-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-001-S05 of AC-SEC-TEN01-34-07 passes, and `@owasp A04 AC-SEC-TEN01-34-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN01-001-S06 of AC-SEC-TEN01-34-08 passes, and `@owasp A04 AC-SEC-TEN01-34-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-BE-07 TenantSettingsReader

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/tenant-settings-reader.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-settings-reader.service.spec.ts`. |
| Classes and methods | TenantSettingsReader: read, branding, programme, messages, assistant, hasSaved, lookFor, sessionTimes, retentionDays |
| What to do | `read`:<br>1. Call branding, programme, messages or assistant by the area name; refuse a name not on the list.<br>2. Used by the assessment settings reader (LLD-EPIC-CUS-06) and by the limits epic.<br>`branding`: Read the tenant from the context; read the cached copy (CachePort.get), on a miss read the active row through the area repository and cache it; a new value is read at the next session or screen load<br>`programme`: Read the tenant from the context; read the cached copy (CachePort.get), on a miss read the active row through the area repository and cache it; a new value is read at the next session or screen load<br>`messages`: Read the tenant from the context; read the cached copy (CachePort.get), on a miss read the active row through the area repository and cache it; a new value is read at the next session or screen load<br>`assistant`: Read the tenant from the context; read the cached copy (CachePort.get), on a miss read the active row through the area repository and cache it; a new value is read at the next session or screen load<br>`hasSaved`:<br>1. Read the active rows of branding and programme settings; return true when both exist.<br>2. It is the read side of TenantMinimumSetReaderPort (LLD-EPIC-PLT-02).<br>`lookFor`: Return name, colour, logo short address and language order from TenantSettingsReader.branding (TenantSettingsPort of LLD-EPIC-CUS-01).<br>`sessionTimes`: Return the two values from TenantSettingsReader.programme (TenantSettingsPort of LLD-EPIC-CUS-01).<br>`retentionDays`: No field exists in the contract (point P-10): return the platform default until a setting is added (TBD for the owner). |
| Depends on | CachePort.get (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/tenant-settings-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-IN-01 SettingsRbacEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/settings-rbac-entries.ts` (new). Test file: `backend/tests/rbac/settings-rbac-entries.spec.ts`. |
| Classes and methods | SettingsRbacEntries: register |
| What to do | `register`:<br>1. Register read and save of branding, programme settings, avatar messages and assistant settings with RbacMatrix.forEachRestrictedAction; every other role must be refused (AC-SEC-TEN01-33-01, 34-01).<br>2. The Content Owner is allowed on the message wording only (point P-9). |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/tests/rbac/settings-rbac-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-IN-02 SettingsProbeEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/settings-probe-entries.ts` (new). Test file: `backend/tests/tenancy/settings-probe-entries.spec.ts`. |
| Classes and methods | SettingsProbeEntries: register |
| What to do | `register`: Register read and save of each area with TenancyProbe.crossTenantRead: tenant A must not read or change the settings of tenant B. |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/tests/tenancy/settings-probe-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-001-IN-03 SettingsRouteEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/settings-route-entries.ts` (new). Test file: `backend/tests/api/settings-route-entries.spec.ts`. |
| Classes and methods | SettingsRouteEntries: register |
| What to do | `register`: Register API-SET-01 to API-SET-08 as guarded routes with RouteInventory.assertGuardedOrPublic; a route not on the list fails the build. |
| Depends on | RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN01-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/tests/api/settings-route-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-001-BE-01 | AC-US-TEN01-001-01, AC-US-TEN01-001-02, AC-US-TEN01-001-03 | TC-TEN01-001-J01, TC-TEN01-001-P01, TC-TEN01-001-J02, TC-TEN01-001-P02, TC-TEN01-001-J03, TC-TEN01-001-P03 | `backend/migrations/YYYYMMDDHHmm_create_settings_version.ts` | section 6, slice 1 |
| ST-TEN01-001-BE-02 | - | - | `backend/libs/tenants/src/models/settings-version.model.ts` | section 6, slice 1 |
| ST-TEN01-001-BE-03 | - | - | `backend/libs/tenants/src/enums/settings-area.enum.ts` | section 6, slice 1 |
| ST-TEN01-001-BE-04 | - | - | `backend/libs/tenants/src/repositories/settings-version/` | section 6, slice 1 |
| ST-TEN01-001-BE-05 | AC-US-TEN01-001-10 | TC-TEN01-001-S07 | `backend/libs/tenants/src/services/settings-change-diff.service.ts` | section 6, slice 1 |
| ST-TEN01-001-BE-06 | AC-US-TEN01-001-04, AC-US-TEN01-001-05, AC-US-TEN01-001-06, AC-US-TEN01-001-07, AC-US-TEN01-001-08, AC-US-TEN01-001-09 | TC-TEN01-001-S01, TC-TEN01-001-S02, TC-TEN01-001-S03, TC-TEN01-001-S04, TC-TEN01-001-S05, TC-TEN01-001-S06 | `backend/libs/tenants/src/services/settings-save.service.ts` | section 6, slice 1 |
| ST-TEN01-001-BE-07 | - | - | `backend/libs/tenants/src/services/tenant-settings-reader.service.ts` | section 6, slice 1 |
| ST-TEN01-001-IN-01 | - | - | `backend/tests/rbac/settings-rbac-entries.ts` | section 6, slice 1 |
| ST-TEN01-001-IN-02 | - | - | `backend/tests/tenancy/settings-probe-entries.ts` | section 6, slice 1 |
| ST-TEN01-001-IN-03 | - | - | `backend/tests/api/settings-route-entries.ts` | section 6, slice 1 |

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
| P-1 | The draft contract has no version field (conflict) and no restore field | {blue}Add both to the contract file; SettingsSaveService is built for them; the New rows in section 7a are this check{/blue} | open |
| TBD-TEN01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
