/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @contract none
 * @status  built
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { TipState } from '../../models/tip-state.model.js';
import type { TipStateRow } from '../../models/tip-state.model.js';
import { TipStateRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, lesson_id, tip_index, state, updated_at';
const toState = (r: Record<string, unknown>): TipState => TipState.from({ ...r, updated_at: new Date(r.updated_at as string | Date).toISOString() } as unknown as TipStateRow);

/** The tip_state table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseTipStateRepository extends TipStateRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, customerId: string, lessonId: string, tipIndex: number): Promise<TipState | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM tip_state WHERE tenant_id = $1 AND customer_id = $2 AND lesson_id = $3 AND tip_index = $4`, [tenantId, customerId, lessonId, tipIndex]);
    return res.rows[0] ? toState(res.rows[0]) : undefined;
  }

  override async listByLesson(tenantId: string, customerId: string, lessonId: string): Promise<TipState[]> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM tip_state WHERE tenant_id = $1 AND customer_id = $2 AND lesson_id = $3 ORDER BY tip_index`, [tenantId, customerId, lessonId]);
    return res.rows.map(toState);
  }

  override async listByStage(tenantId: string, customerId: string, lessonIds: readonly string[]): Promise<TipState[]> {
    if (lessonIds.length === 0) return [];
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM tip_state WHERE tenant_id = $1 AND customer_id = $2 AND lesson_id = ANY($3::uuid[]) ORDER BY lesson_id, tip_index`, [tenantId, customerId, [...lessonIds]]);
    return res.rows.map(toState);
  }

  override async upsert(tenantId: string, row: TipStateRow): Promise<TipState> {
    if (row.tenant_id !== tenantId) throw new Error('TipState: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO tip_state (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7::timestamptz) ON CONFLICT (tenant_id, customer_id, lesson_id, tip_index) DO UPDATE SET state = EXCLUDED.state, updated_at = EXCLUDED.updated_at RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.customer_id, row.lesson_id, row.tip_index, row.state, row.updated_at],
    );
    return toState(res.rows[0] as Record<string, unknown>);
  }
}
