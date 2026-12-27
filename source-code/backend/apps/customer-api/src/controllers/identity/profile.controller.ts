/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/profile.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-006-BE-01
 * @story US-CUS01-006
 * @contract API-AUTH-10
 * @slice 6  @action new  @kind controller
 */
import { Body, Controller, Headers, HttpCode, Inject, Patch, Req } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import { CustomerProfileService } from '@libs/identity';
import { RateLimit, RequirePermission } from '@libs/security';
import { ProfileLanguageDto } from '../../dtos/identity/profile-language.dto.js';
import { ProfileLanguageTransformer } from '../../transformer/profile-language.transformer.js';
import type { ProfileLanguageResponse } from '../../transformer/profile-language.transformer.js';

/** The limit of the route for one address: 30 calls in a minute (the rule name keeps its counters apart). */
export const PROFILE_LANGUAGE_RATE = { name: 'customer-profile-language', limit: 30, windowSeconds: 60 } as const;

/** The permission a signed-in customer holds to change the language of the own profile (a suggested name, see the DECISIONS-LOG). */
export const PROFILE_LANGUAGE_PERMISSION = 'customer.profile.language';

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * ProfileController: saveLanguage. Thin door for API-AUTH-10 (PATCH /api/customer/v1/auth/profile/language).
 * In plain words: a closed route: RouteGuard (global) lets it through only for a verified customer session, and the customer is the
 * one of the token (request.caller), never a field of the body. The body holds `language` (en or hi) only; the Idempotency-Key
 * header is checked and IdempotencyInterceptor (global) returns the first answer for a repeat. It holds no business rule:
 * CustomerProfileService decides, the transformer shapes the answer.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-006 | workflow W5 | frd FR-011.1 | contract API-AUTH-10 | subtask ST-CUS01-006-BE-01
 * @story    US-CUS01-006
 * @subtask  ST-CUS01-006-BE-01
 * @contract API-AUTH-10
 * @ac       AC-US-CUS01-006-01
 * @dependencies RouteGuard.canActivate (ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); StrictValidationPipe.transform (ST-PLT01-002-BE-01); ProfileLanguageDto (ST-CUS01-006-BE-02); CustomerProfileService.saveLanguage (ST-CUS01-006-BE-04); ProfileLanguageTransformer (ST-CUS01-006-BE-03)
 */
@Controller('api/customer/v1/auth')
export class ProfileController {
  constructor(
    @Inject(CustomerProfileService) private readonly profile: Pick<CustomerProfileService, 'saveLanguage'>,
    @Inject(ProfileLanguageTransformer) private readonly out: Pick<ProfileLanguageTransformer, 'toResponse'>,
  ) {}

  @RateLimit(PROFILE_LANGUAGE_RATE)
  @RequirePermission(PROFILE_LANGUAGE_PERMISSION)
  @HttpCode(200)
  @Patch('profile/language')
  async saveLanguage(
    @Body(new StrictValidationPipe(ProfileLanguageDto.schemas)) body: ProfileLanguageDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<ProfileLanguageResponse> {
    if (key !== undefined) new StrictValidationPipe(ProfileLanguageDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    return this.out.toResponse(await this.profile.saveLanguage({ callerId: request.caller?.userId ?? '', language: body.language }));
  }
}
