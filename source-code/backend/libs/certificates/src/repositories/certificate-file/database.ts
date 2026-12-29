/**
 * @file    database.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { Knex } from 'knex';
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { CertificateFile } from '../../models/certificate-file.model.js';
import type { CertificateFileKind, CertificateFileRow } from '../../models/certificate-file.model.js';
import { CertificateFileRepository, assertAttempts, assertFileKey, assertReady } from './contract.js';
import type { PendingFileInput, ReadyFileInput } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'certificate_id', 'kind', 'file_ref', 'checksum', 'state', 'attempts'];
const toFile = (row: object): CertificateFile => CertificateFile.from(columnsOf(row) as unknown as CertificateFileRow);
const keyed = <Q extends { where(column: string, value: string): Q }>(query: Q, tenantId: string, certificateId: string, kind: CertificateFileKind): Q =>
  query.where('tenant_id', tenantId).where('certificate_id', certificateId).where('kind', kind);

/** The certificate file table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseCertificateFileRepository extends CertificateFileRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async find(tenantId: string, certificateId: string, kind: CertificateFileKind): Promise<CertificateFile | undefined> {
    assertFileKey(tenantId, kind);
    return this.db.run((trx) => this.read(trx, tenantId, certificateId, kind));
  }

  override async insertPending(tenantId: string, input: PendingFileInput): Promise<CertificateFile> {
    assertFileKey(tenantId, input.kind);
    return this.db.run(async (trx) => {
      const [made] = await trx(CertificateFile.tableName)
        .insert({ id: input.id, tenant_id: tenantId, certificate_id: input.certificate_id, kind: input.kind, state: 'pending', attempts: 0 })
        .onConflict(['tenant_id', 'certificate_id', 'kind'])
        .ignore()
        .returning(COLUMNS);
      if (made) return toFile(made as object);
      const first = await this.read(trx, tenantId, input.certificate_id, input.kind);
      if (!first) throw new Error('CertificateFile: the file could not be made');
      return first;
    });
  }

  override async markReady(tenantId: string, certificateId: string, kind: CertificateFileKind, input: ReadyFileInput): Promise<number> {
    assertFileKey(tenantId, kind);
    assertReady(input);
    return this.db.run(async (trx) =>
      keyed(CertificateFile.query(trx).patch({ state: 'ready', file_ref: input.fileRef, checksum: input.checksum } as never), tenantId, certificateId, kind).whereIn('state', ['pending', 'failed']),
    );
  }

  override async markFailed(tenantId: string, certificateId: string, kind: CertificateFileKind, attempts: number): Promise<number> {
    assertFileKey(tenantId, kind);
    assertAttempts(attempts);
    return this.db.run(async (trx) =>
      keyed(CertificateFile.query(trx).patch({ state: 'failed', attempts } as never), tenantId, certificateId, kind).whereNot('state', 'ready'),
    );
  }

  private async read(trx: Knex.Transaction, tenantId: string, certificateId: string, kind: CertificateFileKind): Promise<CertificateFile | undefined> {
    const row = await keyed(CertificateFile.query(trx).select(COLUMNS), tenantId, certificateId, kind).first();
    return row ? toFile(row) : undefined;
  }
}
