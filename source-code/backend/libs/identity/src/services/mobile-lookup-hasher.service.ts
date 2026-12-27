/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-07
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-003-BE-07 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class MobileLookupHasher
 * In plain words: Makes the keyed hash used to find a customer by number without storing the number in the clear.
 * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); Customer (ST-CUS01-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MobileLookupHasher {

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-07
   * In plain words: makes the lookup hash of a normalised number
   * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); Customer (ST-CUS01-003-BE-10)
   */
  hash(): void {
    // TODO: 1 HmacSigner.sign over the ten digits with the lookup key from KeyServicePort.getKey (key
    //       never in code or logs).
    // TODO: 2 Return the hash as text; the same number gives the same hash inside one tenant, so the
    //       same Customer ID is found on kiosk and phone.
  }
}
