/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/consent.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-01
 * @story US-CUS01-002
 * @contract API-AUTH-08, API-AUTH-07
 * @slice 2  @action new  @kind controller
 */
import { Body, Controller, Get, Headers, HttpCode, Inject, Post, Query, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { ConsentService } from '@libs/identity';
import { RateLimit, RequirePermission } from '@libs/security';
import { ConsentNoticeQueryDto } from '../../dtos/identity/consent-notice-query.dto.js';
import { ConsentWithdrawDto } from '../../dtos/identity/consent-withdraw.dto.js';
import { ConsentChoicesTransformer } from '../../transformer/consent-choices.transformer.js';
import type { ConsentChoicesResponse } from '../../transformer/consent-choices.transformer.js';
import { ConsentNoticeTransformer } from '../../transformer/consent-notice.transformer.js';
import type { ConsentNoticeResponse } from '../../transformer/consent-notice.transformer.js';

/** The limits of the two routes for one address (the rule names keep their counters apart). */
export const CONSENT_NOTICE_RATE = { name: 'customer-consent-notice', limit: 60, windowSeconds: 60 } as const;
export const CONSENT_WITHDRAW_RATE = { name: 'customer-consent-withdraw', limit: 20, windowSeconds: 60 } as const;

/** The permission a signed-in customer holds to withdraw a consent choice. */
export const CONSENT_WITHDRAW_PERMISSION = 'customer.consent.withdraw';

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * ConsentController: notice, withdraw. Thin door for API-AUTH-08 (GET consent-notice) and API-AUTH-07 (POST consent/withdraw).
 * In plain words: `notice` is on the written public list (PublicRoutes), so it is served without a session; the tenant is set by the
 * platform before the call, never read here. `withdraw` is closed: RouteGuard (global) lets it through only for a verified customer
 * session, and the customer is the one of the token (request.caller), never a field of the body. The body holds two booleans only;
 * the Idempotency-Key header is checked and IdempotencyInterceptor (global) returns the first answer for a repeat. It holds no
 * business rule: ConsentService decides, the transformers shape the answer.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08, API-AUTH-07 | subtask ST-CUS01-002-BE-01
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-01
 * @contract API-AUTH-08, API-AUTH-07
 * @ac       AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-06, AC-US-CUS01-002-10
 * @owasp A01 AC-SEC-CUS-03-01; A04 AC-SEC-CUS-03-05
 * @dependencies StrictValidationPipe.transform (ST-PLT01-002-BE-01); ConsentService.notice (ST-CUS01-002-BE-06); SessionGuard.canActivate (ST-PLT01-010-BE-08); RouteGuard.canActivate (ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); ConsentNoticeQueryDto (ST-CUS01-002-BE-02); ConsentNoticeTransformer (ST-CUS01-002-BE-04); ConsentWithdrawDto (ST-CUS01-002-BE-03); ConsentChoicesTransformer (ST-CUS01-002-BE-05)
 */
@Controller('api/customer/v1/auth')
export class ConsentController {
  constructor(
    @Inject(ConsentService) private readonly consent: Pick<ConsentService, 'notice' | 'withdraw'>,
    @Inject(ConsentNoticeTransformer) private readonly noticeOut: Pick<ConsentNoticeTransformer, 'toResponse'>,
    @Inject(ConsentChoicesTransformer) private readonly choicesOut: Pick<ConsentChoicesTransformer, 'toResponse'>,
  ) {}

  @RateLimit(CONSENT_NOTICE_RATE)
  @Get('consent-notice')
  async notice(@Query(new StrictValidationPipe(ConsentNoticeQueryDto.schemas)) query: ConsentNoticeQueryDto): Promise<ConsentNoticeResponse> {
    return this.noticeOut.toResponse(await this.consent.notice(query.language));
  }

  @RateLimit(CONSENT_WITHDRAW_RATE)
  @RequirePermission(CONSENT_WITHDRAW_PERMISSION)
  @HttpCode(200)
  @Post('consent/withdraw')
  async withdraw(
    @Body(new StrictValidationPipe(ConsentWithdrawDto.schemas)) body: ConsentWithdrawDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<ConsentChoicesResponse> {
    if (key !== undefined) new StrictValidationPipe(ConsentWithdrawDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const choices = [...(body.messages === true ? ['messages'] : []), ...(body.improveLessons === true ? ['improve-lessons'] : [])];
    return this.choicesOut.toResponse(await this.consent.withdraw({ callerId: request.caller?.userId ?? '', choices }));
  }
}
