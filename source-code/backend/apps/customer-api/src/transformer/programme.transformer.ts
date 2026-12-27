/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/programme.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-04
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS03-001-BE-04 | US-CUS03-001 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeTransformer
 * @owasp A01 AC-SEC-CUS-03-X-03
 * Control (A01): The cached programme holds no customer state [Reuse ResponseMapper (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeTransformer {

  /**
   * @story US-CUS03-001  @contract API-PRG-01  @subtask ST-CUS03-001-BE-04
   * In plain words: map the definition to the response with ResponseMapper.map so that only stage id, name, order, minutes, hidden flag and parts leave the server; the programme is the same for every ...
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Map the definition to the response with ResponseMapper.map so that only stage id, name,
    //       order, minutes, hidden flag and parts leave the server; the programme is the same for every
    //       customer and holds no customer state.
  }
}
