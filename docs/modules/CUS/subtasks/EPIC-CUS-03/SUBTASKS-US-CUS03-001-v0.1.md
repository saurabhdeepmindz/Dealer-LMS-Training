# Sub-tasks · US-CUS03-001 Platform serves the programme: stages, parts and order, the same for every customer

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-001 Platform serves the programme: stages, parts and order, the same for every customer |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 9 (6 security) |
| Contracts | API-PRG-01 |
| Items decided later (TBD) | TBD-CUS03-01, TBD-CUS03-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS03-001-01{/blue} | AC-CUS-05-02 | {blue}Given the tenant's stages, when the programme is read, then each stage carries its name, its parts and its time, and the state (done, open, locked) is added by the progress read of US-CUS02-004.{/blue} | TC-CUS03-001-J01 | TC-CUS03-001-P01 | ST-CUS03-001-BE-01, ST-CUS03-001-BE-05 |
| AC-US-CUS03-001-02 | AC-CUS-05-10 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-001-J02 | TC-CUS03-001-P02 | ST-CUS03-001-BE-01, ST-CUS03-001-BE-05 |
| AC-US-CUS03-001-03 | AC-CUS-03-X-22 | Given the tenant adds a stage, renames one or changes the order, when the customer next opens the home screen, then the new stage list shows without a platform change; a stage with lessons can be hidden but not deleted. | TC-CUS03-001-J03 | TC-CUS03-001-P03 | ST-CUS03-001-BE-01, ST-CUS03-001-BE-05 |
| AC-US-CUS03-001-04 | AC-SEC-CUS-05-01 | Given a request for the programme or the progress without a valid session, when it reaches the server, then it is refused with the standard error and a security-log entry is written; no stage or progress is returned. | TC-CUS03-001-S01 (security) | - | ST-CUS03-001-BE-01 |
| AC-US-CUS03-001-05 | AC-SEC-CUS-05-02 | Given a signed-in customer, when they change an identifier in a request to read another customer's progress or another tenant's programme, then nothing of the other record is returned. | TC-CUS03-001-S02 (security) | - | ST-CUS03-001-BE-05 |
| AC-US-CUS03-001-06 | AC-SEC-CUS-05-06 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-001-S03 (security) | - | ST-CUS03-001-BE-05 |
| AC-US-CUS03-001-07 | AC-SEC-CUS-03-X-01 | Given a stage or lesson list that grows, when the list is requested, then page size and sort are limited to the contract's allowed values. | TC-CUS03-001-S04 (security) | - | ST-CUS03-001-BE-01 |
| AC-US-CUS03-001-08 | AC-SEC-CUS-03-X-02 | Given a failure on any programme call, when the server answers, then the body is the standard failure body without stack, query or library names. | TC-CUS03-001-S05 (security) | - | ST-CUS03-001-BE-01 |
| AC-US-CUS03-001-09 | AC-SEC-CUS-03-X-03 | Given the programme definition is the same for every customer of a tenant, when it is cached by version and ETag, then no customer state is inside it. | TC-CUS03-001-S06 (security) | - | ST-CUS03-001-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-01 | TC-CUS03-001-C01 | ST-CUS03-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS03-001-BE-05 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS03-001-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-001-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS03-001-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS03-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-001-BE-02, ST-CUS03-001-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS03-001-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ModuleSwitchPolicy | ST-CUS03-007-BE-01 | ST-CUS03-001-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS03-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-001-BE-13 | supporting unit test | ProgrammeNotFoundException: (404 standard error) |
| 2 | ST-CUS03-001-BE-08 | supporting unit test | ProgrammeSourcePort: readPublished |
| 3 | ST-CUS03-001-BE-11 | supporting unit test | ProgrammeSettingsPort: read |
| 4 | ST-CUS03-001-BE-09 | supporting unit test | InMemoryProgrammeSource: readPublished, seed |
| 5 | ST-CUS03-001-BE-12 | supporting unit test | InMemoryProgrammeSettings: read, seed |
| 6 | ST-CUS03-001-BE-05 | TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03 | ProgrammeDefinitionService: read |
| 7 | ST-CUS03-001-BE-06 | supporting unit test | ProgrammeEtag: forVersion, matches |
| 8 | ST-CUS03-001-BE-07 | supporting unit test | ProgrammeDefinition: (interface) |
| 9 | ST-CUS03-001-BE-10 | supporting unit test | ContentProgrammeSource: readPublished |
| 10 | ST-CUS03-001-BE-02 | supporting unit test | ProgrammeRequestDto: (dto: If-None-Match header) |
| 11 | ST-CUS03-001-BE-03 | supporting unit test | ProgrammeResponseDto: (dto: version, unlockInOrder, stages, parts) |
| 12 | ST-CUS03-001-BE-04 | TC-CUS03-001-S06 | ProgrammeTransformer: toResponse |
| 13 | ST-CUS03-001-BE-01 | TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05, TC-CUS03-001-C01 | ProgrammeController: getProgramme |
| 14 | ST-CUS03-001-IN-01 | supporting unit test | ProgrammeTenancyCases: register |
| 15 | ST-CUS03-001-IN-02 | supporting unit test | ProgrammeDefinitionApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-001-BE-01 ProgrammeController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/programme/programme.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/programme.controller.spec.ts`. |
| Classes and methods | ProgrammeController: getProgramme |
| What to do | **Call RouteGuard, SessionGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call RequestLimitsPolicy** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>**Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`getProgramme`:<br>1. Guards run first (RouteGuard needs the Customer permission; SessionGuard needs a valid session; refusal writes the security-log entry).<br>2. Take If-None-Match from the request DTO.<br>3. One call to ProgrammeDefinitionService.read.<br>4. Answer 304 with no body when the ETag matches, otherwise 200 with ETag and cache headers.<br>5. Any failure goes to StandardErrorFilter: the standard body, no stack, query or library name.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ProgrammeDefinitionService.read (ST-CUS03-001-BE-05); ProgrammeTransformer.toResponse (ST-CUS03-001-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); ProgrammeRequestDto (ST-CUS03-001-BE-02); ProgrammeResponseDto (ST-CUS03-001-BE-03) |
| Test first | Cases TC-CUS03-001-C01, TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/programme.controller.ts` |
| OWASP | A01, A04, A05 · AC-SEC-CUS-03-X-01; AC-SEC-CUS-03-X-02; AC-SEC-CUS-05-01 · Programme read refused without a valid session; refusal is logged; Page size and sort limited to the contract's values; Failure answers with the standard body, no stack or library name |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-001-C01, TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05). The security test TC-CUS03-001-S01 of AC-SEC-CUS-05-01 passes, and `@owasp A01 AC-SEC-CUS-05-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S04 of AC-SEC-CUS-03-X-01 passes, and `@owasp A04 AC-SEC-CUS-03-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S05 of AC-SEC-CUS-03-X-02 passes, and `@owasp A05 AC-SEC-CUS-03-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-02 ProgrammeRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/programme-request.dto.spec.ts`. |
| Classes and methods | ProgrammeRequestDto: (dto: If-None-Match header) |
| What to do | 1. LLD says: (dto: If-None-Match header)<br>2. The fields of API-PRG-01 (name, type, required, rule):<br>3. field If-None-Match (header) : string : required no : The ETag of the version the screen already holds; an unchanged programme answers 304<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-03 ProgrammeResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/programme-response.dto.spec.ts`. |
| Classes and methods | ProgrammeResponseDto: (dto: version, unlockInOrder, stages, parts) |
| What to do | 1. LLD says: (dto: version, unlockInOrder, stages, parts)<br>2. The fields of API-PRG-01 (name, type, required, rule):<br>3. field If-None-Match (header) : string : required no : The ETag of the version the screen already holds; an unchanged programme answers 304<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-04 ProgrammeTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/programme.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/programme.transformer.spec.ts`. |
| Classes and methods | ProgrammeTransformer: toResponse |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A01; do not rebuild it.<br>`toResponse`: Map the definition to the response with ResponseMapper.map so that only stage id, name, order, minutes, hidden flag and parts leave the server; the programme is the same for every customer and holds no customer state. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS03-001-S06. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/programme.transformer.ts` |
| OWASP | A01 · AC-SEC-CUS-03-X-03 · The cached programme holds no customer state |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-001-S06). The security test TC-CUS03-001-S06 of AC-SEC-CUS-03-X-03 passes, and `@owasp A01 AC-SEC-CUS-03-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-05 ProgrammeDefinitionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/programme-definition.service.ts` (new). Test file: `backend/libs/learning/src/services/programme-definition.service.spec.ts`. |
| Classes and methods | ProgrammeDefinitionService: read |
| What to do | **Call TenantContext, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`read`:<br>1. Take the tenant from TenantContext.requireTenant, never from the request.<br>2. Read the programme through FailClosedRunner.run: ProgrammeSourcePort.readPublished and ProgrammeSettingsPort.read.<br>3. When either lookup fails refuse (fail closed); no stage is returned as open.<br>4. Apply ModuleSwitchPolicy.filterOn (slice 7).<br>5. Build the stage list in the tenant's order (hidden stages left out).<br>6. Ask ProgrammeEtag.forVersion for the ETag of the published version.<br>7. Return the definition with no customer data in it. |
| Depends on | ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); ModuleSwitchPolicy.filterOn (ST-CUS03-007-BE-01); ProgrammeEtag.forVersion (ST-CUS03-001-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-definition.service.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-05-02; AC-SEC-CUS-05-06 · Tenant and customer come from the session, never from a request value; A failed lookup refuses; no stage is open by default |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03). The security test TC-CUS03-001-S02 of AC-SEC-CUS-05-02 passes, and `@owasp A01 AC-SEC-CUS-05-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S03 of AC-SEC-CUS-05-06 passes, and `@owasp A04 AC-SEC-CUS-05-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-06 ProgrammeEtag

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/services/programme-etag.service.ts` (new). Test file: `backend/libs/learning/src/services/programme-etag.service.spec.ts`. |
| Classes and methods | ProgrammeEtag: forVersion, matches |
| What to do | `forVersion`: Hash the tenant id, the published version and the module switches into a strong tag.<br>`matches`: Compare the If-None-Match value with the current tag; equal means answer 304 with no body. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-etag.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-07 ProgrammeDefinition

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/interfaces/programme-definition.interface.ts` (new). Test file: `backend/libs/learning/src/interfaces/programme-definition.interface.spec.ts`. |
| Classes and methods | ProgrammeDefinition: (interface) |
| What to do | 1. LLD says: (interface)<br>2. Per the LLD slice 1: (interface) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/programme-definition.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-08 ProgrammeSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/programme-source.port.ts` (new). Test file: `backend/libs/learning/src/ports/programme-source.port.spec.ts`. |
| Classes and methods | ProgrammeSourcePort: readPublished |
| What to do | Contract of readPublished: input, answer and refusals as in the register of LLD section 3 (Implemented once over the published stages of EPIC-CNT-01; tests of any epic use InMemoryProgrammeSource.). |
| Depends on | InMemoryProgrammeSource (ST-CUS03-001-BE-09) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-09 InMemoryProgrammeSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/programme-source.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/programme-source.fakes.spec.ts`. |
| Classes and methods | InMemoryProgrammeSource: readPublished, seed |
| What to do | `readPublished`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-10 ContentProgrammeSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/services/content-programme-source.service.ts` (new). Test file: `backend/libs/learning/src/services/content-programme-source.service.spec.ts`. |
| Classes and methods | ContentProgrammeSource: readPublished |
| What to do | `readPublished`:<br>1. Read the published stages (StageReader.listForTenant) and the published lessons (PublishedLessonReader.listPublished) of EPIC-CNT-01 for the tenant.<br>2. Return stages in order with their lesson ids and the published version number; nothing else. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-programme-source.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-11 ProgrammeSettingsPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/programme-settings.port.ts` (new). Test file: `backend/libs/learning/src/ports/programme-settings.port.spec.ts`. |
| Classes and methods | ProgrammeSettingsPort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Read the unlock switch, the modules switched on and the models covered; implemented over TenantSettingsReader.programme of EPIC-TEN-01.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-12 InMemoryProgrammeSettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/programme-settings.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/programme-settings.fakes.spec.ts`. |
| Classes and methods | InMemoryProgrammeSettings: read, seed |
| What to do | `read`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-BE-13 ProgrammeNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/programme-not-found.exception.ts` (new). Test file: `backend/libs/learning/src/errors/programme-not-found.exception.spec.ts`. |
| Classes and methods | ProgrammeNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/programme-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-IN-01 ProgrammeTenancyCases

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/programme.tenancy.ts` (new). Test file: `backend/tests/tenancy/programme.tenancy.spec.ts`. |
| Classes and methods | ProgrammeTenancyCases: register |
| What to do | `register`:<br>1. Register API-PRG-01, -03, -05 and -06 with a sample id of another tenant.<br>2. The shared probe calls each as a customer of a second tenant and expects 404 and no data. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/tenancy/programme.tenancy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-001-IN-02 ProgrammeDefinitionApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/programme-definition.api.spec.ts` (new). Test file: `backend/tests/api/programme-definition.api.spec.spec.ts`. |
| Classes and methods | ProgrammeDefinitionApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-01 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/programme-definition.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-001-BE-01 | {blue}AC-US-CUS03-001-01, AC-US-CUS03-001-02, AC-US-CUS03-001-03, AC-US-CUS03-001-04, AC-US-CUS03-001-07, AC-US-CUS03-001-08 | TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05, TC-CUS03-001-C01 | `backend/apps/customer-api/src/controllers/programme/programme.controller.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-02 | - | - | `backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-03 | - | - | `backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-04 | AC-US-CUS03-001-09 | TC-CUS03-001-S06 | `backend/apps/customer-api/src/transformer/programme.transformer.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-05 | {blue}AC-US-CUS03-001-01, AC-US-CUS03-001-02, AC-US-CUS03-001-03, AC-US-CUS03-001-05, AC-US-CUS03-001-06 | TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03 | `backend/libs/learning/src/services/programme-definition.service.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-06 | - | - | `backend/libs/learning/src/services/programme-etag.service.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-07 | - | - | `backend/libs/learning/src/interfaces/programme-definition.interface.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-08 | - | - | `backend/libs/learning/src/ports/programme-source.port.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-09 | - | - | `backend/libs/learning/src/ports/programme-source.fakes.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-10 | - | - | `backend/libs/learning/src/services/content-programme-source.service.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-11 | - | - | `backend/libs/learning/src/ports/programme-settings.port.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-12 | - | - | `backend/libs/learning/src/ports/programme-settings.fakes.ts` | section 6, slice 1 |
| ST-CUS03-001-BE-13 | - | - | `backend/libs/learning/src/errors/programme-not-found.exception.ts` | section 6, slice 1 |
| ST-CUS03-001-IN-01 | - | - | `backend/tests/tenancy/programme.tenancy.ts` | section 6, slice 1 |
| ST-CUS03-001-IN-02 | - | - | `backend/tests/api/programme-definition.api.spec.ts` | section 6, slice 1 |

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
| TBD-CUS03-01/TBD-CUS03-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
