/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/one-time-code.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-08
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS01-004-BE-08 | US-CUS01-004 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class OneTimeCode
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OneTimeCode {
  // TODO: LLD says: (model)
  // TODO: Table one_time_code: id, tenant_id, registration_id, code_hash, issued_at, expires_at,
  //       tries, locked_until, status (issued, used, superseded, expired, locked, unsent)
  // TODO: Rule: Only the keyed hash of the code; a conditional update (status = issued) marks it used
  //       so one caller wins
}
