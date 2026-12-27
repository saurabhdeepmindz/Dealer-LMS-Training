/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/connector-settings-schema.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-003-BE-03
 * @story US-INT02-003
 * @contract none
 * @slice 3  @action SafeHeaderValue, ValidationFailedException  @kind policy
 */

/**
 * Class RTM: ST-INT02-003-BE-03 | US-INT02-003 | none | criteria none of its own (platform controls apply)
 * @class ConnectorSettingsSchema
 * In plain words: Checks the settings of one provider against what the provider needs.
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorSettingsSchema {

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-03
   * In plain words: read the field list of the provider from the catalogue: name, type, required, maximum length, format.
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  validate(): void {
    // TODO: 1 Read the field list of the provider from the catalogue: name, type, required, maximum
    //       length, format.
    // TODO: 2 Check each value present: required fields not empty, type, length and format (an address
    //       is a valid https address; a sender id is letters and digits).
    // TODO: 3 Return the list of failed fields with the reason; the caller throws
    //       ValidationFailedException with it, so that every wrong field is named at once.
  }

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-03
   * In plain words: remove carriage returns and line feeds from every text value before it is stored or logged, so that a value cannot forge a log line.
   * @dependencies none
   */
  stripLineBreaks(): void {
    // TODO: Remove carriage returns and line feeds from every text value before it is stored or
    //       logged, so that a value cannot forge a log line.
  }
}
