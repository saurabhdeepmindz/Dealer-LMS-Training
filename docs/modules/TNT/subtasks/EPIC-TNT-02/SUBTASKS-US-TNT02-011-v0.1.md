# Sub-tasks · US-TNT02-011 Platform administrator sets the default models and maps tenants (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-011 Platform administrator sets the default models and maps tenants (phase 2) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 6 (1 security) |
| Contracts | API-PLT-07, API-PLT-08, API-PLT-09 |
| Items decided later (TBD) | TBD-TNT02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-011-01 | AC-TNT02-45-16 | Given the page opens, when the Platform Administrator reads it, then it shows the four pick lists of the platform default set, the voice conversation length (300 by default), the Save defaults button and a table of tenants, each with its mapping and a Change button. | TC-TNT02-011-J01 | TC-TNT02-011-E01 | ST-TNT02-011-FE-01 |
| AC-US-TNT02-011-02 | AC-TNT02-45-17 | Given the Platform Administrator changes a pick list or the length without saving, then the page shows the unsaved-changes state and Save defaults is enabled; Cancel puts the saved values back. | TC-TNT02-011-J02 | TC-TNT02-011-E02 | ST-TNT02-011-FE-01 |
| AC-US-TNT02-011-03 | AC-TNT02-45-18 | Given a voice conversation length outside 30 to 1800, when the administrator selects Save defaults, then the field shows the message 'From 30 to 1800' and nothing is sent. | TC-TNT02-011-J03 | TC-TNT02-011-E03 | ST-TNT02-011-FE-01 |
| AC-US-TNT02-011-04 | AC-TNT02-45-19 | Given the administrator selects Change on a tenant row, then the Mapping drawer opens with the choice 'Platform default set' or 'Set for this tenant', a note that it takes effect from the tenant's next session, and Apply and Cancel. | TC-TNT02-011-J04 | TC-TNT02-011-E04 | ST-TNT02-011-FE-01 |
| AC-US-TNT02-011-05 | AC-TNT02-45-20 | Given the page, then it states that whichever set is used, the assistant answers only from the tenant's approved content, says it is an AI and always shows subtitles. | TC-TNT02-011-J05 | TC-TNT02-011-E05 | ST-TNT02-011-FE-01 |
| AC-US-TNT02-011-06 | AC-SEC-TNT02-45-06 | Given a catalogue name or a tenant name shown in the table, when it holds markup or script, then it is shown as plain text. | TC-TNT02-011-S01 (security) | - | ST-TNT02-011-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-07 | TC-TNT02-011-C07 | ST-TNT02-011-FE-01 |
| API-PLT-08 | TC-TNT02-011-C08 | ST-TNT02-011-FE-01 |
| API-PLT-09 | TC-TNT02-011-C09 | ST-TNT02-011-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT02-011-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-45-main | PLT-45 main view | HF-PLT-45-models-and-avatar.html |
| UX-PLT-45-unsaved-changes | PLT-45 unsaved changes | HF-PLT-45-models-and-avatar.html#unsaved-changes |
| UX-PLT-45-voice-length-out-of-range | PLT-45 voice length out of range | HF-PLT-45-models-and-avatar.html#voice-length-out-of-range |
| UX-PLT-45-mapping | PLT-45 mapping drawer | HF-PLT-45-models-and-avatar.html#mapping |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT02-011-FE-10 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT02-011-FE-02, ST-TNT02-011-FE-03, ST-TNT02-011-FE-04 |

## 4. Work order (test first)

Start with card ST-TNT02-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-011-FE-10 | supporting unit test | ModelsAvatarRoute: default export |
| 2 | ST-TNT02-011-FE-09 | supporting unit test | defaultSetSchema: parse |
| 3 | ST-TNT02-011-FE-08 | supporting unit test | ModelsApi: catalogue, saveDefault, mapTenant |
| 4 | ST-TNT02-011-FE-05 | supporting unit test | useModels: load |
| 5 | ST-TNT02-011-FE-06 | supporting unit test | useSaveDefault: save |
| 6 | ST-TNT02-011-FE-07 | supporting unit test | useMapTenant: map |
| 7 | ST-TNT02-011-FE-01 | TC-TNT02-011-E01, TC-TNT02-011-J01, TC-TNT02-011-E02, TC-TNT02-011-J02, TC-TNT02-011-E03, TC-TNT02-011-J03, TC-TNT02-011-E04, TC-TNT02-011-J04, TC-TNT02-011-E05, TC-TNT02-011-J05, TC-TNT02-011-C07, TC-TNT02-011-C08, TC-TNT02-011-C09 | ModelsAvatarPage: render |
| 8 | ST-TNT02-011-FE-02 | supporting unit test | DefaultSetCard: render, save |
| 9 | ST-TNT02-011-FE-03 | TC-TNT02-011-S01 | TenantMappingTable: render |
| 10 | ST-TNT02-011-FE-04 | supporting unit test | MappingDrawer: render, submit |

