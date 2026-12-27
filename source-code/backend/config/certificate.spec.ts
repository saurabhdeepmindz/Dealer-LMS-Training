/**
 * @file    certificate.spec.ts
 * @module  Config
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-15
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate settings are read from the settings with the suggested number as the default (serial SR-year-six digits, address valid 5 minutes, 30 public
 * checks and 30 shares a minute, three render attempts); a value that is present but out of range stops the start-up and names the setting, never its value; the example
 * settings file lists every setting.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ConfigInvalidException } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { CertificateConfig } from './certificate.js';

const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('CertificateConfig.defaults', () => {
  it('gives the suggested values when nothing is set', () => {
    expect(new CertificateConfig({}).defaults()).toEqual({ serialPrefix: 'SR', serialDigits: 6, addressSeconds: 300, publicCheckPerMinute: 30, checkAlertThreshold: 20, sharePerMinute: 30, renderAttempts: 3 });
    expect(new CertificateConfig().defaults().addressSeconds).toBe(300);
  });

  it('reads each value from the settings and treats a blank as not set', () => {
    const v = new CertificateConfig({ CRT_SERIAL_PREFIX: 'HM', CRT_SERIAL_DIGITS: '8', CRT_ADDRESS_SECONDS: '600', CRT_PUBLIC_CHECK_PER_MINUTE: '10', CRT_CHECK_ALERT_THRESHOLD: '5', CRT_SHARE_PER_MINUTE: '12', CRT_RENDER_ATTEMPTS: '5' }).defaults();
    expect(v).toEqual({ serialPrefix: 'HM', serialDigits: 8, addressSeconds: 600, publicCheckPerMinute: 10, checkAlertThreshold: 5, sharePerMinute: 12, renderAttempts: 5 });
    expect(new CertificateConfig({ CRT_ADDRESS_SECONDS: '  ' }).defaults().addressSeconds).toBe(300);
  });

  it.each([
    ['CRT_SERIAL_PREFIX', ['s', 'sr', 'ABCDEF', 'S R', 'S1', '<>']],
    ['CRT_SERIAL_DIGITS', ['3', '10', '6.5', 'six', '-6']],
    ['CRT_ADDRESS_SECONDS', ['59', '3601', '5m', '1e2']],
    ['CRT_PUBLIC_CHECK_PER_MINUTE', ['0', '601', 'many']],
    ['CRT_CHECK_ALERT_THRESHOLD', ['0', '10001', '2.5']],
    ['CRT_SHARE_PER_MINUTE', ['0', '601', 'x']],
    ['CRT_RENDER_ATTEMPTS', ['0', '11', 'three']],
  ])('stops the start-up and names %s for a bad value, and never shows the value', (name, bad) => {
    for (const value of bad) {
      const e = refusal(() => new CertificateConfig({ [name]: value }).defaults());
      expect(e.setting).toBe(name);
      const message = e.toBody('req-12345678').message;
      expect(message).toBe(`The setting ${name} is invalid.`);
      if (value.length > 3) expect(message).not.toContain(value);
    }
  });

  it('accepts each limit of the allowed range', () => {
    expect(new CertificateConfig({ CRT_ADDRESS_SECONDS: '60' }).defaults().addressSeconds).toBe(60);
    expect(new CertificateConfig({ CRT_ADDRESS_SECONDS: '3600' }).defaults().addressSeconds).toBe(3600);
    expect(new CertificateConfig({ CRT_SERIAL_DIGITS: '4' }).defaults().serialDigits).toBe(4);
    expect(new CertificateConfig({ CRT_SERIAL_DIGITS: '9' }).defaults().serialDigits).toBe(9);
  });

  it('gives a frozen result that a service cannot change', () => {
    const v = new CertificateConfig({}).defaults();
    expect(Object.isFrozen(v)).toBe(true);
    expect(() => { (v as { addressSeconds: number }).addressSeconds = 1; }).toThrow();
  });

  it('keeps no tenant value (name, wording, logo, design): those are read by CertificateDesignReader', () => {
    expect(Object.keys(new CertificateConfig({}).defaults())).not.toEqual(expect.arrayContaining(['certificateName']));
  });

  it('the example settings file names every setting with the suggested value', () => {
    const file = readFileSync(join(import.meta.dirname, 'settings.example.env'), 'utf8');
    for (const line of ['CRT_SERIAL_PREFIX=SR', 'CRT_SERIAL_DIGITS=6', 'CRT_ADDRESS_SECONDS=300', 'CRT_PUBLIC_CHECK_PER_MINUTE=30', 'CRT_CHECK_ALERT_THRESHOLD=20', 'CRT_SHARE_PER_MINUTE=30', 'CRT_RENDER_ATTEMPTS=3']) expect(file).toContain(line);
  });
});
