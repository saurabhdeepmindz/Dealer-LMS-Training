/**
 * @file    database.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @contract API-PRG-02, API-PRG-04
 * @status  built
 * @since   2026-12-27
 */
import type { SqlRunner } from '@libs/database';
import { Progress } from '../../models/progress.model.js';
import type { ProgressRow } from '../../models/progress.model.js';
import { ProgressRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, lesson_id, state, tip_index, saved_at';
const toProgress = (r: Record<string, unknown>): Progress => Progress.from({ ...r, saved_at: new Date(r.saved_at as string | Date).toISOString() } as unknown as ProgressRow);

/** The progress table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseProgressRepository extends ProgressRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async listByCustomer(tenantId: string, customerId: string): Promise<Progress[]> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM progress WHERE tenant_id = $1 AND customer_id = $2 ORDER BY saved_at, lesson_id`, [tenantId, customerId]);
    return res.rows.map(toProgress);
  }

  override async findForUpdate(tenantId: string, customerId: string, lessonId: string): Promise<Progress | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM progress WHERE tenant_id = $1 AND customer_id = $2 AND lesson_id = $3 FOR UPDATE`, [tenantId, customerId, lessonId]);
    return res.rows[0] ? toProgress(res.rows[0]) : undefined;
  }

  override async upsertStep(tenantId: string, row: ProgressRow): Promise<Progress> {
    if (row.tenant_id !== tenantId) throw new Error('Progress: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO progress (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7::timestamptz) ON CONFLICT (tenant_id, customer_id, lesson_id) DO UPDATE SET state = EXCLUDED.state, tip_index = EXCLUDED.tip_index, saved_at = EXCLUDED.saved_at RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.customer_id, row.lesson_id, row.state, row.tip_index, row.saved_at],
    );
    return toProgress(res.rows[0] as Record<string, unknown>);
  }

  override async deleteOlderThan(tenantId: string, cutoff: string, limit: number): Promise<number> {
    const res = await this.db.query('DELETE FROM progress WHERE tenant_id = $1 AND id IN (SELECT id FROM progress WHERE tenant_id = $1 AND saved_at < $2::timestamptz ORDER BY saved_at LIMIT $3)', [tenantId, cutoff, limit]);
    return res.rowCount ?? 0;
  }
}
