# Sub-tasks · US-DLR01-010 Dealer-console reads, exports and changes are audited and limited

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-010 Dealer-console reads, exports and changes are audited and limited |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 3 (2 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-010-01 | AC-DLR01-X-36 | Given any dealer-console read, export, handled mark, pass-on or formula change, when it happens, then the audit log records who, tenant, dealer, action, object and time. | TC-DLR01-010-J01 | TC-DLR01-010-P01 | ST-DLR01-010-BE-01 |
| AC-US-DLR01-010-02 | AC-SEC-DLR01-X-09 | Given a request for more rows than the page limit, or many exports in a short time, when it is sent, then it is refused or limited with a clear message. | TC-DLR01-010-S01 (security) | - | ST-DLR01-010-BE-03 |
| AC-US-DLR01-010-03 | AC-SEC-DLR01-X-14 | Given the dealer-console read of any export, list or score, when it happens, then the audit log records it; an entry cannot be changed or removed unnoticed. | TC-DLR01-010-S02 (security) | - | ST-DLR01-010-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditChainVerifier | ST-PLT01-012-BE-05 | ST-DLR01-010-BE-01 |
| AuditWriteFailedException | ST-PLT01-012-BE-08 | ST-DLR01-010-BE-01 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-DLR01-010-BE-01, ST-DLR01-010-BE-02 |
| LogMasker | ST-PLT01-011-BE-02 | ST-DLR01-010-BE-01 |
| RateLimitedException | ST-PLT01-007-BE-07 | ST-DLR01-010-BE-03 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-DLR01-010-BE-03 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-DLR01-010-BE-03 |

## 4. Work order (test first)

Start with card ST-DLR01-010-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-010-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-010-BE-04 | supporting unit test | DealerConsoleLimits: maxPageSize, exportsPerHour |
| 2 | ST-DLR01-010-BE-01 | TC-DLR01-010-J01, TC-DLR01-010-P01, TC-DLR01-010-S02 | DealerConsoleAudit: record |
| 3 | ST-DLR01-010-BE-02 | supporting unit test | DealerConsoleAuditEvents: names |
| 4 | ST-DLR01-010-BE-03 | TC-DLR01-010-S01 | DealerConsoleLimiter: assertPage, assertExport |
| 5 | ST-DLR01-010-BE-05 | supporting unit test | DealerConsoleAuditSpec: assertEveryEventWritten, assertPageLimit, assertExportRateLimit |

## 5. The sub-tasks

### ST-DLR01-010-BE-01 DealerConsoleAudit

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/dealer-console-audit.service.ts` (new). Test file: `libs/reports/src/services/dealer-console-audit.service.spec.ts`. |
| Classes and methods | DealerConsoleAudit: record |
| What to do | **Call AuditWriter, AuditChainVerifier** (LLD-EPIC-PLT-01) for control A09; do not rebuild it.<br>`record`:<br>1. The event name must be in DealerConsoleAuditEvents.names (dashboard read, coupon list read, export started and downloaded, unanswered list read, handled mark and clear, pass-on, formula saved, score read).<br>2. Mask personal fields (LogMasker.mask).<br>3. AuditWriter.record in the caller's transaction; a failed entry rolls a changing action back (AuditWriteFailedException) and the chain makes a past entry impossible to change or remove unnoticed (AuditChainVerifier).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); AuditChainVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-012-BE-05); DealerConsoleAuditEvents.names (ST-DLR01-010-BE-02); AuditWriteFailedException (LLD-EPIC-PLT-01, ST-PLT01-012-BE-08) |
| Test first | Cases TC-DLR01-010-J01, TC-DLR01-010-P01, TC-DLR01-010-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-console-audit.service.ts` |
| OWASP | A09 · AC-SEC-DLR01-X-14 · The audit log records it; an entry cannot be changed or removed unnoticed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-010-J01, TC-DLR01-010-P01, TC-DLR01-010-S02). The security test TC-DLR01-010-S02 of AC-SEC-DLR01-X-14 passes, and `@owasp A09 AC-SEC-DLR01-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-010-BE-02 DealerConsoleAuditEvents

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/constants/dealer-console-audit-events.ts` (new). Test file: `libs/reports/src/constants/dealer-console-audit-events.spec.ts`. |
| Classes and methods | DealerConsoleAuditEvents: names |
| What to do | 1. Declare: dashboard read, coupon list read, export started, export downloaded, unanswered list read, question handled, handled cleared, question passed on, formula saved, score read.<br>2. AuditWriter accepts only a name from this list. |
| Depends on | AuditWriter (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-010. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/constants/dealer-console-audit-events.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-010-BE-03 DealerConsoleLimiter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/dealer-console-limiter.service.ts` (new). Test file: `libs/reports/src/services/dealer-console-limiter.service.spec.ts`. |
| Classes and methods | DealerConsoleLimiter: assertPage, assertExport |
| What to do | **Call RequestLimitsPolicy, RateLimiter** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`assertPage`: RequestLimitsPolicy.assertWithin(pageSize) against DealerConsoleLimits.maxPageSize before any read: more rows than the limit is refused or limited with a clear message.<br>`assertExport`: RateLimiter.hit(dealer key, export rule of DealerConsoleLimits); over the limit: RateLimitedException (429, clear message). |
| Depends on | RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); DealerConsoleLimits.maxPageSize (ST-DLR01-010-BE-04); RateLimitedException (LLD-EPIC-PLT-01, ST-PLT01-007-BE-07) |
| Test first | Cases TC-DLR01-010-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-console-limiter.service.ts` |
| OWASP | A04 · AC-SEC-DLR01-X-09 · It is refused or limited with a clear message |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-010-S01). The security test TC-DLR01-010-S01 of AC-SEC-DLR01-X-09 passes, and `@owasp A04 AC-SEC-DLR01-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-010-BE-04 DealerConsoleLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/dealer-console-limits.ts` (new). Test file: `config/dealer-console-limits.spec.ts`. |
| Classes and methods | DealerConsoleLimits: maxPageSize, exportsPerHour |
| What to do | `maxPageSize`: Return 50 rows (suggested).<br>`exportsPerHour`: Return 5 exports per dealer per hour (suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-DLR01-010. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/config/dealer-console-limits.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-010-BE-05 DealerConsoleAuditSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/dealer-console-audit.spec.ts` (new). Test file: `tests/api/dealer-console-audit.spec.spec.ts`. |
| Classes and methods | DealerConsoleAuditSpec: assertEveryEventWritten, assertPageLimit, assertExportRateLimit |
| What to do | `assertEveryEventWritten`: For each name in DealerConsoleAuditEvents run the action; expect exactly one audit entry with who, tenant, dealer, action, object and time.<br>`assertPageLimit`:<br>1. Ask for a page above the limit.<br>2. Expect the refusal and an audit-free read (nothing returned).<br>`assertExportRateLimit`:<br>1. Start six exports in an hour as one dealer.<br>2. Expect the sixth refused with 429 and a clear message, and no job started. |
| Depends on | DealerConsoleAuditEvents (ST-DLR01-010-BE-02) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-010. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-console-audit.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-010-BE-01 | AC-US-DLR01-010-01, AC-US-DLR01-010-03 | TC-DLR01-010-J01, TC-DLR01-010-P01, TC-DLR01-010-S02 | `libs/reports/src/services/dealer-console-audit.service.ts` | section 6, slice 10 |
| ST-DLR01-010-BE-02 | - | - | `libs/reports/src/constants/dealer-console-audit-events.ts` | section 6, slice 10 |
| ST-DLR01-010-BE-03 | AC-US-DLR01-010-02 | TC-DLR01-010-S01 | `libs/reports/src/services/dealer-console-limiter.service.ts` | section 6, slice 10 |
| ST-DLR01-010-BE-04 | - | - | `config/dealer-console-limits.ts` | section 6, slice 10 |
| ST-DLR01-010-BE-05 | - | - | `tests/api/dealer-console-audit.spec.ts` | section 6, slice 10 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
