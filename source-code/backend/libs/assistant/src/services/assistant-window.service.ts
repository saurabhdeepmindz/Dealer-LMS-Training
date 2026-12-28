/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-window.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-05
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

import type { TenantContext } from '@libs/database';
import type { SecurityEventEmitter } from '@libs/observability';
import { SettingsMissingException } from '../errors/settings-missing.exception.js';
import { DEFAULT_ASSISTANT_LIMITS } from '../interfaces/assistant-limits.interface.js';
import type { AssistantLimits } from '../interfaces/assistant-limits.interface.js';
import type { ApprovedQuestionSourcePort } from '../ports/approved-question-source.port.js';
import type { AssistantLanguage, AssistantSettings, AssistantSettingsPort } from '../ports/assistant-settings.port.js';
import { ASSISTANT_LABEL, DefaultCharacter } from './default-character.service.js';
import type { AssistantCharacter } from './default-character.service.js';

export interface AssistantWindowInput {
  readonly customerId: string;
  readonly language?: AssistantLanguage;
}

export interface AssistantWindow {
  readonly assistant: AssistantCharacter;
  readonly welcome: { readonly text: string; readonly language: AssistantLanguage };
  readonly suggested: ReadonlyArray<{ readonly chipId: string; readonly text: string }>;
  readonly suggestedButtons: number;
  readonly moreCount: number;
  readonly limits: AssistantLimits;
}

export interface AssistantWindowDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly settings: AssistantSettingsPort;
  readonly questions: ApprovedQuestionSourcePort;
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
  readonly character?: DefaultCharacter;
  readonly savedLanguage?: (who: { readonly tenantId: string; readonly customerId: string }) => Promise<AssistantLanguage | undefined>;
}

export const SETTINGS_MISSING_EVENT = 'assistant_settings_missing';
const BUTTONS = { min: 3, max: 8, standard: 6 } as const;
const WELCOME: Readonly<Record<AssistantLanguage, (name: string) => string>> = {
  en: (name) => `Hello! I am ${name}. Ask me about safe riding.`,
  hi: (name) => `नमस्ते! मैं ${name} हूँ। सुरक्षित सवारी के बारे में पूछिए।`,
};

const whole = (v: unknown, least: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= least;

/**
 * Class RTM: ST-CUS04-001-BE-05 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class AssistantWindowService
 * @owasp A01 AC-SEC-CUS-10-02
 * Control (A01): Another tenant's question or video address is never returned [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform opens the conversation window with the assistant's face, welcome and suggested questions. In short: take the tenant from TenantContext.requireTenant; a settings or question read is always inside that tenant, so another tenant's question or video is never returned.
 * @dependencies AssistantSettingsPort.read (ST-CUS04-001-BE-08); ApprovedQuestionSourcePort.firstChosen (ST-CUS04-001-BE-10); DefaultCharacter.forTenant (ST-CUS04-001-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); AssistantLimits (ST-CUS04-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowService {
  constructor(private readonly deps: AssistantWindowDeps) {}

  /** The window of the signed-in customer. The tenant comes from the request context only, never from the input. */
  async open(input: AssistantWindowInput): Promise<AssistantWindow> {
    const tenantId = this.deps.tenant.requireTenant();
    const settings = await this.settingsOf(tenantId);
    const language = input.language ?? (await this.deps.savedLanguage?.({ tenantId, customerId: input.customerId })) ?? 'en';
    const assistant = this.characterOf(settings);
    const suggestedButtons = this.buttonsOf(settings);
    const chosen = await this.deps.questions.firstChosen(tenantId, language, suggestedButtons);
    const suggested = chosen.items.slice(0, suggestedButtons).map(({ chipId, text }) => ({ chipId, text }));
    return {
      assistant,
      welcome: { text: settings.welcome?.[language] ?? WELCOME[language](assistant.name), language },
      suggested,
      suggestedButtons,
      moreCount: Math.max(0, chosen.total - suggested.length),
      limits: this.merge(settings),
    };
  }

  /** The ids of the questions on the first buttons of the window, so that the list of more questions does not repeat them. */
  async firstButtonIds(language: AssistantLanguage): Promise<string[]> {
    const tenantId = this.deps.tenant.requireTenant();
    const buttons = this.buttonsOf(await this.settingsOf(tenantId));
    const chosen = await this.deps.questions.firstChosen(tenantId, language, buttons);
    return chosen.items.slice(0, buttons).map((q) => q.chipId);
  }

  /** The limits of the tenant in context, each missing or unusable value filled from the defaults. */
  async limitsFor(): Promise<AssistantLimits> {
    return this.merge(await this.settingsOf(this.deps.tenant.requireTenant()));
  }

  private async settingsOf(tenantId: string): Promise<AssistantSettings> {
    try {
      return await this.deps.settings.read(tenantId);
    } catch (error) {
      if (!(error instanceof SettingsMissingException)) throw error;
      this.deps.events.emit(SETTINGS_MISSING_EVENT, { tenant: tenantId });
      return {};
    }
  }

  private characterOf(settings: AssistantSettings): AssistantCharacter {
    const standard = (this.deps.character ?? new DefaultCharacter()).forTenant();
    if (!settings.name && !settings.pictureAddress) return standard;
    return { name: settings.name || standard.name, pictureAddress: settings.pictureAddress ?? null, label: ASSISTANT_LABEL, isDefaultCharacter: false };
  }

  private buttonsOf(settings: AssistantSettings): number {
    const set = settings.suggestedButtons;
    return whole(set, 0) ? Math.min(BUTTONS.max, Math.max(BUTTONS.min, set)) : BUTTONS.standard;
  }

  private merge(settings: AssistantSettings): AssistantLimits {
    const set = settings.limits ?? {};
    const d = DEFAULT_ASSISTANT_LIMITS;
    const at = (key: Exclude<keyof AssistantLimits, 'fallbackOn'>, least = 1): number => {
      const value = set[key];
      return whole(value, least) ? value : d[key];
    };
    return {
      maxChars: at('maxChars'),
      rudeLimit: at('rudeLimit'),
      outsideLimit: at('outsideLimit'),
      maxSpeechSeconds: at('maxSpeechSeconds'),
      voiceMinutes: at('voiceMinutes', 0),
      fallbackOn: set.fallbackOn === true,
      waitSeconds: at('waitSeconds'),
    };
  }
}
