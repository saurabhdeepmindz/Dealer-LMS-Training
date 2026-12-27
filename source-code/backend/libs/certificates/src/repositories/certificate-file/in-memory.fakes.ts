/**
 * @file    in-memory.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-08
 * @status  built
 * @since   2026-12-28
 */
import { CERTIFICATE_FILE_COLUMNS, CertificateFile } from '../../models/certificate-file.model.js';
import type { CertificateFileKind, CertificateFileRow } from '../../models/certificate-file.model.js';
import { CertificateFileRepository, assertAttempts, assertFileKey, assertReady } from './contract.js';
import type { PendingFileInput, ReadyFileInput } from './contract.js';

const copy = (f: CertificateFile): CertificateFile => CertificateFile.from(Object.fromEntries(CERTIFICATE_FILE_COLUMNS.map((k) => [k, (f as unknown as Record<string, unknown>)[k]])) as unknown as CertificateFileRow);

/** In-memory stand-in for the certificate file table (tests and the first run). The same rule as the table: one file for each certificate and kind. */
export class InMemoryCertificateFileRepository extends CertificateFileRepository {
  private readonly rows: CertificateFile[] = [];

  /** How many files the tenant has (for a test). */
  count(tenantId: string): number {
    return this.rows.filter((r) => r.tenant_id === tenantId).length;
  }

  override async find(tenantId: string, certificateId: string, kind: CertificateFileKind): Promise<CertificateFile | undefined> {
    assertFileKey(tenantId, kind);
    const r = this.pick(tenantId, certificateId, kind);
    return r ? copy(r) : undefined;
  }

  override async insertPending(tenantId: string, input: PendingFileInput): Promise<CertificateFile> {
    assertFileKey(tenantId, input.kind);
    const own = this.pick(tenantId, input.certificate_id, input.kind);
    if (own) return copy(own);
    const made = CertificateFile.from({ id: input.id, tenant_id: tenantId, certificate_id: input.certificate_id, kind: input.kind, file_ref: null, checksum: null, state: 'pending', attempts: 0 });
    this.rows.push(made);
    return copy(made);
  }

  override async markReady(tenantId: string, certificateId: string, kind: CertificateFileKind, input: ReadyFileInput): Promise<number> {
    assertFileKey(tenantId, kind);
    assertReady(input);
    const r = this.pick(tenantId, certificateId, kind);
    if (!r || r.state === 'ready') return 0;
    r.state = 'ready';
    r.file_ref = input.fileRef;
    r.checksum = input.checksum;
    return 1;
  }

  override async markFailed(tenantId: string, certificateId: string, kind: CertificateFileKind, attempts: number): Promise<number> {
    assertFileKey(tenantId, kind);
    assertAttempts(attempts);
    const r = this.pick(tenantId, certificateId, kind);
    if (!r || r.state === 'ready') return 0;
    r.state = 'failed';
    r.attempts = attempts;
    return 1;
  }

  private pick(tenantId: string, certificateId: string, kind: CertificateFileKind): CertificateFile | undefined {
    return this.rows.find((r) => r.tenant_id === tenantId && r.certificate_id === certificateId && r.kind === kind);
  }
}
