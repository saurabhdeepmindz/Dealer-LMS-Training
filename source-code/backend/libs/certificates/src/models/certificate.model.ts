/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-04
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind model
 */
import { BaseModel } from '@libs/database';
import { isCertificateStatus } from '../enums/certificate-status.enum.js';
import type { CertificateStatusValue } from '../enums/certificate-status.enum.js';

/** The columns of one row, as the table holds them. */
export interface CertificateRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string;
  readonly attempt_id: string;
  readonly serial: string;
  readonly signed_code: string;
  readonly status: CertificateStatusValue;
  readonly issued_on: string;
  readonly holder_name: string;
  readonly dealer_name: string | null;
  readonly certificate_name: string;
  readonly issuer: string;
  readonly design_ref: string;
  readonly language: string;
}

export const CERTIFICATE_COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'attempt_id', 'serial', 'signed_code', 'status', 'issued_on', 'holder_name', 'dealer_name', 'certificate_name', 'issuer', 'design_ref', 'language'];
const TEXT_COLUMNS = ['id', 'tenant_id', 'customer_id', 'attempt_id', 'serial', 'signed_code', 'holder_name', 'certificate_name', 'issuer', 'design_ref', 'language'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-001-BE-04 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-06
 * @class CertificateModel
 * In plain words: The record shape of the certificate table: one row per tenant and customer (unique), with the serial number and the signed code that are never changed.
 * It keeps the columns of the table and nothing else (no mobile number); every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Certificate extends BaseModel {
  static readonly tableName = 'certificate';

  id!: string;
  customer_id!: string;
  attempt_id!: string;
  serial!: string;
  signed_code!: string;
  status!: CertificateStatusValue;
  issued_on!: string;
  holder_name!: string;
  dealer_name!: string | null;
  certificate_name!: string;
  issuer!: string;
  design_ref!: string;
  language!: string;

  /** Makes a certificate record from a row; refuses a missing value, a column that is not part of the table, an unknown status or a bad date. */
  static from(row: CertificateRow): Certificate {
    if (typeof row !== 'object' || row === null) throw new Error('Certificate: the row is missing');
    const extra = Object.keys(row).filter((k) => !CERTIFICATE_COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`Certificate: the column ${extra[0]} is not part of a certificate record`);
    for (const f of TEXT_COLUMNS) if (!text(row[f])) throw new Error(`Certificate: ${f} is missing or invalid`);
    if (!isCertificateStatus(row.status)) throw new Error('Certificate: the status is not known');
    if (typeof row.issued_on !== 'string' || Number.isNaN(Date.parse(row.issued_on))) throw new Error('Certificate: issued_on is not a valid date');
    if (row.dealer_name !== null && !text(row.dealer_name)) throw new Error('Certificate: dealer_name must be text or null');
    return Object.assign(new Certificate(), row);
  }

  /** True while the certificate is issued (not revoked). */
  isIssued(): boolean {
    return this.status === 'issued';
  }
}
