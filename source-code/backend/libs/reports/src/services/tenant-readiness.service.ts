/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/tenant-readiness.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-02
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind other
 */

import { BaseException } from '@libs/common';
import { TenantNotReadyException } from '../errors/tenant-not-ready.exception.js';
import type { MinimumSetPolicy } from '../policies/minimum-set.policy.js';
import type { TenantEnvironment, TenantMinimumSetReaderPort } from '../ports/tenant-minimum-set-reader.port.js';

export interface ReadinessItem {
  readonly item: string;
  readonly present: boolean;
}

/** The answer of the readiness check. It holds names, flags and counts only: no personal data and nothing of another tenant. */
export interface ReadinessReport {
  readonly tenantId: string;
  readonly environment: TenantEnvironment;
  readonly isolation: 'tenant-filter' | 'own-environment';
  readonly ready: boolean;
  readonly items: readonly ReadinessItem[];
  readonly missing: readonly string[];
  readonly runningServices: number;
}

/**
 * Class RTM: ST-PLT02-003-BE-02 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantReadiness
 * In plain words: Part of the story. Others use it: The tenant open operation of the tenants epic calls assertCanOpen(tenantId) before it sets the status to open.
 * @dependencies MinimumSetPolicy.items (ST-PLT02-003-BE-03); TenantMinimumSetReaderPort.read (ST-PLT02-003-BE-04); TenantReadiness.check (ST-PLT02-003-BE-02); TenantNotReadyException (ST-PLT02-003-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantReadiness {
  constructor(
    private readonly reader: TenantMinimumSetReaderPort,
    private readonly policy: Pick<MinimumSetPolicy, 'items'>,
  ) {}

  /** Reads the facts of one tenant and marks each item of the minimum set. Read only: nothing is changed. */
  async check(tenantId: string): Promise<ReadinessReport> {
    const facts = typeof tenantId === 'string' && tenantId.trim() !== '' ? await this.reader.read(tenantId) : null;
    if (!facts) throw new BaseException('TENANT_NOT_FOUND', 'The tenant was not found.', 404);
    const items = this.policy.items().map((i) => ({ item: i.item, present: i.isMet(facts) }));
    const missing = items.filter((i) => !i.present).map((i) => i.item);
    return {
      tenantId: facts.tenantId, environment: facts.environment, isolation: facts.environment === 'own' ? 'own-environment' : 'tenant-filter',
      ready: missing.length === 0, items, missing, runningServices: facts.runningServices,
    };
  }

  /** Passes for a ready tenant; throws TenantNotReadyException with the missing items otherwise. The status change itself belongs to the tenants epic. */
  async assertCanOpen(tenantId: string): Promise<void> {
    const report = await this.check(tenantId);
    if (!report.ready) throw new TenantNotReadyException(report.missing);
  }
}
