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
export { MESSAGE_KEYS, StandardWording } from './constants/standard-wording.js';
export type { MessageKey, WaitSeconds } from './constants/standard-wording.js';
export { MessageSetMissingException } from './errors/message-set-missing.exception.js';
export { RecordWriteException } from './errors/record-write.exception.js';
export type { TenantMessages, TenantMessagesPort } from './ports/tenant-messages.port.js';
export { InMemoryTenantMessages } from './ports/tenant-messages.fakes.js';
export type { UnansweredQuestion, UnansweredQuestionPort } from './ports/unanswered-question.port.js';
export { InMemoryUnansweredQuestions } from './ports/unanswered-question.fakes.js';
export type { AnswerLogEntry, AnswerLogPort } from './ports/answer-log.port.js';
export { InMemoryAnswerLog } from './ports/answer-log.fakes.js';
export { AssistantMessagesService, MESSAGES_MISSING_EVENT } from './services/assistant-messages.service.js';
export type { AssistantMessage, AssistantMessages, AssistantMessagesDeps } from './services/assistant-messages.service.js';
export { ANSWER_RECORD_FAILED_EVENT, AnswerRecordingService, MODEL_LABEL } from './services/answer-recording.service.js';
export type { AnsweredQuestion, AnswerRecordingDeps } from './services/answer-recording.service.js';
export { ChatAnswerInvalidException } from './errors/chat-answer-invalid.exception.js';
export { ChatUnavailableException } from './errors/chat-unavailable.exception.js';
export { ClipRefusedException } from './errors/clip-refused.exception.js';
export { QuestionInProgressException } from './errors/question-in-progress.exception.js';
export { QuestionRefusedException } from './errors/question-refused.exception.js';
export { SpeechFailedException } from './errors/speech-failed.exception.js';
export { CHAT_KINDS } from './interfaces/chat-answer.interface.js';
export type { ChatAnswer, ChatKind } from './interfaces/chat-answer.interface.js';
export type { ConversationPort, ConversationQuestion } from './ports/conversation.port.js';
export { InMemoryConversation } from './ports/conversation.fakes.js';
export { QuestionLimitsPolicy } from './policies/question-limits.policy.js';
export { CLIP_MAX_BYTES, SpeechClipPolicy } from './policies/speech-clip.policy.js';
export { ChatAnswerMapper } from './services/chat-answer-mapper.service.js';
export type { WindowKind } from './services/chat-answer-mapper.service.js';
export { ChatResultValidator } from './services/chat-result-validator.service.js';
export { QuestionStateStore } from './services/question-state.service.js';
export { QuestionIntakeService } from './services/question-intake.service.js';
export type { AskAnswer, QuestionIntakeDeps, TypedQuestion } from './services/question-intake.service.js';
export { SpeechIntakeService } from './services/speech-intake.service.js';
export type { SpeechIntakeDeps, SpokenAnswer, SpokenQuestion } from './services/speech-intake.service.js';
