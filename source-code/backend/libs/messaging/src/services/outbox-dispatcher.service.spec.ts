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
});
