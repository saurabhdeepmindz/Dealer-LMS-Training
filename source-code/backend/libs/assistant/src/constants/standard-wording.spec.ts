/**
 * @file    standard-wording.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-05
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the platform wording exists in both languages for every case, with the four waiting times.
 */
import { describe, expect, it } from 'vitest';
import { MESSAGE_KEYS, StandardWording } from './standard-wording.js';

describe('StandardWording', () => {
  it('has a wording in English and Hindi for every case', () => {
    for (const key of MESSAGE_KEYS) {
      expect(StandardWording.MESSAGES[key].en.trim()).not.toBe('');
      expect(StandardWording.MESSAGES[key].hi).toMatch(/[ऀ-ॿ]/);
    }
  });

  it('waits about 3, 8, 15 and 30 seconds, and says "Let me think about that." first', () => {
    expect(StandardWording.WAIT_SECONDS).toEqual({ think: 3, still: 8, slow: 15, apologise: 30 });
    expect(StandardWording.MESSAGES.think.en).toBe('Let me think about that.');
  });
});
