/**
 * @file    text-message.port.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-02
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the port has the two methods the register of the LLD names, and an object without them is not accepted as a port.
 */
import { describe, expect, it } from 'vitest';
import { isTextMessagePort } from './text-message.port.js';
import type { TextMessagePort, TextMessageReceipt, TextMessageRequest } from './text-message.port.js';

describe('TextMessagePort', () => {
  const good: TextMessagePort = {
    async isConfigured(tenantId: string) { return tenantId === 't-1'; },
    async send(request: TextMessageRequest): Promise<TextMessageReceipt> { return { reference: `ref-${request.to.slice(-4)}` }; },
  };

  it('accepts an object with isConfigured and send', async () => {
    expect(isTextMessagePort(good)).toBe(true);
    expect(await good.isConfigured('t-1')).toBe(true);
    expect(await good.send({ tenantId: 't-1', to: '9876543210', text: 'hello' })).toEqual({ reference: 'ref-3210' });
  });

  it('refuses anything that lacks a method, and values that are not objects', () => {
    for (const bad of [null, undefined, 5, 'port', {}, { isConfigured: () => true }, { send: () => 1 }, { isConfigured: 1, send: 2 }]) expect(isTextMessagePort(bad)).toBe(false);
  });

  it('the answer of send is a reference only, with no provider text field', async () => {
    const receipt = await good.send({ tenantId: 't-1', to: '9876543210', text: 'x' });
    expect(Object.keys(receipt)).toEqual(['reference']);
  });
});
