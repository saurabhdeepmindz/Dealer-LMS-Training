/**
 * @file    suggested-question.service.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-BE-05
 * @tc      TC-CUS04-002-J01, J02, S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: more questions come a few at a time with search and topics, at most three matching and two related, from the tenant in context only.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { InMemoryApprovedQuestions } from '../ports/approved-question-source.fakes.js';
import { InMemoryAssistantSettings } from '../ports/assistant-settings.fakes.js';
import { AssistantWindowService } from './assistant-window.service.js';
import { SuggestedQuestionService } from './suggested-question.service.js';

const q = (chipId: string, n: number, topic: string) => ({ chipId, language: 'en' as const, text: `Question ${chipId} about ${topic}`, topic, published: true, hasVideo: true, ...(n < 8 ? { chosenOrder: n } : {}) });

const world = () => {
  const tenant = new TenantContext();
  const settings = new InMemoryAssistantSettings();
  const questions = new InMemoryApprovedQuestions();
  settings.seed('t1', {});
  settings.seed('t2', {});
  questions.seed('t1', Array.from({ length: 400 }, (_, i) => q(`a${i}`, i, i % 2 === 0 ? 'Helmet' : 'Brakes')));
  questions.seed('t2', [q('other', 20, 'Helmet')]);
  const window = new AssistantWindowService({ tenant, settings, questions, events: { emit: () => undefined } });
  const service = new SuggestedQuestionService({ tenant, questions, window });
  const run = <T>(work: () => T, tenantId = 't1') => tenant.run({ tenantId }, work);
  return { service, run };
};

describe('TC-CUS04-002-J01 more questions', () => {
  it('gives 20 at a time of the other questions, with the total, the topics and a cursor', async () => {
    const w = world();
    const page = await w.run(() => w.service.page({ customerId: 'c1' }));
    expect(page.items).toHaveLength(20);
    expect(page.items[0]!.chipId).toBe('a6');
    expect([page.total, page.topics, page.nextCursor]).toEqual([394, ['Brakes', 'Helmet'], '20']);
  });

  it('never gives more than 100', async () => {
    const w = world();
    expect((await w.run(() => w.service.page({ customerId: 'c1', limit: 100000 }))).items).toHaveLength(100);
  });

  it('gives an empty list, not an error, when nothing matches', async () => {
    const w = world();
    await expect(w.run(() => w.service.page({ customerId: 'c1', search: 'zzz' }))).resolves.toMatchObject({ items: [], total: 0, nextCursor: null });
  });
});

describe('TC-CUS04-002-J02 matching and related', () => {
  it('gives at most three matching for the words typed', async () => {
    const w = world();
    const found = await w.run(() => w.service.page({ customerId: 'c1', search: 'about brakes', limit: 3 }));
    expect(found.items.map((i) => i.topic)).toEqual(['Brakes', 'Brakes', 'Brakes']);
  });

  it('gives two related of the same topic, never the one just answered', async () => {
    const w = world();
    const related = await w.run(() => w.service.relatedFor({ topic: 'Helmet', answeredChipId: 'a0', language: 'en' }));
    expect(related.map((r) => r.chipId)).toEqual(['a2', 'a4']);
  });
});

describe('TC-CUS04-002-S01 another tenant', () => {
  it('reads inside the tenant in context only', async () => {
    const w = world();
    const page = await w.run(() => w.service.page({ customerId: 'c1' }), 't2');
    expect(page.items.map((i) => i.chipId)).toEqual(['other']);
    expect((await w.run(() => w.service.page({ customerId: 'c1', search: 'other' }))).items).toEqual([]);
  });

  it('refuses with no tenant in context', async () => {
    await expect(world().service.page({ customerId: 'c1' })).rejects.toThrow();
  });
});
