/**
 * @file    vehicle-model.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-04
 * @tc      TC-CUS03-005-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the vehicle model answer carries the models (id, name, covered flag) and the next cursor and nothing else, so no customer, tenant or personal field leaves even if the input held one; the log line holds a count and model ids only; a page that is not shaped as the contract says is refused.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { VehicleModelTransformer } from './vehicle-model.transformer.js';

const page = { models: [{ modelId: 'm1', name: 'City 100', covered: true }, { modelId: 'm2', name: 'Trail 200', covered: false }], nextCursor: '2' };

describe('TC-CUS03-005-S02 only the model is returned or logged', () => {
  it('S02 answers {data} with exactly the models and the next cursor', () => {
    const out = new VehicleModelTransformer().toResponse(page);
    expect(out).toEqual({ data: page });
    expect(Object.keys(out.data).sort()).toEqual(['models', 'nextCursor']);
  });

  it('S02 leaves out every field of the input that is not in the contract, at the top and inside each model', () => {
    const dirty = { ...page, customerId: 'c1', tenantId: 't1', models: page.models.map((m) => ({ ...m, mobileNumber: '9000000000', ownerName: 'A B', pictureId: 'p' })) };
    const text = JSON.stringify(new VehicleModelTransformer().toResponse(dirty as never));
    for (const word of ['customerId', 'tenantId', 'mobileNumber', 'ownerName', '9000000000', 'pictureId']) expect(text).not.toContain(word);
  });

  it('S02 gives an empty list with no cursor', () => {
    expect(new VehicleModelTransformer().toResponse({ models: [], nextCursor: null })).toEqual({ data: { models: [], nextCursor: null } });
  });

  it('S02 refuses a page that is not shaped as the contract says (a model without a covered flag, a list that is not a list)', () => {
    const t = new VehicleModelTransformer();
    expect(() => t.toResponse({ models: [{ modelId: 'm1', name: 'A' }], nextCursor: null } as never)).toThrow(/contract|invalid/);
    expect(() => t.toResponse({ models: 'x', nextCursor: null } as never)).toThrow();
    expect(() => t.toResponse(null as never)).toThrow();
  });

  it('S02 the log line holds the event, the count and the model ids only: no name, no cursor, no personal field', () => {
    const line = new VehicleModelTransformer(undefined, new LogMasker()).toLog(page, { mobileNumber: '9000000000', authorization: 'Bearer abc.def' } as never);
    expect(line).toEqual({ event: 'vehicle_models_listed', count: 2, modelIds: ['m1', 'm2'] });
    expect(JSON.stringify(line)).not.toMatch(/City|Trail|9000000000|Bearer/);
  });

  it('S02 a model id that looks like a secret pair is masked in the log line', () => {
    const line = new VehicleModelTransformer(undefined, new LogMasker()).toLog({ models: [{ modelId: 'password=abc123', name: 'A', covered: true }], nextCursor: null });
    expect(JSON.stringify(line)).not.toContain('abc123');
  });
});
