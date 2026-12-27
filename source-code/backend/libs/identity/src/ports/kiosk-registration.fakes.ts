/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/kiosk-registration.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-09
 * @story US-CUS01-001
 * @contract none (test)
 * @slice 1  @action new  @kind fake
 */
import type { KioskRegistration, KioskRegistrationPort } from './kiosk-registration.port.js';

/**
 * InMemoryKioskRegistration: registerOnce, seed. A stand-in for KioskRegistrationPort until KioskRegistration of EPIC-TEN-02 exists.
 * In plain words: keeps one record per tenant, dealer and kiosk in memory; a repeated call gives the same record with created false.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract none (test) | subtask ST-CUS01-001-BE-09
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-09
 * @contract none (test)
 * @dependencies none beyond the platform base
 */
export class InMemoryKioskRegistration implements KioskRegistrationPort {
  private readonly records = new Map<string, KioskRegistration>();

  /** Puts a kiosk that is already registered. */
  seed(tenantId: string, dealerId: string, kioskId: string): void {
    this.records.set(this.key(tenantId, dealerId, kioskId), { kioskId, dealerId, created: false });
  }

  async registerOnce(tenantId: string, dealerId: string, kioskId: string): Promise<KioskRegistration> {
    if (![tenantId, dealerId, kioskId].every((v) => typeof v === 'string' && v.trim() !== '')) throw new Error('InMemoryKioskRegistration.registerOnce: tenant, dealer and kiosk are needed');
    const key = this.key(tenantId, dealerId, kioskId);
    const found = this.records.get(key);
    if (found) return { ...found, created: false };
    this.records.set(key, { kioskId, dealerId, created: false });
    return { kioskId, dealerId, created: true };
  }

  /** How many records are kept (a test checks that a repeat adds none). */
  get count(): number {
    return this.records.size;
  }

  private key(tenantId: string, dealerId: string, kioskId: string): string {
    return JSON.stringify([tenantId, dealerId, kioskId]);
  }
}
