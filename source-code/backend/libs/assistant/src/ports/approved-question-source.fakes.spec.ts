/**
 * @file    approved-question-source.fakes.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-11
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stand-in for the approved questions pages, searches, filters by topic and leaves out the ids it is told to.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryApprovedQuestions } from './approved-question-source.fakes.js';

const q = (chipId: string, topic: string, text: string) => ({ chipId, language: 'en' as const, text, topic, published: true, hasVideo: true });
const build = () => {
  const fake = new InMemoryApprovedQuestions();
  fake.seed('t1', [q('a', 'Helmet', 'Which helmet'), q('b', 'Brakes', 'When to brake'), q('c', 'Helmet', 'Strap the HELMET'), q('d', 'Night', 'Ride at night')]);
  return fake;
};
const base = { tenantId: 't1', language: 'en' as const, limit: 2 };

describe('InMemoryApprovedQuestions.page', () => {
  it('pages with a cursor and ends with none', async () => {
    const one = await build().page(base);
    expect([one.items.map((i) => i.chipId), one.nextCursor, one.total]).toEqual([['a', 'b'], '2', 4]);
    const two = await build().page({ ...base, cursor: '2' });
    expect([two.items.map((i) => i.chipId), two.nextCursor]).toEqual([['c', 'd'], null]);
  });

  it('searches without case, filters by topic and leaves out excluded ids', async () => {
    const found = await build().page({ ...base, search: 'helmet', excludeChipIds: ['a'] });
    expect([found.items.map((i) => i.chipId), found.total]).toEqual([['c'], 1]);
    expect((await build().page({ ...base, topic: 'Night' })).items.map((i) => i.chipId)).toEqual(['d']);
  });

  it('names every topic of the tenant, whatever the filter', async () => {
    expect((await build().page({ ...base, topic: 'Night' })).topics).toEqual(['Brakes', 'Helmet', 'Night']);
  });

  it('fails once when told to', async () => {
    const fake = build();
    fake.failNext(new Error('down'));
    await expect(fake.page(base)).rejects.toThrow('down');
    await expect(fake.firstChosen('t1', 'en', 6)).resolves.toMatchObject({ total: 4 });
  });
});
