/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer-qr.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-004-BE-08
 * @story US-TEN02-004
 * @contract API-NET-06
 * @slice 4  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN02-004-BE-08 | US-TEN02-004 | API-NET-06 | criteria none of its own (platform controls apply)
 * @class DealerQrDto
 * In plain words: Names and checks the fields of API-NET-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerQrDto {
  // TODO: LLD says: (response shape)
  // TODO: The fields of API-NET-06 (name, type, required, rule):
  // TODO: field dealerId (path) : string : required yes : A dealer of the signed-in tenant
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
