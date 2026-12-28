/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-06
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind port
 */

import type { MessageKey, WaitSeconds } from '../constants/standard-wording.js';
import type { AssistantLanguage } from './assistant-settings.port.js';

/** What a tenant has set for the messages. Every field is optional: a missing one is filled from the standard wording. */
export interface TenantMessages {
  readonly messages?: Partial<Record<MessageKey, Partial<Record<AssistantLanguage, string>>>>;
  readonly waitSeconds?: Partial<WaitSeconds>;
  readonly offerWrittenAnswer?: boolean;
  readonly contact?: { readonly label?: string; readonly address?: string };
  /** The languages the tenant offers; both when not set. */
  readonly languages?: readonly AssistantLanguage[];
}

/**
 * Class RTM: ST-CUS04-006-BE-06 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class TenantMessagesPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over TenantSettingsReader.messages of EPIC-TEN-01; tests use InMemoryTenantMessages.
 * @dependencies InMemoryTenantMessages (ST-CUS04-006-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantMessagesPort {
  /** The message set of one tenant. Throws MessageSetMissingException when the tenant has none. */
  read(tenantId: string): Promise<TenantMessages>;
}
