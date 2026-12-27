/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/errors/version-conflict.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-10
 * @story US-TNT02-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-TNT02-001-BE-10 | US-TNT02-001 | none | criteria AC-SEC-TNT02-46-05
 * @class VersionConflictException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown when a save carries an old version (used by defaults, mappings and limits).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VersionConflictException {
  // TODO: LLD says: (409 CONFLICT)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
