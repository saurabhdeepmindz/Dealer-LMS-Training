/**
 * @file    202612300901_add_record_timestamps.ts
 * @module  Migrations
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-19
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-PLT-01 section 5a
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_record_timestamps.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: every changeable table gets created_at and updated_at; a trigger moves updated_at on each change.
 * A row written before this migration holds the time of the upgrade, not the time it was made.
 */
import type { StatementRunner } from '@libs/database';

/** Tables that have neither time, then those that already have one of the two. */
const NEITHER = ['one_time_code', 'consent_record', 'session', 'sign_in_attempt_state', 'second_step_secret', 'progress', 'quiz_attempt', 'quiz_answer', 'certificate', 'certificate_file', 'certificate_serial_counter'];
const HAS_CREATED = ['customer', 'registration', 'reset_link', 'outbox_entry'];
const HAS_UPDATED = ['stage_state', 'tip_state'];

const added: ReadonlyArray<readonly [table: string, column: string]> = [
  ...[...NEITHER, ...HAS_UPDATED].map((t) => [t, 'created_at'] as const),
  ...[...NEITHER, ...HAS_CREATED].map((t) => [t, 'updated_at'] as const),
];
const ALL = [...NEITHER, ...HAS_CREATED, ...HAS_UPDATED];

export class AddRecordTimestampsMigration {
  async up(db: StatementRunner): Promise<void> {
    for (const [table, column] of added) await db.raw('ALTER TABLE ?? ADD COLUMN ?? timestamptz NOT NULL DEFAULT now()', [table, column]);
    // A time the application gives itself (stage and tip states) is kept; otherwise the database sets it.
    await db.raw(`CREATE FUNCTION touch_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.updated_at IS NOT DISTINCT FROM OLD.updated_at THEN NEW.updated_at := now(); END IF;
  RETURN NEW;
END $$`);
    for (const table of ALL) await db.raw('CREATE TRIGGER ?? BEFORE UPDATE ON ?? FOR EACH ROW EXECUTE FUNCTION touch_updated_at()', [`${table}_touch_updated_at`, table]);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...ALL].reverse()) await db.raw('DROP TRIGGER IF EXISTS ?? ON ??', [`${table}_touch_updated_at`, table]);
    await db.raw('DROP FUNCTION IF EXISTS touch_updated_at()');
    for (const [table, column] of [...added].reverse()) await db.raw('ALTER TABLE ?? DROP COLUMN ??', [table, column]);
  }
}
