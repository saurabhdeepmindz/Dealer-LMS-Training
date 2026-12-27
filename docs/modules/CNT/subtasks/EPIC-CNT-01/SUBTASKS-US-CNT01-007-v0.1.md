# Sub-tasks · US-CNT01-007 Platform applies the shared rules of the content library (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-007 Platform applies the shared rules of the content library (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 11 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-007-01 | AC-CNT01-X-01 | Given content of any kind (lessons, videos, story cards, scenarios, questions, approved answers), when it is stored, then it carries the tenant id, and every read and write is limited to the tenant of the signed-in staff member; Deepmindz supplies no content to a tenant. | TC-CNT01-007-J01 | TC-CNT01-007-P01 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-02 | AC-CNT01-X-04 | Given the Content Owner adds, edits, archives or versions a question (API-CNT-13 to API-CNT-17, owned by US-CNT02-002 and US-CNT02-003), when it is stored, then it has a language and the old versions are kept. | TC-CNT01-007-J02 | TC-CNT01-007-P02 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-03 | AC-CNT01-X-05 | Given a spreadsheet with questions (API-CNT-30 to API-CNT-32, owned by US-CNT02-004 and US-CNT02-005), when it is checked and loaded, then missing numbers, answers other than 1 to 3, missing pictures and repeated questions are reported before anything is saved and loaded questions start as Draft. | TC-CNT01-007-J03 | TC-CNT01-007-P03 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-04 | AC-CNT01-X-06 | Given a question is stored (US-CNT02-002), then it has a language, an optional picture, a vehicle type from the list, an optional topic and an optional reason; the tenant confirms the types and topics. | TC-CNT01-007-J04 | TC-CNT01-007-P04 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-05 | AC-CNT01-X-07 | Given a question loaded with a number from the customer's file (US-CNT02-005), when it is stored, then that number is kept and can be found, so that a later correction is matched to the same question. | TC-CNT01-007-J05 | TC-CNT01-007-P05 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-06 | AC-CNT01-X-08 | Given the question list request (API-CNT-12, owned by US-CNT02-001), when filters by several vehicle types, topic, picture, status and missing numbers are combined, then only questions that meet all of them are returned. | TC-CNT01-007-J06 | TC-CNT01-007-P06 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-07 | AC-CNT01-X-09 | Given a number missing from a customer's file (US-CNT02-005), when the file is loaded, then it is kept as a Missing question row that filters can skip and the quiz never draws. | TC-CNT01-007-J07 | TC-CNT01-007-P07 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-08 | AC-CNT01-X-10 | Given answer videos or documents sent one by one or many at a time (API-CNT-26, API-FIL-01, API-FIL-02; owned by US-CNT04-002 and US-CNT01-005), when each file is checked for type, size, language and name, then nothing is saved for a refused file, the report lists the files accepted and refused with the reason and no fixed limit on the number of files applies. | TC-CNT01-007-J08 | TC-CNT01-007-P08 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-09 | AC-CNT01-X-11 | Given a video is registered or changed (API-CNT-26, API-CNT-27; owned by US-CNT04-002 and US-CNT04-003), then it has a language, a category, a length and a status and is linked to an approved answer or to a lesson. | TC-CNT01-007-J09 | TC-CNT01-007-P09 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-10 | AC-CNT01-X-12 | Given a video with no linked approved answer (US-CNT04-007), when the avatar asks for a video for a question, then this video is never given to it. | TC-CNT01-007-J10 | TC-CNT01-007-P10 | ST-CNT01-007-BE-01 |
| AC-US-CNT01-007-11 | AC-SEC-CNT01-X-01 | Given a tenant that is suspended or offboarded, when its staff call a content operation, then the call is refused with the standard error. | TC-CNT01-007-S01 (security) | - | ST-CNT01-007-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| TenancyProbe | ST-PLT01-001-BE-18 | ST-CNT01-007-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-007-BE-01, ST-CNT01-007-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| LessonRepository | ST-CNT01-002-BE-04 | ST-CNT01-007-BE-05 |
| ContentVersionService | ST-CNT01-003-BE-04 | ST-CNT01-007-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-007-BE-01 | TC-CNT01-007-J01, TC-CNT01-007-P01, TC-CNT01-007-J02, TC-CNT01-007-P02, TC-CNT01-007-J03, TC-CNT01-007-P03, TC-CNT01-007-J04, TC-CNT01-007-P04, TC-CNT01-007-J05, TC-CNT01-007-P05, TC-CNT01-007-J06, TC-CNT01-007-P06, TC-CNT01-007-J07, TC-CNT01-007-P07, TC-CNT01-007-J08, TC-CNT01-007-P08, TC-CNT01-007-J09, TC-CNT01-007-P09, TC-CNT01-007-J10, TC-CNT01-007-P10 | ContentLibraryRules: assertItemRules |
| 2 | ST-CNT01-007-BE-02 | supporting unit test | ContentLanguage: (enum: en, hi) |
| 3 | ST-CNT01-007-BE-03 | supporting unit test | LanguageCountSource: (interface: kind, countMissing) |
| 4 | ST-CNT01-007-BE-04 | supporting unit test | PublishedContentCounter: register, missingByLanguage |
| 5 | ST-CNT01-007-BE-05 | supporting unit test | LessonLanguageCountSource: countMissing |
| 6 | ST-CNT01-007-BE-06 | TC-CNT01-007-S01 | ContentCrossCheck: forEachOwnerOperation, assertRules |
| 7 | ST-CNT01-007-BE-07 | supporting unit test | ContentTenancyProbe: register, crossTenantRead |

