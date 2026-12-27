/**
 * @file    in-memory.fakes.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @contract API-PRG-02, API-PRG-04
 * @status  built
 * @since   2026-12-27
 */
import { Progress } from '../../models/progress.model.js';
import type { ProgressRow } from '../../models/progress.model.js';
import { ProgressRepository } from './contract.js';

/** In-memory stand-in for the progress table (tests and the first run). The same rules as the table: one row per tenant, customer and lesson. */
export class InMemoryProgressRepository extends ProgressRepository {
  readonly rows: Progress[] = [];

  override async listByCustomer(tenantId: string, customerId: string): Promise<Progress[]> {
    return this.rows
      .filter((r) => r.tenant_id === tenantId && r.customer_id === customerId)
      .sort((a, b) => Date.parse(a.saved_at) - Date.parse(b.saved_at) || a.lesson_id.localeCompare(b.lesson_id));
  }

  override async findForUpdate(tenantId: string, customerId: string, lessonId: string): Promise<Progress | undefined> {
    return this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.lesson_id === lessonId);
  }

  override async upsertStep(tenantId: string, row: ProgressRow): Promise<Progress> {
    if (row.tenant_id !== tenantId) throw new Error('Progress: a row for another tenant is refused');
    const made = Progress.from(row);
    const own = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === made.customer_id && r.lesson_id === made.lesson_id);
    if (own) {
      own.state = made.state;
      own.tip_index = made.tip_index;
      own.saved_at = made.saved_at;
      return own;
    }
    if (this.rows.some((r) => r.id === made.id)) throw new Error('Progress: this id already exists');
    this.rows.push(made);
    return made;
  }

  override async deleteOlderThan(tenantId: string, cutoff: string, limit: number): Promise<number> {
    if (!Number.isInteger(limit) || limit < 1) throw new Error('Progress: the batch size must be a whole number, 1 or more');
    if (Number.isNaN(Date.parse(cutoff))) throw new Error('Progress: the cutoff is not a valid date');
    const old = this.rows
      .filter((r) => r.tenant_id === tenantId && Date.parse(r.saved_at) < Date.parse(cutoff))
      .sort((a, b) => Date.parse(a.saved_at) - Date.parse(b.saved_at))
      .slice(0, limit);
    for (const r of old) this.rows.splice(this.rows.indexOf(r), 1);
    return old.length;
  }
}
