/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-01
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Req } from '@nestjs/common';
import { ProgressService } from '@libs/learning';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { ProgressTransformer } from '../../transformer/progress.transformer.js';
import type { ProgressResponse } from '../../transformer/progress.transformer.js';

/** The limit of the route for one address: 60 calls in a minute. */
export const PROGRESS_RATE = { name: 'customer-progress-read', limit: 60, windowSeconds: 60 } as const;

/** The right of a signed-in customer to read the own progress (a suggested name, see the DECISIONS-LOG). */
export const PROGRESS_READ_PERMISSION = 'customer.progress.read';

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * Class RTM: ST-CUS02-004-BE-01 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-01
 * @class ProgressController
 * @owasp A01 AC-SEC-CUS-02-X-01
 * Control (A01): A progress read without a valid session is refused with the standard error and a security-log entry [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-02 (GET /api/customer/v1/programme/progress). SessionGuard, CustomerIdleGuard and RouteGuard (global) let only a signed-in
 * customer through (401 without a session, 403 without the right with a refusal entry). There is no customer id in the path or the query: the customer is the caller
 * of the verified token. ProgressService decides, ProgressTransformer shapes the answer, and the answer is not cacheable. It holds no business rule.
 * @dependencies SessionGuard.canActivate (ST-PLT01-010-BE-08); RouteGuard.canActivate (ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (ST-PLT01-011-BE-05); ProgressService.read (ST-CUS02-004-BE-03); ProgressTransformer (ST-CUS02-004-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/programme')
export class ProgressController {
  constructor(
    @Inject(ProgressService) private readonly progress: Pick<ProgressService, 'read'>,
    @Inject(ProgressTransformer) private readonly out: Pick<ProgressTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-01
   * In plain words: signed-in route: reads the progress of the caller and answers through the transformer.
   * @dependencies ProgressService.read (ST-CUS02-004-BE-03); ProgressTransformer.toResponse (ST-CUS02-004-BE-02)
   */
  @RateLimit(PROGRESS_RATE)
  @RequirePermission(PROGRESS_READ_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('progress')
  async read(@Req() request: CallerRequest): Promise<ProgressResponse> {
    return this.out.toResponse(await this.progress.read({ customerId: request.caller?.userId ?? '' }));
  }
}
