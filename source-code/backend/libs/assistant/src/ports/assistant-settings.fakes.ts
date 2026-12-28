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

/**
 * Class RTM: ST-CUS04-001-BE-09 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class InMemoryAssistantSettings
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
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
