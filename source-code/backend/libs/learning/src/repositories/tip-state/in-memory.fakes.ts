/**
 * @file    in-memory.fakes.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @contract none
 * @status  built
 * @since   2026-12-28
 */
import { TipState } from '../../models/tip-state.model.js';
import type { TipStateRow } from '../../models/tip-state.model.js';
import { TipStateRepository } from './contract.js';

const copy = (s: TipState): TipState => Object.assign(Object.create(Object.getPrototypeOf(s)) as TipState, s);

/** In-memory stand-in for the tip_state table (tests and the first run). The same rules as the table: one row per tenant, customer, lesson and tip. */
export class InMemoryTipStateRepository extends TipStateRepository {
  readonly rows: TipState[] = [];

  override async find(tenantId: string, customerId: string, lessonId: string, tipIndex: number): Promise<TipState | undefined> {
    const own = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.lesson_id === lessonId && r.tip_index === tipIndex);
    return own ? copy(own) : undefined;
  }

  override async listByLesson(tenantId: string, customerId: string, lessonId: string): Promise<TipState[]> {
    return this.rows.filter((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.lesson_id === lessonId).sort((a, b) => a.tip_index - b.tip_index).map(copy);
  }

  override async listByStage(tenantId: string, customerId: string, lessonIds: readonly string[]): Promise<TipState[]> {
    return this.rows
      .filter((r) => r.tenant_id === tenantId && r.customer_id === customerId && lessonIds.includes(r.lesson_id))
      .sort((a, b) => a.lesson_id.localeCompare(b.lesson_id) || a.tip_index - b.tip_index)
      .map(copy);
  }

  override async upsert(tenantId: string, row: TipStateRow): Promise<TipState> {
    if (row.tenant_id !== tenantId) throw new Error('TipState: a row for another tenant is refused');
    const made = TipState.from(row);
    const own = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === made.customer_id && r.lesson_id === made.lesson_id && r.tip_index === made.tip_index);
    if (own) {
      own.state = made.state;
      own.updated_at = made.updated_at;
      return copy(own);
    }
    if (this.rows.some((r) => r.id === made.id)) throw new Error('TipState: this id already exists');
    this.rows.push(made);
    return copy(made);
  }
}
