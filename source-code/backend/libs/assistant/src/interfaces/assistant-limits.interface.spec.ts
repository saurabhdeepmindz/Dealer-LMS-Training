/**
 * @file    assistant-limits.interface.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-07
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the limits of a tenant have safe defaults: 300 characters, 3 rude messages, 2 outside questions and the speaking and waiting times; the defaults cannot be changed at run time.
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_ASSISTANT_LIMITS } from './assistant-limits.interface.js';

describe('AssistantLimits', () => {
  it('has the defaults of the design for typing and refusals', () => {
    expect(DEFAULT_ASSISTANT_LIMITS).toMatchObject({ maxChars: 300, rudeLimit: 3, outsideLimit: 2, maxSpeechSeconds: 30 });
  });

  it('keeps the fallback off unless a tenant turns it on', () => {
    expect(DEFAULT_ASSISTANT_LIMITS.fallbackOn).toBe(false);
  });

  it('cannot be changed by a caller', () => {
    expect(Object.isFrozen(DEFAULT_ASSISTANT_LIMITS)).toBe(true);
  });
});
