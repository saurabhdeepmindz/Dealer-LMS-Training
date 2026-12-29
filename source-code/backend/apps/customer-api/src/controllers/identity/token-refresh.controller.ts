/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-003-BE-01
 * @story US-CUS02-003
 * @contract API-AUTH-04
 * @slice 3  @action new  @kind controller
 */
import { Controller, HttpCode, Inject, Post, Req, Res } from '@nestjs/common';
import { ValidationFailedException } from '@libs/core';
import { CustomerTokenRefresher, SessionExpiredException, tenantOfRefreshValue } from '@libs/identity';
// @fix DEF-PLT-010
import { TenantContext } from '@libs/database';
import { NoStore, RateLimit } from '@libs/security';

/** The name of the refresh cookie the platform cookie writer sets at sign-in. */
// @fix DEF-PLT-010: the name of customer.v1.json
export const REFRESH_COOKIE_NAME = 'refresh_token';

/** The limit of the route for one address: 30 calls in a minute. */
export const TOKEN_REFRESH_RATE = { name: 'customer-token-refresh', limit: 30, windowSeconds: 60 } as const;

interface RefreshRequest {
  readonly headers?: { readonly cookie?: string };
}

const cookieValue = (header: string | undefined, name: string): string => {
  for (const part of (header ?? '').split(';')) {
    const at = part.indexOf('=');
    if (at > 0 && part.slice(0, at).trim() === name) return part.slice(at + 1).trim();
  }
  return '';
};

/**
 * TokenRefreshController: refresh. Thin door for API-AUTH-04 (POST /api/customer/v1/auth/token/refresh).
 * In plain words: a closed route (RouteGuard, global): the tenant is the one of the verified caller, the refresh value is read from the
 * refresh cookie, CustomerTokenRefresher decides (a session quiet past the limit is ended and refused 401) and writes the new cookies.
 * The answer is 204 with no body and is never stored. It holds no business rule.
 *
 * @rtm      epic EPIC-CUS-02 | story US-CUS02-003 | contract API-AUTH-04 | subtask ST-CUS02-003-BE-01
 * @story    US-CUS02-003
 * @subtask  ST-CUS02-003-BE-01
 * @contract API-AUTH-04
 * @dependencies RouteGuard.canActivate (ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (ST-PLT01-011-BE-05); CustomerTokenRefresher.refresh (ST-CUS02-003-BE-03)
 */
@Controller('api/customer/v1/auth')
export class TokenRefreshController {
  constructor(@Inject(CustomerTokenRefresher) private readonly refresher: Pick<CustomerTokenRefresher, 'refresh'>) {}

  @RateLimit(TOKEN_REFRESH_RATE)
  @NoStore()
  @HttpCode(204)
  @Post('token/refresh')
  async refresh(@Req() request: RefreshRequest, @Res({ passthrough: true }) res: unknown): Promise<void> {
    const refreshValue = cookieValue(request.headers?.cookie, REFRESH_COOKIE_NAME);
    if (refreshValue === '') throw new ValidationFailedException([{ field: REFRESH_COOKIE_NAME, message: 'required' }]);
    // @fix DEF-PLT-010: no signed-in caller here (the access token has expired). The tenant part only says where to look;
    // a value with no session row there is refused and nothing is written.
    const tenantId = tenantOfRefreshValue(refreshValue);
    if (tenantId === undefined) throw new SessionExpiredException();
    await new TenantContext().run({ tenantId }, () => this.refresher.refresh({ tenantId, refreshValue, res }));
  }
}
