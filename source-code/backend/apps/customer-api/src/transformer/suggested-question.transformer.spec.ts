/**
 * @file    suggested-question.transformer.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-BE-04
 * @tc      supporting (US-CUS04-002)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: only the fields of the design leave the server.
 */
import { describe, expect, it } from 'vitest';
import { SuggestedQuestionTransformer } from './suggested-question.transformer.js';

const page = { items: [{ chipId: 'a', text: 'q', topic: 't', videoId: 'secret' }], nextCursor: '1', total: 2, topics: ['t'], tenantId: 't1' } as never;

describe('SuggestedQuestionTransformer.toResponse', () => {
  it('gives the questions and the meta, and drops the rest', () => {
    const out = new SuggestedQuestionTransformer().toResponse(page);
    expect(out).toEqual({ data: [{ chipId: 'a', text: 'q', topic: 't' }], meta: { nextCursor: '1', total: 2, topics: ['t'] } });
  });

  it('refuses an input that is not as the design says', () => {
    expect(() => new SuggestedQuestionTransformer().toResponse({ ...(page as object), total: 'two' } as never)).toThrow();
  });
});
