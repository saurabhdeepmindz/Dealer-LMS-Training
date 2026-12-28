/**
 * @file    approved-question-source.port.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-10
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract every source of approved questions must keep: only published questions with an answer video, of the tenant and language asked for.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryApprovedQuestions } from './approved-question-source.fakes.js';
import type { ApprovedQuestionSourcePort } from './approved-question-source.port.js';

const q = (chipId: string, over: object = {}) => ({ chipId, language: 'en' as const, text: `Question ${chipId}`, topic: 'Helmet', published: true, hasVideo: true, ...over });
const build = (): ApprovedQuestionSourcePort => {
  const fake = new InMemoryApprovedQuestions();
  fake.seed('t1', [q('a', { chosenOrder: 2 }), q('b', { chosenOrder: 1 }), q('c', { chosenOrder: 3, hasVideo: false }), q('d', { chosenOrder: 4, published: false }), q('e', { language: 'hi', chosenOrder: 1 })]);
  fake.seed('t2', [q('x', { chosenOrder: 1 })]);
  return fake;
};

describe('the contract of ApprovedQuestionSourcePort', () => {
  it('gives the chosen questions in the tenant order, published and with a video only', async () => {
    const out = await build().firstChosen('t1', 'en', 6);
    expect(out.items.map((i) => i.chipId)).toEqual(['b', 'a']);
    expect(out.total).toBe(2);
    expect(Object.keys(out.items[0]!)).toEqual(['chipId', 'text', 'topic']);
  });

  it('never gives another tenant its questions', async () => {
    const port = build();
    expect((await port.page({ tenantId: 't2', language: 'en', limit: 20 })).items.map((i) => i.chipId)).toEqual(['x']);
    expect((await port.page({ tenantId: 't9', language: 'en', limit: 20 })).items).toEqual([]);
  });
});
