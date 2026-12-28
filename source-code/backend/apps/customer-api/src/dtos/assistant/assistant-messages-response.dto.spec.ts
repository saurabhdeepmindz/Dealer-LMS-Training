/**
 * @file    assistant-messages-response.dto.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-02
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: only the fields of API-AST-06, each of the right type, may leave.
 */
import { describe, expect, it } from 'vitest';
import { AssistantMessagesResponseDto } from './assistant-messages-response.dto.js';

const good = { messages: [{ key: 'think', en: 'a', hi: 'b' }], waitSeconds: { think: 3, still: 8, slow: 15, apologise: 30 }, offerWrittenAnswer: true, contact: { label: null, address: null } };

describe('AssistantMessagesResponseDto', () => {
  it('accepts the shape of the design, with a language left out', () => {
    expect(AssistantMessagesResponseDto.matches(good)).toBe(true);
    expect(AssistantMessagesResponseDto.matches({ ...good, messages: [{ key: 'think', en: 'a' }] })).toBe(true);
  });

  it('refuses an unknown field, a missing one, an empty wording and a wrong type', () => {
    for (const bad of [{ ...good, secret: 1 }, { ...good, contact: undefined }, { ...good, messages: [{ key: 'think', en: '' }] }, { ...good, messages: [{ key: 'think', en: 'a', fr: 'x' }] }, { ...good, offerWrittenAnswer: 'yes' }]) {
      expect(AssistantMessagesResponseDto.matches(bad)).toBe(false);
    }
  });
});
