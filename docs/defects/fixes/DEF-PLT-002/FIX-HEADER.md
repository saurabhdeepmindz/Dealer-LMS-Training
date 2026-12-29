# Fix proposal DEF-PLT-002 · No database connection

Proposed 29 Dec 2026, sprint S20.1 (tasks 9 to 11). **29 Dec 2026: accepted (C with a condition). All three merged: C with S1, S2 and the dead-letter change approved by the owner, see [proposal C](PROPOSAL-C.md).**

| Item | Value |
|---|---|
| Defect | DEF-PLT-002, S1, Design (prevention PA-03) |
| Base LLD | `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (with section 3a); [marked copy](LLD-EPIC-PLT-01-security-baseline-v0.1-fix-DEF-PLT-002.md) |
| Base commit | `1ec1b16a` |
| Failing tests | `npm run test:int`: migrations, one repository, tenant isolation (`integration/defect-red.log`) |
| Proposals | [A: connection](PROPOSAL-A.md) · [B: migrations and row-level security](PROPOSAL-B.md) · [C: repositories](PROPOSAL-C.md) |
| Tried | In a throwaway worktree: **31 of 31 integration tests pass**; 3815 of 3826 unit tests pass, and the 11 that fail are cases of the old session repository spec, which C rewrites; runtime audit 0 |
| Not tried | database settings and TLS wiring, the module provider, the migrate command, the job role, the other 22 repositories |

The tried change is in [CHANGE.diff](CHANGE.diff). Run logs: `docs/releases/R10.5/sprints/S20.1/test-results/integration/proposal-trial-*.log`.

## Decisions needed at the review (task 12)

| # | Question | Proposed |
|---|---|---|
| Q1 | The outbox dispatcher and the idempotency clean-up work across tenants. Under forced row-level security the application role sees **no rows** there, silently. How may they work? | A third role `dealer_jobs` with its own policy on `outbox_entry` and `idempotency_record` only (not superuser, owner or BYPASSRLS). Other way: the job binds one tenant at a time, which needs a tenant list that does not exist until EPIC-TNT-01. |
| Q2 | `tests/api/plt01-008-secrets-and-tokens.security.spec.ts` builds the credential repository on a fake SQL runner, so C breaks it. Your approval covered repository tests, not security tests. | Rewrite its storage part to run on PostgreSQL and read the stored row back: same case names, the same hash patterns checked. No expectation is weakened. |
| Q3 | Two security tests import a migration by its old name (`plt01-008`, `plt01-012`). | Change the import path only. |
| Q4 | A foreign-key check ignores row-level security, so `certificate_file` could point at another tenant's certificate. | Make the reference `(tenant_id, certificate_id)` in the same merge. Not part of the defect; say no to leave it. |
| Q5 | ObjectionJS 4.4.6 is the latest; the HLD decided version 3. | Stay on 3 (3.9.6, tried). |

## Left for later, on purpose

- `SqlRunner` stays as a type that the outbox contract and two security tests name (`plt01-002`, `plt01-006`). No repository uses it, so contracts stay as they are (C1) and those tests are untouched. Removing the type is a later change with its own approval.
- Putting each repository into the apps belongs to S20.2: no app can start today (DEF-PLT-001).
