/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/reference-lookup.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-09
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind port
 */

/**
 * Class RTM: ST-INT02-009-BE-09 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class ReferenceLookupPort
 * In plain words: A named door to the dealers and vehicle models of the tenant.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ReferenceLookupPort {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-09
   * In plain words: input: tenantId and a dealer name or code. Answer: true when the dealer exists and is active for the tenant.
   * @dependencies none
   */
  // TODO: Input: tenantId and a dealer name or code. Answer: true when the dealer exists and is active
  //       for the tenant.
  dealerExists(): unknown;

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-09
   * In plain words: input: tenantId and a model name. Answer: true when the model is in the tenant's list.
   * @dependencies none
   */
  // TODO: Input: tenantId and a model name. Answer: true when the model is in the tenant's list.
  modelExists(): unknown;
}
