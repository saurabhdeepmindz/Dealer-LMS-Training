/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/programme.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-01
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Query, Req, Res } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { ProgrammeDefinitionService, ProgrammeEtag } from '@libs/learning';
import { RateLimit, RequirePermission } from '@libs/security';
import { ProgrammeRequestDto } from '../../dtos/programme/programme-request.dto.js';
import { ProgrammeResponseDto } from '../../dtos/programme/programme-response.dto.js';
import { ProgrammeTransformer } from '../../transformer/programme.transformer.js';
import type { ProgrammeResponse } from '../../transformer/programme.transformer.js';

/** The limit of the route for one address: 60 calls in a minute (a suggested value, see the DECISIONS-LOG). */
export const PROGRAMME_RATE = { name: 'customer-programme-read', limit: 60, windowSeconds: 60 } as const;

/** The right of a signed-in customer to read the programme (a suggested name, see the DECISIONS-LOG). */
export const PROGRAMME_READ_PERMISSION = 'customer.programme.read';

interface ProgrammeRequest {
  readonly headers: Readonly<Record<string, unknown>>;
}

interface ProgrammeReply {
  setHeader(name: string, value: string): void;
  status(code: number): unknown;
}

/**
 * Class RTM: ST-CUS03-001-BE-01 | US-CUS03-001 | API-PRG-01 | criteria AC-SEC-CUS-05-01, AC-SEC-CUS-03-X-01, AC-SEC-CUS-03-X-02
 * @class ProgrammeController
 * @owasp A01 AC-SEC-CUS-05-01
 * @owasp A04 AC-SEC-CUS-03-X-01
 * @owasp A05 AC-SEC-CUS-03-X-02
 * Control (A01): Programme read refused without a valid session; refusal is logged [Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01)]
 * Control (A04): Page size and sort limited to the contract's values [Reuse RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * Control (A05): Failure answers with the standard body, no stack or library name [Reuse StandardErrorFilter (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-01 (GET /api/customer/v1/programme). The guards (global) let only a signed-in customer through (401 without a session, 403 without the
 * right with a refusal entry). The query takes no field at all (no page size, no sort, no tenant), the If-None-Match header is checked, ProgrammeDefinitionService decides
 * and ProgrammeTransformer shapes the answer: 304 with no body when the tag still matches, otherwise 200 with the tag and the cache rule. A failure goes to the standard
 * error filter. It holds no business rule.
 * @dependencies ProgrammeDefinitionService.read (ST-CUS03-001-BE-05); ProgrammeTransformer.toResponse (ST-CUS03-001-BE-04); RouteGuard.canActivate (ST-PLT01-001-BE-01); StandardErrorFilter.catch (ST-PLT01-011-BE-06); SessionGuard (ST-PLT01-010-BE-08); ProgrammeRequestDto (ST-CUS03-001-BE-02); ProgrammeResponseDto (ST-CUS03-001-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/programme')
export class ProgrammeController {
  constructor(
    @Inject(ProgrammeDefinitionService) private readonly programme: Pick<ProgrammeDefinitionService, 'read'>,
    @Inject(ProgrammeTransformer) private readonly out: Pick<ProgrammeTransformer, 'toResponse'>,
    @Inject(ProgrammeEtag) private readonly etag: Pick<ProgrammeEtag, 'matches'>,
  ) {}

  /**
   * @story US-CUS03-001  @contract API-PRG-01  @subtask ST-CUS03-001-BE-01
   * In plain words: signed-in route: reads the programme of the tenant of the session and answers 304 or 200 with the tag.
   * @dependencies ProgrammeDefinitionService.read (ST-CUS03-001-BE-05); ProgrammeTransformer.toResponse (ST-CUS03-001-BE-04)
   */
  @RateLimit(PROGRAMME_RATE)
  @RequirePermission(PROGRAMME_READ_PERMISSION)
  @HttpCode(200)
  @Get()
  async getProgramme(
    @Query(new StrictValidationPipe(ProgrammeRequestDto.schemas)) _query: Record<string, never>,
    @Req() request: ProgrammeRequest,
    @Res({ passthrough: true }) reply: ProgrammeReply,
  ): Promise<ProgrammeResponse | undefined> {
    const { ifNoneMatch } = ProgrammeRequestDto.fromHeaders(request.headers);
    const { definition, etag } = await this.programme.read();
    reply.setHeader('ETag', etag);
    reply.setHeader('Cache-Control', ProgrammeResponseDto.CACHE_CONTROL);
    if (this.etag.matches(ifNoneMatch, etag)) {
      reply.status(304);
      return undefined;
    }
    return this.out.toResponse(definition);
  }
}
