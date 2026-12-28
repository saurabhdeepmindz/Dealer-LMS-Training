/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/interfaces/assessment-settings.interface.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-12
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind interface
 */

/** The ranges of the numbers: one place, used by the guard here, by the reader and by the config. */
export const SETTING_RANGES = Object.freeze({
  questionCount: Object.freeze({ min: 1, max: 100 }),
  passMarkPct: Object.freeze({ min: 1, max: 100 }),
  triesLimit: Object.freeze({ min: 1, max: 100 }),
  retryWaitMinutes: Object.freeze({ min: 1, max: 10_080 }),
  keepUnsubmittedDays: Object.freeze({ min: 1, max: 365 }),
});

/** The tenant's quiz settings once every empty value is filled from the defaults. A limit of tries or a wait that is null means none. */
export interface AssessmentSettings {
  readonly questionCount: number;
  readonly passMarkPct: number;
  readonly triesLimit: number | null;
  readonly retryWaitMinutes: number | null;
  readonly vehicleTypes: readonly string[];
  readonly showRightAnswer: boolean;
  readonly keepUnsubmittedDays: number;
}

const KEYS: readonly string[] = ['questionCount', 'passMarkPct', 'triesLimit', 'retryWaitMinutes', 'vehicleTypes', 'showRightAnswer', 'keepUnsubmittedDays'];

/** True when `v` is a whole number from `min` to `max`. */
export const inRange = (v: unknown, range: { readonly min: number; readonly max: number }): v is number => typeof v === 'number' && Number.isInteger(v) && v >= range.min && v <= range.max;

/** True when the vehicle types are a list of 1 to 20 non-empty texts. */
export const isVehicleTypeList = (v: unknown): v is readonly string[] => Array.isArray(v) && v.length >= 1 && v.length <= 20 && v.every((t) => typeof t === 'string' && t.trim() !== '' && t.length <= 40);

/**
 * Class RTM: ST-CUS06-007-BE-12 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AssessmentSettings
 * In plain words: The typed set of the tenant's quiz settings: the number of questions, the pass mark, the limit of tries, the wait between tries, the vehicle types, the right-answer switch and how long an unsubmitted attempt is kept. isAssessmentSettings accepts a whole well-formed set and refuses anything else.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const isAssessmentSettings = (v: unknown): v is AssessmentSettings => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const s = v as Record<string, unknown>;
  const own = Object.keys(s);
  if (own.length !== KEYS.length || !KEYS.every((k) => own.includes(k))) return false;
  const R = SETTING_RANGES;
  return (
    inRange(s.questionCount, R.questionCount) && inRange(s.passMarkPct, R.passMarkPct) && inRange(s.keepUnsubmittedDays, R.keepUnsubmittedDays) &&
    (s.triesLimit === null || inRange(s.triesLimit, R.triesLimit)) && (s.retryWaitMinutes === null || inRange(s.retryWaitMinutes, R.retryWaitMinutes)) &&
    isVehicleTypeList(s.vehicleTypes) && typeof s.showRightAnswer === 'boolean'
  );
};
