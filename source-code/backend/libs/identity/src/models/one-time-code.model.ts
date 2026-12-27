/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/one-time-code.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-08
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

export type OneTimeCodeStatus = 'issued' | 'used' | 'superseded' | 'expired' | 'locked' | 'unsent';
export const ONE_TIME_CODE_STATUSES: readonly OneTimeCodeStatus[] = ['issued', 'used', 'superseded', 'expired', 'locked', 'unsent'];

/** The columns of one row, as the table holds them. Only the keyed hash of the code is kept. */
export interface OneTimeCodeRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly registration_id: string;
  readonly code_hash: string;
  readonly issued_at: string;
  readonly expires_at: string;
  readonly tries: number;
  readonly locked_until: string | null;
  readonly status: OneTimeCodeStatus;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'registration_id', 'code_hash', 'issued_at', 'expires_at', 'tries', 'locked_until', 'status'];

/**
 * OneTimeCode: (model). One code made for one registration.
 * In plain words: keeps the columns of the one_time_code table and nothing else; there is no column for the code itself, so a row
 * with a `code` or `otp` column is refused. Only the keyed hash is kept. The status moves from issued to used (a conditional update
 * marks it used so that one caller wins), superseded (a newer code was made), expired, locked (too many wrong tries) or unsent
 * (the text message could not be sent). Every read is tenant-scoped (BaseModel.forTenant).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-08
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-08
 * @contract API-AUTH-02
 * @dependencies BaseModel (ST-PLT01-001-BE-10)
 */
export class OneTimeCode extends BaseModel {
  static readonly tableName = 'one_time_code';

  id!: string;
  registration_id!: string;
  code_hash!: string;
  issued_at!: string;
  expires_at!: string;
  tries!: number;
  locked_until!: string | null;
  status!: OneTimeCodeStatus;

  /** Makes a code record from a row; refuses a missing value, a column that is not part of the table, an unknown status, a bad number or a bad date. */
  static from(row: OneTimeCodeRow): OneTimeCode {
    if (typeof row !== 'object' || row === null) throw new Error('OneTimeCode: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`OneTimeCode: the column ${extra[0]} is not part of a code record`);
    for (const f of ['id', 'tenant_id', 'registration_id', 'code_hash'] as const) if (!text(row[f])) throw new Error(`OneTimeCode: ${f} is missing or invalid`);
    if (!ONE_TIME_CODE_STATUSES.includes(row.status)) throw new Error('OneTimeCode: the status is not known');
    if (!Number.isInteger(row.tries) || row.tries < 0) throw new Error('OneTimeCode: tries must be a whole number, 0 or more');
    for (const f of ['issued_at', 'expires_at'] as const) if (Number.isNaN(Date.parse(row[f]))) throw new Error(`OneTimeCode: ${f} is not a valid date`);
    if (row.locked_until !== null && Number.isNaN(Date.parse(String(row.locked_until)))) throw new Error('OneTimeCode: locked_until is not a valid date');
    return Object.assign(new OneTimeCode(), row);
  }

  /** True while the code can still be used at the given time: issued, not expired and not locked. */
  isOpen(at: number): boolean {
    return this.status === 'issued' && Date.parse(this.expires_at) > at && !(this.locked_until && Date.parse(this.locked_until) > at);
  }
}
