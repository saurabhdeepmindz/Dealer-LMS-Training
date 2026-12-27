/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/factory/conversation.factory.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-005-BE-04
 * @story US-CUS05-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-005-BE-04 | US-CUS05-005 | none | criteria none of its own (platform controls apply)
 * @class ConversationFactory
 * In plain words: Chooses the conversation adapter.
 * @dependencies ChatGatewayAdapter (ST-CUS05-005-BE-02); InMemoryConversation (ST-CUS05-005-BE-03); AssistantConfig.engine (ST-CUS05-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConversationFactory {

  /**
   * @story US-CUS05-005  @contract none  @subtask ST-CUS05-005-BE-04
   * In plain words: picks the adapter
   * @dependencies ChatGatewayAdapter (ST-CUS05-005-BE-02); InMemoryConversation (ST-CUS05-005-BE-03); AssistantConfig.engine (ST-CUS05-001-BE-04)
   */
  pick(): void {
    // TODO: Return ChatGatewayAdapter in service and InMemoryConversation when AssistantConfig.engine
    //       says so (tests); fail at start-up when the name is unknown.
  }
}
