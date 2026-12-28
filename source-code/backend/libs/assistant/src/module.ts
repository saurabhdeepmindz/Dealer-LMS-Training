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
];

/**
 * @class AssistantModule
 * In plain words: provides the services of the conversation window and its question lists; the stand-ins are never bound here, so no app can run on made-up data by accident.
 */
@Module({ providers: PROVIDERS, exports: [AssistantWindowService, SuggestedQuestionService, AssistantMessagesService] })
export class AssistantModule {}
