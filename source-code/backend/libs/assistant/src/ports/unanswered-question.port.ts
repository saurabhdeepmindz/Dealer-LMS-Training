/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/unanswered-question.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask PLAN-S19-11
 * @story US-CUS04-007
 * @contract none
 * @slice 7
 */

export interface UnansweredQuestion {
  readonly tenantId: string;
  readonly dealerId?: string;
  /** Already free of numbers, e-mail addresses and the customer's name. */
  readonly text: string;
  readonly askedAt: string;
}

/** In plain words: the door to the recorder of EPIC-CUS-05 (US-CUS05-006, UnansweredQuestionRecorder.record). */
export interface UnansweredQuestionPort {
  record(question: UnansweredQuestion): Promise<void>;
}
