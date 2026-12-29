// @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
// @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
// @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/202612271146_create_job_policies.ts
// @lld-synced   v0.1
// @status       built
// @story        US-PLT01-006 (DEF-PLT-002)
// @subtask      none (defect fix)
// @contract     none
//
// up: GRANT SELECT and UPDATE(status, attempts, next_attempt_at) on outbox_entry to dealer_jobs; policy for dealer_jobs on all rows
//     GRANT SELECT, DELETE on idempotency_record to dealer_jobs; policy for dealer_jobs on all rows
// down: drop both policies; revoke
