/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-002-BE-02
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * Class RTM: ST-CUS04-002-BE-02 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionQueryDto
 * In plain words: Names and checks the fields of API-AST-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionQueryDto {
  limit?: number;
  cursor?: string;
  search?: string;
  topic?: string;

  /** Words in any script, with their vowel signs (Hindi), numbers and simple punctuation; no markup. */
  private static readonly WORDS = /^[\p{L}\p{M}\p{N} ._'?,-]*$/u;

  static readonly schemas: PipeSchemas = Object.freeze({
    query: Object.freeze({
      limit: { type: 'integer', min: 1, max: 100, optional: true },
      cursor: { type: 'string', min: 1, max: 9, pattern: /^[0-9]+$/, optional: true },
      search: { type: 'string', min: 0, max: 50, pattern: SuggestedQuestionQueryDto.WORDS, optional: true },
      topic: { type: 'string', min: 1, max: 80, pattern: SuggestedQuestionQueryDto.WORDS, optional: true },
    }),
  } as const) as PipeSchemas;
}
