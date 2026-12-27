# Sub-tasks · US-CUS03-005 Platform lists the vehicle models and gives general tips for a model not covered

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-005 Platform lists the vehicle models and gives general tips for a model not covered |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 9 (3 security) |
| Contracts | API-PRG-05 |
| Items decided later (TBD) | TBD-CUS03-03, TBD-CUS03-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS03-005-01{/blue} | AC-CUS-07-02 | {blue}Given the tenant has a vehicle model for this customer, when the lesson is read, then that model is selected; in phase 1 the tenant has none and the customer chooses.{/blue} | TC-CUS03-005-J01 | TC-CUS03-005-P01 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-02 | AC-CUS-07-03 | Given no model is known for this customer, when CUS-07 opens, then the model chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-005-J02 | TC-CUS03-005-P02 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-03 | AC-CUS-07-10 | Given the customer's model is not one of the models the tenant covers, when CUS-07 opens, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown. {blue}{/blue} | TC-CUS03-005-J03 | TC-CUS03-005-P03 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-04 | AC-CUS-07-11 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-005-J04 | TC-CUS03-005-P04 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-05 | AC-CUS-07-12 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-005-J05 | TC-CUS03-005-P05 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-06 | AC-CUS-03-X-06 | Content rule (vehicle): Given the tenant supplies vehicle data and pictures for six models, when the vehicle module is loaded, then each model has a picture, points and a note for each point. | TC-CUS03-005-J06 | TC-CUS03-005-P06 | ST-CUS03-005-BE-01, ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-07 | AC-SEC-CUS-07-01 | Given a model identifier that is not in the tenant's list, when it is sent with a save or a picker choice, then the server refuses it with the standard error and nothing is saved. | TC-CUS03-005-S01 (security) | - | ST-CUS03-005-BE-05 |
| AC-US-CUS03-005-08 | AC-SEC-CUS-07-02 | Given the vehicle model of a customer, when the response or a log line is produced, then it holds the model only and no other personal field. | TC-CUS03-005-S02 (security) | - | ST-CUS03-005-BE-04 |
| AC-US-CUS03-005-09 | AC-SEC-CUS-07-03 | Given the vehicle-model list is requested with a page size or filter that is not allowed (API-PRG-05), when it is sent, then it is refused. | TC-CUS03-005-S03 (security) | - | ST-CUS03-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-05 | TC-CUS03-005-C05 | ST-CUS03-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS03-005-BE-04 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CUS03-005-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS03-005-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CUS03-005-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-005-BE-02, ST-CUS03-005-BE-03, ST-CUS03-005-BE-05 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-CUS03-005-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS03-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-005-BE-08 | supporting unit test | ModelNotCoveredException: (signal for general tips, not an error body) |
| 2 | ST-CUS03-005-BE-06 | supporting unit test | VehicleModelSourcePort: listPublished, find |
| 3 | ST-CUS03-005-BE-07 | supporting unit test | InMemoryVehicleModelSource: listPublished, find, seed |
| 4 | ST-CUS03-005-BE-05 | TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01 | VehicleModelCatalogue: list, resolve |
| 5 | ST-CUS03-005-BE-02 | supporting unit test | VehicleModelQueryDto: (dto: limit, cursor, search) |
| 6 | ST-CUS03-005-BE-03 | supporting unit test | VehicleModelResponseDto: (dto: models, covered flag, next cursor) |
| 7 | ST-CUS03-005-BE-04 | TC-CUS03-005-S02 | VehicleModelTransformer: toResponse |
| 8 | ST-CUS03-005-BE-01 | TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03, TC-CUS03-005-C05 | VehicleModelController: list |
| 9 | ST-CUS03-005-IN-01 | supporting unit test | VehicleModelApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-005-BE-01 VehicleModelController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.spec.ts`. |
| Classes and methods | VehicleModelController: list |
| What to do | **Call SortFilterWhitelist, RequestLimitsPolicy** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`list`:<br>1. Guards run first.<br>2. SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100, a search above 50 characters or a filter that is not allowed (422).<br>3. One call to VehicleModelCatalogue.list.<br>4. Answer through VehicleModelTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | VehicleModelCatalogue.list (ST-CUS03-005-BE-05); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); VehicleModelTransformer (ST-CUS03-005-BE-04); VehicleModelQueryDto (ST-CUS03-005-BE-02); VehicleModelResponseDto (ST-CUS03-005-BE-03) |
| Test first | Cases TC-CUS03-005-C05, TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts` |
| OWASP | A04 · AC-SEC-CUS-07-03 · A page size or filter that is not allowed is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-005-C05, TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03). The security test TC-CUS03-005-S03 of AC-SEC-CUS-07-03 passes, and `@owasp A04 AC-SEC-CUS-07-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-02 VehicleModelQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.spec.ts`. |
| Classes and methods | VehicleModelQueryDto: (dto: limit, cursor, search) |
| What to do | 1. LLD says: (dto: limit, cursor, search)<br>2. The fields of API-PRG-05 (name, type, required, rule):<br>3. field limit : integer 1 to 100, default 20 : required no : Page size<br>4. field cursor : string : required no : From the last answer<br>5. field search : string up to 50 : required no : Part of a model name<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-03 VehicleModelResponseDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.spec.ts`. |
| Classes and methods | VehicleModelResponseDto: (dto: models, covered flag, next cursor) |
| What to do | 1. LLD says: (dto: models, covered flag, next cursor)<br>2. The fields of API-PRG-05 (name, type, required, rule):<br>3. field limit : integer 1 to 100, default 20 : required no : Page size<br>4. field cursor : string : required no : From the last answer<br>5. field search : string up to 50 : required no : Part of a model name<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-04 VehicleModelTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/vehicle-model.transformer.spec.ts`. |
| Classes and methods | VehicleModelTransformer: toResponse |
| What to do | **Call ResponseMapper, LogMasker** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`toResponse`: Return model id, name, points, notes and the covered flag only; add no other personal field to the response or to a log line (LogMasker.mask). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-CUS03-005-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-07-02 · Only the model is returned or logged, no other personal field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-005-S02). The security test TC-CUS03-005-S02 of AC-SEC-CUS-07-02 passes, and `@owasp A02 AC-SEC-CUS-07-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-05 VehicleModelCatalogue

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/services/vehicle-model-catalogue.service.ts` (new). Test file: `backend/libs/learning/src/services/vehicle-model-catalogue.service.spec.ts`. |
| Classes and methods | VehicleModelCatalogue: list, resolve |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`list`:<br>1. Read the models through VehicleModelSourcePort for the tenant (EPIC-CNT-03), covered models first.<br>2. Apply the page size and search the controller passed; return id, name and covered flag only.<br>`resolve`:<br>1. Look the model up in the tenant's published list through VehicleModelSourcePort.find; an identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.<br>2. A customer with no model, or a model that is not covered, gets ModelNotCoveredException, which the lesson open turns into general tips (always available). |
| Depends on | VehicleModelSourcePort.find (ST-CUS03-005-BE-06); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ModelNotCoveredException (ST-CUS03-005-BE-08) |
| Test first | Cases TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.ts` |
| OWASP | A03 · AC-SEC-CUS-07-01 · A model id not in the tenant's list is refused and nothing is saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01). The security test TC-CUS03-005-S01 of AC-SEC-CUS-07-01 passes, and `@owasp A03 AC-SEC-CUS-07-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-06 VehicleModelSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/vehicle-model-source.port.ts` (new). Test file: `backend/libs/learning/src/ports/vehicle-model-source.port.spec.ts`. |
| Classes and methods | VehicleModelSourcePort: listPublished, find |
| What to do | Contract of listPublished: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.).<br>`listPublished`: Contract of find: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.). |
| Depends on | InMemoryVehicleModelSource (ST-CUS03-005-BE-07) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-07 InMemoryVehicleModelSource

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/ports/vehicle-model-source.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/vehicle-model-source.fakes.spec.ts`. |
| Classes and methods | InMemoryVehicleModelSource: listPublished, find, seed |
| What to do | `listPublished`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`find`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-BE-08 ModelNotCoveredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/model-not-covered.exception.ts` (new). Test file: `backend/libs/learning/src/errors/model-not-covered.exception.spec.ts`. |
| Classes and methods | ModelNotCoveredException: (signal for general tips, not an error body) |
| What to do | 1. LLD says: (signal for general tips, not an error body)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/model-not-covered.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-005-IN-01 VehicleModelApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/vehicle-model.api.spec.ts` (new). Test file: `backend/tests/api/vehicle-model.api.spec.spec.ts`. |
| Classes and methods | VehicleModelApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-05 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/vehicle-model.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-005-BE-01 | {blue}AC-US-CUS03-005-01, AC-US-CUS03-005-02, AC-US-CUS03-005-03, AC-US-CUS03-005-04, AC-US-CUS03-005-05, AC-US-CUS03-005-06, AC-US-CUS03-005-09 | TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03, TC-CUS03-005-C05 | `backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-02 | - | - | `backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-03 | - | - | `backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-04 | AC-US-CUS03-005-08 | TC-CUS03-005-S02 | `backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-05 | {blue}AC-US-CUS03-005-01, AC-US-CUS03-005-02, AC-US-CUS03-005-03, AC-US-CUS03-005-04, AC-US-CUS03-005-05, AC-US-CUS03-005-06, AC-US-CUS03-005-07 | TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01 | `backend/libs/learning/src/services/vehicle-model-catalogue.service.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-06 | - | - | `backend/libs/learning/src/ports/vehicle-model-source.port.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-07 | - | - | `backend/libs/learning/src/ports/vehicle-model-source.fakes.ts` | section 6, slice 5 |
| ST-CUS03-005-BE-08 | - | - | `backend/libs/learning/src/errors/model-not-covered.exception.ts` | section 6, slice 5 |
| ST-CUS03-005-IN-01 | - | - | `backend/tests/api/vehicle-model.api.spec.ts` | section 6, slice 5 |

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
| TBD-CUS03-03/TBD-CUS03-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
