/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/later-wins.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-05
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind policy
 */
export type LaterWinsState = 'seen' | 'skipped' | 'done';

/** What is already stored for the lesson (the columns of the progress row that matter here). */
export interface StoredStep {
  readonly state: LaterWinsState;
  readonly tip_index: number;
  readonly saved_at: string;
}

/** What the customer's screen sends now, with the time the platform received it. */
export interface IncomingStep {
  readonly state: LaterWinsState;
  readonly tipIndex: number;
  readonly savedAt: string;
}

const STATES: readonly string[] = ['seen', 'skipped', 'done'];
const valid = (state: unknown, at: string): boolean => STATES.includes(state as string) && !Number.isNaN(Date.parse(at));

/**
 * Class RTM: ST-CUS02-005-BE-05 | US-CUS02-005 | API-PRG-04 | criteria AC-US-CUS02-005-02 (rule)
 * @class LaterWinsPolicy
 * In plain words: Keeps one rule of the story (platform saves progress after every step) in one small place, so that the services stay short. Of two saves of the
 * same lesson the later saved one is kept; a lesson already done never goes back to started or skipped (suggested, open point P-7 of the stories); an equal time keeps
 * the incoming save. It reads no database and no clock: the caller gives both steps and writes the answer inside its transaction.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LaterWinsPolicy {
  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-05
   * In plain words: keeps the later saved of two saves of one lesson, and never takes a done lesson back.
   * @dependencies none
   */
  resolve(stored: StoredStep | undefined, incoming: IncomingStep): IncomingStep {
    if (!STATES.includes(incoming?.state)) throw new Error('LaterWinsPolicy.resolve: the state is not seen, skipped or done');
    if (!Number.isInteger(incoming.tipIndex) || incoming.tipIndex < 0) throw new Error('LaterWinsPolicy.resolve: the tip index must be a whole number, 0 or more');
    if (Number.isNaN(Date.parse(incoming.savedAt))) throw new Error('LaterWinsPolicy.resolve: the date of the save is not a date');
    if (stored === undefined) return { state: incoming.state, tipIndex: incoming.tipIndex, savedAt: incoming.savedAt };
    if (!valid(stored.state, stored.saved_at)) throw new Error('LaterWinsPolicy.resolve: the stored row is not valid');
    const kept = Date.parse(incoming.savedAt) >= Date.parse(stored.saved_at)
      ? { state: incoming.state, tipIndex: incoming.tipIndex, savedAt: incoming.savedAt }
      : { state: stored.state, tipIndex: stored.tip_index, savedAt: stored.saved_at };
    if (kept.state === 'done') return kept;
    if (stored.state === 'done') return { state: 'done', tipIndex: stored.tip_index, savedAt: stored.saved_at };
    return incoming.state === 'done' ? { state: 'done', tipIndex: incoming.tipIndex, savedAt: incoming.savedAt } : kept;
  }
}
