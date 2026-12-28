// @fix DEF-PLT-002 (proposal B) · pseudo-code
// source-code/backend/migrations/202612271146_create_job_policies.ts
//
// up: GRANT SELECT, UPDATE ON outbox_entry TO dealer_jobs; GRANT SELECT, DELETE ON idempotency_record TO dealer_jobs
//     CREATE POLICY outbox_entry_jobs ON outbox_entry TO dealer_jobs USING (true) WITH CHECK (true)
//     CREATE POLICY idempotency_record_jobs ON idempotency_record TO dealer_jobs USING (true)
// down: drop both policies and revoke.
// The isolation test then expects 1 policy for dealer_app on every table, and these 2 extra ones for dealer_jobs only.

// NOT TRIED: no code yet; it is written test-first in the merge task.
