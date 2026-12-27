/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-test.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-005-BE-03
 * @story US-INT02-005
 * @contract none
 * @slice 5  @action OutsideCallClient, TransactionHelper  @kind service
 */

/**
 * Class RTM: ST-INT02-005-BE-03 | US-INT02-005 | none | criteria none of its own (platform controls apply)
 * @class ConnectorTestService
 * In plain words: Does one job of the story: tenant Administrator tests a connection without exposing a secret. In short: read the saved setting for the kind (reader); refuse when none.
 * @dependencies TenantConnectorSettingsReader.readOne (ST-INT02-002-BE-05); ConnectorFactory.forTenant (ST-INT02-001-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); SafeReasons.forOutcome (ST-INT02-005-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorTestService {

  /**
   * @story US-INT02-005  @contract none  @subtask ST-INT02-005-BE-03
   * In plain words: read the saved setting for the kind (reader); refuse when none.
   * @dependencies TenantConnectorSettingsReader.readOne (ST-INT02-002-BE-05); ConnectorFactory.forTenant (ST-INT02-001-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); IntegrationAuditRecorder.record (ST-INT02-003-BE-06)
   */
  run(): void {
    // TODO: 1 Read the saved setting for the kind (reader); refuse when none.
    // TODO: 2 ConnectorFactory.forTenant(kind) returns the adapter; the secret is read only inside the
    //       adapter (ConnectorSecretStore.read).
    // TODO: 3 adapter.check() is called through OutsideCallClient.call with the time limit of the
    //       platform.
    // TODO: 4 mapOutcome turns any outcome into pass or fail and a reason from SafeReasons (never the
    //       provider text).
    // TODO: 5 Save the last result on the setting; IntegrationAuditRecorder.record (who, tenant,
    //       result, no secret).
  }

  /**
   * @story US-INT02-005  @contract none  @subtask ST-INT02-005-BE-03
   * In plain words: take the outcome of the provider check: ok, login refused, no answer in time, other error.
   * @dependencies SafeReasons.forOutcome (ST-INT02-005-BE-05)
   */
  mapOutcome(): void {
    // TODO: 1 Take the outcome of the provider check: ok, login refused, no answer in time, other
    //       error.
    // TODO: 2 Map it to pass or fail with a reason from SafeReasons.forOutcome; never pass on the
    //       provider's own text.
  }
}
