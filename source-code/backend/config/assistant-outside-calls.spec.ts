/**
 * @file    assistant-outside-calls.spec.ts
 * @module  Assistant
 * @story   US-CUS04-015
 * @subtask ST-CUS04-015-BE-06
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the time limits, tries and key names of the chat and speech calls: standard values, set values, and a stop on a bad value.
 */
import { describe, expect, it } from 'vitest';
import { AssistantOutsideCalls } from './assistant-outside-calls.js';

describe('AssistantOutsideCalls', () => {
  it('TC-CUS04-015-S02: has a time limit and a number of tries for each call, by name and never by address', () => {
    expect(AssistantOutsideCalls.chatRule({})).toEqual({ target: 'assistant-chat', timeoutMs: 15000, attempts: 2 });
    expect(AssistantOutsideCalls.speechRule({})).toEqual({ target: 'assistant-speech', timeoutMs: 8000, attempts: 2 });
    expect(AssistantOutsideCalls.chatRule({ ASSISTANT_CHAT_TIMEOUT_MS: '5000', ASSISTANT_CHAT_ATTEMPTS: '3' })).toMatchObject({ timeoutMs: 5000, attempts: 3 });
  });

  it('stops the start-up on a bad value', () => {
    for (const bad of ['0', '-1', 'x', '2.5', '999999']) {
      expect(() => AssistantOutsideCalls.speechRule({ ASSISTANT_SPEECH_TIMEOUT_MS: bad })).toThrow('ASSISTANT_SPEECH_TIMEOUT_MS');
    }
  });

  it('TC-CUS04-015-S04: names the keys, holding no key value', () => {
    expect(AssistantOutsideCalls.keyNames()).toEqual({ chat: 'assistant-chat-key', speech: 'assistant-speech-key' });
  });
});
