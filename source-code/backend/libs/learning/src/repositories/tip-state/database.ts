/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @contract none
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { TipState } from '../../models/tip-state.model.js';
import type { TipStateRow } from '../../models/tip-state.model.js';
import { TipStateRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'lesson_id', 'tip_index', 'state', 'updated_at'];
const toState = (row: object): TipState => {
  const r = columnsOf(row);
  return TipState.from({ ...r, updated_at: new Date(r.updated_at as string | Date).toISOString() } as unknown as TipStateRow);
};

/** The tip_state table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseTipStateRepository extends TipStateRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async find(tenantId: string, customerId: string, lessonId: string, tipIndex: number): Promise<TipState | undefined> {
    return this.db.run(async (trx) => {
      const row = await TipState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).where('lesson_id', lessonId).where('tip_index', tipIndex).first();
      return row ? toState(row) : undefined;
    });
  }

  override async listByLesson(tenantId: string, customerId: string, lessonId: string): Promise<TipState[]> {
    return this.db.run(async (trx) => (await TipState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).where('lesson_id', lessonId).orderBy('tip_index')).map(toState));
  }

  override async listByStage(tenantId: string, customerId: string, lessonIds: readonly string[]): Promise<TipState[]> {
    if (lessonIds.length === 0) return [];
    return this.db.run(async (trx) =>
      (await TipState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).whereRaw('lesson_id = ANY(?::uuid[])', [[...lessonIds]] as never).orderBy('lesson_id').orderBy('tip_index')).map(toState),
    );
  }

  override async upsert(tenantId: string, row: TipStateRow): Promise<TipState> {
    if (row.tenant_id !== tenantId) throw new Error('TipState: a row for another tenant is refused');
    return this.db.run(async (trx) => {
      const [saved] = await trx(TipState.tableName)
        .insert({ id: row.id, tenant_id: tenantId, customer_id: row.customer_id, lesson_id: row.lesson_id, tip_index: row.tip_index, state: row.state, updated_at: row.updated_at })
        .onConflict(['tenant_id', 'customer_id', 'lesson_id', 'tip_index'])
        .merge(['state', 'updated_at'])
        .returning(COLUMNS);
      return toState(saved as object);
    });
  }
}
