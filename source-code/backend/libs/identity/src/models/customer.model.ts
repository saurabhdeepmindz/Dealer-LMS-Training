/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/customer.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-10
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

/** The columns of one row, as the table holds them. Name and mobile number are kept only encrypted; the lookup column is a keyed hash. */
export interface CustomerRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_code: string;
  readonly dealer_id: string;
  readonly name_encrypted: string;
  readonly mobile_encrypted: string;
  readonly mobile_hash: string;
  readonly language: string;
  readonly created_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_code', 'dealer_id', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'language', 'created_at'];

/**
 * Customer: (model). A customer of a tenant: the person who registered and verified the code.
 * In plain words: keeps the columns of the customer table and nothing else. One row per tenant and mobile_hash; the Customer ID
 * (customer_code) comes from CustomerIdGenerator; this epic never deletes a customer. The name and the mobile number exist only
 * as encrypted text (FieldCipher): a row that carries a plain `name` or `mobile` column is refused. Every read is tenant-scoped
 * (BaseModel.forTenant).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-10
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-10
 * @contract API-AUTH-01
 * @dependencies BaseModel (ST-PLT01-001-BE-10)
 */
export class Customer extends BaseModel {
  static readonly tableName = 'customer';

  id!: string;
  customer_code!: string;
  dealer_id!: string;
  name_encrypted!: string;
  mobile_encrypted!: string;
  mobile_hash!: string;
  language!: string;
  created_at!: string;

  /** Makes a customer from a row; refuses a missing value, a column that is not part of the table, or a bad date. */
  static from(row: CustomerRow): Customer {
    if (typeof row !== 'object' || row === null) throw new Error('Customer: the row is missing');
    const extra = Object.keys(row).filter((k) => !COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`Customer: the column ${extra[0]} is not part of a customer`);
    for (const f of COLUMNS.filter((c) => c !== 'created_at')) if (!text((row as unknown as Record<string, unknown>)[f])) throw new Error(`Customer: ${f} is missing or invalid`);
    if (Number.isNaN(Date.parse(row.created_at))) throw new Error('Customer: the created_at date is not valid');
    return Object.assign(new Customer(), row);
  }
}
