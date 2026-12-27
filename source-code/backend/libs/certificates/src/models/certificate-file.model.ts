/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate-file.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-05
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind model
 */
import { BaseModel } from '@libs/database';
import { isFileState } from '../enums/certificate-status.enum.js';
import type { FileState } from '../enums/certificate-status.enum.js';

export type CertificateFileKind = 'pdf' | 'share_image';
export const CERTIFICATE_FILE_KINDS: readonly CertificateFileKind[] = ['pdf', 'share_image'];

/** The columns of one row, as the table holds them. */
export interface CertificateFileRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly certificate_id: string;
  readonly kind: CertificateFileKind;
  readonly file_ref: string | null;
  readonly checksum: string | null;
  readonly state: FileState;
  readonly attempts: number;
}

export const CERTIFICATE_FILE_COLUMNS: readonly string[] = ['id', 'tenant_id', 'certificate_id', 'kind', 'file_ref', 'checksum', 'state', 'attempts'];
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-001-BE-05 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificateFileModel
 * In plain words: The record shape of the certificate file table: one row per certificate and kind (the PDF or the share image), with the stored file reference, its checksum
 * and its state; every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateFile extends BaseModel {
  static readonly tableName = 'certificate_file';

  id!: string;
  certificate_id!: string;
  kind!: CertificateFileKind;
  file_ref!: string | null;
  checksum!: string | null;
  state!: FileState;
  attempts!: number;

  /** Makes a file record from a row; refuses a missing value, a column outside the table, an unknown kind or state, a bad attempts count, and a ready file without reference or checksum. */
  static from(row: CertificateFileRow): CertificateFile {
    if (typeof row !== 'object' || row === null) throw new Error('CertificateFile: the row is missing');
    const extra = Object.keys(row).filter((k) => !CERTIFICATE_FILE_COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`CertificateFile: the column ${extra[0]} is not part of a certificate file record`);
    for (const f of ['id', 'tenant_id', 'certificate_id'] as const) if (!text(row[f])) throw new Error(`CertificateFile: ${f} is missing or invalid`);
    if (!CERTIFICATE_FILE_KINDS.includes(row.kind)) throw new Error('CertificateFile: the kind is not known');
    if (!isFileState(row.state)) throw new Error('CertificateFile: the state is not known');
    if (!Number.isInteger(row.attempts) || row.attempts < 0) throw new Error('CertificateFile: attempts must be a whole number, 0 or more');
    if (row.state === 'ready' && !text(row.file_ref)) throw new Error('CertificateFile: a ready file needs file_ref');
    if (row.state === 'ready' && !text(row.checksum)) throw new Error('CertificateFile: a ready file needs checksum');
    return Object.assign(new CertificateFile(), row);
  }

  /** True when the file is made, stored and checksummed. */
  isReady(): boolean {
    return this.state === 'ready';
  }
}
