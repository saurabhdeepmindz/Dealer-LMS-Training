/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/suggested-question.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-002-BE-04
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { QuestionPage } from '@libs/assistant';
import { SuggestedQuestionResponseDto } from '../dtos/assistant/suggested-question-response.dto.js';
import type { SuggestedQuestionResponseData } from '../dtos/assistant/suggested-question-response.dto.js';

/**
 * Class RTM: ST-CUS04-002-BE-04 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionTransformer
 * In plain words: Builds the answer of API-AST-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /** The answer of API-AST-02: only the fields of the design; an input that is not as the design says is refused. */
  toResponse(page: QuestionPage): SuggestedQuestionResponseData {
    const out = {
      data: page.items.map((q) => this.mapper.map(q as unknown as Record<string, unknown>, SuggestedQuestionResponseDto.QUESTION_FIELDS)),
      meta: { nextCursor: page.nextCursor, total: page.total, topics: [...page.topics] },
    };
    if (!SuggestedQuestionResponseDto.matches(out)) throw new Error('SuggestedQuestionTransformer: the answer is not as the design says');
    return out;
  }
}
