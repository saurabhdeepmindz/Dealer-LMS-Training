/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-02
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * ConsentNoticeQueryDto: fields of API-AUTH-08 (the query of the consent notice).
 * In plain words: language is en or hi and optional (the default is the first language of the tenant). Anything that is not listed
 * is refused before any work starts.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08 | subtask ST-CUS01-002-BE-02
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-02
 * @contract API-AUTH-08
 * @dependencies StrictValidationPipe (ST-PLT01-002-BE-01)
 */
export class ConsentNoticeQueryDto {
  language?: 'en' | 'hi';
  // DEF-PLT-005: required by the contract and enforced by ConsentNoticeTenantInterceptor, which resolves the tenant from it
  dealerToken?: string;

  static readonly schemas: PipeSchemas = Object.freeze({
    query: Object.freeze({
      language: { type: 'enum', values: ['en', 'hi'], optional: true },
      dealerToken: { type: 'string', min: 1, max: 512, pattern: /^[A-Za-z0-9._~-]+$/, optional: true },
    }),
  } as const) as PipeSchemas;
}
