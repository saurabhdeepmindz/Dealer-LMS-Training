# Sub-tasks · US-CUS03-003 Platform serves a lesson with its tips, pictures and clips in the customer's language

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-003 Platform serves a lesson with its tips, pictures and clips in the customer's language |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 17 |
| Acceptance criteria | 21 (6 security) |
| Contracts | API-PRG-03 |
| Items decided later (TBD) | TBD-CUS03-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-003-01 | AC-CUS-06-10 | Given a tip whose picture was made by AI, when it is shown, then the picture carries the label 'AI-generated picture'. | TC-CUS03-003-J01 | TC-CUS03-003-P01 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-02 | AC-CUS-06-11 | Given a tip whose picture was not made by AI, when it is shown, then no 'AI-generated picture' label is shown. | TC-CUS03-003-J02 | TC-CUS03-003-P02 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-03 | AC-CUS-06-12 | Given every picture, when it is shown, then it has alternative text from the content version. | TC-CUS03-003-J03 | TC-CUS03-003-P03 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-04 | AC-CUS-06-16 | Given a tip has text, when the customer has the tenant's inspection guide messages, then the tips shown are those of the tenant's own inspection guide and safety messages (for the first tenant: brakes, tyres, lamps and horn, mirrors, chain). | TC-CUS03-003-J04 | TC-CUS03-003-P04 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-05 | AC-CUS-06-18 | Given a tip that has no Hindi text, when the customer's language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked. {blue}{/blue} | TC-CUS03-003-J05 | TC-CUS03-003-P05 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-06 | AC-CUS-06-21 | Given a tip has a clip that is not available, when the tip opens, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-003-J06 | TC-CUS03-003-P06 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-07 | AC-CUS-07-09 | Given the tips of this lesson, when they are shown in the MVP, then they are text and pictures only. | TC-CUS03-003-J07 | TC-CUS03-003-P07 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-08 | AC-CUS-03-X-01 | Given a tenant's programme, when the content owner loads the Awareness tips, then every tip has a picture, a heading and short text in each language the tenant has switched on, and videos are not part of the MVP. | TC-CUS03-003-J08 | TC-CUS03-003-P08 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-09 | AC-CUS-03-X-03 | Content rule (helmet tips): Given the tenant's Awareness stage, when the helmet module is loaded, then it offers myth-or-fact items, a fit and strap check guide, and a spot-the-ISI-mark item, each as text and pictures. | TC-CUS03-003-J09 | TC-CUS03-003-P09 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| {blue}AC-US-CUS03-003-10{/blue} | AC-CUS-03-X-04 | {blue}Content rule (helmet tips): Given a myth-or-fact or ISI-mark item, when the customer chooses, then the item gives instant feedback and a short explanation. {blue}{/blue} | TC-CUS03-003-J10 | TC-CUS03-003-P10 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| {blue}AC-US-CUS03-003-11{/blue} | AC-CUS-03-X-05 | {blue}Content rule (helmet tips): Given the customer has seen or answered every helmet item, when the last is done, then the module is marked complete. {blue}{/blue} | TC-CUS03-003-J11 | TC-CUS03-003-P11 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-12 | AC-CUS-03-X-07 | Content rule (family story): Given the family story module, when the customer reads it, then each scene shows a picture and text and two or three choice buttons, and each choice leads to a result text. | TC-CUS03-003-J12 | TC-CUS03-003-P12 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-13 | AC-CUS-03-X-08 | Content rule (family story): Given the customer makes a choice in the family story, when it is saved, then only the module progress is kept; no information about any child or any choice is collected or kept. | TC-CUS03-003-J13 | TC-CUS03-003-P13 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-14 | AC-CUS-03-X-09 | Content rule (family story): Given the tenant supplies a child-helmet offer, when the story ends, then the offer is shown as a reward link; when the tenant supplies none, then no link is shown. | TC-CUS03-003-J14 | TC-CUS03-003-P14 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-15 | AC-CUS-03-X-10 | Content rule (family story): Given the MVP, when the family story is shown, then it is text and pictures inside the Education stage; other formats are a later feature. | TC-CUS03-003-J15 | TC-CUS03-003-P15 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-16 | AC-SEC-CUS-06-01 | Given a customer who has not unlocked this stage, when they request the lesson by its identifier (API-PRG-03), then the server refuses it and returns no tip content. | TC-CUS03-003-S01 (security) | - | ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-17 | AC-SEC-CUS-06-02 | Given a lesson identifier that belongs to another tenant, when a signed-in customer requests it, then the server returns not found and the content is not returned. | TC-CUS03-003-S02 (security) | - | ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-18 | AC-SEC-CUS-06-07 | Given a picture or clip address, when it is used after its time limit, then the file is not served; and when a stored file's checksum has changed, then the file is refused. | TC-CUS03-003-S03 (security) | - | ST-CUS03-003-BE-07 |
| AC-US-CUS03-003-19 | AC-SEC-CUS-07-05 | Given a locked stage, when the Education lesson is requested directly, then it is refused. | TC-CUS03-003-S04 (security) | - | ST-CUS03-003-BE-05 |
| AC-US-CUS03-003-20 | AC-SEC-CUS-03-X-04 | Given a customer's progress and a vehicle model, when the tenant retention rule is set (Q-009), then no new personal data field is added by this epic: only the stage and lesson state, the vehicle model and the language are kept. | TC-CUS03-003-S05 (security) | - | ST-CUS03-003-BE-06 |
| AC-US-CUS03-003-21 | AC-SEC-CUS-03-X-05 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-003-S06 (security) | - | ST-CUS03-003-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-03 | TC-CUS03-003-C03 | ST-CUS03-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CUS03-003-BE-07 |
| FileStore | ST-PLT01-004-BE-04 | ST-CUS03-003-BE-07 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS03-003-BE-05 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS03-003-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS03-003-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS03-003-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS03-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-003-BE-01, ST-CUS03-003-BE-02, ST-CUS03-003-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS03-003-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ContentProgrammeSource | ST-CUS03-001-BE-10 | ST-CUS03-003-BE-16 |
| StageUnlockPolicy | ST-CUS03-002-BE-02 | ST-CUS03-003-BE-05 |
| TipStateRepository | ST-CUS03-004-BE-04 | ST-CUS03-003-BE-05 |
| VehicleModelCatalogue | ST-CUS03-005-BE-05 | ST-CUS03-003-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS03-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-003-BE-13 | supporting unit test | LessonNotFoundException: (404 standard error) |
| 2 | ST-CUS03-003-BE-14 | supporting unit test | FileChecksumException: (file refused) |
| 3 | ST-CUS03-003-BE-15 | supporting unit test | LessonLockedException: (403 standard error) |
| 4 | ST-CUS03-003-BE-09 | supporting unit test | PublishedLessonSourcePort: readPublished |
| 5 | ST-CUS03-003-BE-11 | supporting unit test | MediaAddressPort: signedAddress |
| 6 | ST-CUS03-003-BE-10 | supporting unit test | InMemoryLessonSource: readPublished, seed |
| 7 | ST-CUS03-003-BE-12 | supporting unit test | FakeMediaAddress: signedAddress |
| 8 | ST-CUS03-003-BE-05 | TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06 | LessonOpenService: open |
| 9 | ST-CUS03-003-BE-06 | TC-CUS03-003-S05 | LessonContentReader: readForLanguage |
| 10 | ST-CUS03-003-BE-07 | TC-CUS03-003-S03 | LessonMediaAddressResolver: resolve |
| 11 | ST-CUS03-003-BE-08 | supporting unit test | TipLanguagePicker: pick |
| 12 | ST-CUS03-003-BE-16 | supporting unit test | ContentLessonReader: find |
| 13 | ST-CUS03-003-BE-02 | supporting unit test | LessonQueryDto: (dto: lessonId, language, modelId) |
| 14 | ST-CUS03-003-BE-03 | supporting unit test | LessonResponseDto: (dto: lesson, tips, pictures, tip states) |
| 15 | ST-CUS03-003-BE-04 | supporting unit test | LessonTransformer: toResponse |
| 16 | ST-CUS03-003-BE-01 | TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15, TC-CUS03-003-C03 | LessonController: getLesson |
| 17 | ST-CUS03-003-IN-01 | supporting unit test | LessonOpenApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-003-BE-01 LessonController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/programme/lesson.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/lesson.controller.spec.ts`. |
| Classes and methods | LessonController: getLesson |
| What to do | `getLesson`:<br>1. Guards run first (RouteGuard, SessionGuard); StrictValidationPipe checks lessonId, language (en or hi) and modelId against the DTO (422 naming the field).<br>2. One call to LessonOpenService.open.<br>3. Answer through LessonTransformer.<br>4. NoStoreInterceptor is set because the answer holds tip states.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | LessonOpenService.open (ST-CUS03-003-BE-05); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); LessonTransformer (ST-CUS03-003-BE-04); LessonQueryDto (ST-CUS03-003-BE-02); LessonResponseDto (ST-CUS03-003-BE-03) |
| Test first | Cases TC-CUS03-003-C03, TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/lesson.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-003-C03, TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-02 LessonQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/lesson-query.dto.spec.ts`. |
| Classes and methods | LessonQueryDto: (dto: lessonId, language, modelId) |
| What to do | 1. LLD says: (dto: lessonId, language, modelId)<br>2. The fields of API-PRG-03 (name, type, required, rule):<br>3. field lessonId (path) : string : required yes : A lesson of the customer's tenant<br>4. field language (query) : en / hi : required no : Default is the customer's saved language<br>5. field modelId (query) : string : required no : Suggested (contract gap, TBD-CUS03-03): the vehicle model chosen for the Education lesson; must be in the tenant's list<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-03 LessonResponseDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/programme/lesson-response.dto.spec.ts`. |
| Classes and methods | LessonResponseDto: (dto: lesson, tips, pictures, tip states) |
| What to do | 1. LLD says: (dto: lesson, tips, pictures, tip states)<br>2. The fields of API-PRG-03 (name, type, required, rule):<br>3. field lessonId (path) : string : required yes : A lesson of the customer's tenant<br>4. field language (query) : en / hi : required no : Default is the customer's saved language<br>5. field modelId (query) : string : required no : Suggested (contract gap, TBD-CUS03-03): the vehicle model chosen for the Education lesson; must be in the tenant's list<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-04 LessonTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/lesson.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/lesson.transformer.spec.ts`. |
| Classes and methods | LessonTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{lessonId, stageId, name, tipCount, tips:[{index, heading, text, pictureAddress, pictureAlt, aiGenerated, clipAddress, usedLanguage, state}], vehicle:{modelId, points:[{id, x, y, note}], general}}} (suggested shape); picture and clip addresses are signed and time-limited; a missing clip answers with text for reading aloud<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/lesson.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-05 LessonOpenService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/services/lesson-open.service.ts` (new). Test file: `backend/apps/customer-api/src/services/lesson-open.service.spec.ts`. |
| Classes and methods | LessonOpenService: open |
| What to do | **Call TenantContext, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call MaskedLogger, LogMasker** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**New control A01, built here:** A lesson of a stage that is not unlocked is refused with no tip content.<br>**New control A01, built here:** A locked Education lesson is refused when requested directly.<br>`open`:<br>1. Take the tenant from TenantContext; find the lesson inside the tenant only: another tenant's lesson id answers LessonNotFoundException (404) and returns no content.<br>2. Find the stage of the lesson and call StageUnlockPolicy.assertOpen; a locked stage raises LessonLockedException (403) before any tip is read.<br>3. Read the published lesson and tips through LessonContentReader.readForLanguage.<br>4. When modelId is given, VehicleModelCatalogue.resolve checks it (slice 5).<br>5. Add the tip states from TipStateRepository.listByLesson.<br>6. Return.<br>7. Log nothing personal and no child or reaction-time data: a log line goes through MaskedLogger. |
| Depends on | StageUnlockPolicy.assertOpen (ST-CUS03-002-BE-02); LessonContentReader.readForLanguage (ST-CUS03-003-BE-06); VehicleModelCatalogue.resolve (ST-CUS03-005-BE-05); TipStateRepository.listByLesson (ST-CUS03-004-BE-04); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); LessonNotFoundException (ST-CUS03-003-BE-13); LessonLockedException (ST-CUS03-003-BE-15) |
| Test first | Cases TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/services/lesson-open.service.ts` |
| OWASP | A01, A02 · AC-SEC-CUS-03-X-05; AC-SEC-CUS-06-01; AC-SEC-CUS-06-02; AC-SEC-CUS-07-05 · A lesson of a stage that is not unlocked is refused with no tip content; A lesson id of another tenant answers not found; A locked Education lesson is refused when requested directly; No child data and no reaction time in any log |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06). The security test TC-CUS03-003-S01 of AC-SEC-CUS-06-01 passes, and `@owasp A01 AC-SEC-CUS-06-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-003-S02 of AC-SEC-CUS-06-02 passes, and `@owasp A01 AC-SEC-CUS-06-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-003-S04 of AC-SEC-CUS-07-05 passes, and `@owasp A01 AC-SEC-CUS-07-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-003-S06 of AC-SEC-CUS-03-X-05 passes, and `@owasp A02 AC-SEC-CUS-03-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-06 LessonContentReader

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/lesson-content-reader.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-content-reader.service.spec.ts`. |
| Classes and methods | LessonContentReader: readForLanguage |
| What to do | **Call SensitiveFieldList, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`readForLanguage`:<br>1. Read the published version through PublishedLessonSourcePort (by tenant).<br>2. TipLanguagePicker.pick chooses the text per tip in the language, falling back to the default language.<br>3. LessonMediaAddressResolver.resolve adds signed addresses for pictures and clips.<br>4. Keep the AI-generated flag and the alternative text of each picture.<br>5. Add no new personal field; only stage, lesson state, vehicle model and language are kept by this epic. |
| Depends on | PublishedLessonSourcePort.readPublished (ST-CUS03-003-BE-09); TipLanguagePicker.pick (ST-CUS03-003-BE-08); LessonMediaAddressResolver.resolve (ST-CUS03-003-BE-07) |
| Test first | Cases TC-CUS03-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-content-reader.service.ts` |
| OWASP | A02 · AC-SEC-CUS-03-X-04 · No new personal data field is added; only stage, lesson state, model and language are kept |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-003-S05). The security test TC-CUS03-003-S05 of AC-SEC-CUS-03-X-04 passes, and `@owasp A02 AC-SEC-CUS-03-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-07 LessonMediaAddressResolver

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/lesson-media-address.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-media-address.service.spec.ts`. |
| Classes and methods | LessonMediaAddressResolver: resolve |
| What to do | **Call ChecksumGuard, FileStore** (LLD-EPIC-PLT-01) for control A08; do not rebuild it.<br>`resolve`:<br>1. For each picture or clip ask MediaAddressPort.signedAddress for an address with a short life.<br>2. Before signing, ChecksumGuard.verify compares the stored checksum with the file; a changed file raises FileChecksumException and the file is refused.<br>3. An address used after its time limit is not served by the file service of EPIC-PLT-01 (FileStore.get). |
| Depends on | MediaAddressPort.signedAddress (ST-CUS03-003-BE-11); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileChecksumException (ST-CUS03-003-BE-14) |
| Test first | Cases TC-CUS03-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-media-address.service.ts` |
| OWASP | A08 · AC-SEC-CUS-06-07 · A used-up address is not served; a changed file is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-003-S03). The security test TC-CUS03-003-S03 of AC-SEC-CUS-06-07 passes, and `@owasp A08 AC-SEC-CUS-06-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-08 TipLanguagePicker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/tip-language-picker.service.ts` (new). Test file: `backend/libs/content/src/services/tip-language-picker.service.spec.ts`. |
| Classes and methods | TipLanguagePicker: pick |
| What to do | `pick`:<br>1. Take the tip texts by language and the customer language.<br>2. Return the text in that language; when it is missing fall back to the tenant default language.<br>3. Never return an empty text when any language has one. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/tip-language-picker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-09 PublishedLessonSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/lesson-source.port.ts` (new). Test file: `backend/libs/content/src/ports/lesson-source.port.spec.ts`. |
| Classes and methods | PublishedLessonSourcePort: readPublished |
| What to do | Contract of readPublished: input, answer and refusals as in the register of LLD section 3 (Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use InMemoryLessonSource.). |
| Depends on | InMemoryLessonSource (ST-CUS03-003-BE-10) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-10 InMemoryLessonSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/lesson-source.fakes.ts` (new). Test file: `backend/libs/content/src/ports/lesson-source.fakes.spec.ts`. |
| Classes and methods | InMemoryLessonSource: readPublished, seed |
| What to do | `readPublished`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-11 MediaAddressPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/media-address.port.ts` (new). Test file: `backend/libs/content/src/ports/media-address.port.spec.ts`. |
| Classes and methods | MediaAddressPort: signedAddress |
| What to do | Contract of signedAddress: input, answer and refusals as in the register of LLD section 3 (Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video address; tests use FakeMediaAddress.). |
| Depends on | FakeMediaAddress (ST-CUS03-003-BE-12) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-12 FakeMediaAddress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/media-address.fakes.ts` (new). Test file: `backend/libs/content/src/ports/media-address.fakes.spec.ts`. |
| Classes and methods | FakeMediaAddress: signedAddress |
| What to do | `signedAddress`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-13 LessonNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/lesson-not-found.exception.ts` (new). Test file: `backend/libs/content/src/errors/lesson-not-found.exception.spec.ts`. |
| Classes and methods | LessonNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/lesson-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-14 FileChecksumException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/file-checksum.exception.ts` (new). Test file: `backend/libs/content/src/errors/file-checksum.exception.spec.ts`. |
| Classes and methods | FileChecksumException: (file refused) |
| What to do | 1. LLD says: (file refused)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/file-checksum.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-15 LessonLockedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/lesson-locked.exception.ts` (new). Test file: `backend/libs/learning/src/errors/lesson-locked.exception.spec.ts`. |
| Classes and methods | LessonLockedException: (403 standard error) |
| What to do | 1. LLD says: (403 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/lesson-locked.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-BE-16 ContentLessonReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/services/content-lesson-reader.service.ts` (new). Test file: `backend/libs/learning/src/services/content-lesson-reader.service.spec.ts`. |
| Classes and methods | ContentLessonReader: find |
| What to do | `find`:<br>1. Read the published lesson through ContentProgrammeSource by tenant and lesson id.<br>2. Return the lesson and its stage; a lesson of another tenant or not published returns none. |
| Depends on | ContentProgrammeSource (ST-CUS03-001-BE-10) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-lesson-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-003-IN-01 LessonOpenApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/lesson-open.api.spec.ts` (new). Test file: `backend/tests/api/lesson-open.api.spec.spec.ts`. |
| Classes and methods | LessonOpenApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-03 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/lesson-open.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-003-BE-01 | AC-US-CUS03-003-01, AC-US-CUS03-003-02, AC-US-CUS03-003-03, AC-US-CUS03-003-04, AC-US-CUS03-003-05, AC-US-CUS03-003-06, AC-US-CUS03-003-07, AC-US-CUS03-003-08, AC-US-CUS03-003-09, {blue}AC-US-CUS03-003-10, {blue}AC-US-CUS03-003-11, AC-US-CUS03-003-12, AC-US-CUS03-003-13, AC-US-CUS03-003-14, AC-US-CUS03-003-15 | TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15, TC-CUS03-003-C03 | `backend/apps/customer-api/src/controllers/programme/lesson.controller.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-02 | - | - | `backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-03 | - | - | `backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-04 | - | - | `backend/apps/customer-api/src/transformer/lesson.transformer.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-05 | AC-US-CUS03-003-01, AC-US-CUS03-003-02, AC-US-CUS03-003-03, AC-US-CUS03-003-04, AC-US-CUS03-003-05, AC-US-CUS03-003-06, AC-US-CUS03-003-07, AC-US-CUS03-003-08, AC-US-CUS03-003-09, {blue}AC-US-CUS03-003-10, {blue}AC-US-CUS03-003-11, AC-US-CUS03-003-12, AC-US-CUS03-003-13, AC-US-CUS03-003-14, AC-US-CUS03-003-15, AC-US-CUS03-003-16, AC-US-CUS03-003-17, AC-US-CUS03-003-19, AC-US-CUS03-003-21 | TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06 | `backend/apps/customer-api/src/services/lesson-open.service.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-06 | AC-US-CUS03-003-20 | TC-CUS03-003-S05 | `backend/libs/content/src/services/lesson-content-reader.service.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-07 | AC-US-CUS03-003-18 | TC-CUS03-003-S03 | `backend/libs/content/src/services/lesson-media-address.service.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-08 | - | - | `backend/libs/content/src/services/tip-language-picker.service.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-09 | - | - | `backend/libs/content/src/ports/lesson-source.port.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-10 | - | - | `backend/libs/content/src/ports/lesson-source.fakes.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-11 | - | - | `backend/libs/content/src/ports/media-address.port.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-12 | - | - | `backend/libs/content/src/ports/media-address.fakes.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-13 | - | - | `backend/libs/content/src/errors/lesson-not-found.exception.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-14 | - | - | `backend/libs/content/src/errors/file-checksum.exception.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-15 | - | - | `backend/libs/learning/src/errors/lesson-locked.exception.ts` | section 6, slice 3 |
| ST-CUS03-003-BE-16 | - | - | `backend/libs/learning/src/services/content-lesson-reader.service.ts` | section 6, slice 3 |
| ST-CUS03-003-IN-01 | - | - | `backend/tests/api/lesson-open.api.spec.ts` | section 6, slice 3 |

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
| P-4 | LessonContentReader sits in libs/content but the unlock check sits in libs/learning; LessonOpenService in customer-api joins them | {blue}Accept (layer rule B3, content must not import learning){/blue} | open |
| P-10 | ProgressSaveService.save of EPIC-CUS-02 must call LessonProgressService.applyStep before StageStatePort.refresh, and LessonReaderPort.find is implemented here by ContentLessonReader | {blue}Ask the CUS-02 owner to add the call; the tip rules are written once, here{/blue} | open |
| TBD-CUS03-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
