// @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
// @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
// @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/database.factory.ts
// @lld-synced   v0.1
// @status       built
// @story        US-PLT01-006 (DEF-PLT-002)
// @subtask      none (defect fix)
// @contract     none
//
// createDatabase(connection, pool = 0..10)
//   RETURN knex(client pg, connection, pool)      # nothing connects until the first statement
