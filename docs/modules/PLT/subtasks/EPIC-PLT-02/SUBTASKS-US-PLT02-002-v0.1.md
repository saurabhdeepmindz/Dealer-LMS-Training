# Sub-tasks · US-PLT02-002 Operations check that the go-live scope is complete before 4 January 2027

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-002 Operations check that the go-live scope is complete before 4 January 2027 |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 4 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-002-01 | AC-PLT02-X-01 | Given the phase 1 scope, when the platform is live on 4 January 2027, then 5 large dealers have Drive Safe screens and 15 small dealers have QR posters, all in Gurugram, and the programme is available in English and Hindi with production content. | TC-PLT02-002-J01 | TC-PLT02-002-P01 | ST-PLT02-002-BE-01 |
| AC-US-PLT02-002-02 | AC-PLT02-X-02 | Given the go-live check list, when each of the 20 dealers (5 large, 15 small) is counted in the tenant's dealer list (API-NET-01 (US-TEN02-001) of EPIC-TEN-02), then 5 are marked as large and 15 as small and all are active; a dealer not on the list is not counted as live. | TC-PLT02-002-J02 | TC-PLT02-002-P02 | ST-PLT02-002-BE-01 |
| AC-US-PLT02-002-03 | AC-PLT02-X-03 | Given a customer who opens the programme on the live date, when English or Hindi is chosen, then lessons, quiz questions and messages are shown in the chosen language and no screen shows sample or placeholder content. | TC-PLT02-002-J03 | TC-PLT02-002-P03 | ST-PLT02-002-BE-01 |
| AC-US-PLT02-002-04 | AC-PLT02-X-04 | Given a content load that is not complete in one of the two languages, when the go-live check is run, then the check lists what is missing and the language is not declared ready (the date 4 January 2027 stays at risk). | TC-PLT02-002-J04 | TC-PLT02-002-P04 | ST-PLT02-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-PLT02-01 | TC-PLT02-002-C01 | ST-PLT02-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RequirePermission | ST-PLT01-001-BE-06 | ST-PLT02-002-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-PLT02-002-BE-01 |

## 4. Work order (test first)

Start with card ST-PLT02-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-002-BE-06 | supporting unit test | GoLiveDealerReaderPort: countBySizeAndStatus |
| 2 | ST-PLT02-002-BE-07 | supporting unit test | GoLiveContentReaderPort: missingByLanguage |
| 3 | ST-PLT02-002-BE-08 | supporting unit test | InMemoryGoLiveReaders: seedDealers, seedContent, countBySizeAndStatus, missingByLanguage |
| 4 | ST-PLT02-002-BE-04 | supporting unit test | GoLiveScope: expected, isReady |
| 5 | ST-PLT02-002-BE-01 | TC-PLT02-002-J01, TC-PLT02-002-P01, TC-PLT02-002-J02, TC-PLT02-002-P02, TC-PLT02-002-J03, TC-PLT02-002-P03, TC-PLT02-002-J04, TC-PLT02-002-P04, TC-PLT02-002-C01 | GoLiveCheckController: get |
| 6 | ST-PLT02-002-BE-02 | supporting unit test | GoLiveCheckCommand: run |
| 7 | ST-PLT02-002-BE-03 | supporting unit test | GoLiveCheck: run, countDealers, checkLanguages |
| 8 | ST-PLT02-002-BE-05 | supporting unit test | GoLiveSettings: scope |

## 5. The sub-tasks

