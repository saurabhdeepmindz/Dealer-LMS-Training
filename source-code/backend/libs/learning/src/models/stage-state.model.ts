/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/stage-state.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-05
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

/**
 * Class RTM: ST-CUS03-002-BE-05 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageState
 * In plain words: The record shape of the stage_state table: one row per tenant, customer and stage, written in the same transaction as the tip save; it holds the state (locked, open, done) and the finish time of a done stage, and no personal field. It keeps the seven columns and nothing else; every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type StageStateValue = 'locked' | 'open' | 'done';
export const STAGE_STATES: readonly StageStateValue[] = ['locked', 'open', 'done'];

/** The columns of one row, as the table holds them. */
export interface StageStateRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string;
  readonly stage_id: string;
  readonly state: StageStateValue;
  readonly done_at: string | null;
  readonly updated_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'stage_id', 'state', 'done_at', 'updated_at'];
const validDate = (v: unknown): boolean => typeof v === 'string' && !Number.isNaN(Date.parse(v));

export class StageState extends BaseModel {
  static readonly tableName = 'stage_state';

  id!: string;
  customer_id!: string;
  stage_id!: string;
  state!: StageStateValue;
  done_at!: string | null;
  updated_at!: string;

  /** Makes a stage state record from a row; refuses a missing value, a column that is not part of the table, an unknown state, a bad date, a finish time on a stage that is not done and a done stage without one. */
  static from(row: StageStateRow): StageState {
    if (typeof row !== 'object' || row === null) throw new Error('StageState: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`StageState: the column ${extra[0]} is not part of a stage state record`);
    for (const f of ['id', 'tenant_id', 'customer_id', 'stage_id'] as const) if (!text(row[f])) throw new Error(`StageState: ${f} is missing or invalid`);
    if (!STAGE_STATES.includes(row.state)) throw new Error('StageState: the state is not known');
    if (!validDate(row.updated_at)) throw new Error('StageState: updated_at is not a valid date');
    const finished = row.state === 'done';
    if (finished !== (row.done_at !== null) || (finished && !validDate(row.done_at))) throw new Error('StageState: done_at is set only for a done stage and must be a valid date');
    return Object.assign(new StageState(), row);
  }

  /** True when the stage is done (a done stage never goes back). */
  isDone(): boolean {
    return this.state === 'done';
  }
}
