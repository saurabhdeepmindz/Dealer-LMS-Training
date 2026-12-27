/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-id-generator.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-07
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-005-BE-07 | US-CUS01-005 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class CustomerIdGenerator
 * In plain words: Makes the Customer ID that the platform keeps for every customer.
 * @dependencies Customer (ST-CUS01-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerIdGenerator {

  /**
   * @story US-CUS01-005  @contract API-AUTH-03  @subtask ST-CUS01-005-BE-07
   * In plain words: makes the next Customer ID
   * @dependencies Customer (ST-CUS01-003-BE-10)
   */
  next(): void {
    // TODO: 1 Return a new unique Customer ID inside the tenant; it holds nothing taken from the name
    //       or the number.
    // TODO: 2 Two calls at the same moment never return the same value (use the database sequence or a
    //       unique key with retry).
  }
}