### ST-PLT02-002-BE-01 GoLiveCheckController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/platform/go-live-check.controller.ts` (new). Test file: `apps/admin-api/src/controllers/platform/go-live-check.controller.spec.ts`. |
| Classes and methods | GoLiveCheckController: get |
| What to do | `get`: Validate tenantId and the optional language (StrictValidationPipe); require the permission platform.operate (RequirePermission); call GoLiveCheck.run; return the assumed shape (blue in the contract).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | GoLiveCheck.run (ST-PLT02-002-BE-03); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06) |
| Test first | Cases TC-PLT02-002-C01, TC-PLT02-002-J01, TC-PLT02-002-J02, TC-PLT02-002-J03, TC-PLT02-002-J04, TC-PLT02-002-P01, TC-PLT02-002-P02, TC-PLT02-002-P03, TC-PLT02-002-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/platform/go-live-check.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-002-C01, TC-PLT02-002-J01, TC-PLT02-002-J02, TC-PLT02-002-J03, TC-PLT02-002-J04, TC-PLT02-002-P01, TC-PLT02-002-P02, TC-PLT02-002-P03, TC-PLT02-002-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-02 GoLiveCheckCommand

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/control-panel/src/commands/go-live-check.command.ts` (new). Test file: `apps/control-panel/src/commands/go-live-check.command.spec.ts`. |
| Classes and methods | GoLiveCheckCommand: run |
| What to do | `run`: run of GoLiveCheckCommand for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/control-panel/src/commands/go-live-check.command.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-03 GoLiveCheck

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/go-live-check.service.ts` (new). Test file: `libs/reports/src/services/go-live-check.service.spec.ts`. |
| Classes and methods | GoLiveCheck: run, countDealers, checkLanguages |
| What to do | `run`:<br>1. Read the expected scope from GoLiveScope.expected (5 large and 15 small dealers, languages English and Hindi; from GoLiveSettings, never typed in code).<br>2. countDealers: GoLiveDealerReaderPort.countBySizeAndStatus for the tenant (only active dealers of the dealer list count).<br>3. checkLanguages: GoLiveContentReaderPort.missingByLanguage per language.<br>4. GoLiveScope.isReady is true only if the counts match and no language has a missing item.<br>5. Return counts, per language {code, ready, missing[]} and the overall flag. Phase 2 and 3 items are not in the scope.<br>`countDealers`: countDealers of GoLiveCheck for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines.<br>`checkLanguages`: checkLanguages of GoLiveCheck for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines. |
| Depends on | GoLiveScope (ST-PLT02-002-BE-04); GoLiveSettings (ST-PLT02-002-BE-05); the two reader ports (owner epic or framework; use the stand-in port until it exists); GoLiveDealerReaderPort.countBySizeAndStatus (ST-PLT02-002-BE-06); GoLiveContentReaderPort.missingByLanguage (ST-PLT02-002-BE-07) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/go-live-check.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-04 GoLiveScope

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/policies/go-live-scope.policy.ts` (new). Test file: `libs/reports/src/policies/go-live-scope.policy.spec.ts`. |
| Classes and methods | GoLiveScope: expected, isReady |
| What to do | `expected`: expected of GoLiveScope for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines.<br>`isReady`: isReady of GoLiveScope for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/policies/go-live-scope.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-05 GoLiveSettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/go-live-settings.ts` (new). Test file: `config/go-live-settings.spec.ts`. |
| Classes and methods | GoLiveSettings: scope |
| What to do | `scope`: scope of GoLiveSettings for the story (operations check that the go-live scope is complete before 4 January 2027): follow the LLD slice 2; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/go-live-settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-06 GoLiveDealerReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/go-live-dealer-reader.port.ts` (new). Test file: `libs/reports/src/ports/go-live-dealer-reader.port.spec.ts`. |
| Classes and methods | GoLiveDealerReaderPort: countBySizeAndStatus |
| What to do | Contract of countBySizeAndStatus: input, answer and refusals as in the register of LLD section 3 (Implemented by the dealers library (dealer list, API-NET-01).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/go-live-dealer-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-07 GoLiveContentReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/go-live-content-reader.port.ts` (new). Test file: `libs/reports/src/ports/go-live-content-reader.port.spec.ts`. |
| Classes and methods | GoLiveContentReaderPort: missingByLanguage |
| What to do | Contract of missingByLanguage: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/go-live-content-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-002-BE-08 InMemoryGoLiveReaders

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/go-live-readers.fakes.ts` (new). Test file: `libs/reports/src/ports/go-live-readers.fakes.spec.ts`. |
| Classes and methods | InMemoryGoLiveReaders: seedDealers, seedContent, countBySizeAndStatus, missingByLanguage |
| What to do | `seedDealers`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seedContent`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`countBySizeAndStatus`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`missingByLanguage`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-PLT02-002. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/go-live-readers.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-002-BE-01 | AC-US-PLT02-002-01, AC-US-PLT02-002-02, AC-US-PLT02-002-03, AC-US-PLT02-002-04 | TC-PLT02-002-J01, TC-PLT02-002-P01, TC-PLT02-002-J02, TC-PLT02-002-P02, TC-PLT02-002-J03, TC-PLT02-002-P03, TC-PLT02-002-J04, TC-PLT02-002-P04, TC-PLT02-002-C01 | `apps/admin-api/src/controllers/platform/go-live-check.controller.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-02 | - | - | `apps/control-panel/src/commands/go-live-check.command.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-03 | - | - | `libs/reports/src/services/go-live-check.service.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-04 | - | - | `libs/reports/src/policies/go-live-scope.policy.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-05 | - | - | `config/go-live-settings.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-06 | - | - | `libs/reports/src/ports/go-live-dealer-reader.port.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-07 | - | - | `libs/reports/src/ports/go-live-content-reader.port.ts` | section 6, slice 2 |
| ST-PLT02-002-BE-08 | - | - | `libs/reports/src/ports/go-live-readers.fakes.ts` | section 6, slice 2 |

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
| TBD-PLT02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
