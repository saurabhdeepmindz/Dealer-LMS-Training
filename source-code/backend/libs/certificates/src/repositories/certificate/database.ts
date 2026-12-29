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
import { Certificate } from '../../models/certificate.model.js';
import type { CertificateRow } from '../../models/certificate.model.js';
import { CertificateRepository, DuplicateCertificateError, assertPage, assertTenant } from './contract.js';
import type { CertificatePage, StatusCounts } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'attempt_id', 'serial', 'signed_code', 'status', 'issued_on', 'holder_name', 'dealer_name', 'certificate_name', 'issuer', 'design_ref', 'language'];
const toCertificate = (row: object): Certificate => {
  const r = columnsOf(row);
  return Certificate.from({ ...r, issued_on: new Date(r.issued_on as string | Date).toISOString() } as unknown as CertificateRow);
};
const read = (trx: Knex.Transaction, tenantId: string) => Certificate.query(trx).select(COLUMNS).where('tenant_id', tenantId);

/** The certificate table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
/** The query builder wraps a database error: the PostgreSQL code is on the wrapped one. */
const isUniqueViolation = (e: unknown): boolean => ((e as { nativeError?: { code?: string } }).nativeError?.code ?? (e as { code?: string }).code) === '23505';

export class DatabaseCertificateRepository extends CertificateRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async lockForCustomer(tenantId: string, customerId: string): Promise<void> {
    assertTenant(tenantId);
    await this.db.run(async (trx) => {
      await trx.raw('SELECT pg_advisory_xact_lock(hashtextextended(?, 0))', [`${tenantId}:${customerId}`]);
    });
  }

  override async insert(tenantId: string, row: CertificateRow): Promise<Certificate> {
    if (row.tenant_id !== tenantId) throw new Error('Certificate: a row for another tenant is refused');
    const m = Certificate.from(row);
    const values = { id: m.id, tenant_id: tenantId, customer_id: m.customer_id, attempt_id: m.attempt_id, serial: m.serial, signed_code: m.signed_code, status: m.status, issued_on: m.issued_on, holder_name: m.holder_name, dealer_name: m.dealer_name, certificate_name: m.certificate_name, issuer: m.issuer, design_ref: m.design_ref, language: m.language };
    try {
      // A savepoint: the issue service reads the winning certificate in the same transaction after a refusal.
      return await this.db.run((trx) => trx.transaction(async (step) => toCertificate(await Certificate.query(step).insert(values as never).returning(COLUMNS))));
    } catch (e) {
      if (isUniqueViolation(e)) throw new DuplicateCertificateError();
      throw e;
    }
  }

  override async findCurrent(tenantId: string, customerId: string): Promise<Certificate | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId).where('customer_id', customerId).first());
  }

  override async findOwned(tenantId: string, customerId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId).where('customer_id', customerId).where('id', certificateId).first());
  }

  override async findBySerial(tenantId: string, serial: string): Promise<Certificate | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId).where('serial', serial).first());
  }

  override async findForRender(tenantId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId).where('id', certificateId).first());
  }

  override async listForTenant(tenantId: string, page: CertificatePage): Promise<Certificate[]> {
    assertPage(page);
    return this.db.run(async (trx) => {
      const query = read(trx, tenantId);
      if (page.status) query.where('status', page.status);
      return (await query.orderBy('issued_on', 'desc').orderBy('id').limit(page.limit).offset(page.offset)).map(toCertificate);
    });
  }

  override async countByStatus(tenantId: string): Promise<StatusCounts> {
    return this.db.run(async (trx) => {
      const rows = (await Certificate.query(trx).select('status').count('* as total').where('tenant_id', tenantId).groupBy('status')) as unknown as { status: string; total: unknown }[];
      const count = (s: string): number => Number(rows.find((r) => r.status === s)?.total ?? 0);
      return { issued: count('issued'), revoked: count('revoked') };
    });
  }

  override async markRevoked(tenantId: string, certificateId: string): Promise<number> {
    return this.db.run(async (trx) =>
      Certificate.query(trx).patch({ status: 'revoked' } as never).where('tenant_id', tenantId).where('id', certificateId).where('status', 'issued'),
    );
  }

  private async one(tenantId: string, query: (trx: Knex.Transaction) => PromiseLike<Certificate | undefined>): Promise<Certificate | undefined> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => {
      const row = await query(trx);
      return row ? toCertificate(row) : undefined;
    });
  }
}
