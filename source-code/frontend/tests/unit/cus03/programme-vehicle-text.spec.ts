/**
 * @file    programme-vehicle-text.spec.ts
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-08
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the text of the Education tip screen and of the vehicle picker exists in English and in Hindi, with the same keys and the same holes, no text is empty, no model name is written in the text, and UseText reads both tables.
 */
import { vehicleTextEn } from '@/resources/en/programme-vehicle';
import { vehicleTextHi } from '@/resources/hi/programme-vehicle';
import { translate } from '@/lib/use-text';

const holes = (s: string): string[] => [...s.matchAll(/\{([A-Za-z]+)\}/g)].map((m) => m[1]!).sort();

describe('VehicleText both languages', () => {
  it('has every key in English and in Hindi, and no key in only one of them', () => {
    expect(Object.keys(vehicleTextHi).sort()).toEqual(Object.keys(vehicleTextEn).sort());
    expect(Object.keys(vehicleTextEn).length).toBeGreaterThan(10);
  });
  it('has no empty text in either language', () => {
    for (const table of [vehicleTextEn, vehicleTextHi]) for (const [k, v] of Object.entries(table)) expect([k, v.trim().length > 0]).toEqual([k, true]);
  });
  it('has the same holes ({model}, {alt}, ...) in both languages for each key', () => {
    for (const k of Object.keys(vehicleTextEn)) expect([k, holes(vehicleTextHi[k]!)]).toEqual([k, holes(vehicleTextEn[k]!)]);
  });
  it('writes Hindi in the Devanagari script (not a copy of the English)', () => {
    const same = Object.keys(vehicleTextEn).filter((k) => vehicleTextHi[k] === vehicleTextEn[k] && /[A-Za-z]{4,}/.test(vehicleTextEn[k]!));
    expect(same).toEqual([]);
    expect(vehicleTextHi['vehicle.which']).toMatch(/[\u0900-\u097F]/);
  });
  it('writes no vehicle model name in the text (the names come from the tenant)', () => {
    for (const v of [...Object.values(vehicleTextEn), ...Object.values(vehicleTextHi)]) expect(v).not.toMatch(/Hero|Splendor|Passion|Glamour|Xtreme|Deluxe/);
  });
  it('has the picker question, the other-model choice, the hint, the general-tips notice and the refusal message', () => {
    for (const k of ['vehicle.which', 'vehicle.another', 'vehicle.hint', 'vehicle.general.title', 'vehicle.general.body', 'vehicle.general.label', 'vehicle.refused', 'vehicle.note.close']) {
      expect([k, vehicleTextEn[k] !== undefined, vehicleTextHi[k] !== undefined]).toEqual([k, true, true]);
    }
  });
  it('is read by UseText in both languages', () => {
    expect(translate('en', 'vehicle.which')).toBe('Which vehicle do you ride?');
    expect(translate('en', 'vehicle.general.title')).toBe('We do not have tips for your model yet.');
    expect(translate('hi', 'vehicle.which')).toBe(vehicleTextHi['vehicle.which']);
    expect(translate('en', 'vehicle.pictureLabel', { model: 'M1', alt: 'A1' })).toBe('Picture: M1 \u00b7 A1');
  });
});
