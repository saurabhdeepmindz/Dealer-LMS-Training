/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/default-character.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-001-BE-06
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-001-BE-06 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class DefaultCharacter
 * In plain words: The illustrated default character used in phase 1 when the tenant has set none (FR-023.3, FR-023.5).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DefaultCharacter {

  /**
   * @story US-CUS04-001  @contract none  @subtask ST-CUS04-001-BE-06
   * In plain words: gives the default look when the tenant has no setting
   * @dependencies none
   */
  forTenant(): void {
    // TODO: 1 Return the default name, picture and the label 'AI assistant'; the label is always
    //       present.
    // TODO: 2 The avatar stays a swappable part kept apart from content and records; no tenant name is
    //       written here.
  }
}
