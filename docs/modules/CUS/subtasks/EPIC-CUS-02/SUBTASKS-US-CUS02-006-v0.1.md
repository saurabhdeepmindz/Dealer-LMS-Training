# Sub-tasks · US-CUS02-006 Platform removes progress after the tenant's retention period

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-006 Platform removes progress after the tenant's retention period |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 3 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-006-01 | AC-CUS-22-07 | Given progress older than the tenant's retention period, when the retention job runs, then that progress is removed and a customer signing in sees a fresh start. | TC-CUS02-006-J01 | TC-CUS02-006-P01 | ST-CUS02-006-BE-01 |
| AC-US-CUS02-006-02 | AC-CUS-02-X-07 | Given the tenant's retention rule, when it is set or changed, then it controls how long progress is kept for that tenant only. | TC-CUS02-006-J02 | TC-CUS02-006-P02 | ST-CUS02-006-BE-01 |
| AC-US-CUS02-006-03 | AC-SEC-CUS-02-X-06 | Given retention removal of progress, when it runs, then an audit entry with what, when and result is written. | TC-CUS02-006-S01 (security) | - | ST-CUS02-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS02-006-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS02-006-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SessionSettingsProvider | ST-CUS02-001-BE-04 | ST-CUS02-006-BE-02 |
| ProgressRepository | ST-CUS02-004-BE-05 | ST-CUS02-006-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS02-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-006-BE-03 | supporting unit test | RetentionFailedException: (job failure, logged) |
| 2 | ST-CUS02-006-BE-02 | supporting unit test | RetentionPolicy: cutoffFor |
| 3 | ST-CUS02-006-BE-01 | TC-CUS02-006-J01, TC-CUS02-006-P01, TC-CUS02-006-J02, TC-CUS02-006-P02, TC-CUS02-006-S01 | ProgressRetentionJob: run |

## 5. The sub-tasks

### ST-CUS02-006-BE-01 ProgressRetentionJob

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/scheduler-job/src/services/progress-retention.service.ts` (new). Test file: `backend/apps/scheduler-job/src/services/progress-retention.service.spec.ts`. |
| Classes and methods | ProgressRetentionJob: run |
| What to do | **Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`run`:<br>1. For each tenant RetentionPolicy.cutoffFor (TenantSettingsPort.retentionDays); if none is set do nothing.<br>2. Inside the tenant, in batches and one transaction per batch, ProgressRepository.deleteOlderThan(cutoff).<br>3. AuditWriter.record one entry per run and tenant: what, when, result.<br>4. A failed batch is logged (masked) and raises RetentionFailedException for that tenant only.<br>5. A customer signing in afterwards sees a fresh start.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RetentionPolicy.cutoffFor (ST-CUS02-006-BE-02); TenantSettingsPort.retentionDays (owner epic or framework; use the stand-in port until it exists); ProgressRepository.deleteOlderThan (ST-CUS02-004-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); RetentionFailedException (ST-CUS02-006-BE-03) |
| Test first | Cases TC-CUS02-006-J01, TC-CUS02-006-J02, TC-CUS02-006-P01, TC-CUS02-006-P02, TC-CUS02-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/progress-retention.service.ts` |
| OWASP | A09 · AC-SEC-CUS-02-X-06 · Retention removal writes an audit entry with what, when and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS02-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-006-J01, TC-CUS02-006-J02, TC-CUS02-006-P01, TC-CUS02-006-P02, TC-CUS02-006-S01). The security test TC-CUS02-006-S01 of AC-SEC-CUS-02-X-06 passes, and `@owasp A09 AC-SEC-CUS-02-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-006-BE-02 RetentionPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/policies/retention.policy.ts` (new). Test file: `backend/libs/learning/src/policies/retention.policy.spec.ts`. |
| Classes and methods | RetentionPolicy: cutoffFor |
| What to do | `cutoffFor`:<br>1. Read the retention months of the tenant (SessionSettingsProvider, suggested default from the tenant settings).<br>2. Return now minus the retention period; rows older than it are removed by the retention job.<br>3. No person data is read here; only the tenant setting. |
| Depends on | SessionSettingsProvider (ST-CUS02-001-BE-04) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS02-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/retention.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-006-BE-03 RetentionFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/retention-failed.exception.ts` (new). Test file: `backend/libs/learning/src/errors/retention-failed.exception.spec.ts`. |
| Classes and methods | RetentionFailedException: (job failure, logged) |
| What to do | 1. LLD says: (job failure, logged)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS02-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/errors/retention-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-006-BE-01 | AC-US-CUS02-006-01, AC-US-CUS02-006-02, AC-US-CUS02-006-03 | TC-CUS02-006-J01, TC-CUS02-006-P01, TC-CUS02-006-J02, TC-CUS02-006-P02, TC-CUS02-006-S01 | `backend/apps/scheduler-job/src/services/progress-retention.service.ts` | section 6, slice 6 |
| ST-CUS02-006-BE-02 | - | - | `backend/libs/learning/src/policies/retention.policy.ts` | section 6, slice 6 |
| ST-CUS02-006-BE-03 | - | - | `backend/libs/learning/src/errors/retention-failed.exception.ts` | section 6, slice 6 |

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
| TBD-CUS02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
