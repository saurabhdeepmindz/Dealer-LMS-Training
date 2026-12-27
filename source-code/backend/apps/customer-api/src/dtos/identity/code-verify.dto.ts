/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-02
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * CodeVerifyDto: fields of API-AUTH-03 (the body and the Idempotency-Key header of a code check).
 * In plain words: registrationId is the signed value answered by the registration (letters, digits and . _ ~ - only); code is
 * exactly six digits, nothing else (a letter, a space, five or seven digits are refused by the name of the field and nothing is
 * checked); the Idempotency-Key header is 16 to 64 plain characters. Anything that is not listed is refused.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-02
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-02
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-01, AC-US-CUS01-005-07
 * @owasp A03 AC-SEC-CUS-04-08
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class CodeVerifyDto {
  registrationId!: string;
  code!: string;

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({
      registrationId: { type: 'string', min: 8, max: 512, pattern: /^[A-Za-z0-9._~-]+$/ },
      code: { type: 'string', min: 6, max: 6, pattern: /^[0-9]{6}$/ },
    }),
  } as const) as PipeSchemas;

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
