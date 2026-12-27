/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-01
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind controller
 */
import { Controller, Get, HttpCode, Inject, Req } from '@nestjs/common';
import { CustomerSessionReader } from '@libs/identity';
import { NoStore, RequirePermission } from '@libs/security';
import { SessionReadTransformer } from '../../transformer/session-read.transformer.js';
import type { SessionReadResponse } from '../../transformer/session-read.transformer.js';

/** The right of a signed-in customer to read the own session (a suggested name, see the DECISIONS-LOG). */
export const SESSION_READ_PERMISSION = 'customer.session.read';

interface SessionRequest {
  readonly session?: { readonly sessionId?: string };
  readonly caller?: { readonly userId?: string };
}

/**
 * Class RTM: ST-CUS02-001-BE-01 | US-CUS02-001 | API-AUTH-06 | criteria AC-SEC-CUS-02-X-01
 * @class SessionController
 * @owasp A01 AC-SEC-CUS-02-X-01
 * Control (A01): A session read without a valid session is refused with the standard error and a security-log entry [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AUTH-06 (GET /api/customer/v1/auth/session). SessionGuard and RouteGuard (global) refuse a call without a valid session (401) or
 * without the right (403 with a refusal entry); the session and the customer are those of the verified token, never a request field. The answer is shaped by the
 * transformer and is not cacheable. It holds no business rule.
 * @dependencies SessionGuard.canActivate (ST-PLT01-010-BE-08); RouteGuard.canActivate (ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (ST-PLT01-011-BE-05); CustomerSessionReader.read (ST-CUS02-001-BE-03); SessionReadTransformer (ST-CUS02-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/auth')
export class SessionController {
  constructor(
    @Inject(CustomerSessionReader) private readonly reader: Pick<CustomerSessionReader, 'read'>,
    @Inject(SessionReadTransformer) private readonly out: Pick<SessionReadTransformer, 'toResponse'>,
  ) {}

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-01
   * In plain words: signed-in route: reads the session of the token and answers through the transformer.
   * @dependencies CustomerSessionReader.read (ST-CUS02-001-BE-03); SessionReadTransformer.toResponse (ST-CUS02-001-BE-02)
   */
  @RequirePermission(SESSION_READ_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Get('session')
  async read(@Req() request: SessionRequest): Promise<SessionReadResponse> {
    const read = await this.reader.read({ sessionId: request.session?.sessionId ?? '', customerId: request.caller?.userId ?? '' });
    return this.out.toResponse(read);
  }
}
