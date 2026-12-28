/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-01
 * @story US-CUS04-001
 * @contract API-AST-01
 * @slice 1  @action new  @kind controller
 */
import { Body, Controller, DefaultValuePipe, Headers, HttpCode, Inject, Post, Req } from '@nestjs/common';
import { AssistantWindowService } from '@libs/assistant';
import { StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { AssistantWindowRequestDto } from '../../dtos/assistant/assistant-window-request.dto.js';
import { AssistantWindowTransformer } from '../../transformer/assistant-window.transformer.js';
import type { AssistantWindowResponse } from '../../transformer/assistant-window.transformer.js';

export const ASSISTANT_USE_PERMISSION = 'customer.assistant.use';
export const ASSISTANT_WINDOW_RATE = { name: 'customer-assistant-window', limit: 30, windowSeconds: 60 } as const;

interface CallerRequest {
  readonly caller?: { readonly userId?: string; readonly tenantId?: string };
}

/**
 * Class RTM: ST-CUS04-001-BE-01 | US-CUS04-001 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowController
 * @owasp A01 AC-SEC-CUS-10-01
 * @owasp A05 AC-SEC-CUS-10-14
 * Control (A01): Every assistant operation is refused without a customer session, and the refusal is logged [Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01)]
 * Control (A05): A failure answers with the standard body, no stack, provider name or path [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AST-01. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies AssistantWindowService.open (ST-CUS04-001-BE-05); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assistant')
export class AssistantWindowController {
  constructor(
    @Inject(AssistantWindowService) private readonly window: Pick<AssistantWindowService, 'open'>,
    @Inject(AssistantWindowTransformer) private readonly out: Pick<AssistantWindowTransformer, 'toResponse'>,
  ) {}

  /** API-AST-01: the welcome, the first suggested questions and the limits for the signed-in customer. */
  @RateLimit(ASSISTANT_WINDOW_RATE)
  @RequirePermission(ASSISTANT_USE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Post('window')
  async open(
    @Body(new DefaultValuePipe({}), new StrictValidationPipe(AssistantWindowRequestDto.schemas)) body: AssistantWindowRequestDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<AssistantWindowResponse> {
    new StrictValidationPipe(AssistantWindowRequestDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    return this.out.toResponse(await this.window.open({ customerId: request.caller?.userId ?? '', ...(body.language === undefined ? {} : { language: body.language }) }));
  }
}
