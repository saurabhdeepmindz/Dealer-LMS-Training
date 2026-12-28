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

export class DefaultCharacter {
  /** The default friendly character. It holds no tenant name, and no picture address: the screen draws the default face. */
  forTenant(): AssistantCharacter {
    return { name: 'Mitra', pictureAddress: null, label: ASSISTANT_LABEL, isDefaultCharacter: true };
  }
}
