/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-002-BE-01
 * @story US-CUS02-002
 * @contract API-AUTH-05
 * @slice 2  @action new  @kind controller
 */
import { Controller, Headers, HttpCode, Inject, Post, Req, Res } from '@nestjs/common';
import { StrictValidationPipe } from '@libs/core';
import type { PipeSchemas } from '@libs/core';
import { CustomerSessionService, SessionExpiredException, SessionRepository } from '@libs/identity';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';

/** The limit of the route for one address: 30 calls in a minute. */
export const SESSION_END_RATE = { name: 'customer-session-end', limit: 30, windowSeconds: 60 } as const;

/** The right of a signed-in customer to end the own session (a suggested name, see the DECISIONS-LOG). */
export const SESSION_END_PERMISSION = 'customer.session.end';

const KEY_SCHEMAS: PipeSchemas = Object.freeze({
  param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
} as const) as PipeSchemas;

interface EndRequest {
  readonly session?: { readonly sessionId?: string; readonly tenantId?: string; readonly ownerId?: string };
}

/**
 * Class RTM: ST-CUS02-002-BE-01 | US-CUS02-002 | API-AUTH-05 | criteria AC-SEC-CUS-20-01, AC-SEC-CUS-20-03, AC-SEC-CUS-22-02
 * @class SessionEndController
 * @owasp A04 AC-SEC-CUS-20-03
 * @owasp A07 AC-SEC-CUS-20-01
 * @owasp A07 AC-SEC-CUS-22-02
 * Control (A04): Exit sent twice has no second effect and the customer still sees the ended result [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * Control (A07): After exit the same access or refresh value is refused and an audit entry for the end exists [Reuse SessionEnd.end (LLD-EPIC-PLT-01)]
 * Control (A07): A revoked token used from another device is refused; signing in again issues a new session value [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AUTH-05 (POST /api/customer/v1/auth/session/end). SessionGuard and RouteGuard (global) let a signed-in customer through; the
 * session is the one of the verified token. CustomerSessionService.end (reason exit) ends the session family through SessionEnd (revoke, active list, audit in one
 * transaction) and clears both cookies; the answer is 204 with no body. A repeat finds the session revoked and is refused 401 with no second effect (the screen shows
 * the ended result for 204 and for 401). The end never touches a progress row. It holds no business rule.
 * @dependencies SessionGuard.canActivate (ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (ST-PLT01-005-BE-03); CustomerSessionService.end (ST-CUS01-005-BE-05); SessionEnd.end (ST-PLT01-010-BE-06); SessionCookieWriter.clear (ST-PLT01-010-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/auth')
export class SessionEndController {
  constructor(
    @Inject(CustomerSessionService) private readonly customerSessions: Pick<CustomerSessionService, 'end'>,
    @Inject(SessionRepository) private readonly sessions: Pick<SessionRepository, 'findById'>,
  ) {}

  /**
   * @story US-CUS02-002  @contract API-AUTH-05  @subtask ST-CUS02-002-BE-01
   * In plain words: ends the session of the token (its family) with the reason exit, clears the cookies, 204.
   * @dependencies CustomerSessionService.end (ST-CUS01-005-BE-05); SessionRepository.findById
   */
  @RateLimit(SESSION_END_RATE)
  @RequirePermission(SESSION_END_PERMISSION)
  @NoStore()
  @HttpCode(204)
  @Post('session/end')
  async end(@Req() request: EndRequest, @Headers('idempotency-key') key: string | undefined, @Res({ passthrough: true }) res: unknown): Promise<void> {
    if (key !== undefined) new StrictValidationPipe(KEY_SCHEMAS).transform(key, { type: 'param', data: 'idempotencyKey' });
    const { sessionId = '', tenantId = '', ownerId = '' } = request.session ?? {};
    const session = await this.sessions.findById(tenantId, sessionId);
    if (!session) throw new SessionExpiredException();
    await this.customerSessions.end({ tenantId, familyId: session.family_id, reason: 'exit', actorId: ownerId, res });
  }
}
