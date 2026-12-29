// @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
// @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
// @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/tenant-database.service.ts
// @lld-synced   v0.1
// @status       built
// @story        US-PLT01-006 (DEF-PLT-002)
// @subtask      none (defect fix)
// @contract     none
// TenantDatabase(database, rls).run(work)
//   IF a transaction is open: RETURN work(it)
//   RETURN database.transaction(trx: rls.bind(trx); work(trx))      # bind raises with no tenant in context
// columnsOf(row): the entries of row whose value is not undefined
