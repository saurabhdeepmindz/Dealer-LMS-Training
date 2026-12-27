/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-07
 * @story US-TEN02-002
 * @contract API-NET-02
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-07 | US-TEN02-002 | API-NET-02 | criteria none of its own (platform controls apply)
 * @class DealerDto
 * In plain words: Names and checks the fields of API-NET-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerDto {
  // TODO: LLD says: (response shape)
  // TODO: The fields of API-NET-02 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field name : string 2 to 80 : required yes : Plain text
  // TODO: field city : string 2 to 60 : required yes : Plain text
  // TODO: field code : string, tenant's code format (sample HM-RJ-0142) : required yes : Unique within
  //       the tenant; the same code may exist in another tenant
  // TODO: field group : string : required no : Pilot, control or region (open point P-2)
  // TODO: field type : drive-safe-room | qr-poster | comparison-only : required no : Named in
  //       FR-003.1; not on the HF add panel (open point P-1)
  // TODO: field manager : {name, email} : required no : Stored only in phase 1 (open point P-8)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
