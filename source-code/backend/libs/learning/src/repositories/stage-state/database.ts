/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @contract none
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { StageState } from '../../models/stage-state.model.js';
import type { StageStateRow } from '../../models/stage-state.model.js';
import { StageStateRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'stage_id', 'state', 'done_at', 'updated_at'];
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toState = (row: object): StageState => {
  const r = columnsOf(row);
  return StageState.from({ ...r, done_at: r.done_at === null || r.done_at === undefined ? null : iso(r.done_at), updated_at: iso(r.updated_at) } as unknown as StageStateRow);
};

/** The stage_state table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseStageStateRepository extends StageStateRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async find(tenantId: string, customerId: string, stageId: string): Promise<StageState | undefined> {
    return this.db.run(async (trx) => {
      const row = await StageState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).where('stage_id', stageId).first();
      return row ? toState(row) : undefined;
    });
  }

  override async listByCustomer(tenantId: string, customerId: string): Promise<StageState[]> {
    return this.db.run(async (trx) => (await StageState.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId).orderBy('updated_at').orderBy('stage_id')).map(toState));
  }

  override async upsert(tenantId: string, row: StageStateRow): Promise<StageState> {
    if (row.tenant_id !== tenantId) throw new Error('StageState: a row for another tenant is refused');
    return this.db.run(async (trx) => {
      const [saved] = await trx(StageState.tableName)
        .insert({ id: row.id, tenant_id: tenantId, customer_id: row.customer_id, stage_id: row.stage_id, state: row.state, done_at: row.done_at, updated_at: row.updated_at })
        .onConflict(['tenant_id', 'customer_id', 'stage_id'])
        .merge(['state', 'done_at', 'updated_at'])
        .returning(COLUMNS);
      return toState(saved as object);
    });
  }
}
