# Sub-tasks · US-TEN01-006 Tenant settings that live on the assistant and content operations work for the tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-006 Tenant settings that live on the assistant and content operations work for the tenant (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 6 (0 security) |
| Contracts | API-SET-05, API-SET-06 |
| Items decided later (TBD) | TBD-TEN01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-006-01 | AC-TEN01-X-02 | Given the tenant's assistant settings (API-SET-05 and API-SET-06), then the Tenant Administrator can switch the language-model fallback on or off, and the tenant has its own usage limit for it (EPIC-TNT-02). | - | TC-TEN01-006-P01 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |
| AC-US-TEN01-006-02 | AC-TEN01-X-03 | Given API-SET-06 with suggested questions, then only approved answers that have a video are accepted, their order is saved, and the count shown first (3 to 8) is saved. | - | TC-TEN01-006-P02 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |
| AC-US-TEN01-006-03 | AC-TEN01-X-04 | Given API-SET-06 with the assistant's picture, then the picture is saved; until one is supplied, the default friendly cartoon character is shown. | - | TC-TEN01-006-P03 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |
| AC-US-TEN01-006-04 | AC-TEN01-X-05 | Given API-SET-06 with the assistant name and the labels on answers, then they are saved; the defaults are 'AI assistant' and 'Agent response'. | - | TC-TEN01-006-P04 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |
| AC-US-TEN01-006-05 | AC-TEN01-X-06 | Given API-SET-06 with the wording and timing of the waiting messages, then they are saved per language. | - | TC-TEN01-006-P05 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |
| AC-US-TEN01-006-06 | AC-TEN01-X-08 | Given the stages of a tenant (API-CNT-01 (US-CNT01-001) to API-CNT-04 (US-CNT01-001)), then a stage can be added, renamed, reordered and removed, and a stage that has lessons cannot be removed. | - | TC-TEN01-006-P06 | ST-TEN01-006-BE-06, ST-TEN01-006-BE-09 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-05 | TC-TEN01-006-C05 | ST-TEN01-006-BE-09 |
| API-SET-06 | TC-TEN01-006-C06 | ST-TEN01-006-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN01-006-BE-02 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN01-006-BE-09 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN01-006-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN01-006-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN01-006-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN01-006-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN01-006-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SettingsSaveService | ST-TEN01-001-BE-06 | ST-TEN01-006-BE-06 |

## 4. Work order (test first)

Start with card ST-TEN01-006-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-006-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-006-BE-01 | supporting unit test | CreateAssistantSettingsMigration: up, down |
| 2 | ST-TEN01-006-BE-02 | supporting unit test | AssistantSettingsModel: (table model) |
| 3 | ST-TEN01-006-BE-04 | supporting unit test | ApprovedAnswerReaderPort: withVideo |
| 4 | ST-TEN01-006-BE-05 | supporting unit test | InMemoryApprovedAnswerReader: withVideo, seed |
| 5 | ST-TEN01-006-BE-03 | supporting unit test | AssistantSettingsRepository: read, replace |
| 6 | ST-TEN01-006-BE-06 | supporting unit test | AssistantSettingsService: read, save |
| 7 | ST-TEN01-006-BE-07 | supporting unit test | AssistantSettingsDto: schema |
| 8 | ST-TEN01-006-BE-08 | supporting unit test | AssistantSettingsTransformer: toSettings |
| 9 | ST-TEN01-006-BE-09 | TC-TEN01-006-E01, TC-TEN01-006-P01, TC-TEN01-006-E02, TC-TEN01-006-P02, TC-TEN01-006-E03, TC-TEN01-006-P03, TC-TEN01-006-E04, TC-TEN01-006-P04, TC-TEN01-006-E05, TC-TEN01-006-P05, TC-TEN01-006-E06, TC-TEN01-006-P06, TC-TEN01-006-C05, TC-TEN01-006-C06 | AssistantSettingsController: read, save |
| 10 | ST-TEN01-006-IN-01 | supporting unit test | TenantSettingsRulesJourney: run |

## 5. The sub-tasks

