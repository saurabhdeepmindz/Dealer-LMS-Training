/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/common/src/constants/sensitive-field-list.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-13
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action extend  @kind service
 */

/**
 * Class RTM: ST-CUS01-003-BE-13 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class SensitiveFieldList
 * In plain words: The platform list of field names that must never appear in a log, error body or audit entry.
 * @dependencies LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SensitiveFieldList {
  // TODO: Add the names used by this epic: name, mobile, code, registrationId handle, dealerToken
  //       (platform LogMasker and ResponseMapper read this list).
}
