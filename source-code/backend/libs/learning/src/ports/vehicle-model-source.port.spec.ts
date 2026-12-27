/**
 * @file    vehicle-model-source.port.spec.ts
 * @module  Learning
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: VehicleModelSourcePort is the named door to the vehicle models the tenant published (content epic); isVehicleModel and isVehicleModelContent accept the answer the owner epic will give and refuse anything else, so the catalogue can fail closed on a bad answer.
 */
import { describe, expect, it } from 'vitest';
import { isVehicleModel, isVehicleModelContent } from './vehicle-model-source.port.js';

const content = { modelId: 'm1', name: 'City 100', covered: true, pictureId: 'pic-1', points: [{ title: 'Helmet', note: 'Strap it every ride.' }] };

describe('isVehicleModel', () => {
  it('accepts an id, a name and a covered flag and nothing more', () => {
    expect(isVehicleModel({ modelId: 'm1', name: 'City 100', covered: false })).toBe(true);
  });

  it('refuses a missing field, a wrong type, an empty text and an extra field', () => {
    for (const bad of [null, 'x', [], {}, { modelId: 'm1', name: 'A' }, { modelId: '', name: 'A', covered: true }, { modelId: 'm1', name: ' ', covered: true }, { modelId: 'm1', name: 'A', covered: 'yes' }, { modelId: 'm1', name: 'A', covered: true, owner: 'x' }]) {
      expect(isVehicleModel(bad)).toBe(false);
    }
  });
});

describe('isVehicleModelContent', () => {
  it('accepts a model with a picture and points that each have a note', () => {
    expect(isVehicleModelContent(content)).toBe(true);
    expect(isVehicleModelContent({ modelId: 'm1', name: 'A', covered: false })).toBe(true);
  });

  it('refuses a point without a note, a picture that is not text and a point with an extra field', () => {
    expect(isVehicleModelContent({ ...content, points: [{ title: 'Helmet' }] })).toBe(false);
    expect(isVehicleModelContent({ ...content, points: [{ title: 'Helmet', note: ' ' }] })).toBe(false);
    expect(isVehicleModelContent({ ...content, pictureId: 5 })).toBe(false);
    expect(isVehicleModelContent({ ...content, points: [{ title: 'H', note: 'n', extra: 1 }] })).toBe(false);
    expect(isVehicleModelContent({ ...content, points: 'none' })).toBe(false);
  });
});
