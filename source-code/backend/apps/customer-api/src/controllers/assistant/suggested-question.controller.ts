/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-002-BE-01
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Query, Req } from '@nestjs/common';
import { SuggestedQuestionService } from '@libs/assistant';
import { SortFilterWhitelist, StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequestLimitsPolicy, RequirePermission } from '@libs/security';
import { SuggestedQuestionQueryDto } from '../../dtos/assistant/suggested-question-query.dto.js';
import type { SuggestedQuestionResponseData } from '../../dtos/assistant/suggested-question-response.dto.js';
import { SuggestedQuestionTransformer } from '../../transformer/suggested-question.transformer.js';
import { ASSISTANT_USE_PERMISSION } from './assistant-window.controller.js';

export const ASSISTANT_QUESTIONS_RATE = { name: 'customer-assistant-questions', limit: 60, windowSeconds: 60 } as const;

const FILTERS = new SortFilterWhitelist({ sorts: [], filters: ['search', 'topic'] });
const LIMITS = new RequestLimitsPolicy({ maxPageSize: 100 });

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * Class RTM: ST-CUS04-002-BE-01 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionController
 * @owasp A05 AC-SEC-CUS-10-14
 * Control (A05): A failure answers with the standard body [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AST-02. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies SuggestedQuestionService.page (ST-CUS04-002-BE-05); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/assistant')
export class SuggestedQuestionController {
  constructor(
    @Inject(SuggestedQuestionService) private readonly questions: Pick<SuggestedQuestionService, 'page'>,
    @Inject(SuggestedQuestionTransformer) private readonly out: Pick<SuggestedQuestionTransformer, 'toResponse'>,
  ) {}

  /** API-AST-02: the rest of the suggested questions, with search and topic. */
  @RateLimit(ASSISTANT_QUESTIONS_RATE)
  @RequirePermission(ASSISTANT_USE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('questions')
  async list(@Query(new StrictValidationPipe(SuggestedQuestionQueryDto.schemas)) query: SuggestedQuestionQueryDto, @Req() request: CallerRequest): Promise<SuggestedQuestionResponseData> {
    for (const name of ['search', 'topic'] as const) if (query[name] !== undefined) FILTERS.assertFilter(name);
    if (query.limit !== undefined) LIMITS.assertWithin(query.limit);
    return this.out.toResponse(await this.questions.page({ ...query, customerId: request.caller?.userId ?? '' }));
  }
}
