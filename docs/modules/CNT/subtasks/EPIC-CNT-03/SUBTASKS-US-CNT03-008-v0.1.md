# Sub-tasks · US-CNT03-008 Platform loads the answers and vehicle data of a tenant from the template (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-008 Platform loads the answers and vehicle data of a tenant from the template (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT03-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-008-01 | AC-CNT03-X-01 | Given FR-046.4, when a tenant is set up, then all approved answers and vehicle data are per tenant, come from the customer or its agency through the loading template (API-CNT-33 (US-CNT02-004) for the question bank; the answer template is to be agreed, P-7) and the platform provider loads only sample content for the MVP. | TC-CNT03-008-J01 | TC-CNT03-008-P01 | ST-CNT03-008-BE-01 |
| AC-US-CNT03-008-02 | AC-CNT03-X-03 | Given a tenant in phase 1, when the vehicle models are loaded, then six models supplied by the tenant are kept; further models can be added later. | TC-CNT03-008-J02 | TC-CNT03-008-P02 | ST-CNT03-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-008-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedAnswerService | ST-CNT03-002-BE-01 | ST-CNT03-008-BE-01 |
| VehicleModelService | ST-CNT03-007-BE-05 | ST-CNT03-008-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT03-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-008-BE-01 | TC-CNT03-008-J01, TC-CNT03-008-P01, TC-CNT03-008-J02, TC-CNT03-008-P02 | AnswerTemplatePartLoader: part, load |
| 2 | ST-CNT03-008-BE-02 | supporting unit test | VehicleModelPartLoader: part, load |
| 3 | ST-CNT03-008-BE-03 | supporting unit test | AnswerLanguageCountSource: countMissing |

## 5. The sub-tasks

### ST-CNT03-008-BE-01 AnswerTemplatePartLoader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/answer-template-part-loader.service.ts` (new). Test file: `backend/libs/content/src/services/answer-template-part-loader.service.spec.ts`. |
| Classes and methods | AnswerTemplatePartLoader: part, load |
| What to do | `part`: Return the part name for the template loader of EPIC-CNT-01 (TBD-CNT03-03: template columns).<br>`load`: Implements TemplatePartLoader of CNT-01: validate each answer row, then write the answers as Draft with the sample mark and version 1 inside the caller's transaction (TBD-CNT03-03: template columns).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ApprovedAnswerService.create (ST-CNT03-002-BE-01); ContentTemplateChecker.check (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT03-008-J01, TC-CNT03-008-J02, TC-CNT03-008-P01, TC-CNT03-008-P02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/answer-template-part-loader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-008-J01, TC-CNT03-008-J02, TC-CNT03-008-P01, TC-CNT03-008-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-008-BE-02 VehicleModelPartLoader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/vehicle-model-part-loader.service.ts` (new). Test file: `backend/libs/content/src/services/vehicle-model-part-loader.service.spec.ts`. |
| Classes and methods | VehicleModelPartLoader: part, load |
| What to do | `part`: Return the part name for the template loader of EPIC-CNT-01.<br>`load`: Write the six vehicle models and their hotspots as Draft with the sample mark; a picture file of the template is stored through the file operations of CNT-01 first. TBD-CNT03-04: the customer's own vehicle ID file is not loaded. |
| Depends on | VehicleModelService.create (ST-CNT03-007-BE-05); StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT03-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/vehicle-model-part-loader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-008-BE-03 AnswerLanguageCountSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/answer-language-count.service.ts` (new). Test file: `backend/libs/content/src/services/answer-language-count.service.spec.ts`. |
| Classes and methods | AnswerLanguageCountSource: countMissing |
| What to do | `countMissing`: Count the approved or draft answers of the tenant whose English or Hindi text is empty; tenant from TenantContext.requireTenant. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT03-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/answer-language-count.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-008-BE-01 | AC-US-CNT03-008-01, AC-US-CNT03-008-02 | TC-CNT03-008-J01, TC-CNT03-008-P01, TC-CNT03-008-J02, TC-CNT03-008-P02 | `backend/libs/content/src/services/answer-template-part-loader.service.ts` | section 6, slice 8 |
| ST-CNT03-008-BE-02 | - | - | `backend/libs/content/src/services/vehicle-model-part-loader.service.ts` | section 6, slice 8 |
| ST-CNT03-008-BE-03 | - | - | `backend/libs/content/src/services/answer-language-count.service.ts` | section 6, slice 8 |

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
| TBD-CNT03-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
