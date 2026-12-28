/**
 * @file    session-store.spec.ts
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: after sign-in the screen keeps the customer name, language, device kind and idle times (never a token, which stays
 * in http-only cookies); clear forgets everything; an answer that arrives late, after the session ended, sets nothing.
 */
import { SessionStore, type SessionStorageLike } from '@/store/session.store';

const tab = (): SessionStorageLike & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: (k) => void data.delete(k) };
};
const INFO = { name: 'Amit Verma', language: 'hi' as const, deviceKind: 'kiosk' as const, idleSeconds: 120, noticeSeconds: 30 };

describe('SessionStore', () => {
  it('has no session at the start', () => {
    expect(new SessionStore(tab()).read()).toBeUndefined();
  });

  it('keeps name, language, device kind and idle times', () => {
    const store = new SessionStore(tab());
    store.set(INFO);
    expect(store.read()).toEqual(INFO);
  });

  it('keeps no token, id or other field: only the five it knows', () => {
    const storage = tab();
    const store = new SessionStore(storage);
    store.set({ ...INFO, accessToken: 'a.b.c', refreshToken: 'r.s.t', customerId: 'c-1', password: 'x' } as never);
    expect(Object.keys(store.read() ?? {}).sort()).toEqual(['deviceKind', 'idleSeconds', 'language', 'name', 'noticeSeconds']);
    const stored = [...storage.data.values()].join('');
    expect(stored).not.toMatch(/a\.b\.c|r\.s\.t|c-1|password/);
  });

  it('forgets everything on clear, in memory and in the tab', () => {
    const storage = tab();
    const store = new SessionStore(storage);
    store.set(INFO);
    store.clear();
    expect(store.read()).toBeUndefined();
    // DEF-CUS-019: only the kind of device stays, which says nothing about the customer.
    expect([...storage.data.keys()]).toEqual(['cx-device']);
    expect(store.device()).toBe(INFO.deviceKind);
  });

  it('survives a page load in the same tab', () => {
    const storage = tab();
    new SessionStore(storage).set(INFO);
    expect(new SessionStore(storage).read()).toEqual(INFO);
  });

  it('ignores an answer that arrives after the session ended (late call)', () => {
    const store = new SessionStore(tab());
    const ticket = store.begin();
    store.clear();
    store.set(INFO, ticket);
    expect(store.read()).toBeUndefined();
  });

  it('accepts an answer that belongs to the current session', () => {
    const store = new SessionStore(tab());
    store.set(INFO, store.begin());
    expect(store.read()).toEqual(INFO);
  });

  it('refuses a language or device kind it does not know and a bad time', () => {
    const store = new SessionStore(tab());
    store.set({ name: 'A', language: 'fr', deviceKind: 'tv', idleSeconds: -5 } as never);
    expect(store.read()).toEqual({ name: 'A', language: 'en', deviceKind: 'phone', idleSeconds: 0 });
  });

  it('tells its readers when the session is set or cleared', () => {
    const store = new SessionStore(tab());
    const seen: boolean[] = [];
    store.subscribe(() => seen.push(store.read() !== undefined));
    store.set(INFO);
    store.clear();
    expect(seen).toEqual([true, false]);
  });
});
