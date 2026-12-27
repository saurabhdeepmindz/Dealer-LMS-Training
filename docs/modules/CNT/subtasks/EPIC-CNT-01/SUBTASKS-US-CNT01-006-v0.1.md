# Sub-tasks · US-CNT01-006 Platform loads the starting content of a tenant from the template (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-006 Platform loads the starting content of a tenant from the template (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 3 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-006-01 | AC-CNT01-X-02 | Given a tenant that is set up before the release after 10 January, when the starting content is loaded from the Deepmindz template, then the stages, lessons, questions and approved answers appear in that tenant's library only, as Draft, and the load is all-or-nothing. | TC-CNT01-006-J01 | TC-CNT01-006-P01 | ST-CNT01-006-BE-01 |
| AC-US-CNT01-006-02 | AC-CNT01-X-03 | Given the first tenant at the MVP, when its content is loaded, then the tenant's 431-question bank and sample lessons are present, and all other content is marked as sample until the tenant sends its own (details of the question load are in EPIC-CNT-02). | TC-CNT01-006-J02 | TC-CNT01-006-P02 | ST-CNT01-006-BE-01 |
| AC-US-CNT01-006-03 | AC-SEC-CNT01-X-02 | Given the starting-content load, when a row or file is wrong, then the whole load is undone and nothing half-loaded stays. | TC-CNT01-006-S01 (security) | - | ST-CNT01-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT01-006-BE-01 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-CNT01-006-BE-01, ST-CNT01-006-BE-06 |
| StartupCheck | ST-PLT01-014-BE-04 | ST-CNT01-006-BE-08 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-006-BE-08 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT01-006-BE-01, ST-CNT01-006-BE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageRepository | ST-CNT01-001-BE-02 | ST-CNT01-006-BE-03 |
| LessonRepository | ST-CNT01-002-BE-04 | ST-CNT01-006-BE-03 |
| LessonVersionStore | ST-CNT01-003-BE-02 | ST-CNT01-006-BE-03 |

## 4. Work order (test first)

Start with card ST-CNT01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-006-BE-05 | supporting unit test | StartingContentSourcePort: read |
| 2 | ST-CNT01-006-BE-01 | TC-CNT01-006-J01, TC-CNT01-006-P01, TC-CNT01-006-J02, TC-CNT01-006-P02, TC-CNT01-006-S01 | ContentImportLoader: load, order |
| 3 | ST-CNT01-006-BE-02 | supporting unit test | TemplatePartLoader: (interface: part, load) |
| 4 | ST-CNT01-006-BE-03 | supporting unit test | StageLessonPartLoader: load |
| 5 | ST-CNT01-006-BE-04 | supporting unit test | ContentTemplateChecker: check |
| 6 | ST-CNT01-006-BE-06 | supporting unit test | JsonStartingContentAdapter: read |
| 7 | ST-CNT01-006-BE-07 | supporting unit test | ContentTemplateAdapter: loadFirstVersions |
| 8 | ST-CNT01-006-BE-08 | supporting unit test | LoadContentCommand: run |

## 5. The sub-tasks

