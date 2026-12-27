# Sub-tasks · US-INT02-012 File import is off in the MVP and no live link to the dealer system exists

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-012 File import is off in the MVP and no live link to the dealer system exists |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-012-01 | AC-INT02-X-46 | Given the live link to the tenant's dealer system, when the platform is released in the first phase, then there is no such link and no operation for it; the daily file is the only way to load customers. | TC-INT02-012-J01 | TC-INT02-012-P01 | ST-INT02-012-BE-01 |
| AC-US-INT02-012-02 | AC-INT02-X-47 | Given the MVP, when customers register themselves (FR-011), then the customer file import is not needed, the import is switched off for the tenant and a customer who registers keeps working in the same way when the import is later switched on. | TC-INT02-012-J02 | TC-INT02-012-P02 | ST-INT02-012-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT02-012-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-012-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ImportOffException | ST-INT02-008-BE-14 | ST-INT02-012-BE-03 |

## 4. Work order (test first)

Start with card ST-INT02-012-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-012-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-012-BE-01 | TC-INT02-012-J01, TC-INT02-012-P01, TC-INT02-012-J02, TC-INT02-012-P02 | ImportSwitchReaderPort: isOn |
| 2 | ST-INT02-012-BE-02 | supporting unit test | InMemoryImportSwitch: isOn, set |
| 3 | ST-INT02-012-BE-03 | supporting unit test | ImportSwitch: assertOn |

## 5. The sub-tasks

### ST-INT02-012-BE-01 ImportSwitchReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/ports/import-switch-reader.port.ts` (-). Test file: `libs/integrations/src/ports/import-switch-reader.port.spec.ts`. |
| Classes and methods | ImportSwitchReaderPort: isOn |
| What to do | 1. Input: tenantId. Answer: true or false; the switch is off by default for every tenant.<br>2. Where the switch is kept is not stated (assumed in the tenant settings, EPIC-TNT-01).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT02-012-J01, TC-INT02-012-J02, TC-INT02-012-P01, TC-INT02-012-P02. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/import-switch-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-012-J01, TC-INT02-012-J02, TC-INT02-012-P01, TC-INT02-012-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-012-BE-02 InMemoryImportSwitch

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/ports/import-switch-reader.fakes.ts` (-). Test file: `libs/integrations/src/ports/import-switch-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryImportSwitch: isOn, set |
| What to do | `isOn`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`set`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-INT02-012. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/import-switch-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-012-BE-03 ImportSwitch

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/import-switch.service.ts` (TenantContext). Test file: `libs/integrations/src/services/import-switch.service.spec.ts`. |
| Classes and methods | ImportSwitch: assertOn |
| What to do | `assertOn`:<br>1. Read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext).<br>2. When off, or when the read fails (FailClosedRunner in the guard), throw ImportOffException (409).<br>3. No operation for a live link to the dealer system exists; none is designed. |
| Depends on | ImportSwitchReaderPort.isOn (ST-INT02-012-BE-01); ImportOffException (ST-INT02-008-BE-14); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-012. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/import-switch.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-012-BE-01 | AC-US-INT02-012-01, AC-US-INT02-012-02 | TC-INT02-012-J01, TC-INT02-012-P01, TC-INT02-012-J02, TC-INT02-012-P02 | `libs/integrations/src/ports/import-switch-reader.port.ts` | section 6, slice 12 |
| ST-INT02-012-BE-02 | - | - | `libs/integrations/src/ports/import-switch-reader.fakes.ts` | section 6, slice 12 |
| ST-INT02-012-BE-03 | - | - | `libs/integrations/src/services/import-switch.service.ts` | section 6, slice 12 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
