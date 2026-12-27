/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/registration.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-03
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS01-003-BE-03 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegistrationTransformer
 * In plain words: Builds the answer of API-AUTH-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegistrationTransformer {

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-03
   * In plain words: return only what the contract answers: 201 {data:{registrationId, alreadyRegistered}}; nothing is made a customer until the code is checked (API-AUTH-03)
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 201 {data:{registrationId, alreadyRegistered}};
    //       nothing is made a customer until the code is checked (API-AUTH-03)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
