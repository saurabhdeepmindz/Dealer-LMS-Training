/**
 * @file    in-memory.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-06
 * @status  built
 * @since   2026-12-28
 */
import { CERTIFICATE_COLUMNS, Certificate } from '../../models/certificate.model.js';
import type { CertificateRow } from '../../models/certificate.model.js';
import { CertificateRepository, DuplicateCertificateError, assertPage, assertTenant } from './contract.js';
import type { CertificatePage, StatusCounts } from './contract.js';

const copy = (c: Certificate): Certificate => Certificate.from(Object.fromEntries(CERTIFICATE_COLUMNS.map((k) => [k, (c as unknown as Record<string, unknown>)[k]])) as unknown as CertificateRow);

/** In-memory stand-in for the certificate table (tests and the first run). The same rules as the table: one certificate for each customer, one serial for each tenant. */
export class InMemoryCertificateRepository extends CertificateRepository {
  private readonly rows: Certificate[] = [];

  override async lockForCustomer(tenantId: string, _customerId: string): Promise<void> {
    assertTenant(tenantId);
  }

  override async insert(tenantId: string, row: CertificateRow): Promise<Certificate> {
    if (row.tenant_id !== tenantId) throw new Error('Certificate: a row for another tenant is refused');
    const made = Certificate.from(row);
    if (this.rows.some((r) => r.tenant_id === tenantId && (r.customer_id === made.customer_id || r.serial === made.serial))) throw new DuplicateCertificateError();
    if (this.rows.some((r) => r.id === made.id)) throw new Error('Certificate: this id already exists');
    this.rows.push(made);
    return copy(made);
  }

  override async findCurrent(tenantId: string, customerId: string): Promise<Certificate | undefined> {
    return this.pick((r) => r.tenant_id === tenantId && r.customer_id === customerId);
  }

  override async findOwned(tenantId: string, customerId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.pick((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.id === certificateId);
  }

  override async findBySerial(tenantId: string, serial: string): Promise<Certificate | undefined> {
    return this.pick((r) => r.tenant_id === tenantId && r.serial === serial);
  }

  override async findForRender(tenantId: string, certificateId: string): Promise<Certificate | undefined> {
    return this.pick((r) => r.tenant_id === tenantId && r.id === certificateId);
  }

  override async listForTenant(tenantId: string, page: CertificatePage): Promise<Certificate[]> {
    assertPage(page);
    return this.rows
      .filter((r) => r.tenant_id === tenantId && (!page.status || r.status === page.status))
      .sort((a, b) => Date.parse(b.issued_on) - Date.parse(a.issued_on) || a.id.localeCompare(b.id))
      .slice(page.offset, page.offset + page.limit)
      .map(copy);
  }

  override async countByStatus(tenantId: string): Promise<StatusCounts> {
    const own = this.rows.filter((r) => r.tenant_id === tenantId);
    return { issued: own.filter((r) => r.status === 'issued').length, revoked: own.filter((r) => r.status === 'revoked').length };
  }

  override async markRevoked(tenantId: string, certificateId: string): Promise<number> {
    const r = this.rows.find((x) => x.tenant_id === tenantId && x.id === certificateId && x.status === 'issued');
    if (!r) return 0;
    r.status = 'revoked';
    return 1;
  }

  private pick(test: (r: Certificate) => boolean): Certificate | undefined {
    const r = this.rows.find(test);
    return r ? copy(r) : undefined;
  }
}
