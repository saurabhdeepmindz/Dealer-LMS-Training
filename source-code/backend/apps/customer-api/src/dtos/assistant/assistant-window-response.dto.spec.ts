/**
 * @file    assistant-window-response.dto.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-03
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of API-AST-01 holds exactly the fields of the design: an extra, missing or wrong field is refused.
 */
import { describe, expect, it } from 'vitest';
import { AssistantWindowResponseDto } from './assistant-window-response.dto.js';

const good = {
  assistant: { name: 'Mitra', pictureAddress: null, label: 'AI assistant', isDefaultCharacter: true },
  welcome: { text: 'Hello', language: 'en' },
  suggested: [{ chipId: 'a', text: 'Which helmet?' }],
  suggestedButtons: 6,
  moreCount: 0,
  limits: { maxChars: 300, maxSpeechSeconds: 30, voiceMinutes: 10, fallbackOn: false },
};

describe('AssistantWindowResponseDto.matches', () => {
  it('accepts the answer of the design', () => {
    expect(AssistantWindowResponseDto.matches(good)).toBe(true);
    expect(AssistantWindowResponseDto.matches({ ...good, suggested: [] })).toBe(true);
  });

  it('refuses an extra field at any level', () => {
    expect(AssistantWindowResponseDto.matches({ ...good, tenantId: 't1' })).toBe(false);
    expect(AssistantWindowResponseDto.matches({ ...good, limits: { ...good.limits, rudeLimit: 3 } })).toBe(false);
    expect(AssistantWindowResponseDto.matches({ ...good, suggested: [{ chipId: 'a', text: 'q', topic: 't' }] })).toBe(false);
  });

  it('refuses a missing field and a wrong type', () => {
    const { moreCount: _gone, ...less } = good;
    expect(AssistantWindowResponseDto.matches(less)).toBe(false);
    expect(AssistantWindowResponseDto.matches({ ...good, moreCount: -1 })).toBe(false);
    expect(AssistantWindowResponseDto.matches({ ...good, welcome: { text: 'x', language: 'fr' } })).toBe(false);
    expect(AssistantWindowResponseDto.matches(null)).toBe(false);
  });
});
