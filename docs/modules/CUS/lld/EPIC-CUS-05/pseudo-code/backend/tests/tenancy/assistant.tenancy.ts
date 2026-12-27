/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/tests/tenancy/assistant.tenancy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-001-BE-07
 * @story US-CUS05-001
 * @contract none
 * @slice 1  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS05-001-BE-07 | US-CUS05-001 | none | criteria AC-SEC-CUS-05-X-02
 * @class AssistantTenancyEntries
 * In plain words: Adds the assistant tables to the tenancy probe list.
 * @dependencies TenancyProbe (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantTenancyEntries {

  /**
   * @story US-CUS05-001  @contract none  @subtask ST-CUS05-001-BE-07
   * In plain words: registers the tables with the probe
   * @dependencies TenancyProbe (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  register(): void {
    // TODO: 1 Add unanswered_question, answer_log, fallback_review and answer_audit to the
    //       TenancyProbe list.
    // TODO: 2 As tenant B read and write rows made by tenant A: expect no row and no error text that
    //       names the other tenant (05-X-02).
  }
}
