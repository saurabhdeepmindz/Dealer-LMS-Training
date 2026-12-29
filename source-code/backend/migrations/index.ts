/**
 * @file    index.ts
 * @module  Migrations
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/index.ts
 * @fix     DEF-PLT-002
 *
 * In plain words: the ordered list of migrations that Knex runs. Knex keeps its own table of what has run.
 */
import type { Knex } from 'knex';
import type { StatementRunner } from '@libs/database';
import { CreateAuditEntryMigration } from './202612271127_create_audit_entry.js';
import { CreateCertificateMigration } from './202612271128_create_certificate.js';
import { CreateCertificateFileMigration } from './202612271129_create_certificate_file.js';
import { CreateSerialCounterMigration } from './202612271130_create_certificate_serial_counter.js';
import { CreateConsentTablesMigration } from './202612271131_create_consent_tables.js';
import { CreateCredentialMigration } from './202612271132_create_credential.js';
import { CreateIdempotencyRecordMigration } from './202612271133_create_idempotency_record.js';
import { CreateOneTimeCodeTableMigration } from './202612271134_create_one_time_code_table.js';
import { CreateOutboxEntryMigration } from './202612271135_create_outbox_entry.js';
import { CreateProgressMigration } from './202612271136_create_progress_table.js';
import { CreateQuizAnswerMigration } from './202612271137_create_quiz_answer.js';
import { CreateQuizAttemptMigration } from './202612271138_create_quiz_attempt.js';
import { CreateQuizAttemptLessonMigration } from './202612271139_create_quiz_attempt_lesson.js';
import { CreateRegistrationAndCustomerTablesMigration } from './202612271140_create_registration_and_customer_tables.js';
import { CreateSessionMigration } from './202612271141_create_session.js';
import { CreateStaffSignInTablesMigration } from './202612271142_create_staff_sign_in_tables.js';
import { CreateStageStateMigration } from './202612271143_create_stage_state.js';
import { CreateStoredFileMigration } from './202612271144_create_stored_file.js';
import { CreateTipStateMigration } from './202612271145_create_tip_state.js';
import { CreateJobPoliciesMigration } from './202612271146_create_job_policies.js';
import { CreatePlatformTenantGuardMigration } from './202612291000_create_platform_tenant_guard.js';

type Migration = new () => { up(db: StatementRunner): Promise<void>; down(db: StatementRunner): Promise<void> };
type Step = readonly [name: string, migration: Migration];

/** Every migration, in the order it runs. A new file is added here; the integration test fails if a table is missing. */
const STEPS: readonly Step[] = [
  ['202612271127_create_audit_entry', CreateAuditEntryMigration],
  ['202612271128_create_certificate', CreateCertificateMigration],
  ['202612271129_create_certificate_file', CreateCertificateFileMigration],
  ['202612271130_create_certificate_serial_counter', CreateSerialCounterMigration],
  ['202612271131_create_consent_tables', CreateConsentTablesMigration],
  ['202612271132_create_credential', CreateCredentialMigration],
  ['202612271133_create_idempotency_record', CreateIdempotencyRecordMigration],
  ['202612271134_create_one_time_code_table', CreateOneTimeCodeTableMigration],
  ['202612271135_create_outbox_entry', CreateOutboxEntryMigration],
  ['202612271136_create_progress_table', CreateProgressMigration],
  ['202612271137_create_quiz_answer', CreateQuizAnswerMigration],
  ['202612271138_create_quiz_attempt', CreateQuizAttemptMigration],
  ['202612271139_create_quiz_attempt_lesson', CreateQuizAttemptLessonMigration],
  ['202612271140_create_registration_and_customer_tables', CreateRegistrationAndCustomerTablesMigration],
  ['202612271141_create_session', CreateSessionMigration],
  ['202612271142_create_staff_sign_in_tables', CreateStaffSignInTablesMigration],
  ['202612271143_create_stage_state', CreateStageStateMigration],
  ['202612271144_create_stored_file', CreateStoredFileMigration],
  ['202612271145_create_tip_state', CreateTipStateMigration],
  ['202612271146_create_job_policies', CreateJobPoliciesMigration],
  ['202612291000_create_platform_tenant_guard', CreatePlatformTenantGuardMigration],
];

const runner = (db: Knex): StatementRunner => ({ raw: async (sql: string) => db.raw(sql) });

export const migrationSource: Knex.MigrationSource<Step> = {
  getMigrations: async () => [...STEPS],
  getMigrationName: ([name]) => name,
  getMigration: async ([, Migration]) => ({
    up: (db: Knex) => new Migration().up(runner(db)),
    down: (db: Knex) => new Migration().down(runner(db)),
  }),
};
