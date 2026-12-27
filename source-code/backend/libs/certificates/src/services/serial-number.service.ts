/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/serial-number.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-12
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import type { SerialCounterRepository } from '../repositories/certificate-serial-counter/contract.js';

/** The part of the certificate settings this class reads (the real `CertificateConfig.defaults()` gives these two values). */
export interface SerialSettings {
  readonly serialPrefix: string;
  readonly serialDigits: number;
}

/**
 * Class RTM: ST-CUS07-001-BE-12 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01, AC-SEC-CUS-24-06
 * @class SerialNumberService
 * @owasp A04 AC-SEC-CUS-07-X-01
 * Control (A04): Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created. [New]
 * In plain words: Makes the next serial number of a tenant: the configured prefix, the year of the clock (UTC) and the next number of the tenant and year from the counter
 * (one statement under a row lock), zero-padded to the configured digits. Two asked at the same moment never get the same one. When the numbers of the year are used up it
 * stops with an error instead of giving a longer serial. `isWellFormed` checks the shape with one fixed pattern and nothing else.
 * @dependencies SerialCounterRepository.next (ST-CUS07-001-BE-09); CertificateConfig.defaults (ST-CUS07-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SerialNumberService {
  private readonly pattern: RegExp;

  constructor(
    private readonly counter: SerialCounterRepository,
    private readonly settings: SerialSettings,
    private readonly now: () => Date,
  ) {
    if (!/^[A-Z]{2,5}$/.test(settings.serialPrefix) || !Number.isInteger(settings.serialDigits) || settings.serialDigits < 4 || settings.serialDigits > 9) throw new Error('SerialNumberService: the serial settings are not valid');
    this.pattern = new RegExp(`^${settings.serialPrefix}-[0-9]{4}-[0-9]{${settings.serialDigits}}$`);
  }

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-12
   * In plain words: the next serial number of the tenant, for example SR-2027-000123.
   * @dependencies SerialCounterRepository.next (ST-CUS07-001-BE-09)
   */
  async next(tenantId: string): Promise<string> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('SerialNumberService.next: a tenant is needed');
    const year = this.now().getUTCFullYear();
    const value = await this.counter.next(tenantId, year);
    if (String(value).length > this.settings.serialDigits) throw new Error('SerialNumberService.next: the serial numbers of the year are used up');
    return `${this.settings.serialPrefix}-${year}-${String(value).padStart(this.settings.serialDigits, '0')}`;
  }

  /** True when the text has the shape of a serial number of this setting; checks the shape only. */
  isWellFormed(serial: unknown): boolean {
    return typeof serial === 'string' && this.pattern.test(serial);
  }
}
