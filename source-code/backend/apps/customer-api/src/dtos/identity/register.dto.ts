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
import type { PipeSchemas } from '@libs/core';

/** Plain text: no control or invisible characters, no angle brackets. */
const PLAIN = /^[^\p{Cc}\p{Cf}<>]+$/u;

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
  name!: string;
  mobile!: string;
  dealerToken!: string;
  language?: 'en' | 'hi';
  consent!: { learningRecord: boolean; messages?: boolean; improveLessons?: boolean };

  static readonly schemas: PipeSchemas = Object.freeze({
    body: Object.freeze({
      name: { type: 'string', min: 2, max: 80, pattern: PLAIN },
      mobile: { type: 'string', min: 10, max: 14, pattern: /^\+?[0-9]{10,13}$/ },
      dealerToken: { type: 'string', min: 8, max: 512, pattern: /^[A-Za-z0-9._~-]+$/ },
      language: { type: 'enum', values: ['en', 'hi'], optional: true },
      consent: {
        type: 'object',
        fields: {
          learningRecord: { type: 'boolean' },
          messages: { type: 'boolean', optional: true },
          improveLessons: { type: 'boolean', optional: true },
        },
      },
    }),
  } as const) as PipeSchemas;

  /** The schema of the Idempotency-Key header, checked on its own (the controller reads the header and names it idempotencyKey). */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
