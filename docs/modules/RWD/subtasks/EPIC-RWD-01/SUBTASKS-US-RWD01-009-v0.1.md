# Sub-tasks · US-RWD01-009 Platform retries a pending points credit without crediting twice

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-009 Platform retries a pending points credit without crediting twice |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-15 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-RWD01-009-01{/blue} | AC-RWD01-X-47 | {blue}Given a pending credit, when the retry runs, then it is sent again with the same credit key, with waits that grow between tries, up to a limit of 5 tries; after the limit it is marked failed and the Tenant Administrator is told.{/blue} | TC-RWD01-009-J01 | TC-RWD01-009-P01 | ST-RWD01-009-BE-01 |
| AC-US-RWD01-009-02 | AC-RWD01-X-48 | Given the loyalty system already applied a credit but its answer was lost, when the retry is sent with the same key, then the points are applied once, and the platform marks the credit done. | TC-RWD01-009-J02 | TC-RWD01-009-P02 | ST-RWD01-009-BE-01 |
| AC-US-RWD01-009-03 | AC-SEC-RWD01-X-09 | Given a points credit sent twice (retry, replay, queue repeat), when the second is handled, then no second credit is applied; the stored credit key makes the repeat harmless. | TC-RWD01-009-S01 (security) | - | ST-RWD01-009-BE-01 |
| AC-US-RWD01-009-04 | AC-SEC-RWD01-X-14 | Given a call to the loyalty system, when it is slow or down, then it times out, retries wait longer each time, and the platform stays available. | TC-RWD01-009-S02 (security) | - | ST-RWD01-009-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-15 | TC-RWD01-009-C15 | ST-RWD01-009-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| CircuitBreaker | ST-PLT01-016-BE-05 | ST-RWD01-009-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-RWD01-009-BE-01 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-RWD01-009-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| PointsCreditRepository | ST-RWD01-008-BE-04 | ST-RWD01-009-BE-01 |
| LoyaltyPort | ST-RWD01-010-BE-01 | ST-RWD01-009-BE-01 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-009-BE-01 |

## 4. Work order (test first)

Start with card ST-RWD01-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-009-BE-03 | supporting unit test | LoyaltySettings: maxTries, callTimeout |
| 2 | ST-RWD01-009-BE-01 | TC-RWD01-009-J01, TC-RWD01-009-P01, TC-RWD01-009-J02, TC-RWD01-009-P02, TC-RWD01-009-S01, TC-RWD01-009-S02, TC-RWD01-009-C15 | PointsCreditRetryService: runDue, sendOne, applyResult |
| 3 | ST-RWD01-009-BE-02 | supporting unit test | PointsCreditJob: run |
| 4 | ST-RWD01-009-BE-04 | supporting unit test | PointsCreditRepeatSpec: assertSentTwiceCreditedOnce, assertTimeoutKeepsPending, assertLimitMarksFailed |

## 5. The sub-tasks

