/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/config/learning-limits.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-07
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind config
 */
import { ConfigInvalidException } from '@libs/core';
import type { SecurityConfig, SettingsSource } from './security.js';

/**
 * Class RTM: ST-CUS03-004-BE-07 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class LearningLimits
 * @owasp A04 AC-SEC-CUS-06-08
 * Control (A04): Saves above the stated rate are limited [Reuse RateLimitGuard, SecurityConfig (LLD-EPIC-PLT-01)]
 * In plain words: Typed settings read from one place; the numbers are never written inside the code. It gives the rate rule of the progress save route (30 saves a minute, suggested; the route puts @RateLimit with this rule) and the page size and search length limits of the learning list routes (100 and 50); a value that is present but out of its range stops the start-up and names the setting, never its value.
 * @dependencies SecurityConfig.limits (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); SecurityConfig (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); RequestLimitsPolicy (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** A rate rule of the shape `@RateLimit` takes. */
export interface SaveRateRule {
  readonly name: string;
  readonly limit: number;
  readonly windowSeconds: number;
}

/** The limits of the list routes of the learning epic. */
export interface ListLimits {
  readonly maxPageSize: number;
  readonly defaultPageSize: number;
  readonly maxSearchLength: number;
}

interface Rule {
  readonly name: string;
  readonly fallback: number;
  readonly min: number;
  readonly max: number;
}

/** One line per number: the setting name, the suggested value and the range that is allowed. */
const SAVE: Rule = { name: 'LRN_SAVE_PER_MINUTE', fallback: 30, min: 1, max: 600 };
const PAGE: Rule = { name: 'LRN_MAX_PAGE_SIZE', fallback: 100, min: 1, max: 100 };
const SEARCH: Rule = { name: 'LRN_MAX_SEARCH_LENGTH', fallback: 50, min: 1, max: 200 };
const DEFAULT_PAGE = 20;
const SAVE_RULE_NAME = 'customer-progress-save';
const WHOLE = /^[0-9]{1,9}$/;

export class LearningLimits {
  constructor(
    private readonly env: SettingsSource = {},
    private readonly security?: Pick<SecurityConfig, 'limits'>,
  ) {}

  /** The rate rule of the progress save route: 30 saves a minute (suggested), the window of the platform rate rule when the security settings are given. */
  saveRule(): SaveRateRule {
    const limit = this.read(SAVE);
    const windowSeconds = this.security ? this.security.limits().rateWindowSeconds : 60;
    return Object.freeze({ name: SAVE_RULE_NAME, limit, windowSeconds });
  }

  /** The page size and search length limits: a page of up to 100 (never above the platform page limit), a search of up to 50 characters. */
  listLimits(): ListLimits {
    const platform = this.security ? this.security.limits().maxPageSize : PAGE.max;
    const maxPageSize = Math.min(this.read(PAGE), platform);
    return Object.freeze({ maxPageSize, defaultPageSize: Math.min(DEFAULT_PAGE, maxPageSize), maxSearchLength: this.read(SEARCH) });
  }

  private read(rule: Rule): number {
    const raw = this.env[rule.name];
    if (raw === undefined || raw.trim() === '') return rule.fallback;
    const parsed = WHOLE.test(raw.trim()) ? Number(raw.trim()) : NaN;
    if (!Number.isInteger(parsed) || parsed < rule.min || parsed > rule.max) throw new ConfigInvalidException(rule.name, 'invalid');
    return parsed;
  }
}