## 5. The sub-tasks

### ST-CNT01-007-BE-01 ContentLibraryRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/content-library.policy.ts` (new). Test file: `backend/libs/content/src/policies/content-library.policy.spec.ts`. |
| Classes and methods | ContentLibraryRules: assertItemRules |
| What to do | `assertItemRules`: A content item must carry the tenant (taken from TenantContext), a ContentLanguage tag and a version; a version is never updated or removed.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentVersionService.nextNumber (ST-CNT01-003-BE-04); ContentLanguage (ST-CNT01-007-BE-02) |
| Test first | Cases TC-CNT01-007-J01, TC-CNT01-007-J02, TC-CNT01-007-J03, TC-CNT01-007-J04, TC-CNT01-007-J05, TC-CNT01-007-J06, TC-CNT01-007-J07, TC-CNT01-007-J08, TC-CNT01-007-J09, TC-CNT01-007-J10, TC-CNT01-007-P01, TC-CNT01-007-P02, TC-CNT01-007-P03, TC-CNT01-007-P04, TC-CNT01-007-P05, TC-CNT01-007-P06, TC-CNT01-007-P07, TC-CNT01-007-P08, TC-CNT01-007-P09, TC-CNT01-007-P10. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/content-library.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-007-J01, TC-CNT01-007-J02, TC-CNT01-007-J03, TC-CNT01-007-J04, TC-CNT01-007-J05, TC-CNT01-007-J06, TC-CNT01-007-J07, TC-CNT01-007-J08, TC-CNT01-007-J09, TC-CNT01-007-J10, TC-CNT01-007-P01, TC-CNT01-007-P02, TC-CNT01-007-P03, TC-CNT01-007-P04, TC-CNT01-007-P05, TC-CNT01-007-P06, TC-CNT01-007-P07, TC-CNT01-007-P08, TC-CNT01-007-P09, TC-CNT01-007-P10). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-02 ContentLanguage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/enums/content-language.enum.ts` (new). Test file: `backend/libs/content/src/enums/content-language.enum.spec.ts`. |
| Classes and methods | ContentLanguage: (enum: en, hi) |
| What to do | 1. LLD says: (enum: en, hi)<br>2. Per the LLD slice 7: (enum: en, hi) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/enums/content-language.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-03 LanguageCountSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/interfaces/language-count-source.interface.ts` (new). Test file: `backend/libs/content/src/interfaces/language-count-source.interface.spec.ts`. |
| Classes and methods | LanguageCountSource: (interface: kind, countMissing) |
| What to do | 1. LLD says: (interface: kind, countMissing)<br>2. Per the LLD slice 7: (interface: kind, countMissing) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/interfaces/language-count-source.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-04 PublishedContentCounter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/published-content-counter.service.ts` (new). Test file: `backend/libs/content/src/services/published-content-counter.service.spec.ts`. |
| Classes and methods | PublishedContentCounter: register, missingByLanguage |
| What to do | `register`: Keep the LanguageCountSource in a list by its kind; a second source of the same kind replaces the first.<br>`missingByLanguage`: For each registered LanguageCountSource count the items that are published in one language and have no text in the other; return counts per kind and language. Tenant from TenantContext, never from a parameter. |
| Depends on | LanguageCountSource.countMissing (ST-CNT01-007-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/published-content-counter.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-05 LessonLanguageCountSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/lesson-language-count.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-language-count.service.spec.ts`. |
| Classes and methods | LessonLanguageCountSource: countMissing |
| What to do | `countMissing`: LessonRepository.countMissingHindi(tenant): published lessons whose published version has no Hindi title or text. |
| Depends on | LessonRepository.countMissingHindi (ST-CNT01-002-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-language-count.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-06 ContentCrossCheck

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/content-cross-check.spec.ts` (new). Test file: `backend/tests/api/content-cross-check.spec.spec.ts`. |
| Classes and methods | ContentCrossCheck: forEachOwnerOperation, assertRules |
| What to do | `forEachOwnerOperation`:<br>1. For each operation registered by CNT-01 to CNT-04: call as a suspended tenant (expect the standard refusal), call with another tenant's id (expect nothing), save twice (expect a new version).<br>2. Report each scenario with the owner story; the bulk video check is listed as not testable (TBD-CNT01-04).<br>`assertRules`: Compare the answer with the expected refusal or new version and fail the test with the operation name when it differs. |
| Depends on | TenantOpenGuard.canActivate (owner epic or framework; use the stand-in port until it exists); ContentTenancyProbe.crossTenantRead (ST-CNT01-007-BE-07) |
| Test first | Cases TC-CNT01-007-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/tests/api/content-cross-check.spec.ts` |
| OWASP | A01 · AC-SEC-CNT01-X-01 · A suspended or offboarded tenant's staff are refused on every content operation; proved by the cross-check |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-007-S01). The security test TC-CNT01-007-S01 of AC-SEC-CNT01-X-01 passes, and `@owasp A01 AC-SEC-CNT01-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-007-BE-07 ContentTenancyProbe

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/content-tenancy.probe.ts` (new). Test file: `backend/tests/tenancy/content-tenancy.probe.spec.ts`. |
| Classes and methods | ContentTenancyProbe: register, crossTenantRead |
| What to do | `register`: Add the resource (lesson, question, answer, video) once; crossTenantRead then runs TenancyProbe for it.<br>`crossTenantRead`: Run TenancyProbe.crossTenantRead and crossTenantWrite for each registered content resource: a caller of tenant A never reads or writes tenant B. |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CNT01-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/tests/tenancy/content-tenancy.probe.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-007-BE-01 | AC-US-CNT01-007-01, AC-US-CNT01-007-02, AC-US-CNT01-007-03, AC-US-CNT01-007-04, AC-US-CNT01-007-05, AC-US-CNT01-007-06, AC-US-CNT01-007-07, AC-US-CNT01-007-08, AC-US-CNT01-007-09, AC-US-CNT01-007-10 | TC-CNT01-007-J01, TC-CNT01-007-P01, TC-CNT01-007-J02, TC-CNT01-007-P02, TC-CNT01-007-J03, TC-CNT01-007-P03, TC-CNT01-007-J04, TC-CNT01-007-P04, TC-CNT01-007-J05, TC-CNT01-007-P05, TC-CNT01-007-J06, TC-CNT01-007-P06, TC-CNT01-007-J07, TC-CNT01-007-P07, TC-CNT01-007-J08, TC-CNT01-007-P08, TC-CNT01-007-J09, TC-CNT01-007-P09, TC-CNT01-007-J10, TC-CNT01-007-P10 | `backend/libs/content/src/policies/content-library.policy.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-02 | - | - | `backend/libs/content/src/enums/content-language.enum.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-03 | - | - | `backend/libs/content/src/interfaces/language-count-source.interface.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-04 | - | - | `backend/libs/content/src/services/published-content-counter.service.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-05 | - | - | `backend/libs/content/src/services/lesson-language-count.service.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-06 | AC-US-CNT01-007-11 | TC-CNT01-007-S01 | `backend/tests/api/content-cross-check.spec.ts` | section 6, slice 7 |
| ST-CNT01-007-BE-07 | - | - | `backend/tests/tenancy/content-tenancy.probe.ts` | section 6, slice 7 |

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
| P-7 | Ports defined in libs/learning, libs/assessment and libs/reports are said to be implemented 'by the content library'; rule B3 forbids content importing those libraries | {blue}Content gives read services (StageReader.listForTenant, LessonVersionStore.titlesFor, PublishedContentCounter.missingByLanguage); the adapter that implements each port sits in the library that defines it{/blue} | open |
| TBD-CNT01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
