/** The result of registering a kiosk against a dealer. `created` is false when the kiosk was registered before. */
export interface KioskRegistration {
  readonly kioskId: string;
  readonly dealerId: string;
  readonly created: boolean;
}

/**
 * KioskRegistrationPort: registerOnce. A named door to KioskRegistration of EPIC-TEN-02, which is not built yet.
 * In plain words: registers a kiosk against its dealer once; a repeated call for the same kiosk and dealer keeps the one record.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-08
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-08
 * @contract API-AUTH-09
 * @dependencies none beyond the platform base
 */
export interface KioskRegistrationPort {
  registerOnce(tenantId: string, dealerId: string, kioskId: string): Promise<KioskRegistration>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** The shape the port promises; the real class and the stand-in must both pass it. */
export const isKioskRegistration = (v: unknown): v is KioskRegistration => {
  if (typeof v !== 'object' || v === null) return false;
  const a = v as Record<string, unknown>;
  return text(a.kioskId) && text(a.dealerId) && typeof a.created === 'boolean';
};
