/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/default-character.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-06
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

export const ASSISTANT_LABEL = 'AI assistant';

export interface AssistantCharacter {
  readonly name: string;
  readonly pictureAddress: string | null;
  readonly label: typeof ASSISTANT_LABEL;
  readonly isDefaultCharacter: boolean;
}

/**
 * Class RTM: ST-CUS04-001-BE-06 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class DefaultCharacter
 * In plain words: The illustrated default character used in phase 1 when the tenant has set none (FR-023.3, FR-023.5).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DefaultCharacter {
  /** The default friendly character. It holds no tenant name, and no picture address: the screen draws the default face. */
  forTenant(): AssistantCharacter {
    return { name: 'Mitra', pictureAddress: null, label: ASSISTANT_LABEL, isDefaultCharacter: true };
  }
}
