/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/import-off.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-14
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action BaseException  @kind exception
 */

/**
 * Class RTM: ST-INT02-008-BE-14 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class ImportOffException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportOffException {
  // TODO: Named in the LLD: 409 IMPORT_OFF
  // TODO: Raised when: Import switched off for the tenant. What the caller gets: 409.
  // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
  //       (the platform error filter builds the body).
}
