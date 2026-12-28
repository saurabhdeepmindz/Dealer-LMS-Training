/**
 * @file    index.ts
 * @module  Assistant
 *
 * @description
 * Public exports of the assistant library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.2.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { ASSISTANT_TOKENS, AssistantModule } from './module.js';
export { SettingsMissingException } from './errors/settings-missing.exception.js';
export { DEFAULT_ASSISTANT_LIMITS } from './interfaces/assistant-limits.interface.js';
export type { AssistantLimits } from './interfaces/assistant-limits.interface.js';
export type { AssistantLanguage, AssistantSettings, AssistantSettingsPort } from './ports/assistant-settings.port.js';
export { InMemoryAssistantSettings } from './ports/assistant-settings.fakes.js';
export type { ApprovedQuestionSourcePort, FirstChosenQuestions, QuestionPage, QuestionPageInput, SuggestedQuestion } from './ports/approved-question-source.port.js';
export { InMemoryApprovedQuestions } from './ports/approved-question-source.fakes.js';
export type { SeededApprovedQuestion } from './ports/approved-question-source.fakes.js';
export { ASSISTANT_LABEL, DefaultCharacter } from './services/default-character.service.js';
export type { AssistantCharacter } from './services/default-character.service.js';
export { AssistantWindowService, SETTINGS_MISSING_EVENT } from './services/assistant-window.service.js';
export type { AssistantWindow, AssistantWindowDeps, AssistantWindowInput } from './services/assistant-window.service.js';
export { QUESTION_PAGE, RELATED_QUESTIONS, SuggestedQuestionService } from './services/suggested-question.service.js';
export type { RelatedQuestionInput, SuggestedQuestionDeps, SuggestedQuestionListInput } from './services/suggested-question.service.js';
