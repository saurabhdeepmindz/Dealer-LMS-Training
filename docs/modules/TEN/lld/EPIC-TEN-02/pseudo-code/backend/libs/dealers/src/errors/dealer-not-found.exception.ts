/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/errors/dealer-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-03
 * @story US-TEN02-002
 * @contract none
 * @slice 2  @action new  @kind exception  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-03 | US-TEN02-002 | none | criteria none of its own (platform controls apply)
 * @class DealerNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerNotFoundException {
  // TODO: LLD says: (404 NOT_FOUND)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
