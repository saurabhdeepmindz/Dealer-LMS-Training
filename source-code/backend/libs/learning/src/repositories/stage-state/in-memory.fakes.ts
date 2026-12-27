/**
 * @file    in-memory.fakes.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @contract none
 * @status  built
 * @since   2026-12-28
 */
import { StageState } from '../../models/stage-state.model.js';
import type { StageStateRow } from '../../models/stage-state.model.js';
import { StageStateRepository } from './contract.js';

const copy = (s: StageState): StageState => Object.assign(Object.create(Object.getPrototypeOf(s)) as StageState, s);

/** In-memory stand-in for the stage_state table (tests and the first run). The same rules as the table: one row per tenant, customer and stage. */
export class InMemoryStageStateRepository extends StageStateRepository {
  readonly rows: StageState[] = [];

  override async find(tenantId: string, customerId: string, stageId: string): Promise<StageState | undefined> {
    const own = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.stage_id === stageId);
    return own ? copy(own) : undefined;
  }

  override async listByCustomer(tenantId: string, customerId: string): Promise<StageState[]> {
    return this.rows
      .filter((r) => r.tenant_id === tenantId && r.customer_id === customerId)
      .sort((a, b) => Date.parse(a.updated_at) - Date.parse(b.updated_at) || a.stage_id.localeCompare(b.stage_id))
      .map(copy);
  }

  override async upsert(tenantId: string, row: StageStateRow): Promise<StageState> {
    if (row.tenant_id !== tenantId) throw new Error('StageState: a row for another tenant is refused');
    const made = StageState.from(row);
    const own = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === made.customer_id && r.stage_id === made.stage_id);
    if (own) {
      own.state = made.state;
      own.done_at = made.done_at;
      own.updated_at = made.updated_at;
      return copy(own);
    }
    if (this.rows.some((r) => r.id === made.id)) throw new Error('StageState: this id already exists');
    this.rows.push(made);
    return copy(made);
  }
}
