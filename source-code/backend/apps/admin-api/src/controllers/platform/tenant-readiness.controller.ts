/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-01
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind controller
 */

import { Controller, Get, Inject, Query } from '@nestjs/common';
import { ValidationFailedException } from '@libs/core';
import { TenantReadiness } from '@libs/reports';
import type { ReadinessReport } from '@libs/reports';
import { RequirePermission } from '@libs/security';

const TENANT_ID = /^[A-Za-z0-9-]{1,64}$/;

/**
 * Class RTM: ST-PLT02-003-BE-01 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantReadinessController
 * In plain words: Thin door for TBD-PLT02-02 (TBD-Future). It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('platform/tenant-readiness')
export class TenantReadinessController {
  constructor(@Inject(TenantReadiness) private readonly readiness: Pick<TenantReadiness, 'check'>) {}

  /** Answers whether a tenant is ready to open: the items of the minimum set, what is missing, the environment, the running services. Read only. */
  @RequirePermission('platform.operate')
  @Get()
  async get(@Query('tenantId') tenantId: unknown): Promise<ReadinessReport> {
    if (typeof tenantId !== 'string' || !TENANT_ID.test(tenantId)) {
      throw new ValidationFailedException([{ field: 'tenantId', message: 'Give the tenant id: letters, digits and dashes, up to 64.' }]);
    }
    return this.readiness.check(tenantId);
  }
}
