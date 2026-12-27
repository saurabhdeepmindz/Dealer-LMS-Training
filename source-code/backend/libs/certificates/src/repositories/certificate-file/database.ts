/**
 * @file    database.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  skeleton
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { CertificateFile } from '../../models/certificate-file.model.js';
import type { CertificateFileKind, CertificateFileRow } from '../../models/certificate-file.model.js';
import { CertificateFileRepository, assertAttempts, assertFileKey, assertReady } from './contract.js';
import type { PendingFileInput, ReadyFileInput } from './contract.js';

const COLUMNS = 'id, tenant_id, certificate_id, kind, file_ref, checksum, state, attempts';
const KEY = 'WHERE tenant_id = $1 AND certificate_id = $2 AND kind = $3';
const toFile = (r: Record<string, unknown>): CertificateFile => CertificateFile.from(r as unknown as CertificateFileRow);

/** The certificate file table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseCertificateFileRepository extends CertificateFileRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, certificateId: string, kind: CertificateFileKind): Promise<CertificateFile | undefined> {
    assertFileKey(tenantId, kind);
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM certificate_file ${KEY}`, [tenantId, certificateId, kind]);
    return res.rows[0] ? toFile(res.rows[0]) : undefined;
  }

  override async insertPending(tenantId: string, input: PendingFileInput): Promise<CertificateFile> {
    assertFileKey(tenantId, input.kind);
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO certificate_file (id, tenant_id, certificate_id, kind, state, attempts) VALUES ($1, $2, $3, $4, 'pending', 0) ON CONFLICT (tenant_id, certificate_id, kind) DO NOTHING RETURNING ${COLUMNS}`,
      [input.id, tenantId, input.certificate_id, input.kind],
    );
    if (res.rows[0]) return toFile(res.rows[0]);
    const first = await this.find(tenantId, input.certificate_id, input.kind);
    if (!first) throw new Error('CertificateFile: the file could not be made');
    return first;
  }

  override async markReady(tenantId: string, certificateId: string, kind: CertificateFileKind, input: ReadyFileInput): Promise<number> {
    assertFileKey(tenantId, kind);
    assertReady(input);
    const res = await this.db.query(`UPDATE certificate_file SET state = 'ready', file_ref = $4, checksum = $5 ${KEY} AND state IN ('pending', 'failed')`, [tenantId, certificateId, kind, input.fileRef, input.checksum]);
    return res.rowCount ?? 0;
  }

  override async markFailed(tenantId: string, certificateId: string, kind: CertificateFileKind, attempts: number): Promise<number> {
    assertFileKey(tenantId, kind);
    assertAttempts(attempts);
    const res = await this.db.query(`UPDATE certificate_file SET state = 'failed', attempts = $4 ${KEY} AND state <> 'ready'`, [tenantId, certificateId, kind, attempts]);
    return res.rowCount ?? 0;
  }
}
