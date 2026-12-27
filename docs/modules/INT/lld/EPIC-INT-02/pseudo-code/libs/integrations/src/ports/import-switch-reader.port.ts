/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/import-switch-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-012-BE-01
 * @story US-INT02-012
 * @contract none
 * @slice 12  @action -  @kind port
 */

/**
 * Class RTM: ST-INT02-012-BE-01 | US-INT02-012 | none | criteria none of its own (platform controls apply)
 * @class ImportSwitchReaderPort
 * In plain words: A named door to the import switch of the tenant. The tenant settings library gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ImportSwitchReaderPort {

  /**
   * @story US-INT02-012  @contract none  @subtask ST-INT02-012-BE-01
   * In plain words: input: tenantId. Answer: true or false; the switch is off by default for every tenant.
   * @dependencies none
   */
  // TODO: 1 Input: tenantId. Answer: true or false; the switch is off by default for every tenant.
  // TODO: 2 Where the switch is kept is not stated (assumed in the tenant settings, EPIC-TNT-01).
  isOn(): unknown;
}
