/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-01
 * @story US-CUS04-003
 * @contract API-AST-03
 * @slice 3  @action new  @kind controller
 */

import { Body, Controller, Headers, HttpCode, Inject, Post, Req } from '@nestjs/common';
import type { PipeTransform } from '@nestjs/common';
import { QuestionIntakeService } from '@libs/assistant';
import { StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { AskTextRequestDto } from '../../dtos/assistant/ask-text-request.dto.js';
import { AskTextTransformer } from '../../transformer/ask-text.transformer.js';
import { ASSISTANT_USE_PERMISSION } from './assistant-window.controller.js';

export const ASSISTANT_ASK_RATE = { name: 'customer-assistant-ask', limit: 10, windowSeconds: 60 } as const;

export interface AskingRequest {
  readonly caller?: { readonly userId?: string; readonly unitId?: string };
}

const NULL_CHIP: PipeTransform = { transform: (value: unknown) => AskTextRequestDto.withoutNullChip(value) };

/**
 * Class RTM: ST-CUS04-003-BE-01 | US-CUS04-003 | API-AST-03 | criteria none of its own (platform controls apply)
 * @class AskTextController
 * @owasp A04 AC-SEC-CUS-10-07
 * @owasp A05 AC-SEC-CUS-10-14
 * Control (A04): Questions above the stated rate in a minute are limited [Reuse RateLimitGuard (LLD-EPIC-PLT-01)]
 * Control (A05): A failure answers with the standard body [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AST-03. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies QuestionIntakeService.askTyped (ST-CUS04-003-BE-05); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assistant')
export class AskTextController {
  constructor(
    @Inject(QuestionIntakeService) private readonly intake: Pick<QuestionIntakeService, 'askTyped'>,
    @Inject(AskTextTransformer) private readonly out: Pick<AskTextTransformer, 'toResponse'>,
  ) {}

  /** API-AST-03: a typed question. */
  @RateLimit(ASSISTANT_ASK_RATE)
  @RequirePermission(ASSISTANT_USE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Post('ask/text')
  async ask(
    @Body(NULL_CHIP, new StrictValidationPipe(AskTextRequestDto.schemas)) body: AskTextRequestDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: AskingRequest,
  ): Promise<ReturnType<AskTextTransformer['toResponse']>> {
    new StrictValidationPipe(AskTextRequestDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const answer = await this.intake.askTyped({
      customerId: request.caller?.userId ?? '', dealerId: request.caller?.unitId, key: key!,
      text: body.text, language: body.language, chipId: body.chipId ?? null,
    });
    return this.out.toResponse(answer);
  }
}
