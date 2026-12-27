/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-02
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * EntryQueryDto: fields of API-AUTH-09 (the query of the welcome entry).
 * In plain words: names and checks the fields. dealerToken is the signed value from the QR address (plain characters only); language
 * is en or hi and optional. Anything that is not listed is refused before any work starts, so script text and line breaks never
 * reach a header or a log line.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-02
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-02
 * @contract API-AUTH-09
 * @ac       AC-US-CUS01-001-06
 * @owasp A03 AC-SEC-CUS-01-03
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01); SafeHeaderValue.clean (ST-PLT01-002-BE-03)
 */
export class EntryQueryDto {
  dealerToken!: string;
  language?: 'en' | 'hi';

  /** The schema that StrictValidationPipe applies to the query of the route; only the query is accepted. */
  static readonly schemas: PipeSchemas = Object.freeze({
    query: Object.freeze({
      dealerToken: { type: 'string', min: 1, max: 512, pattern: /^[A-Za-z0-9._~-]+$/ },
      language: { type: 'enum', values: ['en', 'hi'], optional: true },
    }),
  } as const) as PipeSchemas;
}
