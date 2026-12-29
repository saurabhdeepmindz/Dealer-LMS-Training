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

## Condition of the owner (29 Dec 2026)

A repository call outside `TransactionHelper.run` must still be bound to the tenant, handled in one shared place; no tenant in context is an error.

**The shared place** (one function of the database library, used by every repository):

```text
inTenant(work):
  joined = currentTransaction()
  IF joined: RETURN work(joined)                 # the tenant is bound already
  RETURN database.transaction(trx):
           rls.bind(trx)                          # requireTenant(): raises when there is no tenant
           RETURN work(trx)                       # database errors go up unchanged
```

It needs no contract change. The customer repository's `insert` additionally runs in a savepoint, because `CustomerProvisioner` catches a failed insert and reads again in the same transaction, and PostgreSQL refuses every statement after an error until it is rolled back. This also needs no contract or service change.

The two cross-tenant calls do not use it: `claimBatch`, `markDone`, `markFailed` and `purgeOlderThan` get the `dealer_jobs` connection.

**Not built yet.** The points below need the owner's answer first. Everything in this section comes from reading the code; none of it has been run.

## Every repository caller and its tenant

"Context" is `TenantContext`, which only `TenantContextInterceptor`, a job's `forTenant` or an explicit `tenant.run` sets.

| Caller | Repositories reached | Where the tenant comes from | With the shared place |
|---|---|---|---|
| Controllers of programme, assessment, certificate, assistant, consent withdrawal, profile, session read, session end, token refresh, and the services under them | most of the 23 | verified caller, set in context by `TenantContextInterceptor` | works **once the interceptor is registered** (see below) |
| `IdempotencyInterceptor` (find, save) | idempotency record | the same context, if the tenant interceptor runs before it | works once ordered so |
| `AuditInterceptor` (no route uses `@Audited` today) | audit entry | the same | works |
| `RegistrationService.register` | registration, customer, consent, audit | dealer token, then `tenant.run` | works |
| `OneTimeCodeService.request` | registration, one-time code, outbox, audit | registration handle, then `tenant.run` | works |
| `CodeVerificationService.verify` | registration, one-time code, customer, consent, session, audit | registration handle, then `tenant.run` | works |
| `SessionCleanup`, `CustomerIdleSweep`, `ProgressRetentionJob`, `AuditChainCheck` | session, progress, audit | tenant list, then `runner.forTenant` (an interface; no implementation yet) | works if S20.2 implements it with `tenant.run` |
| `OutboxProcessor` | outbox entry | all tenants: `dealer_jobs` | works |
| `OutboxWriter.add` | outbox entry | context; joins the caller's transaction | works |
| **`SessionGuard`** | session (through `SessionService.validate`) | token claims, passed as an argument. **No context** | **raises** |
| **`CustomerIdleGuard`** | session, audit | token claims. **No context** | **raises** |
| **`RouteGuard`** | audit (refusal) | `request.caller`. **No context** | **raises** |
| **`TenantOpenGuard`** | session, audit | `request.caller`. **No context** | **raises** |
| **`DownloadPermissionGuard`** | audit (refusal) | `request.caller`. **No context** | **raises** |
| **`CertificateRenderProcessor`** | certificate, certificate file | the outbox message. **No context** | **raises** |
| **`ProgressRetentionJob.auditFailure`** | audit | loop variable, outside `forTenant`. **No context** | **raises** |
| **`RecordPlatformActionCommand`** | audit | `--tenant`. **No context** | **raises** (it would already, in `TransactionHelper.run`) |
| `HolderPolicy`, `LockoutPolicy`, `ResetLinkService`, `PasswordPolicy`, `SecondStepCheck`, `CertificateStoreAdapter`, `purgeOlderThan` | audit, sign-in state, reset link, credential, history, secret, certificate, idempotency | argument | no caller in any app yet |

Guards always run before interceptors in NestJS, so no guard can have the context from the interceptor.

**Found on the way, for S20.2 (DEF-PLT-001).** `SecureBootstrap` registers `securityHeadersInterceptor` and `idempotencyInterceptor` only: nothing registers `TenantContextInterceptor`. As written, it would also refuse the public routes, which have no caller.

## Writes that must survive a refusal

| Write | Where | Inside a transaction that the refusal rolls back? |
|---|---|---|
| Wrong one-time code count (`addTry`) | `CodeVerificationService.check` | No |
| Sign-in failure count (`increment`) | `LockoutPolicy` (no caller yet) | No |
| Refusal audit entries | code verification, consent withdrawal, guards | No: written before or after `tx.run` |
| Family revocation on a reused refresh value | `RefreshRotation` | No: the outcome is returned, the transaction commits, then it throws |
| Expired or idle session ended, then refused | `SessionService.validate`, `CustomerTokenRefresher` | No |
| Anything written by an `@Audited` handler before it refuses | `AuditInterceptor` | Yes, but no route is `@Audited` today |

No change is needed for this.

**A different gap the check showed.** `AuditWriter.record` reads the last entry (which takes a lock until the transaction ends) and then appends. Outside a transaction the two are separate, so the lock is gone before the append and two writers can chain to the same previous entry: the chain check would then report tampering. Holding it needs `AuditWriter` to run both in one transaction.

## Changes to services that need the owner (not made)

| # | Change | Contract changes |
|---|---|---|
| S1 | The five guards, the render processor, the retention failure audit and the platform command run their repository work in `tenantContext.run({ tenantId })` with the tenant they already verified; each gets `TenantContext` injected. The command also checks `--tenant` is a UUID. | none |
| S2 | `AuditWriter.record` runs `last` and `append` in one transaction (`TransactionHelper` injected). | none |

The other way for S1, without touching callers, is for the shared place to take the tenant from the repository's `tenantId` argument when there is no context. It is not proposed: row-level security would then trust whatever the code passes, and it is against the condition.

## Integration tests of the condition (with the merge of C)

As `dealer_app`, with no outer transaction: every service in the table that "works", one case each, reading its row back; a case per guard and job after S1; a call with no tenant raises; two audit writes at once keep one chain (S2); a duplicate customer insert inside sign-in finds the winner.

