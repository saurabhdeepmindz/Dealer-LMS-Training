/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-messages.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-04
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

import type { TenantContext } from '@libs/database';
import type { SecurityEventEmitter } from '@libs/observability';
import { MESSAGE_KEYS, StandardWording } from '../constants/standard-wording.js';
import type { MessageKey, WaitSeconds } from '../constants/standard-wording.js';
import { MessageSetMissingException } from '../errors/message-set-missing.exception.js';
import type { AssistantLanguage } from '../ports/assistant-settings.port.js';
import type { TenantMessages, TenantMessagesPort } from '../ports/tenant-messages.port.js';

export interface AssistantMessage {
  readonly key: MessageKey;
  readonly en?: string;
  readonly hi?: string;
}

export interface AssistantMessages {
  readonly messages: readonly AssistantMessage[];
  readonly waitSeconds: WaitSeconds;
  readonly offerWrittenAnswer: boolean;
  readonly contact: { readonly label: string | null; readonly address: string | null };
}

export interface AssistantMessagesDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly messages: TenantMessagesPort;
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
}

export const MESSAGES_MISSING_EVENT = 'assistant_messages_missing';
/** A wording longer than this is not shown: the standard wording is used (suggested). */
const MAX_WORDING = 500;

const usable = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '' && v.length <= MAX_WORDING;
const seconds = (v: unknown, standard: number): number => (typeof v === 'number' && Number.isInteger(v) && v > 0 ? v : standard);

/**
 * Class RTM: ST-CUS04-006-BE-04 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class AssistantMessagesService
 * In plain words: Does one job of the story: platform gives the tenant's waiting, refusal and error messages in each language. In short: read the tenant's messages and times through TenantMessagesPort.read (tenant only).
 * @dependencies TenantMessagesPort.read (ST-CUS04-006-BE-06); StandardWording (ST-CUS04-006-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantMessagesService {
  constructor(private readonly deps: AssistantMessagesDeps) {}

  /** Every case, never empty, in the languages the tenant offers. */
  async read(): Promise<AssistantMessages> {
    const set = await this.setOf(this.deps.tenant.requireTenant());
    const offered: readonly AssistantLanguage[] = set.languages?.length ? set.languages : ['en', 'hi'];
    const w = StandardWording.WAIT_SECONDS;
    return {
      messages: MESSAGE_KEYS.map((key) => this.message(key, set, offered)),
      waitSeconds: {
        think: seconds(set.waitSeconds?.think, w.think),
        still: seconds(set.waitSeconds?.still, w.still),
        slow: seconds(set.waitSeconds?.slow, w.slow),
        apologise: seconds(set.waitSeconds?.apologise, w.apologise),
      },
      offerWrittenAnswer: set.offerWrittenAnswer !== false,
      contact: { label: usable(set.contact?.label) ? set.contact.label : null, address: usable(set.contact?.address) ? set.contact.address : null },
    };
  }

  private message(key: MessageKey, set: TenantMessages, offered: readonly AssistantLanguage[]): AssistantMessage {
    const out: { key: MessageKey; en?: string; hi?: string } = { key };
    for (const language of offered) {
      const own = set.messages?.[key]?.[language];
      out[language] = usable(own) ? own : StandardWording.MESSAGES[key][language];
    }
    return out;
  }

  private async setOf(tenantId: string): Promise<TenantMessages> {
    try {
      return await this.deps.messages.read(tenantId);
    } catch (error) {
      if (!(error instanceof MessageSetMissingException)) throw error;
      this.deps.events.emit(MESSAGES_MISSING_EVENT, { tenant: tenantId });
      return {};
    }
  }
}
