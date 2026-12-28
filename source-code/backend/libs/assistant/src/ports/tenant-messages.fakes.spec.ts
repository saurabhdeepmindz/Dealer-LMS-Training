/**
 * @file    tenant-messages.fakes.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-07
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stand-in holds what it is given, keeps it safe from the caller and can be told to fail.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryTenantMessages } from './tenant-messages.fakes.js';

describe('InMemoryTenantMessages', () => {
  it('gives a copy, so that a caller cannot change what is held', async () => {
    const fake = new InMemoryTenantMessages();
    fake.seed('t1', { contact: { label: 'Dealer' } });
    const first = (await fake.read('t1')) as { contact: { label: string } };
    first.contact.label = 'changed';
    await expect(fake.read('t1')).resolves.toEqual({ contact: { label: 'Dealer' } });
  });

  it('fails once when told to', async () => {
    const fake = new InMemoryTenantMessages();
    fake.seed('t1', {});
    fake.failNext(new Error('down'));
    await expect(fake.read('t1')).rejects.toThrow('down');
    await expect(fake.read('t1')).resolves.toEqual({});
  });
});
