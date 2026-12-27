/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-session-reader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-001-BE-03
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS02-001-BE-03 | US-CUS02-001 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class CustomerSessionReader
 * In plain words: Does one job of the story: platform tells the screen who is signed in and the idle times. In short: session and tenant from the verified token only (TenantContext.requireTenant); nothing from the request.
 * @dependencies SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); CustomerRepository.findById (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSessionReader {

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-03
   * In plain words: session and tenant from the verified token only (TenantContext.requireTenant); nothing from the request.
   * @dependencies SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); CustomerRepository.findById (other epic or framework)
   */
  read(): void {
    // TODO: 1 Session and tenant from the verified token only (TenantContext.requireTenant); nothing
    //       from the request.
    // TODO: 2 SessionService.validate; a session ended on another device gives
    //       SessionNotFoundException (404).
    // TODO: 3 SessionSettingsProvider.forTenant(tenant, deviceKind).
    // TODO: 4 CustomerRepository.findById for name and language.
    // TODO: 5 Return customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind; no
    //       mobile number.
  }
}
