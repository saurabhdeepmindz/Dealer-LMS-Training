/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/customer-directory.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-07
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind port
 */

/**
 * Class RTM: ST-INT02-009-BE-07 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class CustomerDirectoryPort
 * In plain words: A named door to the customers of the tenant. The identity library gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CustomerDirectoryPort {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-07
   * In plain words: input: tenantId and the tenant's Customer ID. Answer: the customer's id and the five file fields, or nothing.
   * @dependencies none
   */
  // TODO: Input: tenantId and the tenant's Customer ID. Answer: the customer's id and the five file
  //       fields, or nothing.
  findByCustomerId(): unknown;

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-07
   * In plain words: input: tenantId and a phone number. Answer: the customer's id and whether it already has a Customer ID, or nothing.
   * @dependencies none
   */
  // TODO: Input: tenantId and a phone number. Answer: the customer's id and whether it already has a
  //       Customer ID, or nothing.
  findByPhone(): unknown;

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-07
   * In plain words: input: tenantId and the validated fields. Answer: the new customer's id. Creates the customer with no progress, no consent and no language.
   * @dependencies none
   */
  // TODO: Input: tenantId and the validated fields. Answer: the new customer's id. Creates the
  //       customer with no progress, no consent and no language.
  addContact(): unknown;

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-07
   * In plain words: input: customer id and the changed fields. Changes name, phone, vehicle model and dealer only; never touches stages, scores, attempts, certificate, consent or language.
   * @dependencies none
   */
  // TODO: Input: customer id and the changed fields. Changes name, phone, vehicle model and dealer
  //       only; never touches stages, scores, attempts, certificate, consent or language.
  updateContact(): unknown;
}
