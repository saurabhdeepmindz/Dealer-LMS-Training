/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/certificate.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-15
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind config
 */
import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

/** The typed settings of the certificate (the tenant's own name, wording, logo and design are not here). */
export interface CertificateSettings {
  /** Letters at the start of a serial number (suggested SR; the format is not agreed, open point P-1). */
  readonly serialPrefix: string;
  /** Digits at the end of a serial number. */
  readonly serialDigits: number;
  /** Seconds a signed PDF address stays valid (open point P-10: 5 minutes). */
  readonly addressSeconds: number;
  /** Calls a minute allowed from one address on the public check. */
  readonly publicCheckPerMinute: number;
  /** Not-found checks from one address in a minute that raise an alert (suggested). */
  readonly checkAlertThreshold: number;
  /** Share calls a minute allowed for a customer. */
  readonly sharePerMinute: number;
  /** How many times the render job tries a file before it marks it failed. */
  readonly renderAttempts: number;
}

interface Rule {
  readonly name: string;
  readonly key: Exclude<keyof CertificateSettings, 'serialPrefix'>;
  readonly fallback: number;
  readonly min: number;
  readonly max: number;
}

/** One line per number: the setting name, the suggested value and the range that is allowed. */
const RULES: readonly Rule[] = Object.freeze([
  { name: 'CRT_SERIAL_DIGITS', key: 'serialDigits', fallback: 6, min: 4, max: 9 },
  { name: 'CRT_ADDRESS_SECONDS', key: 'addressSeconds', fallback: 300, min: 60, max: 3600 },
  { name: 'CRT_PUBLIC_CHECK_PER_MINUTE', key: 'publicCheckPerMinute', fallback: 30, min: 1, max: 600 },
  { name: 'CRT_CHECK_ALERT_THRESHOLD', key: 'checkAlertThreshold', fallback: 20, min: 1, max: 10000 },
  { name: 'CRT_SHARE_PER_MINUTE', key: 'sharePerMinute', fallback: 30, min: 1, max: 600 },
  { name: 'CRT_RENDER_ATTEMPTS', key: 'renderAttempts', fallback: 3, min: 1, max: 10 },
]);

const WHOLE = /^[0-9]{1,9}$/;
const PREFIX = /^[A-Z]{2,5}$/;

/**
 * Class RTM: ST-CUS07-001-BE-15 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificateConfig
 * In plain words: Holds the platform defaults of the certificate (serial format SR-year-six digits, address validity 5 minutes, the public check limit, the alert
 * threshold, the share limit, the render attempts); each is read from the settings with the suggested number as the default, and a value that is present but out of its
 * range stops the start-up and names the setting (never its value). The tenant's name, wording, logo and design win and are read by CertificateDesignReader, not kept here.
 * @dependencies CertificateDesignReader (ST-CUS07-002-BE-05) for the tenant's values (read there, not here)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateConfig {
  constructor(private readonly env: SettingsSource = {}) {}

  /** The settings, checked: a bad value throws ConfigInvalidException naming the setting. */
  defaults(): CertificateSettings {
    const out: Record<string, number | string> = { serialPrefix: this.prefix() };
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
    return Object.freeze(out) as unknown as CertificateSettings;
  }

  private prefix(): string {
    const raw = this.env.CRT_SERIAL_PREFIX;
    if (raw === undefined || raw.trim() === '') return 'SR';
    if (!PREFIX.test(raw.trim())) throw new ConfigInvalidException('CRT_SERIAL_PREFIX', 'invalid');
    return raw.trim();
  }
}
