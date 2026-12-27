/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-003-BE-02
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS07-003-BE-02 | US-CUS07-003 | none | criteria none of its own (platform controls apply)
 * @class CertificateIdParamDto
 * In plain words: Checks the path value of the certificate routes (API-CRT-02, 03).
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateIdParamDto {

  /**
   * @story US-CUS07-003  @contract none  @subtask ST-CUS07-003-BE-02
   * In plain words: accepts one certificate id and nothing else
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: 1 Declare certificateId as a UUID from the path; every other field or query value is
    //       refused by StrictValidationPipe.
    // TODO: 2 The id is only a lookup key: the service still checks that the certificate is the
    //       signed-in customer's own (not found otherwise).
  }
}
