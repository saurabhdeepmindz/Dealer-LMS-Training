/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/conversation.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-005-BE-01
 * @story US-CUS05-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS05-005-BE-01 | US-CUS05-005 | none | criteria none of its own (platform controls apply)
 * @class ConversationPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: The one door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ConversationPort {

  /**
   * @story US-CUS05-005  @contract none  @subtask ST-CUS05-005-BE-01
   * In plain words: contract of ask: input, answer and refusals as in the register of LLD section 3 (The one door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask.).
   * @dependencies none
   */
  // TODO: Contract of ask: input, answer and refusals as in the register of LLD section 3 (The one
  //       door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask.).
  ask(): unknown;
}
