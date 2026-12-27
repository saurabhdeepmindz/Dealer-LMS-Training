/**
 * @file    check-link.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-06
 * @tc      supporting unit test (TC-CUS07-002-J03, J07 use it in the view service)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: builds the one public check link for a serial number from the tenant's public address: the same link for the QR code, the share text and the PDF; the
 * serial is checked and encoded, the address must be a plain https address, and the signed code is added only when it is asked for (open point P-2).
 */
import { describe, expect, it } from 'vitest';
import { CheckLinkService } from './check-link.service.js';

const svc = new CheckLinkService();

describe('CheckLinkService.build', () => {
  it('gives the check page of the tenant with the serial', () => {
    expect(svc.build({ publicAddress: 'https://lms.example.org', serial: 'SR-2027-000123' })).toBe('https://lms.example.org/check?serial=SR-2027-000123');
  });

  it('gives the same link for the same input (one link for the QR code, the share and the PDF)', () => {
    const a = svc.build({ publicAddress: 'https://lms.example.org/', serial: 'SR-2027-000123' });
    expect(svc.build({ publicAddress: 'https://lms.example.org', serial: 'SR-2027-000123' })).toBe(a);
  });

  it('adds the signed code only when it is given, encoded', () => {
    expect(svc.build({ publicAddress: 'https://lms.example.org', serial: 'SR-2027-000123', signedCode: 'ab.cd_ef-1' })).toBe('https://lms.example.org/check?serial=SR-2027-000123&code=ab.cd_ef-1');
    expect(svc.build({ publicAddress: 'https://lms.example.org', serial: 'SR-2027-000123', signedCode: 'a b&c' })).toContain('code=a%20b%26c');
  });

  it('keeps a path of the tenant address', () => {
    expect(svc.build({ publicAddress: 'https://lms.example.org/hero', serial: 'SR-2027-000123' })).toBe('https://lms.example.org/hero/check?serial=SR-2027-000123');
  });

  it('refuses a serial that is not well formed (no injection into the link)', () => {
    for (const serial of ['', 'sr-2027-000123', 'SR-2027-000123&x=1', 'SR-2027-000123/../a', '<script>', 'SR-2027', 'SR 2027 000123']) expect(() => svc.build({ publicAddress: 'https://lms.example.org', serial }), serial).toThrow(/serial/);
  });

  it('refuses an address that is not a plain https address', () => {
    for (const publicAddress of ['', 'http://lms.example.org', 'javascript:alert(1)', ['https:', '//', 'user', ':', 'x', '@lms.example.org'].join(''), 'https://lms.example.org?x=1', 'https://lms.example.org#a', 'lms.example.org', 'ftp://lms.example.org']) expect(() => svc.build({ publicAddress, serial: 'SR-2027-000123' }), publicAddress).toThrow(/address/);
  });
});
