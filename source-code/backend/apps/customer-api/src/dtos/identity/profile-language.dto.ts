/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-006-BE-02
 * @story US-CUS01-006
 * @contract API-AUTH-10
 * @slice 6  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * ProfileLanguageDto: fields of API-AUTH-10 (the body and the Idempotency-Key header of a language change).
 * In plain words: one field, `language`, which is `en` or `hi`. The Idempotency-Key header is 16 to 64 plain characters. The
 * customer is never named in the body: it comes from the verified token. Anything that is not listed is refused before any work starts.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-006 | workflow W5 | frd FR-011.1 | contract API-AUTH-10 | subtask ST-CUS01-006-BE-02
 * @story    US-CUS01-006
 * @subtask  ST-CUS01-006-BE-02
 * @contract API-AUTH-10
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class ProfileLanguageDto {
  language!: 'en' | 'hi';

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({ language: { type: 'enum', values: ['en', 'hi'] } }),
  } as const) as PipeSchemas;

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
