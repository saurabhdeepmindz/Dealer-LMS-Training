/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-06
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind repository
 */
import type { Certificate, CertificateRow } from '../../models/certificate.model.js';
import type { CertificateStatusValue } from '../../enums/certificate-status.enum.js';

/** One page of the tenant's certificates: at most 200 rows, newest first, and optionally only one status. */
export interface CertificatePage {
  readonly limit: number;
  readonly offset: number;
  readonly status?: CertificateStatusValue;
}

/** The count of the tenant's certificates for each status. */
export interface StatusCounts {
  readonly issued: number;
  readonly revoked: number;
}

/** Said when the customer (or the serial of the tenant) already has a certificate: the unique index is the second lock of the issue. */
export class DuplicateCertificateError extends Error {
  constructor() {
    super('Certificate: this customer or serial already has a certificate');
    this.name = 'DuplicateCertificateError';
  }
}

/** Checks a page the same way in the database repository and the stand-in. */
export const assertPage = (page: CertificatePage): void => {
  if (!Number.isInteger(page?.limit) || page.limit < 1 || page.limit > 200) throw new Error('Certificate: the page limit must be a whole number from 1 to 200');
  if (!Number.isInteger(page.offset) || page.offset < 0) throw new Error('Certificate: the page offset must be a whole number, 0 or more');
};

/** Checks the tenant text the same way in both. */
export const assertTenant = (tenantId: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('Certificate: a tenant is needed');
};

/**
 * Class RTM: ST-CUS07-001-BE-06 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01, AC-SEC-CUS-16-01, AC-SEC-CUS-07-X-06
 * @class CertificateRepository
 * @owasp A01 AC-SEC-CUS-16-01
 * Control (A01): A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate : no certificate data is returned and the standard not-found error is shown. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: The only place that reads or writes the certificate table; every query is tenant-scoped and built with bound values. Others use it: the tenant results epic
 * (TEN-03) lists and revokes through listForTenant, countByStatus and markRevoked; nothing else writes the status. A read for an owner needs the tenant, the customer and the
 * id together, so another customer's id gives nothing.
 * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class CertificateRepository {
  /** Takes the lock of one customer until the end of the transaction, so two passes at the same moment are handled one after the other (the unique index is the second lock). */
  abstract lockForCustomer(tenantId: string, customerId: string): Promise<void>;

  /** Saves a new certificate; refuses a row of another tenant; throws DuplicateCertificateError when the customer or the serial of the tenant already has one. */
  abstract insert(tenantId: string, row: CertificateRow): Promise<Certificate>;

  /** The certificate with this id, only when it belongs to this customer of this tenant; nothing otherwise. */
  abstract findOwned(tenantId: string, customerId: string, certificateId: string): Promise<Certificate | undefined>;

  /** The certificate of the customer (a customer has at most one), or nothing. */
  abstract findCurrent(tenantId: string, customerId: string): Promise<Certificate | undefined>;

  /** The certificate with this serial number inside the tenant, or nothing (used by the public check). */
  abstract findBySerial(tenantId: string, serial: string): Promise<Certificate | undefined>;

  /** The certificate by id inside the tenant of a render message, or nothing. */
  abstract findForRender(tenantId: string, certificateId: string): Promise<Certificate | undefined>;

  /** One page of the tenant's certificates, newest first. */
  abstract listForTenant(tenantId: string, page: CertificatePage): Promise<Certificate[]>;

  /** How many certificates the tenant has in each status. */
  abstract countByStatus(tenantId: string): Promise<StatusCounts>;

  /** Changes an issued certificate to revoked with one conditional update; gives how many rows changed (0 when it was not issued or is not the tenant's). */
  abstract markRevoked(tenantId: string, certificateId: string): Promise<number>;
}
