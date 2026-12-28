/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-02
 * @story US-CUS04-001
 * @contract API-AST-01
 * @slice 1  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * Class RTM: ST-CUS04-001-BE-02 | US-CUS04-001 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowRequestDto
 * In plain words: Names and checks the fields of API-AST-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowRequestDto {
  language?: 'en' | 'hi';

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({ language: { type: 'enum', values: ['en', 'hi'], optional: true } }),
  } as const) as PipeSchemas;

  /** The Idempotency-Key header of the call. */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
