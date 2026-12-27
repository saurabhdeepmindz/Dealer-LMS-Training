/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration-handle.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-05
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-003-BE-05 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegistrationHandle
 * In plain words: Does one job of the story: platform registers a customer with name, number and consent. In short: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part with the handle key (KeyServicePort.getKey); only the hash of the random part is stored ...
 * @dependencies TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegistrationHandle {

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-05
   * In plain words: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part with the handle key (KeyServicePort.getKey); only the hash of the random part is stored ...
   * @dependencies TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  issue(): void {
    // TODO: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part
    //       with the handle key (KeyServicePort.getKey); only the hash of the random part is stored
    //       (TokenFactory.hashForStore).
  }

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-05
   * In plain words: HmacSigner.verify, return tenant and hash; a changed value gives InvalidDealerTokenException.
   * @dependencies TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  open(): void {
    // TODO: HmacSigner.verify, return tenant and hash; a changed value gives
    //       InvalidDealerTokenException.
  }
}
