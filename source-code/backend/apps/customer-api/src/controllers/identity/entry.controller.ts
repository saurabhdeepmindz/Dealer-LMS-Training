/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/entry.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-01
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind controller
 */
import { Controller, Get, Inject, Query } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { EntryResolver } from '@libs/identity';
import { RateLimit } from '@libs/security';
import { EntryQueryDto } from '../../dtos/identity/entry-query.dto.js';
import { EntryTransformer } from '../../transformer/entry.transformer.js';
import type { EntryResponse } from '../../transformer/entry.transformer.js';

/** The limit of the public entry for one address: 60 calls in a minute (the rule name keeps its counters apart). */
export const ENTRY_RATE = { name: 'customer-entry', limit: 60, windowSeconds: 60 } as const;

/**
 * EntryController: resolve. Thin door for API-AUTH-09 (GET /api/customer/v1/auth/entry).
 * In plain words: reads the checked query (StrictValidationPipe over EntryQueryDto), calls EntryResolver and answers through
 * EntryTransformer. It holds no business rule. The route is on the written public list (PublicRoutes), so it is served without a
 * session; no other customer route opens without a valid token. The limit per address applies (RateLimit); the header set is added
 * by SecurityHeadersInterceptor.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-01
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-01
 * @contract API-AUTH-09
 * @ac       AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-04
 * @owasp A01 AC-SEC-CUS-01-01
 * @dependencies StrictValidationPipe.transform (ST-PLT01-002-BE-01); RateLimitGuard.canActivate (ST-PLT01-007-BE-02); PublicRouteList.isPublic (ST-PLT01-001-BE-02); EntryResolver.resolve (ST-CUS01-001-BE-04); EntryTransformer (ST-CUS01-001-BE-03)
 */
@Controller('api/customer/v1/auth')
export class EntryController {
  constructor(
    @Inject(EntryResolver) private readonly resolver: Pick<EntryResolver, 'resolve'>,
    @Inject(EntryTransformer) private readonly transformer: Pick<EntryTransformer, 'toResponse'>,
  ) {}

  @RateLimit(ENTRY_RATE)
  @Get('entry')
  async resolve(@Query(new StrictValidationPipe(EntryQueryDto.schemas)) query: EntryQueryDto): Promise<EntryResponse> {
    const result = await this.resolver.resolve(query.language ? { dealerToken: query.dealerToken, language: query.language } : { dealerToken: query.dealerToken });
    return this.transformer.toResponse(result);
  }
}
