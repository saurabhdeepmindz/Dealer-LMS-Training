# Proposal A · Packages, settings, connection, tenant transaction

Merge tasks 13 and 14. Condition C3: the application connects as `dealer_app`.

| File | Change | Marked copy |
|---|---|---|
| `backend/package.json`, lock file | Runtime dependencies `knex` 3.3.0, `objection` 3.9.6, `pg` 8.23.1, **saved exact** (the supply-chain test `TC-PLT01-015-S03` requires it) | `CHANGE.diff` |
| `backend/config/database.ts` | `DatabaseSettings` for the roles app, owner, jobs; TLS from `DatabaseTlsConfig` | [pseudo-code](pseudo-code/source-code/backend/config/database.ts) (not tried) |
| `libs/database/src/services/database.factory.ts` | new: `createDatabase` | [pseudo-code and code](pseudo-code/source-code/backend/libs/database/src/services/database.factory.ts) |
| `libs/database/src/services/knex-transaction-runner.service.ts` | new: `KnexTransactionRunner` | [pseudo-code and code](pseudo-code/source-code/backend/libs/database/src/services/knex-transaction-runner.service.ts) |
| `libs/database/src/services/transaction-helper.service.ts` | add `currentTransaction()` | [pseudo-code and code](pseudo-code/source-code/backend/libs/database/src/services/transaction-helper.service.ts) |
| `libs/database/src/module.ts`, `index.ts` | provide the connection and the helper; export the new names | [pseudo-code](pseudo-code/source-code/backend/libs/database/src/module.ts) (not tried) |

**Security.** A query outside a transaction with a bound tenant returns no tenant row (the policy compares with an unset value). The tenant is set for the transaction only, so it does not stay on a pooled connection. Settings come from the environment; no password in code.

**Tests of the merge.** Task 8 tests; new: a second transaction on the same pooled connection sees no tenant; TLS options are passed for every environment that is not local.
