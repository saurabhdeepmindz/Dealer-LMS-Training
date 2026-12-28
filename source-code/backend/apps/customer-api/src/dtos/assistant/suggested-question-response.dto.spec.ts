/**
 * @file    suggested-question-response.dto.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-BE-03
 * @tc      supporting (US-CUS04-002)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of API-AST-02 holds the questions, and the next cursor, total and topics, and nothing else.
 */
import { describe, expect, it } from 'vitest';
import { SuggestedQuestionResponseDto } from './suggested-question-response.dto.js';

const good = { data: [{ chipId: 'a', text: 'q', topic: 't' }], meta: { nextCursor: null, total: 1, topics: ['t'] } };

describe('SuggestedQuestionResponseDto.matches', () => {
  it('accepts the answer of the design, and an empty list', () => {
    expect(SuggestedQuestionResponseDto.matches(good)).toBe(true);
    expect(SuggestedQuestionResponseDto.matches({ data: [], meta: { nextCursor: '20', total: 0, topics: [] } })).toBe(true);
  });

  it('refuses an extra, missing or wrong field', () => {
    for (const bad of [{ ...good, tenantId: 't1' }, { data: good.data }, { ...good, data: [{ chipId: 'a', text: 'q' }] }, { ...good, data: [{ ...good.data[0], videoId: 'v' }] }, { ...good, meta: { ...good.meta, total: 'one' } }, { ...good, meta: { ...good.meta, nextCursor: 5 } }, null]) {
      expect(SuggestedQuestionResponseDto.matches(bad)).toBe(false);
    }
  });
});
