/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/file.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-009-FE-12
 * @story US-CNT01-009
 * @contract none (internal)
 * @slice 9  @action new  @kind api
 * @hf HF-CNT-28-lesson-editor-text-image-english-and-hin.html  (states: main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning)
 */

/**
 * Class RTM: ST-CNT01-009-FE-12 | US-CNT01-009 | none (internal) | criteria none of its own (platform controls apply)
 * @class FileUploadService
 * In plain words: The only front-end code that talks to API-FIL-01 to 03.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FileUploadService {

  /**
   * @story US-CNT01-009  @contract none (internal)  @subtask ST-CNT01-009-FE-12
   * In plain words: asks for an upload
   * @dependencies none
   */
  createUpload(): void {
    // TODO: POST API-FIL-01 with purpose, file name, type and size through the shared api client;
    //       return the upload id and signed address.
  }

  /**
   * @story US-CNT01-009  @contract none (internal)  @subtask ST-CNT01-009-FE-12
   * In plain words: sends the bytes to the signed address
   * @dependencies none
   */
  send(): void {
    // TODO: PUT the file to the signed address and report progress to the caller; no session token is
    //       sent to the storage address.
  }

  /**
   * @story US-CNT01-009  @contract none (internal)  @subtask ST-CNT01-009-FE-12
   * In plain words: tells the server the bytes are sent
   * @dependencies none
   */
  complete(): void {
    // TODO: POST API-FIL-02 with the upload id; return the file id or the refusal reason of the 422.
  }

  /**
   * @story US-CNT01-009  @contract none (internal)  @subtask ST-CNT01-009-FE-12
   * In plain words: asks for a short address of a file
   * @dependencies none
   */
  address(): void {
    // TODO: GET API-FIL-03 for a file id; return the address and its expiry; never keep it after it
    //       expires.
  }
}
