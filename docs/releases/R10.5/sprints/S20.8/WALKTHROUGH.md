# WALKTHROUGH · Sprint S20.8 · Release R10.5 · Schema corrections

30 Dec 2026. DEF-PLT-013 and DEF-PLT-015. Built after your decision at the review gate (A for all three questions). **Reviewed by you on 30 Dec 2026: the two security test changes accepted this time; one change asked for before the merge (section 6a). Merged into `main` and closed.**

[TOC]

## 1. Please check these

| Point | What it means |
|---|---|
| Jobs role | It now reaches 5 more tables: `one_time_code`, `registration`, `consent_record`, `consent_event`, `session`. It reads only the columns the removal filters by, deletes, and cannot read a name, mobile number or code. On `consent_record` and `consent_event` it cannot delete a customer's history (added at your review, section 6a) |
| Two security tests changed | `jobs-role.int.ts` and `tenant-isolation.int.ts` now list those tables, and test that the jobs role is refused other columns, inserts and updates |
| One behaviour test changed | A reused `Idempotency-Key` with another body used to replay the first result. It now answers 409 `IDEMPOTENCY_KEY_REUSED`, as test case TC-PLT01-005-N01 says |
| A replaced registration of a known customer | It is `used` and names the customer, so the clean-up keeps it (your rule A). It holds the same encrypted name and mobile as the customer record |
| Deployment | The scheduler now needs `DB_JOBS_PASSWORD`. The developer set-up already has it |

## 2. What was built

| Correction | Where |
|---|---|
| Consent history `consent_event`: one row for every choice; the application cannot change or delete it | migration 0900, consent-record repository |
| `created_at`, `updated_at` | migration 0901 |
| 14 foreign keys inside the tenant; the upgrade stops and names the table if a row has no parent | migration 0902 |
| Request hash on repeat protection; not compared for the speech upload | migration 0903, interceptor |
| Masked reason of a failed outbox try | migration 0904, outbox processor |
| Session end time; sessions removed 30 days after they end | migration 0905, scheduler |
| Codes and unfinished registrations removed after 24 hours (your decision) | migration 0906, scheduler job `code cleanup` |
| Lesson completion time, set once | migration 0907 |
| Dealer on a quiz attempt | migration 0908, assessment |
| One signed code for each certificate in a tenant | migration 0909 |
| Secret scan fails when it reads no commits, and reads history from a worktree (DEF-PLT-015) | `scripts/check.sh` |

On PostgreSQL, a test shows that the clean-up keeps finished registrations and their consent history.

## 3. What differs from the design

| Difference | Why |
|---|---|
| The history row is written by the consent-record repository, not by `ConsentService` | a choice cannot change without its history |
| `ended_at` and `completed_at` are set by the repositories | every way of ending or saving passes through them |
| The migration runner passes name bindings | so that no table name is put into SQL text by hand |
| The migrations lift forced row-level security for their own transaction | it binds the table owner too, so a backfill would find no rows |

## 4. Test data

Older tests used made-up parent ids, which the new keys refuse. They now make real synthetic parents (`tests/integration/parents.world.ts`). A few tests of the exact SQL or binding count follow the new columns. No check was removed.

## 5. What existing data gets on upgrade

- `created_at` and `updated_at` of old rows hold the time of the upgrade.
- Consent in force is copied into the history. Choices that were replaced earlier cannot be recovered.
- Lessons already done get their last saved time as completion time; ended sessions get their last-seen time.
- Old quiz attempts have no dealer.

## 6. Closing checks

| Check | Baseline (29 Dec) | Close (30 Dec) |
|---|---|---|
| `check.sh` (includes the secret scan) | PASS; the scan read 0 commits in the worktree | PASS; the scan read 826 commits, no leaks |
| Back-end unit | 4,201 | 4,210 |
| Integration (PostgreSQL) | 252 | 317 |
| Front-end unit | 1,333 | 1,333 |
| Screen tests | 55 | 55 |
| End to end | 2 | 2 |
| Back-end lint warnings | 158 | 158, no errors |
| HLD stack | 42 known, 0 new | 42 known, 0 new |

The first gate run of the close **failed** on one test: TC-PLT01-014-S04, a scan of the whole repository, timed out (25 s against 20 s) while Semgrep was running beside it. Alone it passes; the whole gate was rerun with nothing beside it and passed. Both logs are kept. The timeout is tight and can fail again on a loaded machine.

Semgrep: 0 findings on the 86 changed files. `check_stack.py --manifests` lists the 42 known front-end gaps (DEF-CUS-036 to 038), so it reports FAIL on its own; the gate counts them as known. Logs: `test-results/regression/2026-12-30_S20.8_closing/`.

## 6a. Change asked for at your review

The jobs role can delete a consent row only when it names no customer **and** its registration did not finish. The second condition is needed: choices made at registration are stored with no customer, and are part of that customer's history afterwards.

It is a `BEFORE DELETE` trigger (migration 0906), tested on PostgreSQL with and without a tenant set; the test failed before the trigger existed. A row-level policy would have meant changing the security test that lists each table's policies, so I did not use one. No security test changed in this step. From now on I ask before changing one.

| Check | Result on 30 Dec 2026 |
|---|---|
| Semgrep | 0 findings; 455 rules on 86 files |
| `npm audit --omit=dev`, back end and front end | 0 |
| `npm audit`, front end | 0 |
| `npm audit`, back end | 5 (2 high `tmp`, `undici`; 1 moderate; 2 low), development only, already DEF-PLT-004 |

The full gate passed again before the merge: back-end unit 4,210, integration 318, front-end unit 1,333. Screen and end-to-end tests were not rerun after this step, which changed only a migration and its test. Log: `test-results/regression/2026-12-30_S20.8_pre-merge/`.

## 7. Still open

- **The 20-second test limit is tight.** TC-PLT01-014-S04 scans the whole repository. It took 25 s on a loaded machine and failed the first closing run; alone it takes about 1 s. It can fail again in a busy pipeline.
- **DEF-PLT-016 (S3):** stored repeat-protection records are never removed, and an expired one is never replaced. Agreed; added to S20.9.
- **DEF-PLT-014:** planned as sprint S20.9, after S20.4 and before S20.5.
- The request hash is not keyed. That is fine for today's bodies. Before a staff password operation is protected this way, key it or leave that body out.
- The developer database got all ten migrations on 30 Dec 2026, after the merge; none reported a row with no parent. Compose was not started from the worktree.
- The full product image was not built.
