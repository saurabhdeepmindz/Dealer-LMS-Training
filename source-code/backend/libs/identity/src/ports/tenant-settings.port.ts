/** The look of a tenant for the welcome entry. */
export interface TenantLook {
  readonly programmeName: string;
  readonly logo: string;
  readonly assistantName: string;
  readonly assistantLabel: string;
  readonly languages: readonly string[];
  /** DEF-CUS-025: the legal name of the owner of the programme, named in the consent. A tenant that gives none leaves it out. */
  readonly ownerName?: string;
}

/** The idle and notice times a tenant sets for phones only (EPIC-CUS-02); a tenant that sets none leaves the block out and phones use the kiosk times. */
export interface PhoneSessionTimes {
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
}

/** The idle, notice and longest-session times of a tenant, in seconds. */
export interface SessionTimes {
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly absoluteSeconds: number;
  readonly phone?: PhoneSessionTimes;
}

/**
 * TenantSettingsPort: lookFor, sessionTimes, retentionDays. A named door to the settings service of EPIC-TEN-01, which is not built yet.
 * In plain words: reads the look of the tenant, its session times and its retention period. A tenant with no settings gives null.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09, API-AUTH-06 | subtask ST-CUS01-001-BE-10
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-10
 * @contract API-AUTH-09
 * @dependencies none beyond the platform base
 */
export interface TenantSettingsPort {
  lookFor(tenantId: string): Promise<TenantLook | null>;
  sessionTimes(tenantId: string): Promise<SessionTimes | null>;
  retentionDays(tenantId: string): Promise<number | null>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v > 0;

export const isTenantLook = (v: unknown): v is TenantLook => {
  if (typeof v !== 'object' || v === null) return false;
  const a = v as Record<string, unknown>;
  return text(a.programmeName) && text(a.logo) && text(a.assistantName) && text(a.assistantLabel) && Array.isArray(a.languages) && a.languages.length > 0 && a.languages.every(text) && (a.ownerName === undefined || text(a.ownerName));
};

const pair = (a: Record<string, unknown>): boolean => whole(a.idleSeconds) && whole(a.noticeSeconds) && (a.noticeSeconds as number) < (a.idleSeconds as number);

export const isSessionTimes = (v: unknown): v is SessionTimes => {
  if (typeof v !== 'object' || v === null) return false;
  const a = v as Record<string, unknown>;
  if (!pair(a) || !whole(a.absoluteSeconds)) return false;
  return a.phone === undefined || (typeof a.phone === 'object' && a.phone !== null && pair(a.phone as Record<string, unknown>));
};
