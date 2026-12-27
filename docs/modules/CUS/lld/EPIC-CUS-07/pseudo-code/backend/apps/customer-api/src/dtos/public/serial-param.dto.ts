/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/public/serial-param.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-005-BE-03
 * @story US-CUS07-005
 * @contract none
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS07-005-BE-03 | US-CUS07-005 | none | criteria AC-SEC-CUS-24-06
 * @class SerialParamDto
 * @owasp A03 AC-SEC-CUS-24-06
 * Control (A03): A serial field that holds hostile strings, spaces, small letters or a very long text - when it is sent : it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with ... [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Checks the serial number of the public check (API-PUB-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SerialParamDto {

  /**
   * @story US-CUS07-005  @contract none  @subtask ST-CUS07-005-BE-03
   * In plain words: accepts a serial number of the agreed form only
   * @dependencies none
   */
  schema(): void {
    // TODO: 1 Declare serial as text of at most 32 letters, digits and hyphens (suggested; the format
    //       is not agreed, P-1, TBD-CUS07-01).
    // TODO: 2 A value that does not fit is not a validation error for the caller: it gets the same
    //       not-found answer as an unknown serial (AC-SEC-CUS-24-04).
  }
}
