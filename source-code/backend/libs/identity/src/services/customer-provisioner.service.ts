/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-provisioner.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-06
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-005-BE-06 | US-CUS01-005 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class CustomerProvisioner
 * In plain words: Finds the customer of a verified number or makes one the first time.
 * @dependencies CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); Customer (ST-CUS01-003-BE-10); CustomerIdGenerator.next (ST-CUS01-005-BE-07); CustomerRepository.insert (ST-CUS01-003-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerProvisioner {

  /**
   * @story US-CUS01-005  @contract API-AUTH-03  @subtask ST-CUS01-005-BE-06
   * In plain words: finds or creates the customer after a good code
   * @dependencies CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); Customer (ST-CUS01-003-BE-10); CustomerIdGenerator.next (ST-CUS01-005-BE-07); CustomerRepository.insert (ST-CUS01-003-BE-12)
   */
  findOrCreate(): void {
    // TODO: 1 CustomerRepository.findByMobileHash inside the tenant; when found return the same
    //       customer (same Customer ID on kiosk and phone).
    // TODO: 2 When not found: CustomerIdGenerator.next, then CustomerRepository.insert with name and
    //       number from the registration (already encrypted), dealer and language.
    // TODO: 3 Link the registration's consent records to the customer. Runs inside the caller's
    //       transaction.
  }
}
