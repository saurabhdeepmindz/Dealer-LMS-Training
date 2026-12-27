/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/errors/bad-dealer-token.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-004-BE-02
 * @story US-TEN02-004
 * @contract none
 * @slice 4  @action new  @kind exception  @phase 1
 */

/**
 * Class RTM: ST-TEN02-004-BE-02 | US-TEN02-004 | none | criteria none of its own (platform controls apply)
 * @class BadDealerTokenException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BadDealerTokenException {
  // TODO: LLD says: (400 DEALER_LINK_INVALID)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
