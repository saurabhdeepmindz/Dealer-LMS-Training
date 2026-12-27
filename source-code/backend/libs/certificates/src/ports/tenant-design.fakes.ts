/**
 * @file    tenant-design.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-05
 * @status  built
 * @since   2026-12-28
 *
 * InMemoryTenantDesign: a stand-in for TenantDesignPort until the tenant settings epic gives the real class. It holds what a test gives to `seed` for each tenant
 * (`seedRaw` also takes a wrong type, to test the reader) and `failNext` makes the next call fail once.
 */
import type { TenantDesignPort, TenantDesignValues } from './tenant-design.port.js';

export class InMemoryTenantDesign implements TenantDesignPort {
  private readonly held = new Map<string, TenantDesignValues>();
  private failure: Error | undefined;

  /** The text values a tenant has set; what was held for the tenant is replaced. */
  seed(tenantId: string, values: { certificateName?: string; wording?: string; logo?: string; designRef?: string; issuer?: string }): void {
    this.held.set(tenantId, { ...values });
  }

  /** As `seed`, but any type (for a test of a bad value). */
  seedRaw(tenantId: string, values: TenantDesignValues): void {
    this.held.set(tenantId, { ...values });
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async designFor(tenantId: string): Promise<TenantDesignValues | null> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    const v = this.held.get(tenantId);
    return v ? { ...v } : null;
  }
}
