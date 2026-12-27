/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/save-connector-settings.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-003-BE-02
 * @story US-INT02-003
 * @contract none
 * @slice 3  @action StrictValidationPipe, ValidationFailedException  @kind dto
 */

/**
 * Class RTM: ST-INT02-003-BE-02 | US-INT02-003 | none | criteria none of its own (platform controls apply)
 * @class SaveConnectorSettingsDto
 * @owasp A03 AC-SEC-INT02-X-10
 * Control (A03): Settings and layouts with a wrong type, length, format or range are refused naming the field [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of a connector save.
 * @dependencies ConnectorSettingsSchema (ST-INT02-003-BE-03); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SaveConnectorSettingsDto {

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-02
   * In plain words: kind: one of the four stored words; providerKey: text of at most 60 characters from letters, digits and hyphens.
   * @dependencies ConnectorSettingsSchema (ST-INT02-003-BE-03); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: 1 kind: one of the four stored words; providerKey: text of at most 60 characters from
    //       letters, digits and hyphens.
    // TODO: 2 settings: an object whose fields are the ones the provider lists; each by type, length
    //       and format (ConnectorSettingsSchema checks the provider-specific part).
    // TODO: 3 secrets: an object of secret field name to new value; an empty value means keep the
    //       stored secret.
    // TODO: 4 Unknown fields are refused by StrictValidationPipe; no tenant id is accepted.
  }
}