### ST-CNT01-006-BE-01 ContentImportLoader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/content-import-loader.service.ts` (new). Test file: `backend/libs/content/src/services/content-import-loader.service.spec.ts`. |
| Classes and methods | ContentImportLoader: load, order |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>`load`:<br>1. Read the rows through StartingContentSourcePort.read; ContentTemplateChecker.check every row and file; any failure stops here and nothing is written (AC-SEC-CNT01-X-02).<br>2. In TransactionHelper.run call each TemplatePartLoader.load in the order of order(); write the audit entry once; any failure rolls back all of it.<br>3. Return the counts per kind.<br>`order`: Return the registered parts in this order: stages and lessons first, then questions, then answers and vehicle models, then videos, so that a row never points to a missing one.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StartingContentSourcePort.read (ST-CNT01-006-BE-05); ContentTemplateChecker.check (ST-CNT01-006-BE-04); TemplatePartLoader.load (ST-CNT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CNT01-006-J01, TC-CNT01-006-J02, TC-CNT01-006-P01, TC-CNT01-006-P02, TC-CNT01-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-import-loader.service.ts` |
| OWASP | A04 · AC-SEC-CNT01-X-02 · A starting-content load with one wrong row or file is undone whole |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT01-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-006-J01, TC-CNT01-006-J02, TC-CNT01-006-P01, TC-CNT01-006-P02, TC-CNT01-006-S01). The security test TC-CNT01-006-S01 of AC-SEC-CNT01-X-02 passes, and `@owasp A04 AC-SEC-CNT01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-02 TemplatePartLoader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/interfaces/template-part-loader.interface.ts` (new). Test file: `backend/libs/content/src/interfaces/template-part-loader.interface.spec.ts`. |
| Classes and methods | TemplatePartLoader: (interface: part, load) |
| What to do | 1. LLD says: (interface: part, load)<br>2. Per the LLD slice 6: (interface: part, load) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/interfaces/template-part-loader.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-03 StageLessonPartLoader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/stage-lesson-part-loader.service.ts` (new). Test file: `backend/libs/content/src/services/stage-lesson-part-loader.service.spec.ts`. |
| Classes and methods | StageLessonPartLoader: load |
| What to do | `load`: Write the stages first, then the lessons with version 1 as draft and the sample mark; positions follow the template order. |
| Depends on | StageRepository.insert (ST-CNT01-001-BE-02); LessonRepository.insert (ST-CNT01-002-BE-04); LessonVersionStore.append (ST-CNT01-003-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stage-lesson-part-loader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-04 ContentTemplateChecker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/content-template-checker.service.ts` (new). Test file: `backend/libs/content/src/services/content-template-checker.service.spec.ts`. |
| Classes and methods | ContentTemplateChecker: check |
| What to do | `check`:<br>1. For each row check the required fields, the language tags, the lengths and that every named picture file exists in the template; keep each finding with its row.<br>2. Return the list; an empty list means the template may be loaded (AC-SEC-CNT01-X-02). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-template-checker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-05 StartingContentSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/starting-content-source.port.ts` (new). Test file: `backend/libs/content/src/ports/starting-content-source.port.spec.ts`. |
| Classes and methods | StartingContentSourcePort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the template reader of the owner of the template (TBD-CNT01-03); the loader never reads a file itself.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/starting-content-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-06 JsonStartingContentAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/json-starting-content.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/json-starting-content.adapter.spec.ts`. |
| Classes and methods | JsonStartingContentAdapter: read |
| What to do | `read`:<br>1. Implement StartingContentSourcePort.read: read the template file with PlainDataReader.parse and return stage, lesson, question, answer and model rows in file order.<br>2. Never write: the loader checks and writes. The real template reader is built by the owner of the template (TBD-CNT01-03); this class is the stand-in behind the port. |
| Depends on | StartingContentSourcePort.read (ST-CNT01-006-BE-05); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/json-starting-content.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-07 ContentTemplateAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/content-template.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/content-template.adapter.spec.ts`. |
| Classes and methods | ContentTemplateAdapter: loadFirstVersions |
| What to do | `loadFirstVersions`: Map the content rows given by the settings template load to the parts of ContentImportLoader and call load inside the caller's transaction (TransactionHelper.run joins it); the settings epic gets the counts back. |
| Depends on | ContentImportLoader.load (ST-CNT01-006-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/content-template.adapter.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT01-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-006-BE-08 LoadContentCommand

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/control-panel/src/commands/load-content.command.ts` (new). Test file: `backend/apps/control-panel/src/commands/load-content.command.spec.ts`. |
| Classes and methods | LoadContentCommand: run |
| What to do | `run`:<br>1. Call StartupCheck.run (PLT-01).<br>2. Read the tenant argument and run inside TenantContext.run(tenant) (the tenant is set by the command, never typed in a body).<br>3. Call ContentImportLoader.load and print the report. |
| Depends on | StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentImportLoader.load (ST-CNT01-006-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/control-panel/src/commands/load-content.command.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-006-BE-01 | AC-US-CNT01-006-01, AC-US-CNT01-006-02, AC-US-CNT01-006-03 | TC-CNT01-006-J01, TC-CNT01-006-P01, TC-CNT01-006-J02, TC-CNT01-006-P02, TC-CNT01-006-S01 | `backend/libs/content/src/services/content-import-loader.service.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-02 | - | - | `backend/libs/content/src/interfaces/template-part-loader.interface.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-03 | - | - | `backend/libs/content/src/services/stage-lesson-part-loader.service.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-04 | - | - | `backend/libs/content/src/services/content-template-checker.service.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-05 | - | - | `backend/libs/content/src/ports/starting-content-source.port.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-06 | - | - | `backend/libs/content/src/adapters/json-starting-content.adapter.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-07 | - | - | `backend/libs/content/src/adapters/content-template.adapter.ts` | section 6, slice 6 |
| ST-CNT01-006-BE-08 | - | - | `backend/apps/control-panel/src/commands/load-content.command.ts` | section 6, slice 6 |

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
| TBD-CNT01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
