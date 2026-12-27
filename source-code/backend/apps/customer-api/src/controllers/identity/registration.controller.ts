/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/registration.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-01
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind controller
 */
import { Body, Controller, Headers, HttpCode, Inject, Post } from '@nestjs/common';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { RegistrationService } from '@libs/identity';
import { RateLimit } from '@libs/security';
import { RegisterDto } from '../../dtos/identity/register.dto.js';
import { RegistrationTransformer } from '../../transformer/registration.transformer.js';
import type { RegistrationResponse } from '../../transformer/registration.transformer.js';

/** The limit of the public registration for one address: 10 calls in a minute (the rule name keeps its counters apart). */
export const REGISTER_RATE = { name: 'customer-register', limit: 10, windowSeconds: 60 } as const;

/**
 * RegistrationController: register. Thin door for API-AUTH-01 (POST /api/customer/v1/auth/register).
 * In plain words: a public route (it is on the written list PublicRoutes with the signed dealer token as its tenant source). It
 * checks the body with StrictValidationPipe over RegisterDto and the Idempotency-Key header (required: 16 to 64 plain characters),
 * calls RegistrationService and answers 201 through RegistrationTransformer. The global IdempotencyInterceptor returns the first
 * answer for a double tap or a retry with the same key, so no second registration is made. The limit per address applies
 * (RateLimit). It holds no business rule.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-01
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-01
 * @contract API-AUTH-01
 * @ac       AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-11
 * @owasp A04 AC-SEC-CUS-02-04
 * @dependencies IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); StrictValidationPipe.transform (ST-PLT01-002-BE-01); RateLimitGuard.canActivate (ST-PLT01-007-BE-02); RegistrationService.register (ST-CUS01-003-BE-04); RegisterDto (ST-CUS01-003-BE-02); RegistrationTransformer (ST-CUS01-003-BE-03)
 */
@Controller('api/customer/v1/auth')
export class RegistrationController {
  constructor(
    @Inject(RegistrationService) private readonly registration: Pick<RegistrationService, 'register'>,
    @Inject(RegistrationTransformer) private readonly out: Pick<RegistrationTransformer, 'toResponse'>,
  ) {}

  @RateLimit(REGISTER_RATE)
  @HttpCode(201)
  @Post('register')
  async register(
    @Body(new StrictValidationPipe(RegisterDto.schemas)) body: RegisterDto,
    @Headers('idempotency-key') key: string | undefined,
  ): Promise<RegistrationResponse> {
    if (key === undefined) throw new ValidationFailedException([{ field: 'idempotencyKey', message: 'Required.' }]);
    new StrictValidationPipe(RegisterDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    const input = { name: body.name, mobile: body.mobile, dealerToken: body.dealerToken, consent: body.consent, ...(body.language ? { language: body.language } : {}) };
    return this.out.toResponse(await this.registration.register(input));
  }
}
