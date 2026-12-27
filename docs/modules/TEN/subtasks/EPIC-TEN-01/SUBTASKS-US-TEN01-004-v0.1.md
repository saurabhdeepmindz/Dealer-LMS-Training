# Sub-tasks · US-TEN01-004 Platform keeps the fourteen avatar messages and restores the standard wording (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-004 Platform keeps the fourteen avatar messages and restores the standard wording (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-SET-07, API-SET-08 |
| Items decided later (TBD) | TBD-TEN01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-004-01 | AC-TEN01-34-14 | Given API-SET-07 and API-SET-08, then the tenant reads and saves the avatar messages per language; an empty message is refused with a field error. | TC-TEN01-004-J01 | TC-TEN01-004-P01 | ST-TEN01-004-BE-06, ST-TEN01-004-BE-09 |
| AC-US-TEN01-004-02 | AC-TEN01-34-15 | Given a changed message, when Restore is requested, then the standard wording of that message and language is put back. | TC-TEN01-004-J02 | TC-TEN01-004-P02 | ST-TEN01-004-BE-06, ST-TEN01-004-BE-09 |
| AC-US-TEN01-004-03 | AC-SEC-TEN01-34-01 | Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | TC-TEN01-004-S01 (security) | - | ST-TEN01-004-BE-09 |
| AC-US-TEN01-004-04 | AC-SEC-TEN01-34-02 | Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | TC-TEN01-004-S02 (security) | - | ST-TEN01-004-BE-09 |
| AC-US-TEN01-004-05 | AC-SEC-TEN01-34-04 | Given a message that holds markup or script, when it is shown or spoken, then it is shown as plain text and is never sent to the language model. | TC-TEN01-004-S03 (security) | - | ST-TEN01-004-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-07 | TC-TEN01-004-C07 | ST-TEN01-004-BE-09 |
| API-SET-08 | TC-TEN01-004-C08 | ST-TEN01-004-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN01-004-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN01-004-BE-09 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN01-004-BE-05 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-TEN01-004-BE-09 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN01-004-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN01-004-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN01-004-BE-07 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN01-004-BE-02 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TEN01-004-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SettingsSaveService | ST-TEN01-001-BE-06 | ST-TEN01-004-BE-06 |

## 4. Work order (test first)

Start with card ST-TEN01-004-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-004-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-004-BE-02 | supporting unit test | CreateAvatarMessageMigration: up, down |
| 2 | ST-TEN01-004-BE-03 | supporting unit test | AvatarMessageModel: (table model) |
| 3 | ST-TEN01-004-BE-05 | TC-TEN01-004-S03 | AvatarMessagePolicy: assertMessage |
| 4 | ST-TEN01-004-BE-04 | supporting unit test | AvatarMessageRepository: list, replace |
| 5 | ST-TEN01-004-BE-01 | supporting unit test | StandardAvatarMessages: standardFor, keys |
| 6 | ST-TEN01-004-BE-06 | TC-TEN01-004-J01, TC-TEN01-004-J02 | AvatarMessageService: read, save, restore |
| 7 | ST-TEN01-004-BE-07 | supporting unit test | AvatarMessagesDto: schema |
| 8 | ST-TEN01-004-BE-08 | supporting unit test | AvatarMessageTransformer: toMessages |
| 9 | ST-TEN01-004-BE-09 | TC-TEN01-004-P01, TC-TEN01-004-P02, TC-TEN01-004-S01, TC-TEN01-004-S02, TC-TEN01-004-C07, TC-TEN01-004-C08 | AvatarMessageController: read, save |

## 5. The sub-tasks

