/**
 * @file    vehicle-model-catalogue.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-05
 * @tc      TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: VehicleModelCatalogue lists the tenant's vehicle models (covered ones first, paged and searchable within the stated limits) and resolves the model of a customer: a covered model gives its content, no model or a model that is not covered gives the signal for general tips, and an id that is not in the tenant's list is refused with the standard 422 naming the field.
 */
import { describe, expect, it } from 'vitest';
import { ModelNotCoveredException } from '../errors/model-not-covered.exception.js';
import { InMemoryVehicleModelSource } from '../ports/vehicle-model-source.fakes.js';
import { VehicleModelCatalogue } from './vehicle-model-catalogue.service.js';

const LIMITS = { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 };
const pts = [{ title: 'Helmet', note: 'Strap it every ride.' }, { title: 'Lights', note: 'Check them before dark.' }];
const MODELS = [
  { modelId: 'm3', name: 'Trail 200', covered: false },
  { modelId: 'm2', name: 'City 125', covered: true, pictureId: 'pic-2', points: pts },
  { modelId: 'm1', name: 'City 100', covered: true, pictureId: 'pic-1', points: pts },
  { modelId: 'm4', name: 'Scoot 110', covered: false },
];
const build = (models: readonly unknown[] = MODELS) => {
  const source = new InMemoryVehicleModelSource();
  source.seed('t1', models as never);
  return { source, catalogue: new VehicleModelCatalogue({ source, limits: LIMITS }) };
};
const refused = async (work: Promise<unknown>, field: string) => {
  await expect(work).rejects.toMatchObject({ code: 'VALIDATION_FAILED', status: 422 });
  await work.catch((e) => expect(JSON.stringify(e)).toContain(field));
};

describe('TC-CUS03-005-J01 the tenant has a model for the customer', () => {
  it('J01 the lesson read selects that model and gives its content', async () => {
    const out = await build().catalogue.resolve({ tenantId: 't1', modelId: 'm1' });
    expect(out).toMatchObject({ modelId: 'm1', name: 'City 100', covered: true, pictureId: 'pic-1' });
  });

  it('J01 in phase 1 the tenant has none: no model gives the signal that the customer chooses (reason none)', async () => {
    const c = build().catalogue;
    for (const none of [undefined, null, '']) await expect(c.resolve({ tenantId: 't1', modelId: none as never })).rejects.toMatchObject({ code: 'MODEL_NOT_COVERED', reason: 'none' });
  });
});

describe('TC-CUS03-005-J02 and TC-CUS03-005-J04: the model chooser', () => {
  it('J02 lists the models with the covered ones first, by name, as id, name and covered flag only', async () => {
    const out = await build().catalogue.list({ tenantId: 't1' });
    expect(out.models).toEqual([{ modelId: 'm1', name: 'City 100', covered: true }, { modelId: 'm2', name: 'City 125', covered: true }, { modelId: 'm4', name: 'Scoot 110', covered: false }, { modelId: 'm3', name: 'Trail 200', covered: false }]);
    expect(out.nextCursor).toBeNull();
  });

  it('J04 the picker shows the covered models first so the customer can pick another model', async () => {
    const out = await build().catalogue.list({ tenantId: 't1', limit: 2 });
    expect(out.models.every((m) => m.covered)).toBe(true);
    expect(out.nextCursor).toBe('2');
    const rest = await build().catalogue.list({ tenantId: 't1', limit: 2, cursor: '2' });
    expect(rest.models.map((m) => m.modelId)).toEqual(['m4', 'm3']);
    expect(rest.nextCursor).toBeNull();
  });

  it('J02 search finds models by part of the name, without case, and an empty search gives all', async () => {
    const c = build().catalogue;
    expect((await c.list({ tenantId: 't1', search: 'CITY' })).models.map((m) => m.modelId)).toEqual(['m1', 'm2']);
    expect((await c.list({ tenantId: 't1', search: '' })).models).toHaveLength(4);
    expect((await c.list({ tenantId: 't1', search: 'zzz' })).models).toEqual([]);
  });

  it('J02 a tenant with no models gets an empty list and another tenant sees none of these', async () => {
    const { catalogue } = build();
    expect((await catalogue.list({ tenantId: 't2' })).models).toEqual([]);
  });
});

