/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @contract none
 * @status  built
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { StageState } from '../../models/stage-state.model.js';
import type { StageStateRow } from '../../models/stage-state.model.js';
import { StageStateRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, stage_id, state, done_at, updated_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toState = (r: Record<string, unknown>): StageState =>
  StageState.from({ ...r, done_at: r.done_at === null || r.done_at === undefined ? null : iso(r.done_at), updated_at: iso(r.updated_at) } as unknown as StageStateRow);

/** The stage_state table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseStageStateRepository extends StageStateRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, customerId: string, stageId: string): Promise<StageState | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM stage_state WHERE tenant_id = $1 AND customer_id = $2 AND stage_id = $3`, [tenantId, customerId, stageId]);
    return res.rows[0] ? toState(res.rows[0]) : undefined;
  }

  override async listByCustomer(tenantId: string, customerId: string): Promise<StageState[]> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM stage_state WHERE tenant_id = $1 AND customer_id = $2 ORDER BY updated_at, stage_id`, [tenantId, customerId]);
    return res.rows.map(toState);
  }

  override async upsert(tenantId: string, row: StageStateRow): Promise<StageState> {
    if (row.tenant_id !== tenantId) throw new Error('StageState: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO stage_state (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6::timestamptz, $7::timestamptz) ON CONFLICT (tenant_id, customer_id, stage_id) DO UPDATE SET state = EXCLUDED.state, done_at = EXCLUDED.done_at, updated_at = EXCLUDED.updated_at RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.customer_id, row.stage_id, row.state, row.done_at, row.updated_at],
    );
    return toState(res.rows[0] as Record<string, unknown>);
  }
}
