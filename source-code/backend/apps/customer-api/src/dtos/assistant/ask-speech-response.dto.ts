/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-03
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind dto
 */

import { AskTextResponseDto } from './ask-text-response.dto.js';
import type { AskData } from './ask-text-response.dto.js';

/**
 * Class RTM: ST-CUS04-004-BE-03 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechResponseDto
 * In plain words: Names and checks the fields of API-AST-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SpeechData extends AskData {
  /** The words heard. */
  readonly question: string;
}

export class AskSpeechResponseDto {
  static readonly FIELDS = [...AskTextResponseDto.FIELDS, 'question'] as const;

  static matches(value: unknown): value is SpeechData {
    return AskTextResponseDto.matches(value) && typeof (value as { question?: unknown }).question === 'string';
  }
}