## 5. The sub-tasks

### ST-TNT02-011-FE-01 ModelsAvatarPage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.tsx` (new). Test file: `frontend/src/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.test.tsx`. |
| Classes and methods | ModelsAvatarPage: render |
| What to do | `render`:<br>1. Draw DefaultSetCard, the unsaved-changes bar with Discard and Save defaults, and TenantMappingTable.<br>2. Data from useModels; leaving the page with unsaved changes asks first.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | DefaultSetCard (ST-TNT02-011-FE-02); TenantMappingTable (ST-TNT02-011-FE-03) |
| Test first | Cases TC-TNT02-011-C07, TC-TNT02-011-C08, TC-TNT02-011-C09, TC-TNT02-011-E01, TC-TNT02-011-E02, TC-TNT02-011-E03, TC-TNT02-011-E04, TC-TNT02-011-E05, TC-TNT02-011-J01, TC-TNT02-011-J02, TC-TNT02-011-J03, TC-TNT02-011-J04, TC-TNT02-011-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.tsx` |
| HF reference | HF-PLT-45-models-and-avatar.html; states main, unsaved-changes, voice-length-out-of-range, mapping; blocks Unsaved-changes bar with Discard and Save defaults; UX cases UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-011-C07, TC-TNT02-011-C08, TC-TNT02-011-C09, TC-TNT02-011-E01, TC-TNT02-011-E02, TC-TNT02-011-E03, TC-TNT02-011-E04, TC-TNT02-011-E05, TC-TNT02-011-J01, TC-TNT02-011-J02, TC-TNT02-011-J03, TC-TNT02-011-J04, TC-TNT02-011-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-02 DefaultSetCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/DefaultSetCard/DefaultSetCard.tsx` (new). Test file: `frontend/src/features/platform/components/DefaultSetCard/DefaultSetCard.test.tsx`. |
| Classes and methods | DefaultSetCard: render, save |
| What to do | `render`: Draw four pickers fed by the catalogue (useModels) and the voice length field; names through OutputEncoder; unsaved-changes state while the form differs from the saved set.<br>`save`: Validate with defaultSetSchema; call useSaveDefault with a new Idempotency-Key and the version read earlier; on 409 reload and tell the person. |
| Depends on | useSaveDefault.save (ST-TNT02-011-FE-06); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/DefaultSetCard/DefaultSetCard.tsx` |
| HF reference | HF-PLT-45-models-and-avatar.html; states main, unsaved-changes, voice-length-out-of-range, mapping; blocks Card 'Platform default set' with four pickers and voice length; UX cases UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-03 TenantMappingTable

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/components/TenantMappingTable/TenantMappingTable.tsx` (new). Test file: `frontend/src/features/platform/components/TenantMappingTable/TenantMappingTable.test.tsx`. |
| Classes and methods | TenantMappingTable: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Rows from API-PLT-07 (tenants and their mode). Tenant and catalogue names are shown through OutputEncoder. 'Change' opens MappingDrawer. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); useModels.load (ST-TNT02-011-FE-05); MappingDrawer (ST-TNT02-011-FE-04) |
| Test first | Cases TC-TNT02-011-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/TenantMappingTable/TenantMappingTable.tsx` |
| OWASP | A03 · AC-SEC-TNT02-45-06 · Catalogue and tenant names with markup are shown as plain text |
| HF reference | HF-PLT-45-models-and-avatar.html; states main, unsaved-changes, voice-length-out-of-range, mapping; blocks Table of tenants and mapping; UX cases UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-011-S01). The security test TC-TNT02-011-S01 of AC-SEC-TNT02-45-06 passes, and `@owasp A03 AC-SEC-TNT02-45-06` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-04 MappingDrawer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/MappingDrawer/MappingDrawer.tsx` (new). Test file: `frontend/src/features/platform/components/MappingDrawer/MappingDrawer.test.tsx`. |
| Classes and methods | MappingDrawer: render, submit |
| What to do | `render`: Show the tenant name (OutputEncoder) and the choice platform default or own set; own pick list and key entry are not drawn (TBD-TNT02-04), so show them as stand-in fields marked to confirm.<br>`submit`: Call useMapTenant.map with a new Idempotency-Key and the version; a key typed here goes only to the server and is never kept in the page state after the call. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/MappingDrawer/MappingDrawer.tsx` |
| HF reference | HF-PLT-45-models-and-avatar.html; states main, unsaved-changes, voice-length-out-of-range, mapping; blocks Drawer 'change mapping'; UX cases UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-05 useModels

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useModels.ts` (new). Test file: `frontend/src/features/platform/hooks/useModels.test.ts`. |
| Classes and methods | useModels: load |
| What to do | `load`: Call ModelsApi.catalogue through the shared query client; return catalogue, default with version, tenants with mode, loading, error. |
| Depends on | ModelsApi.catalogue (ST-TNT02-011-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/hooks/useModels.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-06 useSaveDefault

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useSaveDefault.ts` (new). Test file: `frontend/src/features/platform/hooks/useSaveDefault.test.ts`. |
| Classes and methods | useSaveDefault: save |
| What to do | `save`: Call ModelsApi.saveDefault with a new Idempotency-Key and the version; on success refresh useModels; on 409 return the conflict. |
| Depends on | ModelsApi.saveDefault (ST-TNT02-011-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/hooks/useSaveDefault.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-07 useMapTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useMapTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useMapTenant.test.ts`. |
| Classes and methods | useMapTenant: map |
| What to do | `map`: Call ModelsApi.mapTenant with a new Idempotency-Key; on success refresh useModels. |
| Depends on | ModelsApi.mapTenant (ST-TNT02-011-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/hooks/useMapTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-08 ModelsApi

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/services/models.service.ts` (new). Test file: `frontend/src/features/platform/services/models.service.test.ts`. |
| Classes and methods | ModelsApi: catalogue, saveDefault, mapTenant |
| What to do | `catalogue`: GET the catalogue, the default set and the tenant mappings.<br>`saveDefault`: PUT the default set with the version and an Idempotency-Key.<br>`mapTenant`: PUT the mapping of one tenant with the version and an Idempotency-Key; provider keys go in the body only. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/services/models.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-09 defaultSetSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/schemas/defaultSetSchema.ts` (new). Test file: `frontend/src/features/platform/schemas/defaultSetSchema.test.ts`. |
| Classes and methods | defaultSetSchema: parse |
| What to do | `parse`: Four parts chosen from the catalogue; voice length a whole number 30 to 1800 (shows 'voice length out of range'); return field errors. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/schemas/defaultSetSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-011-FE-10 ModelsAvatarRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/platform/models/page.tsx` (new). Test file: `frontend/src/app/(platform)/platform/models/page.test.tsx`. |
| Classes and methods | ModelsAvatarRoute: default export |
| What to do | Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/app/(platform)/platform/models/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-45-models-and-avatar.html; UX-PLT-45-main, UX-PLT-45-unsaved-changes, UX-PLT-45-voice-length-out-of-range, UX-PLT-45-mapping) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-011-FE-01 | AC-US-TNT02-011-01, AC-US-TNT02-011-02, AC-US-TNT02-011-03, AC-US-TNT02-011-04, AC-US-TNT02-011-05 | TC-TNT02-011-E01, TC-TNT02-011-J01, TC-TNT02-011-E02, TC-TNT02-011-J02, TC-TNT02-011-E03, TC-TNT02-011-J03, TC-TNT02-011-E04, TC-TNT02-011-J04, TC-TNT02-011-E05, TC-TNT02-011-J05, TC-TNT02-011-C07, TC-TNT02-011-C08, TC-TNT02-011-C09 | `frontend/src/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.tsx` | section 6, slice 11 |
| ST-TNT02-011-FE-02 | - | - | `frontend/src/features/platform/components/DefaultSetCard/DefaultSetCard.tsx` | section 6, slice 11 |
| ST-TNT02-011-FE-03 | AC-US-TNT02-011-06 | TC-TNT02-011-S01 | `frontend/src/features/platform/components/TenantMappingTable/TenantMappingTable.tsx` | section 6, slice 11 |
| ST-TNT02-011-FE-04 | - | - | `frontend/src/features/platform/components/MappingDrawer/MappingDrawer.tsx` | section 6, slice 11 |
| ST-TNT02-011-FE-05 | - | - | `frontend/src/features/platform/hooks/useModels.ts` | section 6, slice 11 |
| ST-TNT02-011-FE-06 | - | - | `frontend/src/features/platform/hooks/useSaveDefault.ts` | section 6, slice 11 |
| ST-TNT02-011-FE-07 | - | - | `frontend/src/features/platform/hooks/useMapTenant.ts` | section 6, slice 11 |
| ST-TNT02-011-FE-08 | - | - | `frontend/src/features/platform/services/models.service.ts` | section 6, slice 11 |
| ST-TNT02-011-FE-09 | - | - | `frontend/src/features/platform/schemas/defaultSetSchema.ts` | section 6, slice 11 |
| ST-TNT02-011-FE-10 | - | - | `frontend/src/app/(platform)/platform/models/page.tsx` | section 6, slice 11 |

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
| TBD-TNT02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
