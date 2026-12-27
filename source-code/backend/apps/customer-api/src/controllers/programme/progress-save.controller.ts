/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress-save.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-01
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind controller
 */
import { Body, Controller, Headers, HttpCode, Inject, Param, Put, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { ProgressSaveService } from '@libs/learning';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { ProgressSaveDto } from '../../dtos/programme/progress-save.dto.js';
import { ProgressSaveTransformer } from '../../transformer/progress-save.transformer.js';
import type { ProgressSaveResponse } from '../../transformer/progress-save.transformer.js';

/** The limit of the route for one address: 120 calls in a minute (a stand-in for LearningLimits.saveRule of EPIC-CUS-03; see the DECISIONS-LOG). */
export const PROGRESS_SAVE_RATE = { name: 'customer-progress-save', limit: 120, windowSeconds: 60 } as const;

/** The right of a signed-in customer to save the own progress (a suggested name, see the DECISIONS-LOG). */
export const PROGRESS_SAVE_PERMISSION = 'customer.progress.save';

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * Class RTM: ST-CUS02-005-BE-01 | US-CUS02-005 | API-PRG-04 | criteria AC-SEC-CUS-02-X-01, AC-SEC-CUS-02-X-04
 * @class ProgressSaveController
 * @owasp A01 AC-SEC-CUS-02-X-01
 * @owasp A04 AC-SEC-CUS-02-X-04
 * Control (A01): Progress save without a valid session is refused and logged [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * Control (A04): A progress save sent twice with the same key has no second effect [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-04 (PUT /api/customer/v1/programme/lessons/{lessonId}/progress). SessionGuard, CustomerIdleGuard and RouteGuard (global) let only a
 * signed-in customer through (401 without a session, 403 without the right with a refusal entry); the global IdempotencyInterceptor returns the first answer for a repeat of
 * the same Idempotency-Key, so a double tap or a retry changes nothing more. The lesson id (path), the body (state, tip number) and the key are checked by
 * StrictValidationPipe before any work starts; there is no customer or tenant identifier to send, the customer is the caller of the verified token. ProgressSaveService
 * decides, ProgressSaveTransformer shapes the answer, and the answer is not cacheable. It holds no business rule.
 * @dependencies SessionGuard.canActivate (ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); RateLimitGuard.canActivate (ST-PLT01-007-BE-02); StrictValidationPipe.transform (ST-PLT01-002-BE-01); ProgressSaveService.save (ST-CUS02-005-BE-04); ProgressSaveDto (ST-CUS02-005-BE-02); ProgressSaveTransformer (ST-CUS02-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/programme')
export class ProgressSaveController {
  constructor(
    @Inject(ProgressSaveService) private readonly progress: Pick<ProgressSaveService, 'save'>,
    @Inject(ProgressSaveTransformer) private readonly out: Pick<ProgressSaveTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-01
   * In plain words: signed-in route; saves the step of the caller for the lesson and answers through the transformer.
   * @dependencies ProgressSaveService.save (ST-CUS02-005-BE-04); ProgressSaveTransformer.toResponse (ST-CUS02-005-BE-03)
   */
  @RateLimit(PROGRESS_SAVE_RATE)
  @RequirePermission(PROGRESS_SAVE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Put('lessons/:lessonId/progress')
  async save(
    @Param('lessonId', new StrictValidationPipe(ProgressSaveDto.lessonSchemas)) lessonId: string,
    @Body(new StrictValidationPipe(ProgressSaveDto.schemas)) body: ProgressSaveDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<ProgressSaveResponse> {
    if (key !== undefined) new StrictValidationPipe(ProgressSaveDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const saved = await this.progress.save({ customerId: request.caller?.userId ?? '', lessonId, state: body.state, ...(body.tipIndex === undefined ? {} : { tipIndex: body.tipIndex }) });
    return this.out.toResponse(saved);
  }
}
