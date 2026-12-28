/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-intake.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-BE-05
 * @story US-CUS04-003
 * @contract none
 * @slice 3  @action new  @kind service
 */

import type { TenantContext } from '@libs/database';
import type { MessageKey } from '../constants/standard-wording.js';
import { ChatUnavailableException } from '../errors/chat-unavailable.exception.js';
import type { AssistantLimits } from '../interfaces/assistant-limits.interface.js';
import type { ChatAnswer } from '../interfaces/chat-answer.interface.js';
import { QuestionLimitsPolicy } from '../policies/question-limits.policy.js';
import type { ConversationPort } from '../ports/conversation.port.js';
import type { AnswerRecordingService } from './answer-recording.service.js';
import type { AssistantMessages, AssistantMessagesService } from './assistant-messages.service.js';
import type { AssistantWindowService } from './assistant-window.service.js';
import { ChatAnswerMapper } from './chat-answer-mapper.service.js';
import type { RefusalCounts, WindowAnswer, WindowKind, Wording } from './chat-answer-mapper.service.js';
import { ChatResultValidator } from './chat-result-validator.service.js';
import type { QuestionStateStore } from './question-state.service.js';

/**
 * Class RTM: ST-CUS04-003-BE-05 | US-CUS04-003 | none | criteria none of its own (platform controls apply)
 * @class QuestionIntakeService
 * @owasp A04 AC-SEC-CUS-10-06
 * @owasp A04 AC-SEC-CUS-10-08
 * Control (A04): The same question with the same key has no second effect and no second log [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * Control (A04): When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform takes a typed question, checks it and passes it to the chat component. In short: QuestionLimitsPolicy.assertLength and assertLanguage refuse an empty text, a text above the tenant limit (300 by default) or a language other than en or hi, naming the field; nothing is ...
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); QuestionLimitsPolicy.assertLength (ST-CUS04-003-BE-07); QuestionStateStore.begin (ST-CUS04-003-BE-06); ConversationPort.ask (other epic or framework); ChatResultValidator.assertComplete (ST-CUS04-015-BE-02); ChatAnswerMapper.toWindowAnswer (ST-CUS04-015-BE-03); AnswerRecordingService.afterAnswer (ST-CUS04-007-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TypedQuestion {
  readonly customerId: string;
  readonly dealerId?: string;
  /** The request's idempotency key. */
  readonly key: string;
  readonly text: string;
  readonly language: 'en' | 'hi';
  readonly chipId?: string | null;
}

export interface AskAnswer {
  readonly kind: WindowKind;
  readonly text: string;
  readonly label: string | null;
  readonly videoAddress: string | null;
  readonly messageKey: MessageKey | null;
  /** Questions the customer can tap, after too many outside or rude messages. */
  readonly suggestions?: ReadonlyArray<{ readonly chipId: string; readonly text: string }>;
}

export interface QuestionIntakeDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly window: Pick<AssistantWindowService, 'limitsFor'>;
  readonly messages: Pick<AssistantMessagesService, 'read'>;
  readonly conversation: ConversationPort;
  readonly recording: Pick<AnswerRecordingService, 'afterAnswer'>;
  readonly state: Pick<QuestionStateStore, 'begin' | 'finish' | 'countOutside' | 'clearOutside' | 'countRude'>;
  /** FailClosedRunner of the platform, set up with the time limit of AssistantOutsideCalls.chatRule. */
  readonly runner: { run<T>(check: () => Promise<T>, detail: { tenant?: string; route?: string }): Promise<{ allowed: true; value: T } | { allowed: false }> };
  /** A signed, time-limited address of the answer video, inside the tenant. */
  readonly videoAddress: (tenantId: string, videoId: string) => Promise<string | null>;
  readonly suggestions: (language: 'en' | 'hi') => Promise<ReadonlyArray<{ readonly chipId: string; readonly text: string }>>;
}

interface Turn {
  readonly tenantId: string;
  readonly session: string;
  readonly asked: TypedQuestion;
  readonly limits: AssistantLimits;
  readonly set: AssistantMessages;
}

/** What the platform itself refuses, before the chat sees anything. */
const OWN = { empty: 'empty', unreadable: 'unreadable', 'wrong-language': 'language' } as const;

