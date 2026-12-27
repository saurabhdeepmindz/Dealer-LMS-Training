/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/ports/object-address.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-12
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT01-005-BE-12 | US-CNT01-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class ObjectAddressPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Used only by ContentFileService and FileDeliveryService; never imported by another epic.
 * @dependencies ContentFileService (ST-CNT01-005-BE-01); FileDeliveryService (ST-CNT01-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ObjectAddressPort {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-12
   * In plain words: contract of issueUpload: input, answer and refusals as in the register of LLD section 3 (Used only by ContentFileService and FileDeliveryService; never imported by another epic.).
   * @dependencies ContentFileService (ST-CNT01-005-BE-01); FileDeliveryService (ST-CNT01-005-BE-03)
   */
  // TODO: Contract of issueUpload: input, answer and refusals as in the register of LLD section 3
  //       (Used only by ContentFileService and FileDeliveryService; never imported by another epic.).
  issueUpload(): unknown;

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-12
   * In plain words: contract of signDownload: input, answer and refusals as in the register of LLD section 3 (Used only by ContentFileService and FileDeliveryService; never imported by another epic.).
   * @dependencies ContentFileService (ST-CNT01-005-BE-01); FileDeliveryService (ST-CNT01-005-BE-03)
   */
  // TODO: Contract of signDownload: input, answer and refusals as in the register of LLD section 3
  //       (Used only by ContentFileService and FileDeliveryService; never imported by another epic.).
  signDownload(): unknown;
}
