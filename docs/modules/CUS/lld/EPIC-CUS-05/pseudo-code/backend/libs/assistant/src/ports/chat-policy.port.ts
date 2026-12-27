/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/chat-policy.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-002-BE-02
 * @story US-CUS05-002
 * @contract none
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS05-002-BE-02 | US-CUS05-002 | none | criteria none of its own (platform controls apply)
 * @class ChatPolicyPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.
 * @dependencies InMemoryChatPolicy (ST-CUS05-002-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ChatPolicyPort {

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-02
   * In plain words: contract of mayUse: input, answer and refusals as in the register of LLD section 3 (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.).
   * @dependencies InMemoryChatPolicy (ST-CUS05-002-BE-03)
   */
  // TODO: Contract of mayUse: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.).
  mayUse(): unknown;

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-02
   * In plain words: contract of reportUse: input, answer and refusals as in the register of LLD section 3 (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.).
   * @dependencies InMemoryChatPolicy (ST-CUS05-002-BE-03)
   */
  // TODO: Contract of reportUse: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy.).
  reportUse(): unknown;
}
