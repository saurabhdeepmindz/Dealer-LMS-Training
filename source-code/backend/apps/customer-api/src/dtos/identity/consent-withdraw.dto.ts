/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-03
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * ConsentWithdrawDto: fields of API-AUTH-07 (the body and the Idempotency-Key header of a withdrawal).
 * In plain words: two booleans only, `messages` and `improveLessons` (true withdraws the choice); the learning record has no field
 * because it cannot be withdrawn. The Idempotency-Key header is 16 to 64 plain characters. The customer is never named in the body:
 * it comes from the verified token. Anything that is not listed is refused before any work starts.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07 | subtask ST-CUS01-002-BE-03
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-03
 * @contract API-AUTH-07
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class ConsentWithdrawDto {
  messages?: boolean;
  improveLessons?: boolean;

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({ messages: { type: 'boolean', optional: true }, improveLessons: { type: 'boolean', optional: true } }),
  } as const) as PipeSchemas;

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
