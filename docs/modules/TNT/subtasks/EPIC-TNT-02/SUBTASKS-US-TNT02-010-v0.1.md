# Sub-tasks · US-TNT02-010 Warning at 80 percent reaches the administrators (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-010 Warning at 80 percent reaches the administrators (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-TNT02-010-01{/blue} | AC-TNT02-46-07 | {blue}Given a warning was raised for a tenant, capability and month, when the hand-off runs, then the tenant's administrators and the platform administrator are notified once.{/blue} | - | TC-TNT02-010-P01 | ST-TNT02-010-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-TNT02-010-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| UsageWarningRepository | ST-TNT02-005-BE-03 | ST-TNT02-010-BE-01 |

## 4. Work order (test first)

Start with card ST-TNT02-010-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-010-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-010-BE-02 | supporting unit test | WarningNoticePort: send |
| 2 | ST-TNT02-010-BE-03 | supporting unit test | InMemoryWarningNotice: send |
| 3 | ST-TNT02-010-BE-01 | TC-TNT02-010-E01, TC-TNT02-010-P01 | UsageWarningNotifier: deliver |

## 5. The sub-tasks

### ST-TNT02-010-BE-01 UsageWarningNotifier

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/usage-warning-notifier.service.ts` (new). Test file: `backend/libs/tenants/src/services/usage-warning-notifier.service.spec.ts`. |
| Classes and methods | UsageWarningNotifier: deliver |
| What to do | `deliver`:<br>1. UsageWarningRepository.listUnsent.<br>2. Build one notice per tenant and capability (no personal data in the body).<br>3. WarningNoticePort.send with a time-out (OutsideCallClient rules when the notice leaves the platform); retry later on failure.<br>4. UsageWarningRepository.markSent on success.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | UsageWarningRepository.listUnsent (ST-TNT02-005-BE-03); WarningNoticePort.send (ST-TNT02-010-BE-02); OutsideCallClient (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) |
| Test first | Cases TC-TNT02-010-E01, TC-TNT02-010-P01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-warning-notifier.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-010-E01, TC-TNT02-010-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-010-BE-02 WarningNoticePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/warning-notice.port.ts` (new). Test file: `backend/libs/tenants/src/ports/warning-notice.port.spec.ts`. |
| Classes and methods | WarningNoticePort: send |
| What to do | Contract of send: input, answer and refusals as in the register of LLD section 3 (Implemented by the notification service (e-mail and in-app bell); one notice per tenant and capability.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT02-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/warning-notice.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-010-BE-03 InMemoryWarningNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/warning-notice.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/warning-notice.fakes.spec.ts`. |
| Classes and methods | InMemoryWarningNotice: send |
| What to do | `send`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT02-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/warning-notice.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-010-BE-01 | {blue}AC-US-TNT02-010-01 | TC-TNT02-010-E01, TC-TNT02-010-P01 | `backend/libs/tenants/src/services/usage-warning-notifier.service.ts` | section 6, slice 10 |
| ST-TNT02-010-BE-02 | - | - | `backend/libs/tenants/src/ports/warning-notice.port.ts` | section 6, slice 10 |
| ST-TNT02-010-BE-03 | - | - | `backend/libs/tenants/src/ports/warning-notice.fakes.ts` | section 6, slice 10 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
