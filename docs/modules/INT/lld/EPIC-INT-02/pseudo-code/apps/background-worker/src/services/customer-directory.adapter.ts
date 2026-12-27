/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/services/customer-directory.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-11
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-009-BE-11 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class CustomerDirectoryAdapter
 * In plain words: Fulfils the customer directory port on the identity library.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerDirectoryAdapter {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-11
   * In plain words: read the customer of the tenant by Customer ID through the identity repository with the tenant filter; return the id and the five fields only.
   * @dependencies none
   */
  findByCustomerId(): void {
    // TODO: Read the customer of the tenant by Customer ID through the identity repository with the
    //       tenant filter; return the id and the five fields only.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-11
   * In plain words: hash the phone number as the identity library does and read the customer by that hash; return the id and whether a Customer ID is set.
   * @dependencies none
   */
  findByPhone(): void {
    // TODO: Hash the phone number as the identity library does and read the customer by that hash;
    //       return the id and whether a Customer ID is set.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-11
   * In plain words: create the customer through the identity library's own insert (so its rules apply); return the id.
   * @dependencies none
   */
  addContact(): void {
    // TODO: Create the customer through the identity library's own insert (so its rules apply); return
    //       the id.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-11
   * In plain words: update only name, phone, vehicle model and dealer through the identity library; the update list is fixed in this method, so a progress field cannot be passed.
   * @dependencies none
   */
  updateContact(): void {
    // TODO: Update only name, phone, vehicle model and dealer through the identity library; the update
    //       list is fixed in this method, so a progress field cannot be passed.
  }
}
