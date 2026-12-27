/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-01
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind controller
 */
import { Body, Controller, Headers, HttpCode, Inject, Post, Res } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { CodeVerificationService, VERIFY_ROUTE } from '@libs/identity';
import type { VerifyResult } from '@libs/identity';
import { FailClosedRunner, NoStore, RateLimit } from '@libs/security';
import { CodeVerifyDto } from '../../dtos/identity/code-verify.dto.js';
import { CustomerSessionTransformer } from '../../transformer/customer-session.transformer.js';
import type { CustomerSessionResponse } from '../../transformer/customer-session.transformer.js';

/** The limit of the public code check for one address: 10 calls in a minute (the rule name keeps its counters apart). */
export const VERIFY_RATE = { name: 'customer-verify', limit: 10, windowSeconds: 60 } as const;

/** What the controller needs of the answer: the cookies are written to it by the session service. */
interface CookieResponse {
  getHeader(name: string): unknown;
  setHeader(name: string, value: string | string[]): unknown;
}

type Outcome = { readonly ok: VerifyResult } | { readonly refused: BaseException };

/**
 * SignInController: verify. Thin door for API-AUTH-03 (POST /api/customer/v1/auth/code/verify).
 * In plain words: a public route (it is on the written list PublicRoutes; its tenant comes from the signed registration handle).
 * It checks the body with StrictValidationPipe over CodeVerifyDto (a code that is not six digits is refused by the field name and
 * nothing is checked) and the Idempotency-Key header (required: 16 to 64 plain characters), then calls CodeVerificationService
 * inside FailClosedRunner: a refusal the service names (wrong, expired, locked) is passed on as it is, and any other failure
 * of the check means the request is refused (403), never allowed. The session cookies are written to the answer by the service;
 * NoStore marks the answer not cacheable; CustomerSessionTransformer returns the six fields of the contract. The global
 * IdempotencyInterceptor returns the first answer for a repeat with the same key. The limit per address applies (RateLimit). It
 * holds no business rule.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-01
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-01
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, AC-US-CUS01-005-06, AC-US-CUS01-005-07, AC-US-CUS01-005-08, AC-US-CUS01-005-09
 * @owasp A02 AC-SEC-CUS-04-07
 * @dependencies IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); StrictValidationPipe.transform (ST-PLT01-002-BE-01); FailClosedRunner.run (ST-PLT01-007-BE-04); NoStoreInterceptor.intercept (ST-PLT01-011-BE-05); SessionCookieWriter.write (ST-PLT01-010-BE-07); CodeVerifyDto (ST-CUS01-005-BE-02); CodeVerificationService.verify (ST-CUS01-005-BE-04); CustomerSessionTransformer (ST-CUS01-005-BE-03)
 */
@Controller('api/customer/v1/auth')
export class SignInController {
  constructor(
    @Inject(CodeVerificationService) private readonly verification: Pick<CodeVerificationService, 'verify'>,
    @Inject(CustomerSessionTransformer) private readonly out: Pick<CustomerSessionTransformer, 'toResponse'>,
    @Inject(FailClosedRunner) private readonly runner: Pick<FailClosedRunner, 'runOrThrow'>,
  ) {}

  @RateLimit(VERIFY_RATE)
  @NoStore()
  @HttpCode(200)
  @Post('code/verify')
  async verify(
    @Body(new StrictValidationPipe(CodeVerifyDto.schemas)) body: CodeVerifyDto,
    @Headers('idempotency-key') key: string | undefined,
    @Res({ passthrough: true }) res: CookieResponse,
  ): Promise<CustomerSessionResponse> {
    if (key === undefined) throw new ValidationFailedException([{ field: 'idempotencyKey', message: 'Required.' }]);
    new StrictValidationPipe(CodeVerifyDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const outcome = await this.runner.runOrThrow<Outcome>(async () => {
      try {
        return { ok: await this.verification.verify({ registrationId: body.registrationId, code: body.code, res }) };
      } catch (error) {
        if (error instanceof BaseException) return { refused: error };
        throw error;
      }
    }, { route: VERIFY_ROUTE });
    if ('refused' in outcome) throw outcome.refused;
    return this.out.toResponse(outcome.ok);
  }
}
