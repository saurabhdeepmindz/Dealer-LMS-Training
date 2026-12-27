/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/models/progress.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-04
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

export type ProgressState = 'seen' | 'skipped' | 'done';
export const PROGRESS_STATES: readonly ProgressState[] = ['seen', 'skipped', 'done'];

/** The columns of one row, as the table holds them. */
export interface ProgressRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string;
  readonly lesson_id: string;
  readonly state: ProgressState;
  readonly tip_index: number;
  readonly saved_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'lesson_id', 'state', 'tip_index', 'saved_at'];

/**
 * Class RTM: ST-CUS02-004-BE-04 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class Progress
 * In plain words: The record shape of the progress table: one row per tenant, customer and lesson (unique), written in one transaction with the stage state; personal
 * data, encrypted at rest (storage level, EncryptionBaseline); removed by the retention job. It keeps the seven columns and nothing else; every read goes through the
 * tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Progress extends BaseModel {
  static readonly tableName = 'progress';

  id!: string;
  customer_id!: string;
  lesson_id!: string;
  state!: ProgressState;
  tip_index!: number;
  saved_at!: string;

  /** Makes a progress record from a row; refuses a missing value, a column that is not part of the table, an unknown state, a bad tip index or a bad date. */
  static from(row: ProgressRow): Progress {
    if (typeof row !== 'object' || row === null) throw new Error('Progress: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`Progress: the column ${extra[0]} is not part of a progress record`);
    for (const f of ['id', 'tenant_id', 'customer_id', 'lesson_id'] as const) if (!text(row[f])) throw new Error(`Progress: ${f} is missing or invalid`);
    if (!PROGRESS_STATES.includes(row.state)) throw new Error('Progress: the state is not known');
    if (!Number.isInteger(row.tip_index) || row.tip_index < 0) throw new Error('Progress: tip_index must be a whole number, 0 or more');
    if (Number.isNaN(Date.parse(row.saved_at))) throw new Error('Progress: saved_at is not a valid date');
    return Object.assign(new Progress(), row);
  }

  /** True when the lesson is done (a done lesson never goes back). */
  isDone(): boolean {
    return this.state === 'done';
  }
}
