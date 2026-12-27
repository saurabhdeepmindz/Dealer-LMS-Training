/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-record.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-10
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

export type ConsentChoiceKey = 'learning-record' | 'messages' | 'improve-lessons';

/** The columns of one row, as the table holds them: one owner (a customer or a registration) and one choice. */
export interface ConsentRecordRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string | null;
  readonly registration_id: string | null;
  readonly choice: ConsentChoiceKey;
  readonly given: boolean;
  readonly notice_version: string;
  readonly language_shown: string;
  readonly changed_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const orNull = (v: unknown): v is string | null => v === null || text(v);
export const CONSENT_CHOICES: readonly ConsentChoiceKey[] = ['learning-record', 'messages', 'improve-lessons'];
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'registration_id', 'choice', 'given', 'notice_version', 'language_shown', 'changed_at'];

/**
 * ConsentRecord: (model). One row per choice of one owner.
 * In plain words: shows the choice, whether it is given, the notice version and language shown, and the time it was made. The
 * learning record is always true. The model has no field for a child, an identity document number, or a face or voice recording: a
 * row with any other column is refused. Every read is tenant-scoped (BaseModel.forTenant).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07 | subtask ST-CUS01-002-BE-10
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-10
 * @contract API-AUTH-07
 * @dependencies BaseModel (ST-PLT01-001-BE-10)
 */
export class ConsentRecord extends BaseModel {
  static readonly tableName = 'consent_record';

  id!: string;
  customer_id!: string | null;
  registration_id!: string | null;
  choice!: ConsentChoiceKey;
  given!: boolean;
  notice_version!: string;
  language_shown!: string;
  changed_at!: string;

  static from(row: ConsentRecordRow): ConsentRecord {
    if (typeof row !== 'object' || row === null) throw new Error('ConsentRecord: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`ConsentRecord: the column ${extra[0]} is not part of a consent record`);
    for (const f of ['id', 'tenant_id', 'notice_version', 'language_shown'] as const) if (!text(row[f])) throw new Error(`ConsentRecord: ${f} is missing or invalid`);
    if (!orNull(row.customer_id) || !orNull(row.registration_id) || (row.customer_id === null) === (row.registration_id === null)) {
      throw new Error('ConsentRecord: the record belongs to exactly one customer or one registration');
    }
    if (!CONSENT_CHOICES.includes(row.choice)) throw new Error('ConsentRecord: the choice is not known');
    if (typeof row.given !== 'boolean') throw new Error('ConsentRecord: given must be true or false');
    if (row.choice === 'learning-record' && !row.given) throw new Error('ConsentRecord: the learning record is always given');
    if (Number.isNaN(Date.parse(row.changed_at))) throw new Error('ConsentRecord: the changed_at date is not valid');
    return Object.assign(new ConsentRecord(), row);
  }
}
