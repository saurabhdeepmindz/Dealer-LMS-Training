/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-factory.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-06
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action FailClosedRunner, TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT02-001-BE-06 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ConnectorFactory
 * @owasp A04 AC-SEC-INT02-X-20
 * Control (A04): A failed check inside a connector or import guard means refuse [Reuse FailClosedRunner.run (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer). In short: read the tenant with TenantContext.requireTenant.
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantConnectorSettingRepository.findByKind (ST-INT02-002-BE-03); ConnectorRegistry.providersFor (ST-INT02-001-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorFactory {

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-06
   * In plain words: read the tenant with TenantContext.requireTenant.
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantConnectorSettingRepository.findByKind (ST-INT02-002-BE-03); ConnectorRegistry.providersFor (ST-INT02-001-BE-05)
   */
  forTenant(): void {
    // TODO: 1 Read the tenant with TenantContext.requireTenant.
    // TODO: 2 Read the tenant's setting for the kind (TenantConnectorSettingRepository.findByKind).
    // TODO: 3 When none: throw ConnectorNotSetUpException so the feature says 'not set up' and the
    //       programme keeps working.
    // TODO: 4 When the kind is later phase (WhatsApp, loyalty): throw ConnectorNotAvailableException.
    // TODO: 5 Ask ConnectorRegistry.find for the adapter of the provider key.
    // TODO: 6 Every step runs inside FailClosedRunner.run: if the lookup or the check cannot decide,
    //       the answer is refuse, never allow.
  }

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-06
   * In plain words: build the answer 'service not set up' for a kind the tenant has not chosen: kind and a safe message.
   * @dependencies none
   */
  notSetUp(): void {
    // TODO: 1 Build the answer 'service not set up' for a kind the tenant has not chosen: kind and a
    //       safe message.
    // TODO: 2 The calling feature shows its own wording; the rest of the programme goes on.
  }
}
