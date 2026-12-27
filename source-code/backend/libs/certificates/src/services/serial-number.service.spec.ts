/**
 * @file    serial-number.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-12
 * @tc      TC-CUS07-001-S01
 * @ac      AC-US-CUS07-001-08
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: makes the next serial number of a tenant in the configured format (prefix, year, zero-padded number), never gives the same number twice even when many are
 * asked at the same moment, starts again each year, stops when the numbers of the year are used up, and checks the shape of a serial with one fixed pattern.
 */
import { describe, expect, it } from 'vitest';
import { SerialNumberService } from './serial-number.service.js';
import { InMemorySerialCounterRepository } from '../repositories/certificate-serial-counter/in-memory.fakes.js';

const settings = { serialPrefix: 'SR', serialDigits: 6 };
const at = (iso: string) => () => new Date(iso);
const make = (iso = '2027-03-01T10:00:00.000Z', s = settings) => new SerialNumberService(new InMemorySerialCounterRepository(), s, at(iso));

describe('SerialNumberService.next', () => {
  it('gives the serial in the format prefix, year, six digits', async () => {
    const svc = make();
    expect(await svc.next('t1')).toBe('SR-2027-000001');
    expect(await svc.next('t1')).toBe('SR-2027-000002');
  });

  it('TC-CUS07-001-S01 gives fifty serials asked at the same moment fifty different values', async () => {
    const svc = make();
    const got = await Promise.all(Array.from({ length: 50 }, () => svc.next('t1')));
    expect(new Set(got).size).toBe(50);
    for (const s of got) expect(svc.isWellFormed(s)).toBe(true);
  });

  it('uses the year of the clock (UTC) and starts again each year', async () => {
    const counter = new InMemorySerialCounterRepository();
    expect(await new SerialNumberService(counter, settings, at('2027-12-31T23:30:00.000Z')).next('t1')).toBe('SR-2027-000001');
    expect(await new SerialNumberService(counter, settings, at('2028-01-01T00:00:00.000Z')).next('t1')).toBe('SR-2028-000001');
  });

  it('keeps one tenant apart from another', async () => {
    const svc = make();
    await svc.next('t1');
    expect(await svc.next('t2')).toBe('SR-2027-000001');
  });

  it('follows the configured prefix and number of digits', async () => {
    expect(await make('2027-03-01T10:00:00.000Z', { serialPrefix: 'HM', serialDigits: 4 }).next('t1')).toBe('HM-2027-0001');
  });

  it('stops with an error when the numbers of the year are used up, instead of giving a longer serial', async () => {
    const svc = make('2027-03-01T10:00:00.000Z', { serialPrefix: 'SR', serialDigits: 4 });
    for (let i = 0; i < 9999; i++) await svc.next('t1');
    await expect(svc.next('t1')).rejects.toThrow(/used up/);
  });

  it('refuses a missing tenant', async () => {
    await expect(make().next('')).rejects.toThrow(/tenant/);
  });
});

describe('SerialNumberService settings', () => {
  it('refuses a prefix or a digit count that the settings would not allow (nothing odd goes into the pattern)', () => {
    for (const bad of [{ serialPrefix: '.*', serialDigits: 6 }, { serialPrefix: 'sr', serialDigits: 6 }, { serialPrefix: 'SR', serialDigits: 3 }, { serialPrefix: 'SR', serialDigits: 10 }, { serialPrefix: 'SR', serialDigits: 6.5 }]) expect(() => make('2027-03-01T10:00:00.000Z', bad)).toThrow(/not valid/);
  });
});

describe('SerialNumberService.isWellFormed', () => {
  it('accepts a serial of the configured shape and nothing else', () => {
    const svc = make();
    expect(svc.isWellFormed('SR-2027-000123')).toBe(true);
    for (const bad of ['', 'SR-2027-00012', 'SR-2027-0001234', 'sr-2027-000123', 'XX-2027-000123', 'SR-27-000123', 'SR-2027-000123 ', 'SR-2027-000123\n', "SR-2027-000123'; --", 5, null, undefined]) expect(svc.isWellFormed(bad as never), String(bad)).toBe(false);
  });

  it('builds its pattern from the configured prefix and digits', () => {
    const svc = make('2027-03-01T10:00:00.000Z', { serialPrefix: 'HM', serialDigits: 4 });
    expect(svc.isWellFormed('HM-2027-0001')).toBe(true);
    expect(svc.isWellFormed('SR-2027-000001')).toBe(false);
  });
});
