/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/retention.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-006-BE-02
 * @story US-CUS02-006
 * @contract none
 * @slice 6  @action new  @kind policy
 */
/** What the policy needs of TenantSettingsPort: the retention days of a tenant (a whole number of days, or null when the tenant has none). */
export interface RetentionSettings {
  retentionDays(tenantId: string): Promise<number | null>;
}

const DAY_MS = 86_400_000;

/**
 * Class RTM: ST-CUS02-006-BE-02 | US-CUS02-006 | none | criteria AC-US-CUS02-006-02 (rule)
 * @class RetentionPolicy
 * In plain words: Keeps one rule of the story (platform removes progress after the tenant's retention period) in one small place, so that the services stay short.
 * The retention is the tenant's own setting, read through the settings door (TenantSettingsPort.retentionDays, stand-in `InMemoryTenantSettings`; the suggested default
 * of the stand-in is 365 days and a real tenant with no rule has none, TBD-CUS02-04); the cut-off is now minus those days, so only that tenant's rows can go. It reads
 * no person data. The clock is given, so the rule is tested at fixed times.
 * @dependencies SessionSettingsProvider (ST-CUS02-001-BE-04) in the card; here the same tenant settings door it reads (TenantSettingsPort.retentionDays), see the DECISIONS-LOG
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetentionPolicy {
  constructor(
    private readonly settings: RetentionSettings,
    private readonly now: () => number,
  ) {}

  /**
   * @story US-CUS02-006  @contract none  @subtask ST-CUS02-006-BE-02
   * In plain words: gives the date before which progress rows may be removed (ISO time), or undefined when the tenant has no retention rule.
   * @dependencies TenantSettingsPort.retentionDays (ST-CUS01-001-BE-10)
   */
  async cutoffFor(tenantId: string): Promise<string | undefined> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('RetentionPolicy.cutoffFor: a tenant is needed');
    const days = await this.settings.retentionDays(tenantId);
    if (days === null || days === undefined) return undefined;
    if (typeof days !== 'number' || !Number.isInteger(days) || days < 1) throw new Error('RetentionPolicy.cutoffFor: the retention must be a whole number of days, 1 or more');
    return new Date(this.now() - days * DAY_MS).toISOString();
  }
}
