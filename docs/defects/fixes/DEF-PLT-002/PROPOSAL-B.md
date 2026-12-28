# Proposal B · Migrations and row-level security

Merge task 15. Condition C4: real timestamp names.

**Names.** All 19 files were first committed on 27 Dec 2026 at 11:27. Each gets that time plus its order, one minute apart, so names are unique and run in a fixed order. `certificate` runs before `certificate_file`, which refers to it. The statements inside do not change.

| New name | New name | New name |
|---|---|---|
| 202612271127_create_audit_entry | 202612271134_create_one_time_code_table | 202612271140_create_registration_and_customer_tables |
| 202612271128_create_certificate | 202612271135_create_outbox_entry | 202612271141_create_session |
| 202612271129_create_certificate_file | 202612271136_create_progress_table | 202612271142_create_staff_sign_in_tables |
| 202612271130_create_certificate_serial_counter | 202612271137_create_quiz_answer | 202612271143_create_stage_state |
| 202612271131_create_consent_tables | 202612271138_create_quiz_attempt | 202612271144_create_stored_file |
| 202612271132_create_credential | 202612271139_create_quiz_attempt_lesson | 202612271145_create_tip_state |
| 202612271133_create_idempotency_record | | |

| File | Change |
|---|---|
| 19 migrations and their 19 specs | renamed; in a spec only the import path changes, every case stays (C2) |
| `migrations/index.ts` | new: [the ordered list for Knex](pseudo-code/source-code/backend/migrations/index.ts) (tried) |
| `migrations/run.ts`, `package.json` | [`db:migrate`, `db:rollback` as the owner role](pseudo-code/source-code/backend/migrations/run.ts) (not tried) |
| `migrations/202612271146_create_job_policies.ts`, `docker/db-init/01-roles.sh` | [job role and two policies](pseudo-code/source-code/backend/migrations/202612271146_create_job_policies.ts), **only if Q1 is accepted** (not tried) |

**Row-level security.** The policies are already in the migrations (`TenantPolicyBuilder`, enable and force). The trial proved them on the 24 real tables as `dealer_app`: own tenant reads; another tenant reads, changes, removes and adds nothing; no tenant sees nothing.

**Up and down.** The task 8 test runs up, down all, up again on an empty database: passed in the trial.

**Not checked.** Running the migrate command from the built output (`dist`): the build and path aliases are tied to DEF-PLT-001.
