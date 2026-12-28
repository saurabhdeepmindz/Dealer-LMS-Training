/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-01
 * @story US-CUS04-006
 * @contract API-AST-06
 * @slice 6  @action new  @kind controller
 */

import { Controller, Get, HttpCode, Inject, Query } from '@nestjs/common';
import { AssistantMessagesService } from '@libs/assistant';
import { StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { AssistantMessagesTransformer } from '../../transformer/assistant-messages.transformer.js';
import type { AssistantMessagesResponse } from '../../transformer/assistant-messages.transformer.js';
import { ASSISTANT_USE_PERMISSION } from './assistant-window.controller.js';

export const ASSISTANT_MESSAGES_RATE = { name: 'customer-assistant-messages', limit: 60, windowSeconds: 60 } as const;

/** API-AST-06 takes no query field: anything sent is refused by name. */
const NO_QUERY = Object.freeze({ query: Object.freeze({}) });

/**
 * Class RTM: ST-CUS04-006-BE-01 | US-CUS04-006 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class AssistantMessagesController
 * @owasp A01 AC-SEC-CUS-10-01
 * Control (A01): The message set is refused without a customer session [Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AST-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies AssistantMessagesService.read (ST-CUS04-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assistant')
export class AssistantMessagesController {
  constructor(
    @Inject(AssistantMessagesService) private readonly messages: Pick<AssistantMessagesService, 'read'>,
    @Inject(AssistantMessagesTransformer) private readonly out: Pick<AssistantMessagesTransformer, 'toResponse'>,
  ) {}

  /** API-AST-06: the waiting, refusal and error messages of the tenant. */
  @RateLimit(ASSISTANT_MESSAGES_RATE)
  @RequirePermission(ASSISTANT_USE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('messages')
  async list(@Query(new StrictValidationPipe(NO_QUERY)) _query: object): Promise<AssistantMessagesResponse> {
    return this.out.toResponse(await this.messages.read());
  }
}
