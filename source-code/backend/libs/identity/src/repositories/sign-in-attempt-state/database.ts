/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SignInAttemptStateRepository on the database, as ObjectionJS queries on Knex. The count is made in one statement
 * (insert or update), so two failed sign-ins at the same moment both count; every statement names the tenant; values go as bindings only.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { SignInAttemptState } from '../../models/sign-in-attempt-state.model.js';
import { SignInAttemptStateRepository } from './contract.js';
import type { FailureInput } from './contract.js';

const COLUMNS = ['tenant_id', 'account_id', 'failed_count', 'last_failed_at', 'locked_until'];
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toState = (row: object): SignInAttemptState => {
  const r = columnsOf(row);
  return SignInAttemptState.from({ tenant_id: r.tenant_id as string, account_id: r.account_id as string, failed_count: Number(r.failed_count), last_failed_at: iso(r.last_failed_at), locked_until: iso(r.locked_until) });
};

/** The count inside the window: one more, or 1 when the last failure is older than the window start (the first binding). */
const NEW_COUNT = 'CASE WHEN sign_in_attempt_state.last_failed_at IS NULL OR sign_in_attempt_state.last_failed_at < ? THEN 1 ELSE sign_in_attempt_state.failed_count + 1 END';

export class DatabaseSignInAttemptStateRepository extends SignInAttemptStateRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async find(tenantId: string, accountId: string): Promise<SignInAttemptState | undefined> {
    return this.db.run(async (trx) => {
      const row = await SignInAttemptState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('account_id', accountId).first();
      return row ? toState(row) : undefined;
    });
  }

  override async increment(i: FailureInput): Promise<SignInAttemptState> {
    return this.db.run(async (trx) => {
      const rows = await trx(SignInAttemptState.tableName)
        .insert({
          tenant_id: i.tenantId,
          account_id: i.accountId,
          failed_count: 1,
          last_failed_at: i.at,
          locked_until: trx.raw('CASE WHEN 1 >= ? THEN ?::timestamptz ELSE NULL END', [i.maxFailures, i.lockedUntil]),
        })
        .onConflict(['tenant_id', 'account_id'])
        .merge({
          failed_count: trx.raw(NEW_COUNT, [i.windowStart]),
          last_failed_at: i.at,
          locked_until: trx.raw(`CASE WHEN ${NEW_COUNT} >= ? THEN ?::timestamptz ELSE sign_in_attempt_state.locked_until END`, [i.windowStart, i.maxFailures, i.lockedUntil]),
        })
        .returning(COLUMNS);
      if (!rows[0]) throw new Error('SignInAttemptStateRepository.increment: the database gave no row back');
      return toState(rows[0] as object);
    });
  }

  override async reset(tenantId: string, accountId: string): Promise<void> {
    await this.db.run(async (trx) => {
      await SignInAttemptState.query(trx).delete().where('tenant_id', tenantId).where('account_id', accountId);
    });
  }
}