### ST-TEN01-006-BE-01 CreateAssistantSettingsMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_assistant_settings.ts` (new). |
| Classes and methods | CreateAssistantSettingsMigration: up, down |
| What to do | `up`: Create table assistant_settings_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop assistant_settings_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_assistant_settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-02 AssistantSettingsModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/models/assistant-settings.model.ts` (new). Test file: `backend/libs/tenants/src/models/assistant-settings.model.spec.ts`. |
| Classes and methods | AssistantSettingsModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/assistant-settings.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-03 AssistantSettingsRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/assistant-settings/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/assistant-settings/.spec.ts`. |
| Classes and methods | AssistantSettingsRepository: read, replace |
| What to do | `read`:<br>1. Query table assistant_settings through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), name, picture file id, label approved, label model, fallback on, monthly limit, suggested questions (answer id, order), version<br>`replace`:<br>1. Query table assistant_settings through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id (unique), name, picture file id, label approved, label model, fallback on, monthly limit, suggested questions (answer id, order), version |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/repositories/assistant-settings/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-04 ApprovedAnswerReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/approved-answer-reader.port.ts` (new). Test file: `backend/libs/tenants/src/ports/approved-answer-reader.port.spec.ts`. |
| Classes and methods | ApprovedAnswerReaderPort: withVideo |
| What to do | Contract of withVideo: input, answer and refusals as in the register of LLD section 3 (Implemented by the assistant knowledge library: which of these answer ids are approved and have a video.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/approved-answer-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-05 InMemoryApprovedAnswerReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/in-memory-approved-answer-reader.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/in-memory-approved-answer-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryApprovedAnswerReader: withVideo, seed |
| What to do | `withVideo`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/in-memory-approved-answer-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-06 AssistantSettingsService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/assistant-settings.service.ts` (new). Test file: `backend/libs/tenants/src/services/assistant-settings.service.spec.ts`. |
| Classes and methods | AssistantSettingsService: read, save |
| What to do | `read`:<br>1. Read the tenant from the context (TenantContext.requireTenant); read the row through AssistantSettingsRepository.read or the defaults when none is set.<br>2. Return name, labels, picture id, switch, monthly limit, suggested questions and the version (API-SET-05).<br>`save`: Validate name, labels, picture id, switch and monthly limit; the monthly limit may not pass the tenant's limit and the switch may be on only when the platform switch allows it (TenantLimitService.read of LLD-EPIC-TNT-02, same library); only approved answers that have a video may be suggested questions (ApprovedAnswerReaderPort.withVideo); hand the values to SettingsSaveService.save with AssistantSettingsRepository.replace; defaults are read when none is set |
| Depends on | TenantLimitService.read (owner epic or framework; use the stand-in port until it exists); ApprovedAnswerReaderPort.withVideo (ST-TEN01-006-BE-04); SettingsSaveService.save (ST-TEN01-001-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); AssistantSettingsRepository.read (ST-TEN01-006-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/assistant-settings.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-07 AssistantSettingsDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.spec.ts`. |
| Classes and methods | AssistantSettingsDto: schema |
| What to do | `schema`:<br>1. The fields of API-SET-06 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field version : string : required yes : The version the page read; a save with an older version is refused as a conflict (the contract has no field for it yet)<br>4. field messages : [{key, en, hi}] : required yes : Plain text, not empty, one or two short sentences<br>5. field restore : [key] : required no : Puts the standard wording back for the keys named (no field in the draft contract)<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-08 AssistantSettingsTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/assistant-settings.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/assistant-settings.transformer.spec.ts`. |
| Classes and methods | AssistantSettingsTransformer: toSettings |
| What to do | `toSettings`:<br>1. Return only what the contract answers: 200 {data:{name, pictureUrl, answerLabelApproved, answerLabelModel, fallbackEnabled, monthlyLimit, suggestedQuestions:[{answerId, order}], version}} (suggested shape; the contract body is empty)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/assistant-settings.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-BE-09 AssistantSettingsController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/settings/assistant-settings.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/settings/assistant-settings.controller.spec.ts`. |
| Classes and methods | AssistantSettingsController: read, save |
| What to do | `read`: Role check; tenant from the token; repeat key gives the first answer; one call to the service<br>`save`: Role check; tenant from the token; repeat key gives the first answer; one call to the service<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); AssistantSettingsService (ST-TEN01-006-BE-06); AssistantSettingsDto (ST-TEN01-006-BE-07); AssistantSettingsTransformer (ST-TEN01-006-BE-08) |
| Test first | Cases TC-TEN01-006-C05, TC-TEN01-006-C06, TC-TEN01-006-E01, TC-TEN01-006-E02, TC-TEN01-006-E03, TC-TEN01-006-E04, TC-TEN01-006-E05, TC-TEN01-006-E06, TC-TEN01-006-P01, TC-TEN01-006-P02, TC-TEN01-006-P03, TC-TEN01-006-P04, TC-TEN01-006-P05, TC-TEN01-006-P06. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/controllers/settings/assistant-settings.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-006-C05, TC-TEN01-006-C06, TC-TEN01-006-E01, TC-TEN01-006-E02, TC-TEN01-006-E03, TC-TEN01-006-E04, TC-TEN01-006-E05, TC-TEN01-006-E06, TC-TEN01-006-P01, TC-TEN01-006-P02, TC-TEN01-006-P03, TC-TEN01-006-P04, TC-TEN01-006-P05, TC-TEN01-006-P06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-006-IN-01 TenantSettingsRulesJourney

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/e2e/tenant-settings-rules.journey.ts` (new). Test file: `backend/tests/e2e/tenant-settings-rules.journey.spec.ts`. |
| Classes and methods | TenantSettingsRulesJourney: run |
| What to do | `run`: Save assistant settings with the switch on and off and read them back; save suggested questions with an answer that has a video and one that has none; save the picture and labels and read the defaults when none is set; add, rename and reorder a stage, try to remove a stage that has lessons and check the refusal; check that another tenant sees none of it |
| Depends on | AssistantSettingsService.save (ST-TEN01-006-BE-06); StageService (EPIC-CNT-01) (owner epic or framework; use the stand-in port until it exists) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN01-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/tests/e2e/tenant-settings-rules.journey.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-006-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_create_assistant_settings.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-02 | - | - | `backend/libs/tenants/src/models/assistant-settings.model.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-03 | - | - | `backend/libs/tenants/src/repositories/assistant-settings/` | section 6, slice 6 |
| ST-TEN01-006-BE-04 | - | - | `backend/libs/tenants/src/ports/approved-answer-reader.port.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-05 | - | - | `backend/libs/tenants/src/ports/in-memory-approved-answer-reader.fakes.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-06 | AC-US-TEN01-006-01, AC-US-TEN01-006-02, AC-US-TEN01-006-03, AC-US-TEN01-006-04, AC-US-TEN01-006-05, AC-US-TEN01-006-06 | - | `backend/libs/tenants/src/services/assistant-settings.service.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-07 | - | - | `backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-08 | - | - | `backend/apps/admin-api/src/transformer/assistant-settings.transformer.ts` | section 6, slice 6 |
| ST-TEN01-006-BE-09 | AC-US-TEN01-006-01, AC-US-TEN01-006-02, AC-US-TEN01-006-03, AC-US-TEN01-006-04, AC-US-TEN01-006-05, AC-US-TEN01-006-06 | TC-TEN01-006-E01, TC-TEN01-006-P01, TC-TEN01-006-E02, TC-TEN01-006-P02, TC-TEN01-006-E03, TC-TEN01-006-P03, TC-TEN01-006-E04, TC-TEN01-006-P04, TC-TEN01-006-E05, TC-TEN01-006-P05, TC-TEN01-006-E06, TC-TEN01-006-P06, TC-TEN01-006-C05, TC-TEN01-006-C06 | `backend/apps/admin-api/src/controllers/settings/assistant-settings.controller.ts` | section 6, slice 6 |
| ST-TEN01-006-IN-01 | - | - | `backend/tests/e2e/tenant-settings-rules.journey.ts` | section 6, slice 6 |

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
| P-3 | Who owns AssistantSettingsService: the stories of EPIC-CNT-03 name one in libs/settings; US-TEN01-006 owns API-SET-05 and 06 and says 'no new class' | {blue}One class, written here in libs/tenants; EPIC-CNT-03 cites LLD-EPIC-TEN-01{/blue} | open |
| TBD-TEN01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