export class QuestionIntakeService {
  private readonly policy: QuestionLimitsPolicy = new QuestionLimitsPolicy();
  private readonly validator = new ChatResultValidator();
  private readonly mapper = new ChatAnswerMapper();

  constructor(private readonly deps: QuestionIntakeDeps) {}

  /** A typed question. The tenant comes from the request context, never from the input. */
  askTyped(asked: TypedQuestion): Promise<AskAnswer> {
    return this.handleText(asked);
  }

  /** The same rules for a typed and a spoken question. */
  async handleText(asked: TypedQuestion): Promise<AskAnswer> {
    const tenantId = this.deps.tenant.requireTenant();
    const limits = await this.deps.window.limitsFor();
    this.policy.assertLanguage(asked.language);
    this.policy.assertLength(asked.text, limits.maxChars);
    const turn: Turn = { tenantId, session: `${tenantId}:${asked.customerId}`, asked, limits, set: await this.deps.messages.read() };
    await this.deps.state.begin(turn.session);
    try {
      return await this.answer(turn);
    } finally {
      await this.deps.state.finish(turn.session);
    }
  }

  private async answer(turn: Turn): Promise<AskAnswer> {
    const kind = this.policy.kindOf(turn.asked.text);
    const chat = kind === 'question' ? await this.askChat(turn) : this.ownRefusal(OWN[kind]);
    const window = this.mapper.toWindowAnswer(chat, this.wording(turn), await this.counts(turn, chat));
    const videoAddress = window.videoId === null ? null : await this.deps.videoAddress(turn.tenantId, window.videoId);
    const label = await this.record(turn, chat, window);
    const suggestions = window.offerSuggestions ? await this.deps.suggestions(turn.asked.language) : undefined;
    return { kind: window.kind, text: window.text, label, videoAddress, messageKey: window.messageKey, ...(suggestions ? { suggestions } : {}) };
  }

  /** A failure, a late answer or an incomplete answer shows nothing: the tenant's try-again message. */
  private async askChat(turn: Turn): Promise<ChatAnswer> {
    const { asked, tenantId, limits } = turn;
    const outcome = await this.deps.runner.run(async () => {
      const raw = await this.deps.conversation.ask({
        tenantId, customerId: asked.customerId, key: asked.key, text: asked.text, language: asked.language, chipId: asked.chipId ?? null,
        limits: { maxChars: limits.maxChars, maxSpeechSeconds: limits.maxSpeechSeconds, fallbackOn: limits.fallbackOn },
      });
      return this.validator.assertComplete(raw);
    }, { tenant: tenantId, route: 'assistant.chat' });
    if (!outcome.allowed) throw new ChatUnavailableException(this.wording(turn).text('try_again'));
    return outcome.value;
  }

  private ownRefusal(kind: 'empty' | 'unreadable' | 'language'): ChatAnswer {
    return { kind, text: '', videoId: null, fallback: false, label: null, checked: true, unanswered: false };
  }

  private wording(turn: Turn): Wording {
    const language = turn.asked.language;
    return { text: (key) => { const m = turn.set.messages.find((x) => x.key === key); return m?.[language] ?? m?.en ?? m?.hi ?? ''; }, contact: turn.set.contact };
  }

  private async counts(turn: Turn, chat: ChatAnswer): Promise<RefusalCounts> {
    const { state } = this.deps;
    if (chat.kind === 'approved' || chat.kind === 'model') await state.clearOutside(turn.session);
    const rude = chat.kind === 'rude' ? await state.countRude(turn.session) : 0;
    const outside = chat.kind === 'outside' ? await state.countOutside(turn.session) : 0;
    return { rude, outside, rudeLimit: turn.limits.rudeLimit, outsideLimit: turn.limits.outsideLimit };
  }

  /** One log and audit entry for each answer; returns the label to show. */
  private async record(turn: Turn, chat: ChatAnswer, window: WindowAnswer): Promise<string | null> {
    const kind = chat.kind === 'approved' || chat.kind === 'model' ? chat.kind : 'none';
    const out = await this.deps.recording.afterAnswer({
      key: turn.asked.key, customerId: turn.asked.customerId, dealerId: turn.asked.dealerId, question: turn.asked.text,
      answer: { kind, version: chat.version, model: chat.model, label: chat.label ?? undefined },
      shown: true, unanswered: chat.kind === 'model' || chat.unanswered,
    });
    return out.label ?? window.label;
  }
}
