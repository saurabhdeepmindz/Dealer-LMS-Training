# Proposal C · The 23 repositories as ObjectionJS models on Knex

Merge tasks 16 to 21. Conditions C1 and C2.

**Pattern** ([session repository, tried](pseudo-code/source-code/backend/libs/identity/src/repositories/session/database.ts)):

- The contract file does not change. Only the constructor of the database class takes `Knex` in place of `SqlRunner`.
- Each query joins the open transaction (`currentTransaction()`), where the tenant is bound.
- Each method keeps its tenant condition: the policy is the second wall, not the only one.
- Values are always bound. Where a statement needs `knex.raw`, it uses `?` bindings.

**Models** ([BaseModel](pseudo-code/source-code/backend/libs/database/src/models/base.model.ts) extends the ObjectionJS `Model`). Seen in the trial: `toJSON` in `Credential` and `Session` and the return of `AuditEntry.from` need a type-only change; a field never set must be left out of the statement. To handle in the merge: two-column ids, `jsonb` values.

## Repositories and the specs that change

The case names stay; each rewritten case runs on PostgreSQL and checks the stored or returned rows where it checked the SQL text before. A case that checked an order or a lock is kept as a check on a real database (two transactions where needed). No case is dropped or skipped.

| Library | Repository | Cases today | Note |
|---|---|---|---|
| assessment | quiz-answer | 6 | join in `answeredQuestionIds`; `::timestamptz` values |
| assessment | quiz-attempt-lesson | 3 |  |
| assessment | quiz-attempt | 8 | count; guarded updates; `CASE` through `knex.raw` with bindings |
| audit | audit-entry | 6 | advisory lock through `knex.raw`; insert a plain copy (the entry is frozen) |
| certificates | certificate-file | 7 | `onConflict().ignore()` |
| certificates | certificate-serial-counter | 4 | `onConflict().merge()` with a raw increment; two-column id |
| certificates | certificate | 9 | advisory lock; counts grouped by status |
| core | idempotency-record | 7 | `onConflict().ignore()`; `"key"` column; clean-up runs as the job role (Q1) |
| database | outbox-entry | 7 | `forUpdate().skipLocked()`; jobs role (Q1); contract unchanged: `add` joins the open transaction |
| identity | consent-notice | 4 | `choices` is jsonb |
| identity | consent-record | 5 | ordered by a `CASE` |
| identity | credential | 5 |  |
| identity | customer | 5 |  |
| identity | one-time-code | 6 | one statement raises tries and locks: `knex.raw` in the patch |
| identity | password-history | 3 |  |
| identity | registration | 4 | `COALESCE` through `knex.raw` |
| identity | reset-link | 5 |  |
| identity | second-step-secret | 3 | two-column id |
| identity | session | 12 | done in the trial: the pattern |
| identity | sign-in-attempt-state | 5 | upsert with raw expressions; two-column id |
| learning | progress | 6 | `forUpdate`; upsert; delete with a limited sub-query |
| learning | stage-state | 5 | upsert |
| learning | tip-state | 6 | upsert; `whereIn` for the lesson list |
| **Total** | 23 | 131 | |

Also changed: none of the contract specs, service specs or in-memory fakes. `plt01-008` (security test): see question Q2 in the [header](FIX-HEADER.md).

**Trial result.** With only the session repository converted, 11 of its 12 old cases fail (they read SQL text from a fake runner) and every other unit test passes.
