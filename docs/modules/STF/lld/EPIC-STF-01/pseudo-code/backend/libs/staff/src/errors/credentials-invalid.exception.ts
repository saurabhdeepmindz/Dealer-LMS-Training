/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/credentials-invalid.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-17
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-STF01-001-BE-17 | US-STF01-001 | none | criteria AC-SEC-STF01-41-01
 * @class CredentialsInvalidException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CredentialsInvalidException {
  // TODO: LLD says: (401 CREDENTIALS_INVALID)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
