/**
 * @file    assistant-window.transformer.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-04
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: only the fields of the design leave the server: the limits used inside (rude, outside, waiting) and anything private are left out.
 */
import { describe, expect, it } from 'vitest';
import { AssistantWindowTransformer } from './assistant-window.transformer.js';

const window = {
  assistant: { name: 'Mitra', pictureAddress: null, label: 'AI assistant', isDefaultCharacter: true, voiceKey: 'secret' },
  welcome: { text: 'Hello', language: 'en' },
  suggested: [{ chipId: 'a', text: 'Which helmet?', topic: 'Helmet' }],
  suggestedButtons: 6,
  moreCount: 2,
  limits: { maxChars: 300, rudeLimit: 3, outsideLimit: 2, maxSpeechSeconds: 30, voiceMinutes: 10, fallbackOn: false, waitSeconds: 10 },
  tenantId: 't1',
} as never;

describe('AssistantWindowTransformer.toResponse', () => {
  it('keeps the fields of the design and drops the rest', () => {
    const out = new AssistantWindowTransformer().toResponse(window);
    expect(out.data.limits).toEqual({ maxChars: 300, maxSpeechSeconds: 30, voiceMinutes: 10, fallbackOn: false });
    expect(out.data.suggested).toEqual([{ chipId: 'a', text: 'Which helmet?' }]);
    expect(JSON.stringify(out)).not.toMatch(/secret|t1|rudeLimit|topic/);
  });

  it('refuses an input that is not as the design says', () => {
    expect(() => new AssistantWindowTransformer().toResponse({ ...(window as object), moreCount: 'two' } as never)).toThrow();
  });
});
