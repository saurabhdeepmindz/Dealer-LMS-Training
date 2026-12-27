/** What a verified dealer token gives: the tenant, the dealer and, for a kiosk, the kiosk id. */
export interface DealerTokenAnswer {
  readonly tenantId: string;
  readonly dealerId: string;
  readonly dealerName: string;
  /** False when the dealer is deactivated: the link still resolves, but no registration can start from it. */
  readonly dealerActive: boolean;
  readonly kioskId?: string;
}

/**
 * DealerTokenPort: verify. A named door to the dealer QR class of EPIC-TEN-02, which is not built yet.
 * In plain words: gives the tenant and the dealer of a signed QR value, or null when the value is missing, changed or unknown. It never
 * throws for a bad value and never returns data for one.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-06
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-06
 * @contract API-AUTH-09
 * @dependencies none beyond the platform base
 */
export interface DealerTokenPort {
  verify(token: string): Promise<DealerTokenAnswer | null>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** The shape the port promises; the real class of EPIC-TEN-02 and the stand-in must both pass it. */
export const isDealerTokenAnswer = (v: unknown): v is DealerTokenAnswer => {
  if (typeof v !== 'object' || v === null) return false;
  const a = v as Record<string, unknown>;
  return text(a.tenantId) && text(a.dealerId) && text(a.dealerName) && typeof a.dealerActive === 'boolean' && (a.kioskId === undefined || text(a.kioskId));
};
