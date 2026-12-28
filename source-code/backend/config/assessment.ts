/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/config/assessment.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-16
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind config
 */
import { ConfigInvalidException } from '@libs/core';
import { SETTING_RANGES } from '../libs/assessment/src/interfaces/assessment-settings.interface.js';
import type { AssessmentSettings } from '../libs/assessment/src/interfaces/assessment-settings.interface.js';
import type { SettingsSource } from './security.js';

interface Rule {
  readonly name: string;
  readonly min: number;
  readonly max: number;
}

/** One line per number: the setting name and the range that is allowed (the same ranges the settings reader checks). */
const QUESTIONS: Rule = { name: 'ASM_QUESTION_COUNT', ...SETTING_RANGES.questionCount };
const PASS_MARK: Rule = { name: 'ASM_PASS_MARK_PCT', ...SETTING_RANGES.passMarkPct };
const TRIES: Rule = { name: 'ASM_TRIES_LIMIT', ...SETTING_RANGES.triesLimit };
const KEEP: Rule = { name: 'ASM_KEEP_UNSUBMITTED_DAYS', ...SETTING_RANGES.keepUnsubmittedDays };
const WHOLE = /^[0-9]{1,9}$/;

/**
 * Class RTM: ST-CUS06-007-BE-16 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AssessmentConfig
 * In plain words: Holds the platform defaults of the quiz (10 questions, pass mark 70 percent, no limit of tries, no wait between tries, Generic and Two-wheeler questions, right answer not shown, an unsubmitted attempt kept 7 days; all to confirm); the tenant's own values win. A number in the settings replaces its default; a number that is present but bad stops the start-up and names the setting, never its value. Nothing here is read by a screen.
 * @dependencies AssessmentSettingsReader (ST-CUS06-007-BE-13)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentConfig {
  constructor(private readonly env: SettingsSource = {}) {}

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-16
   * In plain words: the quiz settings that hold when a tenant has set nothing.
   * @dependencies AssessmentSettingsReader (ST-CUS06-007-BE-13)
   */
  defaults(): AssessmentSettings {
    const tries = this.read(TRIES, null);
    return Object.freeze({
      questionCount: this.read(QUESTIONS, 10) as number,
      passMarkPct: this.read(PASS_MARK, 70) as number,
      triesLimit: tries,
      retryWaitMinutes: null,
      vehicleTypes: Object.freeze(['generic', 'two-wheeler']),
      showRightAnswer: false,
      keepUnsubmittedDays: this.read(KEEP, 7) as number,
    });
  }

  private read(rule: Rule, fallback: number | null): number | null {
    const raw = this.env[rule.name];
    if (raw === undefined || raw.trim() === '') return fallback;
    const parsed = WHOLE.test(raw.trim()) ? Number(raw.trim()) : NaN;
    if (!Number.isInteger(parsed) || parsed < rule.min || parsed > rule.max) throw new ConfigInvalidException(rule.name, 'invalid');
    return parsed;
  }
}
