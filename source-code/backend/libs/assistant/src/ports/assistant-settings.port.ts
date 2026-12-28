/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-08
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind port
 */

import type { AssistantLimits } from '../interfaces/assistant-limits.interface.js';

export type AssistantLanguage = 'en' | 'hi';

/** What a tenant has set for its assistant. Every field is optional: a missing one is filled from the defaults. */
export interface AssistantSettings {
  readonly name?: string;
  readonly pictureAddress?: string;
  readonly suggestedButtons?: number;
  readonly welcome?: Partial<Record<AssistantLanguage, string>>;
  readonly limits?: Partial<AssistantLimits>;
}

export interface AssistantSettingsPort {
  /** The settings of one tenant. Throws SettingsMissingException when the tenant has none. */
  read(tenantId: string): Promise<AssistantSettings>;
}
