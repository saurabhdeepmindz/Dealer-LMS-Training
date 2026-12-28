/**
 * @file    tenant-messages.port.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-06
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract every source of tenant messages must keep.
 */
import { describe, expect, it } from 'vitest';
import { MessageSetMissingException } from '../errors/message-set-missing.exception.js';
import { InMemoryTenantMessages } from './tenant-messages.fakes.js';
import type { TenantMessagesPort } from './tenant-messages.port.js';

const build = (): TenantMessagesPort => {
  const fake = new InMemoryTenantMessages();
  fake.seed('t1', { messages: { think: { en: 'One moment.' } } });
  fake.seed('t2', { offerWrittenAnswer: false });
  return fake;
};

describe('the contract of TenantMessagesPort', () => {
  it('gives the message set of the tenant asked for only', async () => {
    await expect(build().read('t1')).resolves.toEqual({ messages: { think: { en: 'One moment.' } } });
    await expect(build().read('t2')).resolves.toEqual({ offerWrittenAnswer: false });
  });

  it('refuses with MessageSetMissingException for a tenant with none', async () => {
    await expect(build().read('t3')).rejects.toBeInstanceOf(MessageSetMissingException);
  });
});
