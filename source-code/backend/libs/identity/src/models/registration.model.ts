/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/registration.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-09
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS01-003-BE-09 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class Registration
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies FieldCipher (ST-CUS01-003-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Registration {
  // TODO: LLD says: (model)
  // TODO: Table registration: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone),
  //       language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status
  //       (new, code-requested, used), created_at
  // TODO: Rule: Name and mobile encrypted by FieldCipher; mobile_hash is a keyed hash for lookup;
  //       unique on tenant and mobile_hash for status not used
}
