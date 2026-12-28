/**
 * @file    published-question.adapter.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: PublishedQuestionAdapter binds the question door to the question bank's reader. It passes the tenant on, asks nothing for an empty list, fails closed on a row of the wrong shape, and never lets a right option out through a question that is shown.
 */
import { describe, expect, it, vi } from 'vitest';
import { InMemoryQuestionReader } from '../ports/assessment-ports.fakes.js';
import { isQuestionReaderPort } from '../ports/question-reader.port.js';
import { PublishedQuestionAdapter } from './published-question.adapter.js';
import type { PublishedQuestionSource } from './published-question.adapter.js';

const seeded = (id: string, over: Record<string, unknown> = {}) => ({ questionId: id, version: 1, lessonId: 'l-1', vehicleType: 'generic', language: 'en', text: `Text ${id}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 3 as const, ...over });

const bank = () => {
  const r = new InMemoryQuestionReader();
  r.seed('t1', [seeded('a'), seeded('b')]);
  return r;
};

describe('PublishedQuestionAdapter', () => {
  it('is a question door', () => {
    expect(isQuestionReaderPort(new PublishedQuestionAdapter(bank()))).toBe(true);
  });

  it('counts and draws through the source for the tenant', async () => {
    const a = new PublishedQuestionAdapter(bank());
    expect(await a.count('t1', ['generic'])).toBe(2);
    expect((await a.drawable('t1', ['generic'], 'en')).map((d) => d.questionId)).toEqual(['a', 'b']);
    expect(await a.count('t2', ['generic'])).toBe(0);
  });

  it('gives the key for the versions asked', async () => {
    const a = new PublishedQuestionAdapter(bank());
    expect(await a.keysFor('t1', [{ questionId: 'a', version: 1 }])).toEqual([{ questionId: 'a', version: 1, rightOption: 3 }]);
  });

  it('asks the source nothing for an empty list', async () => {
    const source = bank();
    const spy = vi.spyOn(source, 'keysFor');
    const a = new PublishedQuestionAdapter(source);
    expect(await a.keysFor('t1', [])).toEqual([]);
    expect(await a.byVersions('t1', [], 'en')).toEqual([]);
    expect(spy).not.toHaveBeenCalled();
  });

  it('refuses a missing tenant before it asks the source', async () => {
    const source = bank();
    const spy = vi.spyOn(source, 'count');
    const a = new PublishedQuestionAdapter(source);
    await expect(a.count('', ['generic'])).rejects.toThrow('a tenant is needed');
    expect(spy).not.toHaveBeenCalled();
  });

  it('strips a right option that a careless source puts on a question to show', async () => {
    const leaky: PublishedQuestionSource = {
      count: async () => 1,
      drawable: async () => [],
      byVersions: async () => [{ questionId: 'a', version: 1, lessonId: 'l-1', text: 'T', options: ['a', 'b', 'c'], pictureId: null, rightOption: 2 }],
      keysFor: async () => [],
    };
    const [view] = await new PublishedQuestionAdapter(leaky).byVersions('t1', [{ questionId: 'a', version: 1 }], 'en');
    expect(view).toBeDefined();
    expect('rightOption' in (view as object)).toBe(false);
  });

  it('fails closed on a row of the wrong shape and on a bad count', async () => {
    const odd: PublishedQuestionSource = {
      count: async () => -1,
      drawable: async () => [{ questionId: 'a' }],
      byVersions: async () => [{ questionId: 'a', version: 1 }],
      keysFor: async () => [{ questionId: 'a', version: 1, rightOption: 7 }],
    };
    const a = new PublishedQuestionAdapter(odd);
    await expect(a.count('t1', ['generic'])).rejects.toThrow('not valid');
    await expect(a.drawable('t1', ['generic'], 'en')).rejects.toThrow('not valid');
    await expect(a.byVersions('t1', [{ questionId: 'a', version: 1 }], 'en')).rejects.toThrow('not valid');
    await expect(a.keysFor('t1', [{ questionId: 'a', version: 1 }])).rejects.toThrow('not valid');
  });

  it('passes a failure of the source on as it is', async () => {
    const source = bank();
    source.failNext(new Error('bank down'));
    await expect(new PublishedQuestionAdapter(source).count('t1', ['generic'])).rejects.toThrow('bank down');
  });
});
