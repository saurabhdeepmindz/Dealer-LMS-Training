/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/enums/attempt-status.enum.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-10
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind enum
 */

/** The five states of a quiz attempt (LLD section 4.2): it starts in progress, is submitted once, then passed or not passed; an unsubmitted attempt is closed when a new one starts. */
export const AttemptStatus = Object.freeze({ IN_PROGRESS: 'in_progress', SUBMITTED: 'submitted', PASSED: 'passed', NOT_PASSED: 'not_passed', CLOSED: 'closed' } as const);
export type AttemptStatusValue = (typeof AttemptStatus)[keyof typeof AttemptStatus];
export const ATTEMPT_STATUSES: readonly AttemptStatusValue[] = Object.freeze(['in_progress', 'submitted', 'passed', 'not_passed', 'closed'] as const);

/**
 * Class RTM: ST-CUS06-007-BE-10 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AttemptStatus
 * In plain words: The fixed list of the states of a quiz attempt; a name outside the list is not a status. The allowed moves between them are in AttemptTransitions.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const isAttemptStatus = (v: unknown): v is AttemptStatusValue => typeof v === 'string' && (ATTEMPT_STATUSES as readonly string[]).includes(v);
