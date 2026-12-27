/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-05
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind fake
 */

import { isTenantFacts } from './tenant-minimum-set-reader.port.js';
import type { TenantFacts, TenantMinimumSetReaderPort } from './tenant-minimum-set-reader.port.js';

const DEFAULT_SERVICES = 6;

/**
 * Class RTM: ST-PLT02-003-BE-05 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class InMemoryTenantMinimumSetReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantMinimumSetReader implements TenantMinimumSetReaderPort {
  private readonly tenants = new Map<string, TenantFacts>();
  private failures = 0;
  /** Every tenant id that was read, in order (a test can see that nothing else was touched). */
  readonly reads: string[] = [];

  /** Fills the stand-in for one tenant: what is not given is "not set up yet" (the state of a tenant just created). */
  seed(tenantId: string, facts: Partial<Omit<TenantFacts, 'tenantId'>> = {}): void {
    const row: TenantFacts = {
      tenantId, environment: 'shared', languages: 0, branding: false, publishedLessons: 0, dealers: 0, tenantAdministrators: 0, runningServices: DEFAULT_SERVICES, ...facts,
    };
    if (!isTenantFacts(row)) throw new Error('InMemoryTenantMinimumSetReader.seed: the facts are not valid');
    this.tenants.set(tenantId, row);
  }

  /** The next read fails once (a test of the refusal when the reader is down). */
  failNext(): void {
    this.failures += 1;
  }

  async read(tenantId: string): Promise<TenantFacts | null> {
    this.reads.push(tenantId);
    if (this.failures > 0) {
      this.failures -= 1;
      throw new Error('InMemoryTenantMinimumSetReader: the read failed (told to)');
    }
    const row = this.tenants.get(tenantId);
    return row ? { ...row } : null;
  }
}