### ST-RWD01-009-BE-01 PointsCreditRetryService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/points-credit-retry.service.ts` (new). Test file: `libs/rewards/src/services/points-credit-retry.service.spec.ts`. |
| Classes and methods | PointsCreditRetryService: runDue, sendOne, applyResult |
| What to do | **Call RetryPolicy** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04) for control A04; do not rebuild it.<br>**Call OutsideCallClient, RetryPolicy, CircuitBreaker** (LLD-EPIC-PLT-01) for control A10; do not rebuild it.<br>`runDue`:<br>1. PointsCreditRepository.findDue(now): pending credits whose next try time has come.<br>2. For each, sendOne.<br>3. A done credit is never selected again.<br>4. Per credit errors are caught so one failure does not stop the run; the run can be repeated and resumed.<br>`sendOne`:<br>1. LoyaltyPort.credit(request with the stored key) through OutsideCallClient (time limit from LoyaltySettings; growing waits by RetryPolicy.nextDelay; CircuitBreaker.allow), so a slow or down loyalty system never blocks the platform.<br>2. Applied: markDone.<br>3. Timeout: count the try, next try time = RetryPolicy.nextDelay.<br>4. After LoyaltySettings.maxTries: markFailed, notice to the Tenant Administrator, RewardAuditRecorder.record.<br>5. The same key on every try: the loyalty side, the stored status and the unique key make a second credit harmless.<br>`applyResult`:<br>1. Take the outcome of the connector call: applied, still pending, or timeout.<br>2. Applied: PointsCreditRepository.markDone with one conditional update (state still pending) and write the audit entry 'points credit done'.<br>3. Timeout or not yet applied: add one try and set next_try_at from RetryPolicy.nextDelay(tries); the credit stays pending.<br>4. Tries equal LoyaltySettings.maxTries: markFailed, write the audit entry and raise the notice to the Tenant Administrator (RetryLimitReachedException is the signal inside the service).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PointsCreditRepository.findDue (ST-RWD01-008-BE-04); LoyaltyPort.credit (slice 10) (ST-RWD01-010-BE-01); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); RewardAuditRecorder.record (ST-RWD01-011-BE-01); OutsideCallClient (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); LoyaltySettings (ST-RWD01-009-BE-03); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05) |
| Test first | Cases TC-RWD01-009-C15, TC-RWD01-009-J01, TC-RWD01-009-J02, TC-RWD01-009-P01, TC-RWD01-009-P02, TC-RWD01-009-S01, TC-RWD01-009-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/points-credit-retry.service.ts` |
| OWASP | A04, A10 · AC-SEC-RWD01-X-09; AC-SEC-RWD01-X-14 · No second credit is applied; the stored credit key makes the repeat harmless; It times out, retries wait longer each time, and the platform stays available |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-009-C15, TC-RWD01-009-J01, TC-RWD01-009-J02, TC-RWD01-009-P01, TC-RWD01-009-P02, TC-RWD01-009-S01, TC-RWD01-009-S02). The security test TC-RWD01-009-S01 of AC-SEC-RWD01-X-09 passes, and `@owasp A04 AC-SEC-RWD01-X-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-009-S02 of AC-SEC-RWD01-X-14 passes, and `@owasp A10 AC-SEC-RWD01-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-009-BE-02 PointsCreditJob

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/background-worker/src/jobs/points-credit.job.ts` (new). Test file: `apps/background-worker/src/jobs/points-credit.job.spec.ts`. |
| Classes and methods | PointsCreditJob: run |
| What to do | `run`: Registered with SchedulerJobs.register (every minute) and started as a short task by the scheduler; calls PointsCreditRetryService.runDue and ends. The job holds the credit key; it never creates one. |
| Depends on | SchedulerJobs.register (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); PointsCreditRetryService.runDue (ST-RWD01-009-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-009. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/background-worker/src/jobs/points-credit.job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-009-BE-03 LoyaltySettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/loyalty-settings.ts` (new). Test file: `config/loyalty-settings.spec.ts`. |
| Classes and methods | LoyaltySettings: maxTries, callTimeout |
| What to do | `maxTries`: Return 5 tries (from the story; not settled, D-19).<br>`callTimeout`: Return 10 seconds as the time limit of one call to the loyalty programme (suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-RWD01-009. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/loyalty-settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-009-BE-04 PointsCreditRepeatSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/points-credit-repeat.spec.ts` (new). Test file: `tests/api/points-credit-repeat.spec.spec.ts`. |
| Classes and methods | PointsCreditRepeatSpec: assertSentTwiceCreditedOnce, assertTimeoutKeepsPending, assertLimitMarksFailed |
| What to do | `assertSentTwiceCreditedOnce`:<br>1. Send the same credit key twice through the stand-in loyalty programme (the answer of the first is lost).<br>2. Expect points applied once and the credit marked done.<br>`assertTimeoutKeepsPending`:<br>1. Make the call time out (answerLate).<br>2. Expect status pending, tries 1 and a later next_try_at.<br>`assertLimitMarksFailed`:<br>1. Fail five calls in a row.<br>2. Expect status failed, one notice to the Tenant Administrator and no further send. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-009. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/points-credit-repeat.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-009-BE-01 | {blue}AC-US-RWD01-009-01, AC-US-RWD01-009-02, AC-US-RWD01-009-03, AC-US-RWD01-009-04 | TC-RWD01-009-J01, TC-RWD01-009-P01, TC-RWD01-009-J02, TC-RWD01-009-P02, TC-RWD01-009-S01, TC-RWD01-009-S02, TC-RWD01-009-C15 | `libs/rewards/src/services/points-credit-retry.service.ts` | section 6, slice 9 |
| ST-RWD01-009-BE-02 | - | - | `apps/background-worker/src/jobs/points-credit.job.ts` | section 6, slice 9 |
| ST-RWD01-009-BE-03 | - | - | `config/loyalty-settings.ts` | section 6, slice 9 |
| ST-RWD01-009-BE-04 | - | - | `tests/api/points-credit-repeat.spec.ts` | section 6, slice 9 |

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
| TBD-RWD01-15 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
