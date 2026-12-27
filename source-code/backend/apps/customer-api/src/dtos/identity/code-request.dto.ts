/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-request.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-02
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * CodeRequestDto: fields of API-AUTH-02 (the body and the Idempotency-Key header of a code request).
 * In plain words: registrationId is the signed value answered by the registration (letters, digits and . _ ~ - only);
 * the Idempotency-Key header is 16 to 64 plain characters. Anything that is not listed is refused before any work starts.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-02
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-02
 * @contract API-AUTH-02
 * @ac       AC-US-CUS01-004-01
 * @owasp A03 AC-SEC-CUS-02-01
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class CodeRequestDto {
  registrationId!: string;

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({
      registrationId: { type: 'string', min: 8, max: 512, pattern: /^[A-Za-z0-9._~-]+$/ },
    }),
  } as const) as PipeSchemas;

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
