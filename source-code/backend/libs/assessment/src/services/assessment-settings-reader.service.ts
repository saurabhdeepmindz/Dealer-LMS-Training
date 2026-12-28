/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/assessment-settings-reader.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-13
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind service
 */
import { SETTING_RANGES, inRange, isVehicleTypeList } from '../interfaces/assessment-settings.interface.js';
import type { AssessmentSettings } from '../interfaces/assessment-settings.interface.js';

/** The values a tenant may have set; anything it has not set is missing. */
export type RawAssessmentSettings = Partial<{ [K in keyof AssessmentSettings]: unknown }>;

/** The door to the tenant settings (the tenant settings of EPIC-TEN-01, group `quiz`); `InMemoryAssessmentSettingsSource` is the stand-in until the owner epic gives the real class. */
export interface AssessmentSettingsSource {
  /** The quiz values the tenant has set, or nothing when it has set none. The tenant comes from the verified session, never from the request. */
  quizSettings(tenantId: string): Promise<RawAssessmentSettings | undefined>;
}

const bad = (name: string): Error => new Error(`AssessmentSettingsReader.read: the setting ${name} is not valid`);

/**
 * Class RTM: ST-CUS06-007-BE-13 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AssessmentSettingsReader
 * In plain words: Reads the quiz settings of one tenant through the settings door (the tenant filter, never the request), fills every value the tenant has not set from the defaults, refuses a value that is set but bad (it names the setting, never the value) and keeps nothing between calls, so a changed setting is seen at the next read. A stored attempt keeps the pass mark and the question count copied at its start, so a change here never changes an old result.
 * @dependencies TenantSettingsReader.read (other epic or framework; the stand-in door until it exists); AssessmentConfig.defaults (ST-CUS06-007-BE-16)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentSettingsReader {
  constructor(
    private readonly source: AssessmentSettingsSource,
    private readonly defaults: AssessmentSettings,
  ) {}

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-13
   * In plain words: the settings of this tenant, each value from the tenant or else from the defaults.
   * @dependencies AssessmentConfig.defaults (ST-CUS06-007-BE-16)
   */
  async read(tenantId: string): Promise<AssessmentSettings> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('AssessmentSettingsReader.read: a tenant is needed');
    const set = (await this.source.quizSettings(tenantId)) ?? {};
    const R = SETTING_RANGES;
    const d = this.defaults;
    const pick = <T>(name: keyof AssessmentSettings, ok: (v: unknown) => boolean, fallback: T): T => {
      const v = set[name];
      if (v === undefined) return fallback;
      if (!ok(v)) throw bad(name);
      return v as T;
    };
    const vehicleTypes = pick<readonly string[]>('vehicleTypes', isVehicleTypeList, d.vehicleTypes);
    return Object.freeze({
      questionCount: pick('questionCount', (v) => inRange(v, R.questionCount), d.questionCount),
      passMarkPct: pick('passMarkPct', (v) => inRange(v, R.passMarkPct), d.passMarkPct),
      triesLimit: pick<number | null>('triesLimit', (v) => v === null || inRange(v, R.triesLimit), d.triesLimit),
      retryWaitMinutes: pick<number | null>('retryWaitMinutes', (v) => v === null || inRange(v, R.retryWaitMinutes), d.retryWaitMinutes),
      vehicleTypes: Object.freeze([...vehicleTypes]),
      showRightAnswer: pick('showRightAnswer', (v) => typeof v === 'boolean', d.showRightAnswer),
      keepUnsubmittedDays: pick('keepUnsubmittedDays', (v) => inRange(v, R.keepUnsubmittedDays), d.keepUnsubmittedDays),
    });
  }
}
