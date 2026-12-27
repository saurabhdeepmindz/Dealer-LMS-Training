/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-file/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-08
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind repository
 */
import type { CertificateFile, CertificateFileKind } from '../../models/certificate-file.model.js';
import { CERTIFICATE_FILE_KINDS } from '../../models/certificate-file.model.js';

/** What is needed to make a pending file: its id, the certificate and the kind. */
export interface PendingFileInput {
  readonly id: string;
  readonly certificate_id: string;
  readonly kind: CertificateFileKind;
}

/** What a finished file holds: the reference in the file store and its checksum. */
export interface ReadyFileInput {
  readonly fileRef: string;
  readonly checksum: string;
}

/** Checks the tenant and the kind the same way in the database repository and the stand-in. */
export const assertFileKey = (tenantId: unknown, kind: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('CertificateFile: a tenant is needed');
  if (!CERTIFICATE_FILE_KINDS.includes(kind as CertificateFileKind)) throw new Error('CertificateFile: the kind is not known');
};

/** Checks the values of a ready file. */
export const assertReady = (input: ReadyFileInput): void => {
  if (typeof input?.fileRef !== 'string' || input.fileRef.trim() === '') throw new Error('CertificateFile: fileRef is missing');
  if (typeof input.checksum !== 'string' || input.checksum.trim() === '') throw new Error('CertificateFile: checksum is missing');
};

/** Checks the attempts count of a failed file. */
export const assertAttempts = (attempts: unknown): void => {
  if (!Number.isInteger(attempts) || (attempts as number) < 0) throw new Error('CertificateFile: attempts must be a whole number, 0 or more');
};

/**
 * Class RTM: ST-CUS07-001-BE-08 | US-CUS07-001 | none | criteria AC-SEC-CUS-17-03
 * @class CertificateFileRepository
 * In plain words: The only place that reads or writes the certificate file table; every query is tenant-scoped and built with bound values. There is one row for each certificate
 * and kind (the PDF and the share image); a second insert gives the first, and a file is made ready or failed with one conditional update so that two callers at the same
 * moment cannot both win.
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class CertificateFileRepository {
  /** The file of this kind of the certificate, or nothing. */
  abstract find(tenantId: string, certificateId: string, kind: CertificateFileKind): Promise<CertificateFile | undefined>;

  /** Makes a pending file; when the certificate already has one of this kind it gives that one and makes no second. */
  abstract insertPending(tenantId: string, input: PendingFileInput): Promise<CertificateFile>;

  /** Makes a pending or failed file ready with its reference and checksum; gives how many rows changed (0 when it was already ready or is not the tenant's). */
  abstract markReady(tenantId: string, certificateId: string, kind: CertificateFileKind, input: ReadyFileInput): Promise<number>;

  /** Marks a file that is not ready as failed after `attempts` tries; gives how many rows changed. */
  abstract markFailed(tenantId: string, certificateId: string, kind: CertificateFileKind, attempts: number): Promise<number>;
}
