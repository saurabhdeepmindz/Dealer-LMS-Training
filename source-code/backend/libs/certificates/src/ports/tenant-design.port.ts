/**
 * @file    tenant-design.port.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-05
 * @status  built
 * @since   2026-12-28
 *
 * TenantDesignPort: the door to the tenant settings of the certificate (name, wording, logo, design), owned by the tenant settings epic (EPIC-TEN-01), which is not built yet.
 * In plain words: gives what the tenant has set for its certificate, or nothing for what it has not set. `InMemoryTenantDesign` is the stand-in until then.
 */

/** What a tenant may have set for its certificate; every value is plain text and may be missing. */
export interface TenantDesignValues {
  readonly certificateName?: unknown;
  readonly wording?: unknown;
  readonly logo?: unknown;
  readonly designRef?: unknown;
  readonly issuer?: unknown;
}

export interface TenantDesignPort {
  /** The values the tenant has set (any it has not set are missing), or null when the tenant has set none. */
  designFor(tenantId: string): Promise<TenantDesignValues | null>;
}
