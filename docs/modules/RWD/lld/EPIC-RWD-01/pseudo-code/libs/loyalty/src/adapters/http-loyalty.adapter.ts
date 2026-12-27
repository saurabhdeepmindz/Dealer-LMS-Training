/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/adapters/http-loyalty.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-02
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-010-BE-02 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class HttpLoyaltyAdapter
 * In plain words: The first adapter: reaches the tenant's loyalty programme as a web service.
 * @dependencies ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); LoyaltySettings.callTimeout (ST-RWD01-009-BE-03); MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HttpLoyaltyAdapter {

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-02
   * In plain words: read the address and key name of the tenant from ConnectorSettingsReaderPort.read; the address is only the saved one, never a request value (AddressAllowList.assertAllowed).
   * @dependencies ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); LoyaltySettings.callTimeout (ST-RWD01-009-BE-03); MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
   */
  credit(): void {
    // TODO: 1 Read the address and key name of the tenant from ConnectorSettingsReaderPort.read; the
    //       address is only the saved one, never a request value (AddressAllowList.assertAllowed).
    // TODO: 2 Read the key with KeyServicePort.getKey; build the body: loyalty identifier, points and
    //       credit key; sign it with HmacSigner.sign.
    // TODO: 3 Call OutsideCallClient.call with CircuitBreaker and LoyaltySettings.callTimeout; map the
    //       answer to applied, pending or failed.
    // TODO: 4 Never write the key, the identifier or the signature to a log (MaskedLogger).
  }

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-02
   * In plain words: read the saved address and key as in credit; ask the programme for the state of the credit key through OutsideCallClient.call.
   * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01)
   */
  statusOf(): void {
    // TODO: 1 Read the saved address and key as in credit; ask the programme for the state of the
    //       credit key through OutsideCallClient.call.
    // TODO: 2 Map the answer to applied, pending or unknown; an error or a timeout is pending, never
    //       applied.
  }
}
