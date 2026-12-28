/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/answer-log.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask PLAN-S19-11
 * @story US-CUS04-007
 * @contract none
 * @slice 7
 */

export interface AnswerLogEntry {
  readonly tenantId: string;
  /** The key of the question: one question has one entry. */
  readonly key: string;
  readonly question: string;
  readonly answerKind: 'approved' | 'model' | 'none';
  readonly version?: string;
  readonly model?: string;
  readonly label?: string;
  readonly result: 'shown' | 'not_shown';
  readonly at: string;
}

/** In plain words: the door to the answer log of EPIC-CUS-05 (US-CUS05-007, AssistantAnswerLog.append). */
export interface AnswerLogPort {
  /** isNew is false when this question already has its entry. */
  append(entry: AnswerLogEntry): Promise<{ readonly isNew: boolean }>;
}
