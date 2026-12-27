/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SignInAttemptStateRepository on the database, through the small SqlRunner door. The count is made in one statement
 * (insert or update), so two failed sign-ins at the same moment both count; every statement names the tenant; values go as bindings only.
 */
import type { SqlRunner } from '@libs/database';
import { SignInAttemptState } from '../../models/sign-in-attempt-state.model.js';
import { SignInAttemptStateRepository } from './contract.js';
import type { FailureInput } from './contract.js';

const COLUMNS = 'tenant_id, account_id, failed_count, last_failed_at, locked_until';
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toState = (row: Record<string, unknown>): SignInAttemptState =>
  SignInAttemptState.from({ tenant_id: row.tenant_id as string, account_id: row.account_id as string, failed_count: Number(row.failed_count), last_failed_at: iso(row.last_failed_at), locked_until: iso(row.locked_until) });

const NEW_COUNT = 'CASE WHEN sign_in_attempt_state.last_failed_at IS NULL OR sign_in_attempt_state.last_failed_at < $4 THEN 1 ELSE sign_in_attempt_state.failed_count + 1 END';
const INCREMENT =
  `INSERT INTO sign_in_attempt_state (${COLUMNS}) VALUES ($1, $2, 1, $3, CASE WHEN 1 >= $5 THEN $6::timestamptz ELSE NULL END) ` +
  `ON CONFLICT (tenant_id, account_id) DO UPDATE SET failed_count = ${NEW_COUNT}, last_failed_at = $3, ` +
  `locked_until = CASE WHEN ${NEW_COUNT} >= $5 THEN $6::timestamptz ELSE sign_in_attempt_state.locked_until END RETURNING ${COLUMNS}`;

export class DatabaseSignInAttemptStateRepository extends SignInAttemptStateRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, accountId: string): Promise<SignInAttemptState | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM sign_in_attempt_state WHERE tenant_id = $1 AND account_id = $2`, [tenantId, accountId]);
    return res.rows[0] ? toState(res.rows[0]) : undefined;
  }

  override async increment(i: FailureInput): Promise<SignInAttemptState> {
    const res = await this.db.query<Record<string, unknown>>(INCREMENT, [i.tenantId, i.accountId, i.at, i.windowStart, i.maxFailures, i.lockedUntil]);
    if (!res.rows[0]) throw new Error('SignInAttemptStateRepository.increment: the database gave no row back');
    return toState(res.rows[0]);
  }

  override async reset(tenantId: string, accountId: string): Promise<void> {
    await this.db.query('DELETE FROM sign_in_attempt_state WHERE tenant_id = $1 AND account_id = $2', [tenantId, accountId]);
  }
}
