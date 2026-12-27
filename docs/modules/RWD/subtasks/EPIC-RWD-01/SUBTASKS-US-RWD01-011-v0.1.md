# Sub-tasks · US-RWD01-011 Reward events are written to the audit log

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-011 Reward events are written to the audit log |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-011-01 | AC-RWD01-X-51 | Given a tier or coupon is created, changed, granted, issued, redeemed or refused, or a points credit is sent, retried, done or failed, when it happens, then the audit log records who or what, tenant, dealer where there is one, object, result and time. | TC-RWD01-011-J01 | TC-RWD01-011-P01 | ST-RWD01-011-BE-01 |
| AC-US-RWD01-011-02 | AC-SEC-RWD01-X-18 | Given a tier, coupon, redemption or credit event, when it happens, then the audit log records it; a past entry cannot be changed or removed unnoticed. | TC-RWD01-011-S01 (security) | - | ST-RWD01-011-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriteFailedException | ST-PLT01-012-BE-08 | ST-RWD01-011-BE-01 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-RWD01-011-BE-01, ST-RWD01-011-BE-02 |
| LogMasker | ST-PLT01-011-BE-02 | ST-RWD01-011-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CouponCodeMasker | ST-RWD01-006-BE-08 | ST-RWD01-011-BE-01 |

## 4. Work order (test first)

Start with card ST-RWD01-011-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-011-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-011-BE-01 | TC-RWD01-011-J01, TC-RWD01-011-P01, TC-RWD01-011-S01 | RewardAuditRecorder: record |
| 2 | ST-RWD01-011-BE-02 | supporting unit test | RewardAuditEvents: names |
| 3 | ST-RWD01-011-BE-03 | supporting unit test | RewardAuditSpec: assertEveryEventWritten, assertCodeAndIdentifierMasked |

## 5. The sub-tasks

### ST-RWD01-011-BE-01 RewardAuditRecorder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/reward-audit-recorder.service.ts` (new). Test file: `libs/rewards/src/services/reward-audit-recorder.service.spec.ts`. |
| Classes and methods | RewardAuditRecorder: record |
| What to do | **Call AuditWriter, AuditChainVerifier** (LLD-EPIC-PLT-01) for control A09; do not rebuild it.<br>`record`:<br>1. Check the event name is in RewardAuditEvents.names (tier created or changed, tier granted, coupon defined or changed, coupon issued, redeemed or refused, points credit sent, retried, done or failed).<br>2. Mask the coupon code (CouponCodeMasker.mask) and the loyalty identifier (LogMasker.mask).<br>3. AuditWriter.record in the caller's transaction: the entry is part of the action, and a failed entry rolls the action back (AuditWriteFailedException); the chain keeps past entries from being changed unnoticed.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); CouponCodeMasker.mask (ST-RWD01-006-BE-08); RewardAuditEvents.names (ST-RWD01-011-BE-02); AuditWriteFailedException (LLD-EPIC-PLT-01, ST-PLT01-012-BE-08) |
| Test first | Cases TC-RWD01-011-J01, TC-RWD01-011-P01, TC-RWD01-011-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/reward-audit-recorder.service.ts` |
| OWASP | A09 · AC-SEC-RWD01-X-18 · The audit log records it; a past entry cannot be changed or removed unnoticed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-011-J01, TC-RWD01-011-P01, TC-RWD01-011-S01). The security test TC-RWD01-011-S01 of AC-SEC-RWD01-X-18 passes, and `@owasp A09 AC-SEC-RWD01-X-18` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-011-BE-02 RewardAuditEvents

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/constants/reward-audit-events.ts` (new). Test file: `libs/rewards/src/constants/reward-audit-events.spec.ts`. |
| Classes and methods | RewardAuditEvents: names |
| What to do | 1. Declare: tier.created, tier.changed, tier.granted, coupon.defined, coupon.changed, coupon.issued, coupon.redeemed, coupon.refused, credit.sent, credit.retried, credit.done, credit.failed.<br>2. AuditWriter accepts only a name from this list; an unknown name is a defect. |
| Depends on | AuditWriter (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-011. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/reward-audit-events.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-011-BE-03 RewardAuditSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/reward-audit.spec.ts` (new). Test file: `tests/api/reward-audit.spec.spec.ts`. |
| Classes and methods | RewardAuditSpec: assertEveryEventWritten, assertCodeAndIdentifierMasked |
| What to do | `assertEveryEventWritten`:<br>1. For each name in RewardAuditEvents run the action that raises it.<br>2. Expect exactly one audit entry for each, with who, tenant, object, result and time.<br>`assertCodeAndIdentifierMasked`:<br>1. Redeem a coupon and send a credit; read the audit entries.<br>2. Expect the code and the loyalty identifier masked (last four characters only). |
| Depends on | RewardAuditEvents (ST-RWD01-011-BE-02) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-011. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/reward-audit.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-011-BE-01 | AC-US-RWD01-011-01, AC-US-RWD01-011-02 | TC-RWD01-011-J01, TC-RWD01-011-P01, TC-RWD01-011-S01 | `libs/rewards/src/services/reward-audit-recorder.service.ts` | section 6, slice 11 |
| ST-RWD01-011-BE-02 | - | - | `libs/rewards/src/constants/reward-audit-events.ts` | section 6, slice 11 |
| ST-RWD01-011-BE-03 | - | - | `tests/api/reward-audit.spec.ts` | section 6, slice 11 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
