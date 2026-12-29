// @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
// @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
// @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/knex-transaction-runner.service.ts
// @lld-synced   v0.1
// @status       built
// @story        US-PLT01-006 (DEF-PLT-002)
// @subtask      none (defect fix)
// @contract     none
//
// KnexTransactionRunner(db).transaction(work)
//   RETURN db.transaction(trx: work(trx))          # commit on success, roll back on a throw
