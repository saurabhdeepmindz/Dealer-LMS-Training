/**
 * @file    database.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  skeleton
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { Certificate } from '../../models/certificate.model.js';
import type { CertificateRow } from '../../models/certificate.model.js';
import { CertificateRepository, DuplicateCertificateError, assertPage, assertTenant } from './contract.js';
import type { CertificatePage, StatusCounts } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, attempt_id, serial, signed_code, status, issued_on, holder_name, dealer_name, certificate_name, issuer, design_ref, language';
const SELECT = `SELECT ${COLUMNS} FROM certificate`;
const toCertificate = (r: Record<string, unknown>): Certificate => Certificate.from({ ...r, issued_on: new Date(r.issued_on as string | Date).toISOString() } as unknown as CertificateRow);

/** The certificate table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseCertificateRepository extends CertificateRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async lockForCustomer(tenantId: string, customerId: string): Promise<void> {
    assertTenant(tenantId);
    await this.db.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [`${tenantId}:${customerId}`]);
  }

  override async insert(tenantId: string, row: CertificateRow): Promise<Certificate> {
    if (row.tenant_id !== tenantId) throw new Error('Certificate: a row for another tenant is refused');
    const made = Certificate.from(row);
    try {
      const res = await this.db.query<Record<string, unknown>>(
        `INSERT INTO certificate (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8::timestamptz, $9, $10, $11, $12, $13, $14) RETURNING ${COLUMNS}`,
        [made.id, tenantId, made.customer_id, made.attempt_id, made.serial, made.signed_code, made.status, made.issued_on, made.holder_name, made.dealer_name, made.certificate_name, made.issuer, made.design_ref, made.language],
      );
      return toCertificate(res.rows[0] as Record<string, unknown>);
    } catch (e) {
      if ((e as { code?: string }).code === '23505') throw new DuplicateCertificateError();
      throw e;
    }
  }

  override async findCurrent(tenantId: string, customerId: string): Promise<Certificate | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2`, [tenantId, customerId]);
  }

  override async findOwned(tenantId: string, customerId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2 AND id = $3`, [tenantId, customerId, certificateId]);
  }

  override async findBySerial(tenantId: string, serial: string): Promise<Certificate | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND serial = $2`, [tenantId, serial]);
  }

  override async findForRender(tenantId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND id = $2`, [tenantId, certificateId]);
  }

  override async listForTenant(tenantId: string, page: CertificatePage): Promise<Certificate[]> {
    assertPage(page);
    const res = page.status
      ? await this.db.query<Record<string, unknown>>(`${SELECT} WHERE tenant_id = $1 AND status = $2 ORDER BY issued_on DESC, id LIMIT $3 OFFSET $4`, [tenantId, page.status, page.limit, page.offset])
      : await this.db.query<Record<string, unknown>>(`${SELECT} WHERE tenant_id = $1 ORDER BY issued_on DESC, id LIMIT $2 OFFSET $3`, [tenantId, page.limit, page.offset]);
    return res.rows.map(toCertificate);
  }

  override async countByStatus(tenantId: string): Promise<StatusCounts> {
    const res = await this.db.query<{ status: string; total: unknown }>('SELECT status, count(*) AS total FROM certificate WHERE tenant_id = $1 GROUP BY status', [tenantId]);
    const count = (s: string): number => Number(res.rows.find((r) => r.status === s)?.total ?? 0);
    return { issued: count('issued'), revoked: count('revoked') };
  }

  override async markRevoked(tenantId: string, certificateId: string): Promise<number> {
    const res = await this.db.query("UPDATE certificate SET status = 'revoked' WHERE tenant_id = $1 AND id = $2 AND status = 'issued'", [tenantId, certificateId]);
    return res.rowCount ?? 0;
  }

  private async one(sql: string, bindings: readonly unknown[]): Promise<Certificate | undefined> {
    assertTenant(bindings[0]);
    const res = await this.db.query<Record<string, unknown>>(sql, bindings);
    return res.rows[0] ? toCertificate(res.rows[0]) : undefined;
  }
}
