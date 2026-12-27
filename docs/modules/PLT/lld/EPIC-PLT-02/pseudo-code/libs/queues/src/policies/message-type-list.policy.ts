/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/policies/message-type-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-008-BE-06
 * @story US-PLT02-008
 * @contract none (platform)
 * @slice 8  @action new  @kind policy
 */

/**
 * Class RTM: ST-PLT02-008-BE-06 | US-PLT02-008 | none (platform) | criteria none of its own (platform controls apply)
 * @class MessageTypeList
 * In plain words: Keeps one rule of the story (slow work and timed jobs run in the background and are safe to repeat) in one small place, so that the services stay short.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MessageTypeList {

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-06
   * In plain words: assertKnown of MessageTypeList for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.
   * @dependencies none
   */
  assertKnown(): void {
    // TODO: assertKnown of MessageTypeList for the story (slow work and timed jobs run in the
    //       background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.
  }

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-06
   * In plain words: register of MessageTypeList for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.
   * @dependencies none
   */
  register(): void {
    // TODO: register of MessageTypeList for the story (slow work and timed jobs run in the background
    //       and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.
  }
}
