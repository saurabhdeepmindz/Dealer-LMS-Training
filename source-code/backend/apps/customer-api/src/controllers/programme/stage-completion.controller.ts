/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-01
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Param, Query, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { StageCompletionService } from '@libs/learning';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { StageCompletionTransformer } from '../../transformer/stage-completion.transformer.js';
import type { StageCompletionResponse } from '../../transformer/stage-completion.transformer.js';

/**
 * Class RTM: ST-CUS03-006-BE-01 | US-CUS03-006 | API-PRG-06 | criteria AC-SEC-CUS-08-02
 * @class StageCompletionController
 * @owasp A01 AC-SEC-CUS-08-02
 * Control (A01): Another customer's progress or another tenant's stage returns nothing [Reuse RouteGuard (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies StageCompletionService.summary (ST-CUS03-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const STAGE_COMPLETION_RATE = { name: 'customer-stage-completion-read', limit: 120, windowSeconds: 60 } as const;

/** The right of a signed-in customer to read the completion of a stage (a suggested name, see the DECISIONS-LOG). */
export const STAGE_COMPLETION_READ_PERMISSION = 'customer.stage-completion.read';

/** The stage id of the path; the query holds nothing, so any query field is refused. */
const PATH_SCHEMAS: PipeSchemas = Object.freeze({ param: Object.freeze({ stageId: { type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }) } as const) as PipeSchemas;
const NO_QUERY: PipeSchemas = Object.freeze({ query: Object.freeze({}) } as const) as PipeSchemas;

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

@Controller('api/customer/v1/programme')
export class StageCompletionController {
  constructor(
    @Inject(StageCompletionService) private readonly completion: Pick<StageCompletionService, 'summary'>,
    @Inject(StageCompletionTransformer) private readonly out: Pick<StageCompletionTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS03-006  @contract API-PRG-06  @subtask ST-CUS03-006-BE-01
   * In plain words: signed-in route: the guards run first, the stage id is checked, one call reads the summary for the customer and tenant of the session (a stage that is not complete is 409, another tenant's stage 404) and the transformer answers. The completion is saved by the progress save, not by this route.
   * @dependencies StageCompletionService.summary (ST-CUS03-006-BE-04); StageCompletionTransformer.toResponse (ST-CUS03-006-BE-03)
   */
  @RateLimit(STAGE_COMPLETION_RATE)
  @RequirePermission(STAGE_COMPLETION_READ_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('stages/:stageId/completion')
  async getCompletion(
    @Param('stageId', new StrictValidationPipe(PATH_SCHEMAS)) stageId: string,
    @Query(new StrictValidationPipe(NO_QUERY)) _query: Record<string, never>,
    @Req() request: CallerRequest,
  ): Promise<StageCompletionResponse> {
    const summary = await this.completion.summary({ tenantId: request.caller?.tenantId ?? '', customerId: request.caller?.userId ?? '', stageId });
    return this.out.toResponse(summary);
  }
}
