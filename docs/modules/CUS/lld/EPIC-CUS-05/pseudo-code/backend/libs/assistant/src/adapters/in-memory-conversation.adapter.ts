/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/adapters/in-memory-conversation.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-005-BE-03
 * @story US-CUS05-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-005-BE-03 | US-CUS05-005 | none | criteria none of its own (platform controls apply)
 * @class InMemoryConversation
 * In plain words: A stand-in chat used in tests and while the chat component is not ready.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryConversation {

  /**
   * @story US-CUS05-005  @contract none  @subtask ST-CUS05-005-BE-03
   * In plain words: answers from a prepared list
   * @dependencies none
   */
  ask(): void {
    // TODO: 1 Return the ChatAnswer that was seeded for the question; no seed gives an
    //       outside-the-guardrails answer.
    // TODO: 2 Never call the network.
  }

  /**
   * @story US-CUS05-005  @contract none  @subtask ST-CUS05-005-BE-03
   * In plain words: prepares an answer
   * @dependencies none
   */
  seed(): void {
    // TODO: Store a question and the ChatAnswer to return for it.
  }
}