describe('TC-CUS03-005-J03 a model the tenant does not cover', () => {
  it('J03 gives the signal for general tips (reason not-covered) that never holds a model name', async () => {
    const err = await build().catalogue.resolve({ tenantId: 't1', modelId: 'm3' }).catch((e) => e);
    expect(err).toBeInstanceOf(ModelNotCoveredException);
    expect(err.reason).toBe('not-covered');
    expect(JSON.stringify(err) + err.message).not.toContain('Trail');
  });
});

describe('TC-CUS03-005-J05 general tips can be completed', () => {
  it('J05 openLesson turns the signal into general tips that count towards the stage', async () => {
    const c = build().catalogue;
    expect(await c.openLesson({ tenantId: 't1', modelId: 'm3' })).toEqual({ kind: 'general', reason: 'not-covered', countsForStage: true });
    expect(await c.openLesson({ tenantId: 't1' })).toEqual({ kind: 'general', reason: 'none', countsForStage: true });
    expect(await c.openLesson({ tenantId: 't1', modelId: 'm1' })).toMatchObject({ kind: 'model', countsForStage: true, model: { modelId: 'm1' } });
  });
});

describe('TC-CUS03-005-J06 each model has a picture and points with a note', () => {
  it('J06 a covered model gives its picture and every point with its note', async () => {
    const out = await build().catalogue.resolve({ tenantId: 't1', modelId: 'm2' });
    expect(out.pictureId).toBe('pic-2');
    expect(out.points?.every((p) => p.note.length > 0)).toBe(true);
  });

  it('J06 a model whose point has no note is a bad answer: it is refused, not shown half done', async () => {
    const { source, catalogue } = build();
    source.answerNext({ found: { modelId: 'm2', name: 'City 125', covered: true, pictureId: 'p', points: [{ title: 'Helmet' }] } as never });
    await expect(catalogue.resolve({ tenantId: 't1', modelId: 'm2' })).rejects.toThrow(/contract/);
  });
});

describe('TC-CUS03-005-S01 a model id that is not in the tenant list is refused', () => {
  it('S01 an unknown id, an id of another tenant and a made-up id get the 422 naming modelId, and nothing is chosen', async () => {
    const { source, catalogue } = build();
    source.seed('t2', [{ modelId: 'x9', name: 'Other', covered: true }]);
    await refused(catalogue.resolve({ tenantId: 't1', modelId: 'nope' }), 'modelId');
    await refused(catalogue.resolve({ tenantId: 't1', modelId: 'x9' }), 'modelId');
  });

  it('S01 an oversized (10,000 characters), wrong-type or empty-shaped id is refused at once and never reaches the source', async () => {
    const { source, catalogue } = build();
    source.failNext(new Error('must not be called'));
    for (const bad of ['a'.repeat(10000), 12, {}, ['m1'], 'm1; drop', 'a b']) await refused(catalogue.resolve({ tenantId: 't1', modelId: bad as never }), 'modelId');
    await expect(catalogue.list({ tenantId: 't1' })).rejects.toThrow('must not be called');
  });

  it('S01 a bad answer of the source (a model with an extra field) fails closed', async () => {
    const { source, catalogue } = build();
    source.answerNext({ list: [{ modelId: 'm1', name: 'A', covered: true, owner: 'x' }] as never });
    await expect(catalogue.list({ tenantId: 't1' })).rejects.toThrow(/contract/);
  });

  it('S01 a missing tenant is refused', async () => {
    await expect(build().catalogue.list({ tenantId: ' ' })).rejects.toThrow(/tenant/);
    await expect(build().catalogue.resolve({ tenantId: '', modelId: 'm1' })).rejects.toThrow(/tenant/);
  });
});

describe('the paging limits (feed TC-CUS03-005-S03 over HTTP)', () => {
  it('a page size of 0, above the limit, a fraction or text, a long search and a bad cursor are refused naming the field', async () => {
    const c = build().catalogue;
    for (const limit of [0, 101, 1.5, -1, '5']) await refused(c.list({ tenantId: 't1', limit: limit as never }), 'limit');
    await refused(c.list({ tenantId: 't1', search: 'a'.repeat(51) }), 'search');
    for (const cursor of ['-1', 'abc', '1e3', '9'.repeat(12)]) await refused(c.list({ tenantId: 't1', cursor }), 'cursor');
    expect((await c.list({ tenantId: 't1', limit: 100, search: 'a'.repeat(50) })).models).toEqual([]);
    expect((await c.list({ tenantId: 't1', limit: 1 })).models).toHaveLength(1);
  });
});
