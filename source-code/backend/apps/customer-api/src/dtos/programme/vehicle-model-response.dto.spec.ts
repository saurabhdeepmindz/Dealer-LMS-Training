/**
 * @file    vehicle-model-response.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of the vehicle model list holds exactly the models (id, name, covered flag) and the next cursor, and nothing else; any other field, a missing field or a wrong type does not pass.
 */
import { describe, expect, it } from 'vitest';
import { VehicleModelResponseDto } from './vehicle-model-response.dto.js';

const good = { models: [{ modelId: 'm1', name: 'City 100', covered: true }], nextCursor: null };

describe('VehicleModelResponseDto.matches', () => {
  it('accepts the models with a cursor or with none, and an empty list', () => {
    expect(VehicleModelResponseDto.matches(good)).toBe(true);
    expect(VehicleModelResponseDto.matches({ ...good, nextCursor: '20' })).toBe(true);
    expect(VehicleModelResponseDto.matches({ models: [], nextCursor: null })).toBe(true);
  });

  it('refuses an extra field at either level, a missing field and a wrong type', () => {
    expect(VehicleModelResponseDto.matches({ ...good, total: 4 })).toBe(false);
    expect(VehicleModelResponseDto.matches({ models: [{ ...good.models[0], picture: 'x' }], nextCursor: null })).toBe(false);
    expect(VehicleModelResponseDto.matches({ models: good.models })).toBe(false);
    expect(VehicleModelResponseDto.matches({ models: [{ modelId: 'm1', name: 'A' }], nextCursor: null })).toBe(false);
    expect(VehicleModelResponseDto.matches({ models: [{ modelId: 'm1', name: 'A', covered: 'yes' }], nextCursor: null })).toBe(false);
    expect(VehicleModelResponseDto.matches({ ...good, nextCursor: 5 })).toBe(false);
    for (const bad of [null, 'x', [], { models: 'x', nextCursor: null }]) expect(VehicleModelResponseDto.matches(bad)).toBe(false);
  });

  it('names the fields of the answer and of each model', () => {
    expect(VehicleModelResponseDto.FIELDS).toEqual(['models', 'nextCursor']);
    expect(VehicleModelResponseDto.MODEL_FIELDS).toEqual(['modelId', 'name', 'covered']);
  });
});