### ST-TEN01-004-BE-01 StandardAvatarMessages

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/resources/avatar-standard-messages.json` (new). Test file: `backend/resources/avatar-standard-messages.spec.ts`. |
| Classes and methods | StandardAvatarMessages: standardFor, keys |
| What to do | `standardFor`: Look up the key and language in the file; an unknown key or language is an error, never an empty text.<br>`keys`: Return the fourteen keys in the order of the HF page (suggested); the count is checked by a test. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/resources/avatar-standard-messages.json` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-02 CreateAvatarMessageMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_avatar_message.ts` (new). |
| Classes and methods | CreateAvatarMessageMigration: up, down |
| What to do | `up`: Create table avatar_message_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop avatar_message_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_avatar_message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-03 AvatarMessageModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/models/avatar-message.model.ts` (new). Test file: `backend/libs/tenants/src/models/avatar-message.model.spec.ts`. |
| Classes and methods | AvatarMessageModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/avatar-message.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-04 AvatarMessageRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/avatar-message/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/avatar-message/.spec.ts`. |
| Classes and methods | AvatarMessageRepository: list, replace |
| What to do | `list`:<br>1. Query table avatar_message through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, key (14), language, text, standard flag, version<br>`replace`:<br>1. Query table avatar_message through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, key (14), language, text, standard flag, version |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/repositories/avatar-message/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-05 AvatarMessagePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/avatar-message.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/avatar-message.policy.spec.ts`. |
| Classes and methods | AvatarMessagePolicy: assertMessage |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`assertMessage`: Plain text, not empty, one or two short sentences; markup or script is stored as text and shown as text (OutputEncoder.render on the page); a rude word is never repeated; the message is not an approved answer and is never sent to the language model |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TEN01-004-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/avatar-message.policy.ts` |
| OWASP | A03 · AC-SEC-TEN01-34-04 · A message with markup or script is shown or spoken as plain text and is never sent to the language model |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-004-S03). The security test TC-TEN01-004-S03 of AC-SEC-TEN01-34-04 passes, and `@owasp A03 AC-SEC-TEN01-34-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-06 AvatarMessageService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/avatar-message.service.ts` (new). Test file: `backend/libs/tenants/src/services/avatar-message.service.spec.ts`. |
| Classes and methods | AvatarMessageService: read, save, restore |
| What to do | `read`: Return all fourteen messages with their standard wording and a changed flag; a key with no tenant row shows the standard wording<br>`save`: Validate each text (AvatarMessagePolicy.assertMessage); apply a restore by copying the standard wording for the key and language (restore); hand the values to SettingsSaveService.save with AvatarMessageRepository.replace; return the messages<br>`restore`:<br>1. For the key and language sent with restore, copy the wording from StandardAvatarMessages.standardFor into the row to be saved.<br>2. Hand the result to SettingsSaveService.save like a normal change so that it is versioned and audited (API-SET-08). |
| Depends on | AvatarMessageRepository.list (ST-TEN01-004-BE-04); StandardAvatarMessages.standardFor (ST-TEN01-004-BE-01); AvatarMessagePolicy.assertMessage (ST-TEN01-004-BE-05); SettingsSaveService.save (ST-TEN01-001-BE-06) |
| Test first | Cases TC-TEN01-004-J01, TC-TEN01-004-J02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/services/avatar-message.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-004-J01, TC-TEN01-004-J02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-07 AvatarMessagesDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/settings/avatar-messages.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/avatar-messages.dto.spec.ts`. |
| Classes and methods | AvatarMessagesDto: schema |
| What to do | `schema`:<br>1. The fields of API-SET-08 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field version : string : required yes : The version the page read; a save with an older version is refused as a conflict (the contract has no field for it yet)<br>4. field messages : [{key, en, hi}] : required yes : Plain text, not empty, one or two short sentences<br>5. field restore : [key] : required no : Puts the standard wording back for the keys named (no field in the draft contract)<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/avatar-messages.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-08 AvatarMessageTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/avatar-message.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/avatar-message.transformer.spec.ts`. |
| Classes and methods | AvatarMessageTransformer: toMessages |
| What to do | `toMessages`:<br>1. Return only what the contract answers: 200 {data:{messages:[{key, label, en, hi, standardEn, standardHi, changed}], version}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TEN01-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/avatar-message.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-004-BE-09 AvatarMessageController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/settings/avatar-message.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/settings/avatar-message.controller.spec.ts`. |
| Classes and methods | AvatarMessageController: read, save |
| What to do | `read`: Role check (Tenant Administrator, or the Content Owner for the wording only: PermissionResolver.has); tenant from the token; repeat key gives the first answer<br>`save`: Role check (Tenant Administrator, or the Content Owner for the wording only: PermissionResolver.has); tenant from the token; repeat key gives the first answer<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); AvatarMessagesDto (ST-TEN01-004-BE-07); AvatarMessageTransformer (ST-TEN01-004-BE-08) |
| Test first | Cases TC-TEN01-004-C07, TC-TEN01-004-C08, TC-TEN01-004-P01, TC-TEN01-004-P02, TC-TEN01-004-S01, TC-TEN01-004-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/controllers/settings/avatar-message.controller.ts` |
| OWASP | A01 · AC-SEC-TEN01-34-01; AC-SEC-TEN01-34-02 · Also proved here, built in another card: AC-SEC-TEN01-34-01 Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may save settings or messages (built in ST-TEN01-003-BE-12, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN01-34-02 Only the signed-in tenant's values are read or saved; a tenant id changed in the request is ignored (built in ST-TEN01-003-BE-08, Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-004-C07, TC-TEN01-004-C08, TC-TEN01-004-P01, TC-TEN01-004-P02, TC-TEN01-004-S01, TC-TEN01-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-004-BE-01 | - | - | `backend/resources/avatar-standard-messages.json` | section 6, slice 4 |
| ST-TEN01-004-BE-02 | - | - | `backend/migrations/YYYYMMDDHHmm_create_avatar_message.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-03 | - | - | `backend/libs/tenants/src/models/avatar-message.model.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-04 | - | - | `backend/libs/tenants/src/repositories/avatar-message/` | section 6, slice 4 |
| ST-TEN01-004-BE-05 | AC-US-TEN01-004-05 | TC-TEN01-004-S03 | `backend/libs/tenants/src/policies/avatar-message.policy.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-06 | AC-US-TEN01-004-01, AC-US-TEN01-004-02 | TC-TEN01-004-J01, TC-TEN01-004-J02 | `backend/libs/tenants/src/services/avatar-message.service.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-07 | - | - | `backend/apps/admin-api/src/dtos/settings/avatar-messages.dto.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-08 | - | - | `backend/apps/admin-api/src/transformer/avatar-message.transformer.ts` | section 6, slice 4 |
| ST-TEN01-004-BE-09 | AC-US-TEN01-004-01, AC-US-TEN01-004-02, AC-US-TEN01-004-03, AC-US-TEN01-004-04 | TC-TEN01-004-P01, TC-TEN01-004-P02, TC-TEN01-004-S01, TC-TEN01-004-S02, TC-TEN01-004-C07, TC-TEN01-004-C08 | `backend/apps/admin-api/src/controllers/settings/avatar-message.controller.ts` | section 6, slice 4 |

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
