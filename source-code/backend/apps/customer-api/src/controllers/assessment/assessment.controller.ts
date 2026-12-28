/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-001-BE-01, ST-CUS06-002-BE-01, ST-CUS06-005-BE-01, ST-CUS06-006-BE-01
 * @story US-CUS06-001, US-CUS06-002, US-CUS06-005, US-CUS06-006
 * @contract API-ASM-01, API-ASM-02, API-ASM-05, API-ASM-06
 * @slice 1  @action extend  @kind controller
 */
import { Controller, Get, Inject, Req } from '@nestjs/common';
import { AttemptSummaryService } from '@libs/assessment';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { AttemptSummaryTransformer } from '../../transformer/assessment/attempt-summary.transformer.js';
import type { AttemptSummaryResponse } from '../../transformer/assessment/attempt-summary.transformer.js';

export const ASSESSMENT_TAKE_PERMISSION = 'assessment.take';

export const ASSESSMENT_SUMMARY_RATE = { name: 'customer-assessment-summary', limit: 60, windowSeconds: 60 } as const;

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

/**
 * Class RTM: ST-CUS06-001-BE-01 | US-CUS06-001 | API-ASM-01 | criteria AC-SEC-CUS-12-03
 * @class AssessmentController
 * @owasp A02 AC-SEC-CUS-14-03
 * @owasp A05 AC-SEC-CUS-06-X-07
 * Control (A02): A result - when it is returned : it tells browsers and proxies not to store it. [Reuse NoStoreInterceptor (LLD-EPIC-PLT-01)]
 * Control (A05): Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names. [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for the quiz routes (API-ASM-01, 02, 05 and 06). It reads the checked input and the session's tenant and customer, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AttemptSummaryService.summarise (ST-CUS06-001-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assessment')
export class AssessmentController {
  constructor(
    @Inject(AttemptSummaryService) private readonly summary: Pick<AttemptSummaryService, 'summarise'>,
    @Inject(AttemptSummaryTransformer) private readonly summaryOut: Pick<AttemptSummaryTransformer, 'toView'>,
  ) {}

  /** API-ASM-01: the introduction of the quiz for the signed-in customer. */
  @RateLimit(ASSESSMENT_SUMMARY_RATE)
  @RequirePermission(ASSESSMENT_TAKE_PERMISSION)
  @NoStore()
  @Get('summary')
  async getSummary(@Req() request: CallerRequest): Promise<AttemptSummaryResponse> {
    return this.summaryOut.toView(await this.summary.summarise(request.caller?.tenantId ?? '', request.caller?.userId ?? ''));
  }
}
