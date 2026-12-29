/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @contract API-PRG-02, API-PRG-04
 * @status  built
 * @since   2026-12-27
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 * @fix     DEF-PLT-013 (2026-12-30): completed_at is set the first time a lesson is done and never changed.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { Progress } from '../../models/progress.model.js';
import type { ProgressRow } from '../../models/progress.model.js';
import { ProgressRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'lesson_id', 'state', 'tip_index', 'saved_at'];
const toProgress = (row: object): Progress => {
  const r = columnsOf(row);
  return Progress.from({ ...r, saved_at: new Date(r.saved_at as string | Date).toISOString() } as unknown as ProgressRow);
};

/** The progress table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseProgressRepository extends ProgressRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async listByCustomer(tenantId: string, customerId: string): Promise<Progress[]> {
    return this.db.run(async (trx) => (await Progress.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).orderBy('saved_at').orderBy('lesson_id')).map(toProgress));
  }

  override async findForUpdate(tenantId: string, customerId: string, lessonId: string): Promise<Progress | undefined> {
    return this.db.run(async (trx) => {
      const row = await Progress.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).where('lesson_id', lessonId).forUpdate().first();
      return row ? toProgress(row) : undefined;
    });
  }

  override async upsertStep(tenantId: string, row: ProgressRow): Promise<Progress> {
    if (row.tenant_id !== tenantId) throw new Error('Progress: a row for another tenant is refused');
    return this.db.run(async (trx) => {
      const [saved] = await trx(Progress.tableName)
        .insert({ id: row.id, tenant_id: tenantId, customer_id: row.customer_id, lesson_id: row.lesson_id, state: row.state, tip_index: row.tip_index, saved_at: row.saved_at, completed_at: row.state === 'done' ? row.saved_at : null })
        .onConflict(['tenant_id', 'customer_id', 'lesson_id'])
        .merge({ state: trx.raw('excluded.state'), tip_index: trx.raw('excluded.tip_index'), saved_at: trx.raw('excluded.saved_at'), completed_at: trx.raw('coalesce(progress.completed_at, excluded.completed_at)') })
        .returning(COLUMNS);
      return toProgress(saved as object);
    });
  }

  override async deleteOlderThan(tenantId: string, cutoff: string, limit: number): Promise<number> {
    return this.db.run(async (trx) => {
      const old = Progress.query(trx).select('id').where('tenant_id', tenantId).where('saved_at', '<', cutoff).orderBy('saved_at').limit(limit);
      return Progress.query(trx).delete().where('tenant_id', tenantId).whereIn('id', old);
    });
  }
}
