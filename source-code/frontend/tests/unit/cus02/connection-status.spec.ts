/**
 * @file    connection-status.spec.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @subtask ST-CUS02-011-FE-03
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the device counts as online only when the browser says online and the last request did not fail on the network;
 * listeners hear every change once and can stop listening.
 */
import { ConnectionStatus, type ConnectionEnv } from '@/lib/connection-status';

function fakeEnv(start = true) {
  let value = start;
  const handlers = new Map<string, Set<() => void>>();
  const env: ConnectionEnv = {
    isOnline: () => value,
    listen: (event, fn) => {
      const set = handlers.get(event) ?? new Set();
      set.add(fn);
      handlers.set(event, set);
      return () => void set.delete(fn);
    },
  };
  const fire = (event: 'online' | 'offline', next: boolean) => {
    value = next;
    handlers.get(event)?.forEach((fn) => fn());
  };
  return { env, fire, count: (event: string) => handlers.get(event)?.size ?? 0 };
}

describe('ConnectionStatus.online', () => {
  it('is true when the browser is online and no request failed', () => {
    expect(new ConnectionStatus(fakeEnv(true).env).online()).toBe(true);
  });
  it('is false when the browser says offline', () => {
    expect(new ConnectionStatus(fakeEnv(false).env).online()).toBe(false);
  });
  it('is false after a request failed on the network, even if the browser says online', () => {
    const c = new ConnectionStatus(fakeEnv(true).env);
    c.requestFailed();
    expect(c.online()).toBe(false);
  });
  it('is true again after a request worked', () => {
    const c = new ConnectionStatus(fakeEnv(true).env);
    c.requestFailed();
    c.requestWorked();
    expect(c.online()).toBe(true);
  });
  it('uses the real browser value when no environment is given and none exists', () => {
    expect(typeof new ConnectionStatus().online()).toBe('boolean');
  });
});

describe('ConnectionStatus.onChange', () => {
  it('calls the listener with the new state on offline and online events', () => {
    const f = fakeEnv(true);
    const c = new ConnectionStatus(f.env);
    const seen: boolean[] = [];
    c.onChange((s) => seen.push(s));
    f.fire('offline', false);
    f.fire('online', true);
    expect(seen).toEqual([false, true]);
  });
  it('does not repeat a state that did not change', () => {
    const f = fakeEnv(true);
    const c = new ConnectionStatus(f.env);
    const seen: boolean[] = [];
    c.onChange((s) => seen.push(s));
    c.requestFailed();
    c.requestFailed();
    expect(seen).toEqual([false]);
  });
  it('returns an unsubscribe that stops the calls and removes the event listeners', () => {
    const f = fakeEnv(true);
    const c = new ConnectionStatus(f.env);
    const seen: boolean[] = [];
    const stop = c.onChange((s) => seen.push(s));
    stop();
    f.fire('offline', false);
    expect(seen).toEqual([]);
    expect(f.count('offline')).toBe(0);
    expect(f.count('online')).toBe(0);
  });
  it('a failing listener does not stop the others', () => {
    const f = fakeEnv(true);
    const c = new ConnectionStatus(f.env);
    const seen: boolean[] = [];
    c.onChange(() => { throw new Error('x'); });
    c.onChange((s) => seen.push(s));
    f.fire('offline', false);
    expect(seen).toEqual([false]);
  });
});
