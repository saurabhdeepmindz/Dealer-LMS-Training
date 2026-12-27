/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/policies/idle-session.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-003-BE-04
 * @story US-CUS02-003
 * @contract API-AUTH-04, API-AUTH-06
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS02-003-BE-04 | US-CUS02-003 | API-AUTH-04, API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class IdleSessionPolicy
 * In plain words: Keeps one rule of the story (platform ends a quiet session on its own and renews the token) in one small place, so that the services stay short. In short: SessionSettingsProvider.forTenant for tenant and device kind.
 * @dependencies SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class IdleSessionPolicy {

  /**
   * @story US-CUS02-003  @contract API-AUTH-04, API-AUTH-06  @subtask ST-CUS02-003-BE-04
   * In plain words: SessionSettingsProvider.forTenant for tenant and device kind.
   * @dependencies SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01)
   */
  limitFor(): void {
    // TODO: 1 SessionSettingsProvider.forTenant for tenant and device kind.
    // TODO: 2 Add idle and notice seconds.
    // TODO: 3 Cap by the longest session in SecurityConfig.session.
    // TODO: 4 A refresh after the limit is refused.
  }

  /**
   * @story US-CUS02-003  @contract API-AUTH-04, API-AUTH-06  @subtask ST-CUS02-003-BE-04
   * In plain words: refuses a session that is past its idle limit
   * @dependencies SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10)
   */
  assertActive(): void {
    // TODO: 1 Take the session and its last-activity time; limit = limitFor(tenant, device kind).
    // TODO: 2 If now minus last activity is more than the limit, throw SessionExpiredException (401);
    //       otherwise return without a change.
    // TODO: 3 The check runs on every request, so the limit does not depend on the browser timer.
  }
}
