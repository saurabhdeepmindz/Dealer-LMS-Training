/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/tip-state.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-05
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

/**
 * Class RTM: ST-CUS03-004-BE-05 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipState
 * In plain words: The record shape of the tip_state table: one row per tenant, customer, lesson and tip (unique), written in the same transaction as the lesson row; it holds seen or skipped and no name, number or reaction time; encrypted at rest at storage level. It keeps the seven columns and nothing else; every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type TipStateValue = 'seen' | 'skipped';
export const TIP_STATES: readonly TipStateValue[] = ['seen', 'skipped'];

/** The columns of one row, as the table holds them. */
export interface TipStateRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string;
  readonly lesson_id: string;
  readonly tip_index: number;
  readonly state: TipStateValue;
  readonly updated_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'lesson_id', 'tip_index', 'state', 'updated_at'];

export class TipState extends BaseModel {
  static readonly tableName = 'tip_state';

  id!: string;
  customer_id!: string;
  lesson_id!: string;
  tip_index!: number;
  state!: TipStateValue;
  updated_at!: string;

  /** Makes a tip state record from a row; refuses a missing value, a column that is not part of the table, a state other than seen or skipped, a bad tip index and a bad date. */
  static from(row: TipStateRow): TipState {
    if (typeof row !== 'object' || row === null) throw new Error('TipState: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`TipState: the column ${extra[0]} is not part of a tip state record`);
    for (const f of ['id', 'tenant_id', 'customer_id', 'lesson_id'] as const) if (!text(row[f])) throw new Error(`TipState: ${f} is missing or invalid`);
    if (!TIP_STATES.includes(row.state)) throw new Error('TipState: the state is not known');
    if (!Number.isInteger(row.tip_index) || row.tip_index < 0) throw new Error('TipState: tip_index must be a whole number, 0 or more');
    if (Number.isNaN(Date.parse(row.updated_at))) throw new Error('TipState: updated_at is not a valid date');
    return Object.assign(new TipState(), row);
  }

  /** True only for a seen tip: a skipped tip is not seen. */
  isSeen(): boolean {
    return this.state === 'seen';
  }
}
