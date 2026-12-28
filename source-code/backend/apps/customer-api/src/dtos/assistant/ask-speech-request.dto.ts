/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-02
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind dto
 */

import type { PipeSchemas } from '@libs/core';
import { AskTextRequestDto } from './ask-text-request.dto.js';

/**
 * Class RTM: ST-CUS04-004-BE-02 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechRequestDto
 * In plain words: Names and checks the fields of API-AST-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskSpeechRequestDto {
  /** The one field of the multipart body; no other field is accepted. */
  static readonly FILE_FIELD = 'file';

  static readonly keySchemas: PipeSchemas = AskTextRequestDto.keySchemas;
}
