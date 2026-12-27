/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/messaging/src/adapters/text-message-provider.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-01
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action OutsideCallClient  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-01 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class TextMessageProviderAdapter
 * In plain words: The adapter of the tenant's text message provider.
 * @dependencies ConnectorSecretStore.read (ST-INT02-004-BE-03); AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TextMessageProviderAdapter {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-01
   * In plain words: read the provider settings and its secret by reference (ConnectorSecretStore.read); check the address with AddressAllowList.
   * @dependencies ConnectorSecretStore.read (ST-INT02-004-BE-03); AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01)
   */
  send(): void {
    // TODO: 1 Read the provider settings and its secret by reference (ConnectorSecretStore.read);
    //       check the address with AddressAllowList.
    // TODO: 2 Build the provider request with the number and the text; call OutsideCallClient.call
    //       with the 10 second limit and the breaker.
    // TODO: 3 Return sent or failed with a safe reason; never log the number, the text or the secret.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-01
   * In plain words: return true when the settings and the secret reference of the kind are present and complete.
   * @dependencies none
   */
  isConfigured(): void {
    // TODO: Return true when the settings and the secret reference of the kind are present and
    //       complete.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-01
   * In plain words: do a login and sender check with the provider and no message (the suggested test of P-5); return pass or fail with a safe reason.
   * @dependencies none
   */
  check(): void {
    // TODO: Do a login and sender check with the provider and no message (the suggested test of P-5);
    //       return pass or fail with a safe reason.
  }
}
