/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-07
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */

import { MessageSetMissingException } from '../errors/message-set-missing.exception.js';
import type { TenantMessages, TenantMessagesPort } from './tenant-messages.port.js';

/**
 * Class RTM: ST-CUS04-006-BE-07 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTenantMessages
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantMessages implements TenantMessagesPort {
  private readonly held = new Map<string, TenantMessages>();
  private next: Error | undefined;

  seed(tenantId: string, set: TenantMessages): void {
    this.held.set(tenantId, structuredClone(set));
  }

  /** Makes the next read fail once. */
  failNext(error: Error): void {
    this.next = error;
  }

  async read(tenantId: string): Promise<TenantMessages> {
    const failure = this.next;
    this.next = undefined;
    if (failure) throw failure;
    const found = this.held.get(tenantId);
    if (!found) throw new MessageSetMissingException();
    return structuredClone(found);
  }
}
