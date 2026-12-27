/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/adapters/signed-file-address.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-11
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-005-BE-11 | US-CNT01-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class SignedFileAddressAdapter
 * In plain words: Implements FileAddressPort of LLD-EPIC-CUS-06.
 * @dependencies HmacSigner (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SignedFileAddressAdapter {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-11
   * In plain words: signs a file address for one subject
   * @dependencies HmacSigner (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
   */
  addressFor(): void {
    // TODO: Sign the file id, the subject id and the expiry time with HmacSigner using the key of
    //       KeyServicePort; return the address.
  }

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-11
   * In plain words: checks a file address
   * @dependencies none
   */
  verify(): void {
    // TODO: Check the signature, the expiry time and the subject; a wrong, changed or expired address
    //       is refused with the standard error and no file detail.
  }
}
