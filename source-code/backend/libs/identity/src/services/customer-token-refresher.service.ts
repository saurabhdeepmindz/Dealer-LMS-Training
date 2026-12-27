/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-token-refresher.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-003-BE-03
 * @story US-CUS02-003
 * @contract API-AUTH-04
 * @slice 3  @action new  @kind service
 */
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import type { IdleSessionPolicy } from '../policies/idle-session.policy.js';
import type { SessionRepository } from '../repositories/session/contract.js';
import type { CustomerSessionService, CustomerCookieWriter } from './customer-session.service.js';
import type { SessionDeviceKinds } from './customer-session-reader.service.js';
import type { RefreshRotation } from './refresh-rotation.service.js';

export interface CustomerTokenRefresherDeps {
  readonly rotation: Pick<RefreshRotation, 'rotate'>;
  readonly sessions: Pick<SessionRepository, 'lockByRefreshHash'>;
  readonly hasher: { hashForStore(value: string): Promise<string> };
  readonly policy: Pick<IdleSessionPolicy, 'assertActive'>;
  /** CustomerSessionService.end with the reason idle. */
  readonly ender: Pick<CustomerSessionService, 'end'>;
  readonly accessCookie: CustomerCookieWriter;
  readonly refreshCookie: CustomerCookieWriter;
  readonly audience: string;
  readonly accessCookieSeconds?: number;
  readonly refreshCookieSeconds?: number;
  readonly deviceKinds?: SessionDeviceKinds;
}

export interface RefreshInput {
  /** The tenant of the verified request context. */
  readonly tenantId: string;
  /** The value of the refresh cookie; it is never logged. */
  readonly refreshValue: string;
  /** The response the new cookies are written on. */
  readonly res: unknown;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS02-003-BE-03 | US-CUS02-003 | API-AUTH-04 | criteria none of its own (platform controls apply)
 * @class CustomerTokenRefresher
 * In plain words: Does one job of the story: renews the token. `refresh` first checks the quiet time of the session behind the refresh value against the idle limit
 * of its tenant (IdleSessionPolicy.assertActive): past it, the session is ended (reason idle) and the call is refused (401). Otherwise RefreshRotation.rotate swaps the
 * value once for a new pair (a value used twice ends the whole session, RefreshReuseException) and both values are written as cookies. Repeat protection
 * (IdempotencyInterceptor) and the no-store header belong to the route; the front-end request layer calls it, no screen does.
 * @dependencies IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); RefreshRotation.rotate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-03); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RefreshReuseException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerTokenRefresher {
  constructor(private readonly deps: CustomerTokenRefresherDeps) {}

  /**
   * @story US-CUS02-003  @contract API-AUTH-04  @subtask ST-CUS02-003-BE-03
   * In plain words: renew the token pair once, or refuse.
   * @dependencies IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); RefreshRotation.rotate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-03); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07)
   */
  async refresh(input: RefreshInput): Promise<void> {
    if (!text(input?.tenantId) || !text(input.refreshValue)) throw new SessionExpiredException();
    await this.assertQuietTime(input.tenantId, input.refreshValue);
    const issued = await this.deps.rotation.rotate(input.tenantId, input.refreshValue, this.deps.audience);
    this.deps.accessCookie.write(input.res, issued.accessToken, this.deps.accessCookieSeconds ?? 900);
    this.deps.refreshCookie.write(input.res, issued.refreshValue, this.deps.refreshCookieSeconds ?? 28800);
  }

  private async assertQuietTime(tenantId: string, refreshValue: string): Promise<void> {
    const row = await this.deps.sessions.lockByRefreshHash(tenantId, await this.deps.hasher.hashForStore(refreshValue));
    if (!row || !row.isActive()) return;
    const kind = (await this.deps.deviceKinds?.kindOf(tenantId, row.id)) ?? 'kiosk';
    try {
      await this.deps.policy.assertActive(row, kind);
    } catch (error) {
      if (!(error instanceof SessionExpiredException)) throw error;
      await this.deps.ender.end({ tenantId, familyId: row.family_id, reason: 'idle' });
      throw error;
    }
  }
}
