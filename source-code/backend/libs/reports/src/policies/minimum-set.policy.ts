/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/policies/minimum-set.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-03
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind policy
 */

import type { TenantFacts } from '../ports/tenant-minimum-set-reader.port.js';

/** One thing a tenant needs before it opens: a plain name and the rule that says whether the facts meet it. */
export interface MinimumSetItem {
  readonly item: string;
  isMet(facts: TenantFacts): boolean;
}

/** How many of each a tenant needs. {blue}Suggested (point P-6): one of each.{/blue} */
export interface MinimumLimits {
  readonly languages: number;
  readonly publishedLessons: number;
  readonly dealers: number;
  readonly tenantAdministrators: number;
}

const DEFAULT_LIMITS: MinimumLimits = { languages: 1, publishedLessons: 1, dealers: 1, tenantAdministrators: 1 };

/**
 * Class RTM: ST-PLT02-003-BE-03 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class MinimumSetPolicy
 * In plain words: Keeps one rule of the story (platform administrator puts a new tenant into service by configuration and content only) in one small place, so that the services stay short.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MinimumSetPolicy {
  private readonly list: readonly MinimumSetItem[];

  constructor(limits: MinimumLimits = DEFAULT_LIMITS) {
    for (const v of Object.values(limits)) if (!Number.isInteger(v) || v < 1) throw new Error('MinimumSetPolicy: each limit must be a whole number from 1');
    this.list = Object.freeze([
      { item: 'languages', isMet: (f: TenantFacts) => f.languages >= limits.languages },
      { item: 'branding', isMet: (f: TenantFacts) => f.branding === true },
      { item: 'published-lesson', isMet: (f: TenantFacts) => f.publishedLessons >= limits.publishedLessons },
      { item: 'dealer', isMet: (f: TenantFacts) => f.dealers >= limits.dealers },
      { item: 'tenant-administrator', isMet: (f: TenantFacts) => f.tenantAdministrators >= limits.tenantAdministrators },
    ]);
  }

  /** The items a tenant needs before it opens: languages, branding, a published lesson, a dealer and a Tenant Administrator. */
  items(): readonly MinimumSetItem[] {
    return this.list;
  }
}
