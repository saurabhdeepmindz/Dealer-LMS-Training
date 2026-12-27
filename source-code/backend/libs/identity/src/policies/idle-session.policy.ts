/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/policies/idle-session.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-003-BE-04
 * @story US-CUS02-003
 * @contract API-AUTH-04, API-AUTH-06
 * @slice 3  @action new  @kind policy
 */
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import type { DeviceKind } from '../models/registration.model.js';
import type { Session } from '../models/session.model.js';
import type { SessionTimesProvider } from '../services/customer-session-reader.service.js';

/** What the policy needs of SecurityConfig.session: the longest session of the platform, in seconds. */
export interface PlatformSessionLimits {
  session(): { readonly absoluteSeconds: number };
}

/**
 * Class RTM: ST-CUS02-003-BE-04 | US-CUS02-003 | API-AUTH-04 | criteria none of its own (platform controls apply)
 * @class IdleSessionPolicy
 * In plain words: Idle limit of a session = idle seconds + notice seconds of its tenant and device kind, never above the longest session. `limitFor` gives
 * that limit in seconds; `assertActive` compares the stored last activity of a session with the server clock on every request, so the limit does not depend on
 * the browser timer, and refuses a session that was quiet for longer (SessionExpiredException, 401). A refresh after the limit is refused the same way.
 * @dependencies SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class IdleSessionPolicy {
  constructor(
    private readonly settings: SessionTimesProvider,
    private readonly platform: PlatformSessionLimits,
    private readonly now: () => number,
  ) {}

  /**
   * @story US-CUS02-003  @contract API-AUTH-04  @subtask ST-CUS02-003-BE-04
   * In plain words: the seconds a session may stay unused: idle plus notice, never above the longest session.
   * @dependencies SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01)
   */
  async limitFor(tenantId: string, deviceKind: DeviceKind): Promise<number> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('IdleSessionPolicy.limitFor: the tenant is needed');
    const times = await this.settings.forTenant(tenantId, deviceKind);
    return Math.min(times.idleSeconds + times.noticeSeconds, times.longestSeconds, this.platform.session().absoluteSeconds);
  }

  /**
   * @story US-CUS02-003  @contract API-AUTH-04  @subtask ST-CUS02-003-BE-04
   * In plain words: returns without a change for a session inside its limit; throws SessionExpiredException (401) for one that was quiet for longer.
   * @dependencies SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10)
   */
  async assertActive(session: Session, deviceKind: DeviceKind): Promise<void> {
    const seen = Date.parse(session?.last_seen_at as string);
    const tenantId = session?.tenant_id as string;
    if (Number.isNaN(seen) || typeof tenantId !== 'string' || tenantId === '') throw new SessionExpiredException();
    const limit = await this.limitFor(tenantId, deviceKind);
    if (this.now() - seen > limit * 1000) throw new SessionExpiredException();
  }
}
