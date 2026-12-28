/**
 * @file    module.ts
 * @module  Assistant
 *
 * @description
 * Nest module of the assistant library. In plain words: lists what the library provides and exports.
 * The app root gives the doors (tenant settings, approved questions, security events and, when it has one, the customer's saved language).
 *
 * @author  Deepmindz presales
 * @version 0.2.0
 * @since   2026-12-27
 *
 * @status  built
 */

import { Module } from '@nestjs/common';
import type { Provider } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { ClipDisposer } from '@libs/speech';
import { AnswerRecordingService } from './services/answer-recording.service.js';
import type { AnswerRecordingDeps } from './services/answer-recording.service.js';
import { QuestionIntakeService } from './services/question-intake.service.js';
import type { QuestionIntakeDeps } from './services/question-intake.service.js';
import { QuestionStateStore } from './services/question-state.service.js';
import { SpeechIntakeService } from './services/speech-intake.service.js';
import type { SpeechIntakeDeps } from './services/speech-intake.service.js';
import { AssistantMessagesService } from './services/assistant-messages.service.js';
import type { AssistantMessagesDeps } from './services/assistant-messages.service.js';
import { AssistantWindowService } from './services/assistant-window.service.js';
import { SuggestedQuestionService } from './services/suggested-question.service.js';
import type { SuggestedQuestionDeps } from './services/suggested-question.service.js';
import type { AssistantWindowDeps } from './services/assistant-window.service.js';

/** The names of the doors the app gives this library. */
export const ASSISTANT_TOKENS = Object.freeze({
  SETTINGS: 'AST_SETTINGS',
  QUESTIONS: 'AST_QUESTIONS',
  SECURITY_EVENTS: 'AST_SECURITY_EVENTS',
  SAVED_LANGUAGE: 'AST_SAVED_LANGUAGE',
  MESSAGES: 'AST_MESSAGES',
  CONVERSATION: 'AST_CONVERSATION',
  SPEECH: 'AST_SPEECH',
  CACHE: 'AST_CACHE',
  CHAT_RUNNER: 'AST_CHAT_RUNNER',
  VIDEO_ADDRESS: 'AST_VIDEO_ADDRESS',
  UNANSWERED: 'AST_UNANSWERED',
  ANSWER_LOG: 'AST_ANSWER_LOG',
  AUDIT: 'AST_AUDIT',
  SPEECH_TIMEOUT_MS: 'AST_SPEECH_TIMEOUT_MS',
} as const);

const T = ASSISTANT_TOKENS;

const PROVIDERS: Provider[] = [
  {
    provide: AssistantWindowService,
    useFactory: (tenant: AssistantWindowDeps['tenant'], settings: AssistantWindowDeps['settings'], questions: AssistantWindowDeps['questions'], events: AssistantWindowDeps['events'], savedLanguage?: AssistantWindowDeps['savedLanguage']) =>
      new AssistantWindowService({ tenant, settings, questions, events, savedLanguage }),
    inject: [TenantContext, T.SETTINGS, T.QUESTIONS, T.SECURITY_EVENTS, { token: T.SAVED_LANGUAGE, optional: true }],
  },
  {
    provide: SuggestedQuestionService,
    useFactory: (tenant: SuggestedQuestionDeps['tenant'], questions: SuggestedQuestionDeps['questions'], window: AssistantWindowService, savedLanguage?: SuggestedQuestionDeps['savedLanguage']) =>
      new SuggestedQuestionService({ tenant, questions, window, savedLanguage }),
    inject: [TenantContext, T.QUESTIONS, AssistantWindowService, { token: T.SAVED_LANGUAGE, optional: true }],
  },
  {
    provide: AssistantMessagesService,
    useFactory: (tenant: AssistantMessagesDeps['tenant'], messages: AssistantMessagesDeps['messages'], events: AssistantMessagesDeps['events']) => new AssistantMessagesService({ tenant, messages, events }),
    inject: [TenantContext, T.MESSAGES, T.SECURITY_EVENTS],
  },
  {
    provide: AnswerRecordingService,
    useFactory: (tenant: AnswerRecordingDeps['tenant'], unanswered: AnswerRecordingDeps['unanswered'], log: AnswerRecordingDeps['log'], audit: AnswerRecordingDeps['audit'], events: AnswerRecordingDeps['events']) =>
      new AnswerRecordingService({ tenant, unanswered, log, audit, events, now: () => Date.now() }),
    inject: [TenantContext, T.UNANSWERED, T.ANSWER_LOG, T.AUDIT, T.SECURITY_EVENTS],
  },
  {
    provide: QuestionIntakeService,
    useFactory: (tenant: QuestionIntakeDeps['tenant'], window: AssistantWindowService, messages: AssistantMessagesService, conversation: QuestionIntakeDeps['conversation'], recording: AnswerRecordingService, cache: ConstructorParameters<typeof QuestionStateStore>[0], runner: QuestionIntakeDeps['runner'], videoAddress: QuestionIntakeDeps['videoAddress'], questions: AssistantWindowDeps['questions']) =>
      new QuestionIntakeService({
        tenant, window, messages, conversation, recording, runner, videoAddress, state: new QuestionStateStore(cache),
        suggestions: async (language) => (await questions.firstChosen(tenant.requireTenant(), language, 3)).items.map(({ chipId, text }) => ({ chipId, text })),
      }),
    inject: [TenantContext, AssistantWindowService, AssistantMessagesService, T.CONVERSATION, AnswerRecordingService, T.CACHE, T.CHAT_RUNNER, T.VIDEO_ADDRESS, T.QUESTIONS],
  },
  {
    provide: SpeechIntakeService,
    useFactory: (tenant: SpeechIntakeDeps['tenant'], window: AssistantWindowService, messages: AssistantMessagesService, speech: SpeechIntakeDeps['speech'], intake: QuestionIntakeService, timeoutMs: number) =>
      new SpeechIntakeService({ tenant, window, messages, speech, intake, disposer: new ClipDisposer(), timeoutMs }),
    inject: [TenantContext, AssistantWindowService, AssistantMessagesService, T.SPEECH, QuestionIntakeService, T.SPEECH_TIMEOUT_MS],
  },
];

/**
 * @class AssistantModule
 * In plain words: provides the services of the conversation window, its question lists and messages, and the typed and spoken questions; the stand-ins are never bound here, so no app can run on made-up data by accident.
 */
@Module({ providers: PROVIDERS, exports: [AssistantWindowService, SuggestedQuestionService, AssistantMessagesService, QuestionIntakeService, SpeechIntakeService] })
export class AssistantModule {}
