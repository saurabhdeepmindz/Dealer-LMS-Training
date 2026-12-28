/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-09
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind fake
 */

import { SettingsMissingException } from '../errors/settings-missing.exception.js';
import type { AssistantSettings, AssistantSettingsPort } from './assistant-settings.port.js';

export class InMemoryAssistantSettings implements AssistantSettingsPort {
  private readonly held = new Map<string, AssistantSettings>();
  private next: Error | undefined;

  seed(tenantId: string, settings: AssistantSettings): void {
    this.held.set(tenantId, structuredClone(settings));
  }

  /** Makes the next read fail once. */
  failNext(error: Error): void {
    this.next = error;
  }

  async read(tenantId: string): Promise<AssistantSettings> {
    const failure = this.next;
    this.next = undefined;
    if (failure) throw failure;
    const found = this.held.get(tenantId);
    if (!found) throw new SettingsMissingException();
    return structuredClone(found);
  }
}
