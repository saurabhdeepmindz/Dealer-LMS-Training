/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/tenancy/programme.tenancy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-IN-01
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS03-001-IN-01 | US-CUS03-001 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeTenancyCases
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeTenancyCases {

  /**
   * @story US-CUS03-001  @contract API-PRG-01  @subtask ST-CUS03-001-IN-01
   * In plain words: adds the programme routes to the shared tenancy probe
   * @dependencies none
   */
  register(): void {
    // TODO: 1 Register API-PRG-01, -03, -05 and -06 with a sample id of another tenant.
    // TODO: 2 The shared probe calls each as a customer of a second tenant and expects 404 and no
    //       data.
  }
}
