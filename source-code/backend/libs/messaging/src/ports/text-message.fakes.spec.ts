/**
 * @file    text-message.fakes.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-03
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in answers as the port says and can be told what to return (seed, failNext).
 */
import { describe, expect, it } from 'vitest';
import { ConnectorNotConfiguredException } from '../errors/connector-not-configured.exception.js';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import { InMemoryTextMessage } from './text-message.fakes.js';
import { isTextMessagePort } from './text-message.port.js';

const msg = { tenantId: 't-1', to: '9876543210', text: 'Your code is 482915' };

describe('InMemoryTextMessage', () => {
  it('is a port: both methods of the contract', () => {
    expect(isTextMessagePort(new InMemoryTextMessage())).toBe(true);
  });

  it('a tenant is not configured until a test seeds it, and seeding applies to that tenant only', async () => {
    const m = new InMemoryTextMessage();
    expect(await m.isConfigured('t-1')).toBe(false);
    m.seed({ tenantId: 't-1', configured: true });
    expect([await m.isConfigured('t-1'), await m.isConfigured('t-2')]).toEqual([true, false]);
    m.seed({ tenantId: 't-1', configured: false });
    expect(await m.isConfigured('t-1')).toBe(false);
  });

  it('send keeps the message in memory and answers a reference only', async () => {
    const m = new InMemoryTextMessage();
    m.seed({ tenantId: 't-1', configured: true });
    const receipt = await m.send(msg);
    expect(Object.keys(receipt)).toEqual(['reference']);
    expect(m.sent).toEqual([msg]);
    expect((await m.send(msg)).reference).not.toBe(receipt.reference);
  });

  it('send for a tenant that is not configured fails with ConnectorNotConfiguredException and keeps nothing', async () => {
    const m = new InMemoryTextMessage();
    await expect(m.send(msg)).rejects.toBeInstanceOf(ConnectorNotConfiguredException);
    expect(m.sent).toHaveLength(0);
  });

  it('failNext makes the next send fail once with ProviderFailedException and no provider text; count makes several fail', async () => {
    const m = new InMemoryTextMessage();
    m.seed({ tenantId: 't-1', configured: true });
    m.failNext();
    const e = await m.send(msg).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ProviderFailedException);
    expect(JSON.stringify((e as ProviderFailedException).toBody('r-1'))).not.toMatch(/stand-in|provider failure/);
    expect((await m.send(msg)).reference).toBeTruthy();
    m.failNext(2);
    await expect(m.send(msg)).rejects.toBeInstanceOf(ProviderFailedException);
    await expect(m.send(msg)).rejects.toBeInstanceOf(ProviderFailedException);
    await expect(m.send(msg)).resolves.toBeTruthy();
    expect(m.sent).toHaveLength(2);
  });

  it('refuses an input the real connector would refuse: a short number, a letter number, an empty text, no tenant', async () => {
    const m = new InMemoryTextMessage();
    m.seed({ tenantId: 't-1', configured: true });
    for (const bad of [{ ...msg, to: '98765' }, { ...msg, to: 'abcdefghij' }, { ...msg, text: ' ' }, { ...msg, tenantId: '' }, undefined]) await expect(m.send(bad as never)).rejects.toThrow(/needed/);
    expect(() => m.seed({ tenantId: '', configured: true })).toThrow();
    expect(() => m.failNext(0)).toThrow();
  });
});
