/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/config/customer-session.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-05
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind config
 */

import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

/** The typed settings of the customer session. */
export interface CustomerSessionSettings {
  /** Seconds without touch or voice before the "Are you still there?" notice. */
  readonly idleSeconds: number;
  /** Seconds the notice stays before the session ends. */
  readonly noticeSeconds: number;
  /** The longest a session can last, in seconds. */
  readonly longestSeconds: number;
  /** Seconds between two runs of the idle sweep. */
  readonly sweepSeconds: number;
}

interface Rule {
  readonly name: string;
  readonly key: keyof CustomerSessionSettings;
  readonly fallback: number;
  readonly min: number;
  readonly max: number;
}

/** One line per number: the setting name, the suggested value and the range that is allowed. */
const RULES: readonly Rule[] = Object.freeze([
  { name: 'CUS_SESSION_IDLE_SECONDS', key: 'idleSeconds', fallback: 90, min: 30, max: 3600 },
  { name: 'CUS_SESSION_NOTICE_SECONDS', key: 'noticeSeconds', fallback: 20, min: 5, max: 300 },
  { name: 'CUS_SESSION_LONGEST_SECONDS', key: 'longestSeconds', fallback: 28800, min: 300, max: 86400 },
  { name: 'CUS_SESSION_SWEEP_SECONDS', key: 'sweepSeconds', fallback: 900, min: 60, max: 3600 },
]);

const WHOLE = /^[0-9]{1,9}$/;

/**
 * Class RTM: ST-CUS02-001-BE-05 | US-CUS02-001 | API-AUTH-06 | criteria AC-SEC-CUS-21-03
 * @class CustomerSessionConfig
 * @owasp A05 AC-SEC-CUS-21-03
 * Control (A05): Idle and notice times come from typed central configuration per tenant, not a number in the code or a value sent by the browser [New (epic-specific; follows the SecurityConfig pattern, section 3)]
 * In plain words: Typed settings read from one place; the numbers are never written inside the code. Others use it: Defaults 90 and 20 seconds, longest session 8 hours, sweep every 15 minutes; used when the tenant sets nothing. Each is read from the settings with the suggested number as the default; a value that is present but is not a whole number in its allowed range, a notice that is not shorter than the idle time, or a longest session shorter than idle plus notice stops the start-up and names the setting (never its value).
 * @dependencies ConfigInvalidException (ST-PLT01-014-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSessionConfig {
  constructor(private readonly env: SettingsSource = {}) {}

  /** The settings, checked: a bad value throws ConfigInvalidException naming the setting. */
  values(): CustomerSessionSettings {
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
    if ((out.noticeSeconds as number) >= (out.idleSeconds as number)) throw new ConfigInvalidException('CUS_SESSION_NOTICE_SECONDS', 'invalid');
    if ((out.longestSeconds as number) < (out.idleSeconds as number) + (out.noticeSeconds as number)) throw new ConfigInvalidException('CUS_SESSION_LONGEST_SECONDS', 'invalid');
    return Object.freeze(out) as unknown as CustomerSessionSettings;
  }
}
