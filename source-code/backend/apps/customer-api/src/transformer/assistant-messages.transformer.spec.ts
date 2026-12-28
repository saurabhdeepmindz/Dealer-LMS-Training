/**
 * @file    assistant-messages.transformer.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-03
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer holds the fields of the contract only.
 */
import { describe, expect, it } from 'vitest';
import { AssistantMessagesTransformer } from './assistant-messages.transformer.js';

const input = { messages: [{ key: 'think' as const, en: 'a', hi: 'b', secret: 's' }], waitSeconds: { think: 3, still: 8, slow: 15, apologise: 30 }, offerWrittenAnswer: true, contact: { label: 'D', address: null, mobileNumber: '9' }, internal: 'x' };

describe('AssistantMessagesTransformer.toResponse', () => {
  it('leaves out every field that is not in the contract', () => {
    const out = new AssistantMessagesTransformer().toResponse(input);
    expect(out).toEqual({ data: { messages: [{ key: 'think', en: 'a', hi: 'b' }], waitSeconds: input.waitSeconds, offerWrittenAnswer: true, contact: { label: 'D', address: null } } });
  });

  it('refuses to answer when the input is not as the design says', () => {
    expect(() => new AssistantMessagesTransformer().toResponse({ ...input, messages: [{ key: 'think' as const, en: '' }] })).toThrow(/design/);
  });
});
