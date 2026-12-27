# Sub-tasks · US-INT02-010 Daily customer file arrives by schedule and is handled like an upload (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-010 Daily customer file arrives by schedule and is handled like an upload (Later phase) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-010-01 | AC-INT02-X-45 | Given a daily file that is sent by the tenant on a schedule, when it arrives, then it is handled in the same way as an upload and appears in History as 'scheduled'; whether this uses an upload address or a file transfer is open (P-4). | - | TC-INT02-010-P01 | ST-INT02-010-BE-01 |
| AC-US-INT02-010-02 | AC-SEC-INT02-X-28 | Given the daily file is sent by file transfer rather than by upload, when a sender connects, then it must prove who it is with a key or credential of the tenant and may write only to its own tenant's drop place (to confirm, P-4). | TC-INT02-010-S01 (security) | - | ST-INT02-010-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT02-010-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerFileCheck | ST-INT02-008-BE-05 | ST-INT02-010-BE-03 |
| CustomerImportService | ST-INT02-008-BE-08 | ST-INT02-010-BE-03 |

## 4. Work order (test first)

Start with card ST-INT02-010-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-010-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-010-BE-01 | TC-INT02-010-E01, TC-INT02-010-P01, TC-INT02-010-S01 | TenantDropPlacePort: authenticateSender, listArrived, readFile, markPicked |
| 2 | ST-INT02-010-BE-02 | supporting unit test | InMemoryDropPlace: authenticateSender, listArrived, readFile, markPicked, seed |
| 3 | ST-INT02-010-BE-03 | supporting unit test | ScheduledFilePickup: run |

## 5. The sub-tasks

### ST-INT02-010-BE-01 TenantDropPlacePort

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/ports/tenant-drop-place.port.ts` (-). Test file: `libs/integrations/src/ports/tenant-drop-place.port.spec.ts`. |
| Classes and methods | TenantDropPlacePort: authenticateSender, listArrived, readFile, markPicked |
| What to do | **New control A07, built here:** A sender of the daily file proves who it is and writes only to its own tenant's place.<br>1. Input: the key or credential offered. Answer: the tenant it belongs to, or nothing.<br>2. A sender can write only to its own tenant's place.<br>`authenticateSender`: Input: tenantId. Answer: the files that arrived and were not yet picked up, with name, size and arrival time.<br>`listArrived`: Input: tenantId and file name. Answer: the bytes of the file; refuses a name outside the tenant's place.<br>`readFile`: Input: tenantId and file name. Marks the file picked up so that a second run does not read it again.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT02-010-E01, TC-INT02-010-P01, TC-INT02-010-S01. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/tenant-drop-place.port.ts` |
| OWASP | A07 · AC-SEC-INT02-X-28 · A sender of the daily file proves who it is and writes only to its own tenant's place |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-010-E01, TC-INT02-010-P01, TC-INT02-010-S01). The security test TC-INT02-010-S01 of AC-SEC-INT02-X-28 passes, and `@owasp A07 AC-SEC-INT02-X-28` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-010-BE-02 InMemoryDropPlace

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/ports/tenant-drop-place.fakes.ts` (-). Test file: `libs/integrations/src/ports/tenant-drop-place.fakes.spec.ts`. |
| Classes and methods | InMemoryDropPlace: authenticateSender, listArrived, readFile, markPicked, seed |
| What to do | `authenticateSender`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`listArrived`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`readFile`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`markPicked`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-INT02-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/tenant-drop-place.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-010-BE-03 ScheduledFilePickup

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/scheduler-job/src/services/scheduled-file-pickup.service.ts` (FailClosedRunner, SecurityEventEmitter). Test file: `apps/scheduler-job/src/services/scheduled-file-pickup.service.spec.ts`. |
| Classes and methods | ScheduledFilePickup: run |
| What to do | `run`:<br>1. For each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's own place).<br>2. authenticateSender: the sender proves who it is with a key or credential of the tenant; a place accepts writes from its own tenant's sender only.<br>3. CustomerFileCheck.check, then CustomerImportService.start with the sender 'scheduled' (same checks and job as an upload).<br>4. markPicked.<br>5. Any failure of the check refuses the file (FailClosedRunner). |
| Depends on | TenantDropPlacePort.authenticateSender (ST-INT02-010-BE-01); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/scheduler-job/src/services/scheduled-file-pickup.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-010-BE-01 | AC-US-INT02-010-01, AC-US-INT02-010-02 | TC-INT02-010-E01, TC-INT02-010-P01, TC-INT02-010-S01 | `libs/integrations/src/ports/tenant-drop-place.port.ts` | section 6, slice 10 |
| ST-INT02-010-BE-02 | - | - | `libs/integrations/src/ports/tenant-drop-place.fakes.ts` | section 6, slice 10 |
| ST-INT02-010-BE-03 | - | - | `apps/scheduler-job/src/services/scheduled-file-pickup.service.ts` | section 6, slice 10 |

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
| TBD-INT02-C07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
