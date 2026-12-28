/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-04
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind transformer
 */

import { ResponseMapper } from '@libs/core';
import type { SpokenAnswer } from '@libs/assistant';
import { AskSpeechResponseDto } from '../dtos/assistant/ask-speech-response.dto.js';
import type { SpeechData } from '../dtos/assistant/ask-speech-response.dto.js';
import { AskTextResponseDto } from '../dtos/assistant/ask-text-response.dto.js';

/**
 * Class RTM: ST-CUS04-004-BE-04 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechTransformer
 * In plain words: Builds the answer of API-AST-04 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
type Row = Record<string, unknown>;

export class AskSpeechTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(answer: SpokenAnswer): { readonly data: SpeechData } {
    const data = this.mapper.map(answer as unknown as Row, AskSpeechResponseDto.FIELDS) as Row;
    if (answer.suggestions) data.suggestions = answer.suggestions.map((s) => this.mapper.map(s as unknown as Row, AskTextResponseDto.SUGGESTION_FIELDS));
    if (!AskSpeechResponseDto.matches(data)) throw new Error('AskSpeechTransformer: the answer is not as the design says');
    return { data };
  }
}
