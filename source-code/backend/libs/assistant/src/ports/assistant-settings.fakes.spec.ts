/**
 * @file    assistant-settings.fakes.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-09
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stand-in for the tenant settings gives what a test seeded, as a copy, and can be told to fail once.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryAssistantSettings } from './assistant-settings.fakes.js';

describe('InMemoryAssistantSettings', () => {
  it('gives a copy, so changing an answer changes nothing held', async () => {
    const fake = new InMemoryAssistantSettings();
    const seeded = { name: 'Asha', limits: { maxChars: 100 } };
    fake.seed('t1', seeded);
    const first = await fake.read('t1');
    (first as { name?: string }).name = 'changed';
    seeded.limits.maxChars = 1;
    await expect(fake.read('t1')).resolves.toEqual({ name: 'Asha', limits: { maxChars: 100 } });
  });

  it('fails once when told to', async () => {
    const fake = new InMemoryAssistantSettings();
    fake.seed('t1', {});
    fake.failNext(new Error('down'));
    await expect(fake.read('t1')).rejects.toThrow('down');
    await expect(fake.read('t1')).resolves.toEqual({});
  });
});
