/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/one-time-code.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-11
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind config
 */
import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

/** The typed settings of the one-time code. */
export interface OneTimeCodeSettings {
  /** Digits in a code. */
  readonly codeLength: number;
  /** How long a code can be used, in seconds. */
  readonly lifeSeconds: number;
  /** Wrong tries before the code is locked. */
  readonly maxTries: number;
  /** Seconds to wait before another code can be asked for. */
  readonly resendWaitSeconds: number;
  /** Codes that can be asked for per number in one hour. */
  readonly requestsPerHour: number;
  /** How long a locked code stays locked, in seconds. */
  readonly lockSeconds: number;
}

interface Rule {
  readonly name: string;
  readonly key: keyof OneTimeCodeSettings;
  readonly fallback: number;
  readonly min: number;
  readonly max: number;
}

/** One line per number: the setting name, the suggested value and the range that is allowed. */
const RULES: readonly Rule[] = Object.freeze([
  { name: 'OTC_CODE_LENGTH', key: 'codeLength', fallback: 6, min: 4, max: 8 },
  { name: 'OTC_LIFE_SECONDS', key: 'lifeSeconds', fallback: 300, min: 60, max: 3600 },
  { name: 'OTC_MAX_TRIES', key: 'maxTries', fallback: 5, min: 1, max: 10 },
  { name: 'OTC_RESEND_WAIT_SECONDS', key: 'resendWaitSeconds', fallback: 30, min: 5, max: 600 },
  { name: 'OTC_REQUESTS_PER_HOUR', key: 'requestsPerHour', fallback: 5, min: 1, max: 60 },
  { name: 'OTC_LOCK_SECONDS', key: 'lockSeconds', fallback: 900, min: 60, max: 86400 },
]);

const WHOLE = /^[0-9]{1,9}$/;

/**
 * OneTimeCodeConfig: values. The typed settings of the one-time code, read from one place.
 * In plain words: code length 6, life 5 minutes, 5 tries, 30 seconds before a new code, 5 codes an hour and a lock of 15 minutes
 * are the suggested numbers (to be confirmed with the tenant). Each is read from the settings with the suggested number as the
 * default; a value that is present but is not a whole number in its allowed range stops the start-up and names the setting. The
 * numbers are never written in a service: every service reads them here.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-11
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-11
 * @contract API-AUTH-02
 * @owasp A05 AC-SEC-CUS-01-X-02
 * @dependencies ConfigInvalidException (ST-PLT01-014-BE-05)
 */
export class OneTimeCodeConfig {
  constructor(private readonly env: SettingsSource = {}) {}

  /** The settings, checked: a bad value throws ConfigInvalidException naming the setting. */
  values(): OneTimeCodeSettings {
    const out: Record<string, number> = {};
    for (const rule of RULES) {
      const raw = this.env[rule.name];
      let value = rule.fallback;
      if (raw !== undefined && raw.trim() !== '') {
        const parsed = WHOLE.test(raw.trim()) ? Number(raw.trim()) : NaN;
        if (!Number.isInteger(parsed) || parsed < rule.min || parsed > rule.max) throw new ConfigInvalidException(rule.name, 'invalid');
        value = parsed;
      }
      out[rule.key] = value;
    }
    return Object.freeze(out) as unknown as OneTimeCodeSettings;
  }
}
