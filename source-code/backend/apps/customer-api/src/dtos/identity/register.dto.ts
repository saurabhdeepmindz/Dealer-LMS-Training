/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/register.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-02
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind dto
 */
import { Field } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { IdempotencyKeyParams } from '../common/idempotency-key-params.dto.js';

/** Plain text: no control or invisible characters, no angle brackets. */
const PLAIN = /^[^\p{Cc}\p{Cf}<>]+$/u;

/** The consent of a registration: the learning record and the two optional choices. */
class ConsentChoices {
  @Field({ type: 'boolean' })
  learningRecord!: boolean;
  @Field({ type: 'boolean', optional: true })
  messages?: boolean;
  @Field({ type: 'boolean', optional: true })
  improveLessons?: boolean;
}

/**
 * RegisterDto: fields of API-AUTH-01 (the body and the Idempotency-Key header of a registration).
 * In plain words: name 2 to 80 plain characters; mobile in the pattern of the contract (an optional plus, 10 to 13 digits);
 * dealerToken the signed value of the QR address (letters, digits and . _ ~ - only); language en or hi (optional); consent with
 * the learning record (the service refuses anything but true) and the two optional choices. The Idempotency-Key header is 16 to 64
 * plain characters. Anything that is not listed is refused before any work starts, and hostile text is refused or kept as plain text.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-02
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-02
 * @contract API-AUTH-01
 * @ac       AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-09
 * @owasp A03 AC-SEC-CUS-02-01
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class RegisterDto {
  @Field({ type: 'string', min: 2, max: 80, pattern: PLAIN })
  name!: string;
  @Field({ type: 'string', min: 10, max: 14, pattern: /^\+?[0-9]{10,13}$/ })
  mobile!: string;
  @Field({ type: 'string', min: 8, max: 512, pattern: /^[A-Za-z0-9._~-]+$/ })
  dealerToken!: string;
  @Field({ type: 'enum', values: ['en', 'hi'], optional: true })
  language?: 'en' | 'hi';
  @Field({ type: 'object', fields: ConsentChoices })
  consent!: { learningRecord: boolean; messages?: boolean; improveLessons?: boolean };

  static readonly schemas: PipeSchemas = Object.freeze({ body: RegisterDto });

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({ param: IdempotencyKeyParams });
}
