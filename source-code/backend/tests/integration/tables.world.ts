/**
 * @file    tables.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: one synthetic row for every table of the platform, in an order that respects the references between
 * them. A table with no row here fails the isolation test, so a new table cannot be left out. Parents come first and every
 * reference points at a row of this list, as the foreign keys require (DEF-PLT-013).
 */
import { randomUUID } from 'node:crypto';

export type Row = Record<string, unknown>;

export function rows(tenantId: string): [string, Row][] {
  const id = () => randomUUID();
  const at = '2026-12-29T10:00:00.000Z';
  const later = '2026-12-29T18:00:00.000Z';
  const certificate = id();
  const customer = id();
  const registration = id();
  const attempt = id();
  const hex = (c: string) => c.repeat(64);
  const all: [string, Row][] = [
    ['audit_entry', { id: id(), kind: 'action', actor_id: 'synthetic-actor', what: 'synthetic', result: 'applied', occurred_at: at, prev_hash: hex('a'), hash: hex('b') }],
    ['customer', { id: customer, customer_code: 'SYN-C-1', dealer_id: id(), name_encrypted: 'synthetic', mobile_encrypted: 'synthetic', mobile_hash: hex('c'), language: 'en', created_at: at }],
    ['registration', { id: registration, handle_hash: hex('d'), dealer_id: id(), device_kind: 'phone', language: 'en', name_encrypted: 'synthetic', mobile_encrypted: 'synthetic', mobile_hash: hex('e'), status: 'new', created_at: at }],
    ['quiz_attempt', { id: attempt, customer_id: customer, status: 'in_progress', question_count: 1, pass_mark_pct: 70, language: 'en', started_at: at }],
    ['certificate', { id: certificate, customer_id: customer, attempt_id: attempt, serial: 'SYN-1', signed_code: 'synthetic', status: 'issued', issued_on: at, holder_name: 'Synthetic Holder', certificate_name: 'Synthetic', issuer: 'Synthetic', design_ref: 'design-1', language: 'en' }],
    ['certificate_file', { id: id(), certificate_id: certificate, kind: 'pdf' }],
    ['certificate_serial_counter', { year: 2026 }],
    ['consent_notice', { id: id(), language: 'en', version: '1', summary: 'synthetic', choices: '[]', never_kept_note: 'synthetic', full_text: 'synthetic', published_at: at }],
    ['consent_event', { id: id(), customer_id: customer, choice: 'messages', given: false, notice_version: '1', language_shown: 'en', changed_at: at }],
    ['consent_record', { id: id(), customer_id: customer, choice: 'messages', given: false, notice_version: '1', language_shown: 'en', changed_at: at }],
    ['credential', { id: id(), owner_id: id(), kind: 'password', hash: 'synthetic', algorithm: 'argon2id' }],
    ['idempotency_record', { id: id(), key: 'synthetic-key', route: '/synthetic', caller_id: id(), result_status: 200, result_body_ref: 'synthetic' }],
    ['one_time_code', { id: id(), registration_id: registration, code_hash: 'synthetic', issued_at: at, expires_at: later, status: 'issued' }],
    ['outbox_entry', { id: id(), effect: 'synthetic', payload: '{}' }],
    ['password_history', { id: id(), account_id: id(), password_hash: 'synthetic', created_at: at }],
    ['progress', { id: id(), customer_id: customer, lesson_id: id(), state: 'seen', saved_at: at }],
    ['quiz_answer', { id: id(), attempt_id: attempt, question_id: id(), question_version: 1, number: 1 }],
    ['quiz_attempt_lesson', { id: id(), attempt_id: attempt, lesson_id: id(), question_count: 1 }],
    ['reset_link', { id: id(), account_id: id(), token_hash: hex('f'), expires_at: later, created_at: at }],
    ['second_step_secret', { account_id: id(), secret_ref: 'synthetic', enrolled_at: at }],
    ['session', { id: id(), owner_id: id(), family_id: id(), refresh_hash: hex('1'), status: 'active', issued_at: at, last_seen_at: at, absolute_expires_at: later }],
    ['sign_in_attempt_state', { account_id: id() }],
    ['stage_state', { id: id(), customer_id: customer, stage_id: id(), state: 'open', updated_at: at }],
    ['stored_file', { id: id(), storage_key: 'synthetic/key', kind: 'pdf', size: 1, checksum: hex('2') }],
    ['tip_state', { id: id(), customer_id: customer, lesson_id: id(), tip_index: 0, state: 'seen', updated_at: at }],
  ];
  return all.map(([table, row]) => [table, { ...row, tenant_id: tenantId }]);
}

export const TABLES = rows('00000000-0000-0000-0000-000000000000').map(([table]) => table);
