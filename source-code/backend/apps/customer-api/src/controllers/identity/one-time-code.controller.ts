/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-01
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind controller
 */
import { Body, Controller, Headers, HttpCode, Inject, Post } from '@nestjs/common';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { OneTimeCodeService } from '@libs/identity';
import { NoStore, RateLimit } from '@libs/security';
import { CodeRequestDto } from '../../dtos/identity/code-request.dto.js';
import { CodeRequestTransformer } from '../../transformer/code-request.transformer.js';
import type { CodeRequestResponse } from '../../transformer/code-request.transformer.js';

/** The limit of the public code request for one address: 10 calls in a minute (the rule name keeps its counters apart). */
export const CODE_REQUEST_RATE = { name: 'customer-code-request', limit: 10, windowSeconds: 60 } as const;

/**
 * OneTimeCodeController: request. Thin door for API-AUTH-02 (POST /api/customer/v1/auth/code/request).
 * In plain words: a public route (it is on the written list PublicRoutes; its tenant comes from the signed registration handle).
 * It checks the body with StrictValidationPipe over CodeRequestDto and the Idempotency-Key header (required: 16 to 64 plain
 * characters), calls OneTimeCodeService and answers 200 through CodeRequestTransformer: the wait and the masked number. The global
 * IdempotencyInterceptor returns the first answer for a double tap, so one text message only is sent. The limit per address applies
 * (RateLimit) and the answer is marked not cacheable (NoStore). It holds no business rule.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-01
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-01
 * @contract API-AUTH-02
 * @ac       AC-US-CUS01-004-01, AC-US-CUS01-004-02, AC-US-CUS01-004-03, AC-US-CUS01-004-04
 * @owasp A07 AC-SEC-CUS-02-02
 * @dependencies IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); StrictValidationPipe.transform (ST-PLT01-002-BE-01); OneTimeCodeService.request (ST-CUS01-004-BE-04); CodeRequestDto (ST-CUS01-004-BE-02); CodeRequestTransformer (ST-CUS01-004-BE-03)
 */
@Controller('api/customer/v1/auth')
export class OneTimeCodeController {
  constructor(
    @Inject(OneTimeCodeService) private readonly codes: Pick<OneTimeCodeService, 'request'>,
    @Inject(CodeRequestTransformer) private readonly out: Pick<CodeRequestTransformer, 'toResponse'>,
  ) {}

  @RateLimit(CODE_REQUEST_RATE)
  @NoStore()
  @HttpCode(200)
  @Post('code/request')
  async request(
    @Body(new StrictValidationPipe(CodeRequestDto.schemas)) body: CodeRequestDto,
    @Headers('idempotency-key') key: string | undefined,
  ): Promise<CodeRequestResponse> {
    if (key === undefined) throw new ValidationFailedException([{ field: 'idempotencyKey', message: 'Required.' }]);
    new StrictValidationPipe(CodeRequestDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    return this.out.toResponse(await this.codes.request({ registrationId: body.registrationId }));
  }
}
