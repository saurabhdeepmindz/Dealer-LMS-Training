/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/registration.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-09
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

export type RegistrationStatus = 'new' | 'code-requested' | 'used';
export type DeviceKind = 'kiosk' | 'phone';

/** The columns of one row, as the table holds them. Name and mobile number are kept only encrypted; the lookup column is a keyed hash. */
export interface RegistrationRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly handle_hash: string;
  readonly dealer_id: string;
  readonly device_kind: DeviceKind;
  readonly language: string;
  readonly name_encrypted: string;
  readonly mobile_encrypted: string;
  readonly mobile_hash: string;
  readonly customer_id: string | null;
  readonly status: RegistrationStatus;
  readonly created_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'handle_hash', 'dealer_id', 'device_kind', 'language', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'customer_id', 'status', 'created_at'];
export const REGISTRATION_STATUSES: readonly RegistrationStatus[] = ['new', 'code-requested', 'used'];
const TEXT_COLUMNS = ['id', 'tenant_id', 'handle_hash', 'dealer_id', 'language', 'name_encrypted', 'mobile_encrypted', 'mobile_hash'] as const;

/**
 * Registration: (model). A registration that waits for its one-time code.
 * In plain words: keeps the columns of the registration table and nothing else. The name and the mobile number exist only as
 * encrypted text (FieldCipher) with a keyed hash for lookup, so a row with a plain `name` or `mobile` column is refused. The
 * customer stays empty until the code is checked. The status moves new, code-requested, used. Only one open (not used)
 * registration exists for a tenant and number. Every read is tenant-scoped (BaseModel.forTenant).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-09
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-09
 * @contract API-AUTH-01
 * @dependencies FieldCipher (ST-CUS01-003-BE-08)
 */
export class Registration extends BaseModel {
  static readonly tableName = 'registration';

  id!: string;
  handle_hash!: string;
  dealer_id!: string;
  device_kind!: DeviceKind;
  language!: string;
  name_encrypted!: string;
  mobile_encrypted!: string;
  mobile_hash!: string;
  customer_id!: string | null;
  status!: RegistrationStatus;
  created_at!: string;

  /** Makes a registration from a row; refuses a missing value, a column that is not part of the table, an unknown status or kind, or a bad date. */
  static from(row: RegistrationRow): Registration {
    if (typeof row !== 'object' || row === null) throw new Error('Registration: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`Registration: the column ${extra[0]} is not part of a registration`);
    for (const f of TEXT_COLUMNS) if (!text(row[f])) throw new Error(`Registration: ${f} is missing or invalid`);
    if (row.device_kind !== 'kiosk' && row.device_kind !== 'phone') throw new Error('Registration: the device kind must be kiosk or phone');
    if (!REGISTRATION_STATUSES.includes(row.status)) throw new Error('Registration: the status is not known');
    if (row.customer_id !== null && !text(row.customer_id)) throw new Error('Registration: customer_id must be empty or an id');
    if (Number.isNaN(Date.parse(row.created_at))) throw new Error('Registration: the created_at date is not valid');
    return Object.assign(new Registration(), row);
  }
}
