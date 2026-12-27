/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/tenant-settings.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-11
 * @story US-CUS01-001
 * @contract none (test)
 * @slice 1  @action new  @kind fake
 */
import { isSessionTimes, isTenantLook } from './tenant-settings.port.js';
import type { SessionTimes, TenantLook, TenantSettingsPort } from './tenant-settings.port.js';

export interface SeededSettings {
  readonly look: TenantLook;
  readonly times?: SessionTimes;
  readonly retentionDays?: number;
}

const DEFAULT_TIMES: SessionTimes = { idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 28800 };
const DEFAULT_RETENTION = 365;

/**
 * InMemoryTenantSettings: lookFor, sessionTimes, retentionDays, seed. A stand-in for TenantSettingsPort until the settings service of
 * EPIC-TEN-01 exists.
 * In plain words: answers from the settings a test gives to seed(); a tenant that was not seeded gives null. Times default to 90
 * seconds idle with a 20 second notice and 8 hours; retention defaults to 365 days.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract none (test) | subtask ST-CUS01-001-BE-11
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-11
 * @contract none (test)
 * @dependencies none beyond the platform base
 */
export class InMemoryTenantSettings implements TenantSettingsPort {
  private readonly tenants = new Map<string, Required<SeededSettings>>();

  seed(tenantId: string, settings: SeededSettings): void {
    if (typeof tenantId !== 'string' || tenantId === '') throw new Error('InMemoryTenantSettings.seed: give a tenant');
    if (!isTenantLook(settings?.look)) throw new Error('InMemoryTenantSettings.seed: the look breaks the port contract');
    const times = settings.times ?? DEFAULT_TIMES;
    if (!isSessionTimes(times)) throw new Error('InMemoryTenantSettings.seed: the session times break the port contract');
    this.tenants.set(tenantId, { look: { ...settings.look, languages: [...settings.look.languages] }, times: { ...times, ...(times.phone ? { phone: { ...times.phone } } : {}) }, retentionDays: settings.retentionDays ?? DEFAULT_RETENTION });
  }

  async lookFor(tenantId: string): Promise<TenantLook | null> {
    const t = this.tenants.get(tenantId);
    return t ? { ...t.look, languages: [...t.look.languages] } : null;
  }

  async sessionTimes(tenantId: string): Promise<SessionTimes | null> {
    const t = this.tenants.get(tenantId);
    return t ? { ...t.times, ...(t.times.phone ? { phone: { ...t.times.phone } } : {}) } : null;
  }

  async retentionDays(tenantId: string): Promise<number | null> {
    return this.tenants.get(tenantId)?.retentionDays ?? null;
  }
}
