/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/errors/short-code-taken.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-12
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */

/**
 * Class RTM: ST-TNT01-002-BE-12 | US-TNT01-002 | none | criteria none of its own (platform controls apply)
 * @class ShortCodeTakenException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShortCodeTakenException {
  // TODO: LLD says: (409 SHORT_CODE_TAKEN, names the owner)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
