/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/save-layout.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-007-BE-02
 * @story US-INT02-007
 * @contract none
 * @slice 7  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT02-007-BE-02 | US-INT02-007 | none | criteria none of its own (platform controls apply)
 * @class SaveLayoutDto
 * In plain words: Checks the fields of a layout save.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SaveLayoutDto {

  /**
   * @story US-INT02-007  @contract none  @subtask ST-INT02-007-BE-02
   * In plain words: columns: a list of column definitions, each with name, header (text of at most 60 characters), type (text, phone, id), maximum length and required.
   * @dependencies none
   */
  schema(): void {
    // TODO: 1 columns: a list of column definitions, each with name, header (text of at most 60
    //       characters), type (text, phone, id), maximum length and required.
    // TODO: 2 The five fields Customer ID, name, phone number, vehicle model and dealer must each
    //       appear once; format is csv (to confirm, Q-006).
    // TODO: 3 Unknown fields are refused.
  }
}
