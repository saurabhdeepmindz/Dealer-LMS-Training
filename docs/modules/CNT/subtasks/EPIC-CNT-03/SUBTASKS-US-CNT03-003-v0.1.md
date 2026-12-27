# Sub-tasks · US-CNT03-003 Platform retires an approved answer and keeps its history (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-003 Platform retires an approved answer and keeps its history (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 1 |
| Acceptance criteria | 3 (2 security) |
| Contracts | API-CNT-21 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-003-01 | AC-CNT03-31-13 | Given a user deletes an answer (API-CNT-21), when it was used before, then it is retired so that the history of answers given stays readable; it is no longer returned to the chat (to confirm, P-4). | TC-CNT03-003-J01 | TC-CNT03-003-P01 | ST-CNT03-003-BE-01 |
| AC-US-CNT03-003-02 | AC-SEC-CNT03-31-01 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-003-S01 (security) | - | ST-CNT03-003-BE-01 |
| AC-US-CNT03-003-03 | AC-SEC-CNT03-31-08 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-003-S02 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-21 | TC-CNT03-003-C21 | ST-CNT03-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-003-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedAnswerService | ST-CNT03-002-BE-01 | ST-CNT03-003-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT03-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-003-BE-01 | TC-CNT03-003-J01, TC-CNT03-003-P01, TC-CNT03-003-S01, TC-CNT03-003-C21 | ApprovedAnswerStatusController: remove |

## 5. The sub-tasks

### ST-CNT03-003-BE-01 ApprovedAnswerStatusController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/approved-answer-status.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/approved-answer-status.controller.spec.ts`. |
| Classes and methods | ApprovedAnswerStatusController: remove |
| What to do | `remove`:<br>1. Role check.<br>2. ApprovedAnswerService.retire.<br>3. Answer 204.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ApprovedAnswerService.retire (ST-CNT03-002-BE-01) |
| Test first | Cases TC-CNT03-003-C21, TC-CNT03-003-J01, TC-CNT03-003-P01, TC-CNT03-003-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/approved-answer-status.controller.ts` |
| OWASP | A01, A09 · AC-SEC-CNT03-31-01; AC-SEC-CNT03-31-08 · Also proved here, built in another card: AC-SEC-CNT03-31-01 A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) (built in ST-CNT03-001-BE-03, Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)); AC-SEC-CNT03-31-08 Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value (built in ST-CNT03-002-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-003-C21, TC-CNT03-003-J01, TC-CNT03-003-P01, TC-CNT03-003-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-003-BE-01 | AC-US-CNT03-003-01, AC-US-CNT03-003-02 | TC-CNT03-003-J01, TC-CNT03-003-P01, TC-CNT03-003-S01, TC-CNT03-003-C21 | `backend/apps/admin-api/src/controllers/content/approved-answer-status.controller.ts` | section 6, slice 3 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
