/**
 * @file    outbox-dispatcher.service.spec.ts
 * @module  Messaging
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-05
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an outbox entry is handed to the one handler registered for its effect (clear a cache, revoke a session, send mail);
 * an effect with no handler is a failure, never silently dropped.
 */
import { describe, expect, it } from 'vitest';
import { OutboxDispatcher } from './outbox-dispatcher.service.js';

describe('OutboxDispatcher', () => {
  it('calls the handler of the effect with the payload', async () => {
    const dispatcher = new OutboxDispatcher();
    const seen: unknown[] = [];
    dispatcher.register('cache.clear', async (payload) => { seen.push(payload); });
    await dispatcher.dispatch({ effect: 'cache.clear', payload: { key: 'k-1' } });
    expect(seen).toEqual([{ key: 'k-1' }]);
  });

  it('only the handler of that effect runs', async () => {
    const dispatcher = new OutboxDispatcher();
    const seen: string[] = [];
    dispatcher.register('cache.clear', async () => { seen.push('cache'); });
    dispatcher.register('mail.send', async () => { seen.push('mail'); });
    await dispatcher.dispatch({ effect: 'mail.send', payload: {} });
    expect(seen).toEqual(['mail']);
  });

  it('fails for an effect that has no handler (it is retried, then raised as a security event; never dropped)', async () => {
    await expect(new OutboxDispatcher().dispatch({ effect: 'unknown.effect', payload: {} })).rejects.toThrow(/no handler/);
  });

  it('passes on a handler failure so the processor can retry', async () => {
    const dispatcher = new OutboxDispatcher();
    dispatcher.register('mail.send', async () => { throw new Error('smtp down'); });
    await expect(dispatcher.dispatch({ effect: 'mail.send', payload: {} })).rejects.toThrow('smtp down');
  });

  it('refuses to register two handlers for one effect, or a bad effect name or a non-function', () => {
    const dispatcher = new OutboxDispatcher();
    dispatcher.register('cache.clear', async () => {});
    expect(() => dispatcher.register('cache.clear', async () => {})).toThrow();
    expect(() => dispatcher.register('Bad Name', async () => {})).toThrow();
    expect(() => dispatcher.register('x.y', 5 as never)).toThrow();
  });

  it('gives the handler a copy of the payload: a handler cannot change what is stored', async () => {
    const dispatcher = new OutboxDispatcher();
    dispatcher.register('cache.clear', async (p) => { (p as { key: string }).key = 'changed'; });
    const entry = { effect: 'cache.clear', payload: { key: 'k-1' } };
    await dispatcher.dispatch(entry);
    expect(entry.payload.key).toBe('k-1');
  });

  it('tells the handler the tenant of the entry, and nothing when the entry names none', async () => {
    const dispatcher = new OutboxDispatcher();
    const seen: unknown[] = [];
    dispatcher.register('sms.send-code', async (_p, context) => { seen.push(context); });
    await dispatcher.dispatch({ effect: 'sms.send-code', payload: {}, tenant_id: 't-1' });
    await dispatcher.dispatch({ effect: 'sms.send-code', payload: {} });
    expect(seen).toEqual([{ tenantId: 't-1' }, {}]);
  });

  it('runs the dead-letter handler of the effect with a copy of the payload and the tenant; an effect with none does nothing', async () => {
    const dispatcher = new OutboxDispatcher();
    const seen: unknown[] = [];
    dispatcher.registerDeadLetter('sms.send-code', async (p, context) => { (p as { id: string }).id = 'changed'; seen.push(context); });
    const entry = { effect: 'sms.send-code', payload: { id: 'x-1' }, tenant_id: 't-1' };
    await dispatcher.deadLetter(entry);
    expect(seen).toEqual([{ tenantId: 't-1' }]);
    expect(entry.payload.id).toBe('x-1');
    await expect(dispatcher.deadLetter({ effect: 'mail.send', payload: {} })).resolves.toBeUndefined();
  });

  it('refuses two dead-letter handlers for one effect, a bad effect name and a non-function', () => {
    const dispatcher = new OutboxDispatcher();
    dispatcher.registerDeadLetter('cache.clear', async () => {});
    expect(() => dispatcher.registerDeadLetter('cache.clear', async () => {})).toThrow();
    expect(() => dispatcher.registerDeadLetter('Bad Name', async () => {})).toThrow();
    expect(() => dispatcher.registerDeadLetter('x.y', 5 as never)).toThrow();
  });
});
