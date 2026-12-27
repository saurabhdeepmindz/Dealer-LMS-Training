/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/tenant-connector-settings-writer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-003-BE-05
 * @story US-INT02-003
 * @contract none
 * @slice 3  @action TransactionHelper, TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT02-003-BE-05 | US-INT02-003 | none | criteria none of its own (platform controls apply)
 * @class TenantConnectorSettingsWriter
 * In plain words: Does one job of the story: tenant Administrator chooses a provider and saves the settings of a connector. In short: assertProviderAllowed: the provider key is on the platform list or an allowed own provider for the kind; WhatsApp and loyalty are refused in the MVP (ConnectorNotAvailableException).
 * @dependencies ConnectorSettingsSchema.validate (ST-INT02-003-BE-03); ConnectorAddressRules.assertAllowed (ST-INT02-003-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ConnectorSecretStore.put (ST-INT02-004-BE-03); TenantConnectorSettingRepository.upsert (ST-INT02-002-BE-03); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); ConnectorNotAvailableException (ST-INT02-001-BE-09); ProviderNotAllowedException (ST-INT02-001-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantConnectorSettingsWriter {

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-05
   * In plain words: assertProviderAllowed: the provider key is on the platform list or an allowed own provider for the kind; WhatsApp and loyalty are refused in the MVP (ConnectorNotAvailableException).
   * @dependencies ConnectorSettingsSchema.validate (ST-INT02-003-BE-03); ConnectorAddressRules.assertAllowed (ST-INT02-003-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ConnectorSecretStore.put (ST-INT02-004-BE-03); TenantConnectorSettingRepository.upsert (ST-INT02-002-BE-03); IntegrationAuditRecorder.record (ST-INT02-003-BE-06)
   */
  save(): void {
    // TODO: 1 assertProviderAllowed: the provider key is on the platform list or an allowed own
    //       provider for the kind; WhatsApp and loyalty are refused in the MVP
    //       (ConnectorNotAvailableException).
    // TODO: 2 ConnectorSettingsSchema.validate each setting (presence, type, length, format; line
    //       breaks removed).
    // TODO: 3 ConnectorAddressRules.assertAllowed for any address in the settings (internal and
    //       private addresses refused).
    // TODO: 4 TransactionHelper.run: ConnectorSecretStore.put for each secret, then upsert of the
    //       choice, the non-secret values and the references. If the secret write fails the whole action is
    //       undone and the old setting stays.
    // TODO: 5 IntegrationAuditRecorder.record (no secret).
    // TODO: 6 Return the saved view.
  }

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-05
   * In plain words: take kind and providerKey; refuse a kind that is later phase (WhatsApp, loyalty) with ConnectorNotAvailableException (409, 'not yet available').
   * @dependencies ConnectorNotAvailableException (ST-INT02-001-BE-09); ProviderNotAllowedException (ST-INT02-001-BE-08)
   */
  assertProviderAllowed(): void {
    // TODO: 1 Take kind and providerKey; refuse a kind that is later phase (WhatsApp, loyalty) with
    //       ConnectorNotAvailableException (409, 'not yet available').
    // TODO: 2 Accept the provider when it is on the platform list for the kind, or an allowed own
    //       provider type of the tenant (text message or WhatsApp own provider); otherwise throw
    //       ProviderNotAllowedException (422).
  }
}
