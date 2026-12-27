/**
 * @file    vehicle-model-source.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: InMemoryVehicleModelSource stands in for the owner epic's vehicle models: it answers as VehicleModelSourcePort says from what a test seeds, keeps tenants apart, can be told to fail or give a chosen answer once, and refuses to be seeded with a model the contract would not accept.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryVehicleModelSource } from './vehicle-model-source.fakes.js';
import { isVehicleModelContent } from './vehicle-model-source.port.js';

const m1 = { modelId: 'm1', name: 'City 100', covered: true, pictureId: 'p1', points: [{ title: 'Helmet', note: 'Strap it.' }] };
const m2 = { modelId: 'm2', name: 'Trail 200', covered: false };

describe('InMemoryVehicleModelSource', () => {
  it('lists the models seeded for the tenant, all in the shape of the contract', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1, m2]);
    const list = await s.listPublished({ tenantId: 't1' });
    expect(list).toHaveLength(2);
    expect(list.every(isVehicleModelContent)).toBe(true);
  });

  it('gives an empty list for a tenant nothing was seeded for and never shows another tenant models', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1]);
    expect(await s.listPublished({ tenantId: 't2' })).toEqual([]);
    expect(await s.find({ tenantId: 't2', modelId: 'm1' })).toBeUndefined();
  });

  it('finds a model by id and answers undefined for an unknown one', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1]);
    expect(await s.find({ tenantId: 't1', modelId: 'm1' })).toEqual(m1);
    expect(await s.find({ tenantId: 't1', modelId: 'nope' })).toBeUndefined();
  });

  it('gives copies: changing an answer does not change what is held', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1]);
    const list = await s.listPublished({ tenantId: 't1' });
    (list[0] as { name: string }).name = 'changed';
    expect((await s.find({ tenantId: 't1', modelId: 'm1' }))?.name).toBe('City 100');
  });

  it('fails once when told to and works again after', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1]);
    s.failNext(new Error('content store down'));
    await expect(s.listPublished({ tenantId: 't1' })).rejects.toThrow('content store down');
    expect(await s.listPublished({ tenantId: 't1' })).toHaveLength(1);
    s.failNext(new Error('again'));
    await expect(s.find({ tenantId: 't1', modelId: 'm1' })).rejects.toThrow('again');
  });

  it('gives a chosen answer once, even a bad one, so a caller can show it refuses', async () => {
    const s = new InMemoryVehicleModelSource();
    s.seed('t1', [m1]);
    s.answerNext({ list: [{ modelId: 'x' }] as never });
    expect(await s.listPublished({ tenantId: 't1' })).toEqual([{ modelId: 'x' }]);
    s.answerNext({ found: null as never });
    expect(await s.find({ tenantId: 't1', modelId: 'm1' })).toBeNull();
    expect(await s.listPublished({ tenantId: 't1' })).toHaveLength(1);
  });

  it('refuses to seed a model that is not as the contract says, and a repeated id', () => {
    const s = new InMemoryVehicleModelSource();
    expect(() => s.seed('t1', [{ modelId: 'm1', name: 'A' } as never])).toThrow(/contract/);
    expect(() => s.seed('t1', [m1, { ...m1 }])).toThrow(/twice/);
    expect(() => s.seed(' ', [m1])).toThrow(/tenant/);
  });
});
