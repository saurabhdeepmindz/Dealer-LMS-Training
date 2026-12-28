/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-001-BE-10
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind port
 */

import type { AssistantLanguage } from './assistant-settings.port.js';

/** A published, approved question that has an answer video. */
export interface SuggestedQuestion {
  readonly chipId: string;
  readonly text: string;
  readonly topic: string;
}

export interface FirstChosenQuestions {
  /** The questions the tenant chose for the first buttons, in its order, at most the number asked for. */
  readonly items: readonly SuggestedQuestion[];
  /** How many published questions with a video the tenant has in this language. */
  readonly total: number;
}

export interface QuestionPageInput {
  readonly tenantId: string;
  readonly language: AssistantLanguage;
  readonly limit: number;
  readonly cursor?: string;
  readonly search?: string;
  readonly topic?: string;
  readonly excludeChipIds?: readonly string[];
}

export interface QuestionPage {
  readonly items: readonly SuggestedQuestion[];
  readonly nextCursor: string | null;
  readonly total: number;
  readonly topics: readonly string[];
}

export interface ApprovedQuestionSourcePort {
  firstChosen(tenantId: string, language: AssistantLanguage, max: number): Promise<FirstChosenQuestions>;
  page(input: QuestionPageInput): Promise<QuestionPage>;
}
