/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/transformer/file.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-19
 * @story US-CNT01-005
 * @contract API-FIL-01, API-FIL-02, API-FIL-03
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CNT01-005-BE-19 | US-CNT01-005 | API-FIL-01, API-FIL-02, API-FIL-03 | criteria none of its own (platform controls apply)
 * @class FileTransformer
 * In plain words: Builds the answer of API-FIL-01, API-FIL-02, API-FIL-03 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FileTransformer {

  /**
   * @story US-CNT01-005  @contract API-FIL-01, API-FIL-02, API-FIL-03  @subtask ST-CNT01-005-BE-19
   * In plain words: return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a signed, short-lived address that fits this one file
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toUpload(): void {
    // TODO: Return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a
    //       signed, short-lived address that fits this one file
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }

  /**
   * @story US-CNT01-005  @contract API-FIL-01, API-FIL-02, API-FIL-03  @subtask ST-CNT01-005-BE-19
   * In plain words: return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a signed, short-lived address that fits this one file
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toAddress(): void {
    // TODO: Return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a
    //       signed, short-lived address that fits this one file
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
