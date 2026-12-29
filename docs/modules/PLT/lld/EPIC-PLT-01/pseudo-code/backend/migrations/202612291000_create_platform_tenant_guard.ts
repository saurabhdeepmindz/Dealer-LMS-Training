// @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
// @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
// @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/202612291000_create_platform_tenant_guard.ts
// @lld-synced   v0.1
// @status       built
// @story        US-PLT01-006 (DEF-PLT-006)
// @subtask      none (defect fix)
// @contract     none
// up:   FOR each base table with tenant_id except audit_entry: ADD CHECK (tenant_id <> PLATFORM_TENANT_ID)
// down: drop those checks
