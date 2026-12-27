/**
 * @file    certificate-state.port.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the certificate state door: isEarned must answer a plain yes or no; anything else from the owner epic is refused at the door.
 */
import { describe, expect, it } from 'vitest';
import { isEarnedAnswer } from './certificate-state.port.js';

describe('isEarnedAnswer (the answer of isEarned)', () => {
  it('accepts true and false only', () => {
    expect(isEarnedAnswer(true)).toBe(true);
    expect(isEarnedAnswer(false)).toBe(true);
  });
  it('refuses a missing answer, a text, a number and an object, so a doubtful answer is never shown as earned', () => {
    for (const bad of [undefined, null, 'true', 1, 0, {}, { earned: true }]) expect(isEarnedAnswer(bad)).toBe(false);
  });
});
