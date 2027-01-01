/**
 * @file    offline-queue-app.spec.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @fix     DEF-CUS-039
 * @owasp   A02 AC-SEC-CUS-23-03
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: the running app starts the offline queue. A tip saved with no network is sent once when the network returns;
 * nothing is left on the device after a session ends, also while a send is on its way; tips of one customer are never sent under
 * another sign-in; a lesson is not left while tips are still waiting.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/lib/api-client';
import { ConnectionStatus, type ConnectionEnv } from '@/lib/connection-status';
import { EncryptedQueueStore, MemoryRows } from '@/lib/offline/encrypted-queue-store';
import { OfflineAnswerQueue } from '@/lib/offline/offline-answer-queue';
import { SignInMark } from '@/lib/offline/sign-in-mark';
import { makeQueryClient } from '@/lib/query-client';
import { DeviceDataCleaner, type CleanerParts } from '@/features/auth/utils/device-data-cleaner';
import { appQueue, createAppQueue } from '@/features/programme/hooks/useOfflineQueue';
import { LeaveWhenSent } from '@/features/programme/hooks/useLeaveWhenSent';

const ANSWER = { lessonId: 'l1', state: 'seen', tipIndex: 0, savedAt: '2027-01-01T10:00:00.000Z', stageState: 'open' };
const bag = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
function net() {
  let online = true;
  const handlers = new Set<() => void>();
  const env: ConnectionEnv = { isOnline: () => online, listen: (_e, fn) => { handlers.add(fn); return () => void handlers.delete(fn); } };
  return { connection: new ConnectionStatus(env), set(v: boolean) { online = v; handlers.forEach((h) => h()); } };
}
function world(send: (n: number) => Promise<unknown> = async () => ANSWER) {
  const network = net();
  const rows = new MemoryRows();
  const storage = bag();
  const mark = new SignInMark(storage);
  const sent: string[] = [];
  const queue = createAppQueue({
    client: makeQueryClient(), store: new EncryptedQueueStore(rows), connection: network.connection, mark,
    api: { send: async (lessonId: string) => { const a = await send(sent.length); sent.push(lessonId); return a as typeof ANSWER; } },
  });
  return { queue, rows, storage, mark, sent, network };
}
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('DEF-CUS-039 the app starts the queue', () => {
  it('a tip saved with no network is sent once when the network returns', async () => {
    const w = world();
    w.network.set(false);
    await expect(w.queue.add('l1', { state: 'seen', tipIndex: 0 })).resolves.toEqual({ kind: 'kept' });
    w.network.set(true);
    await w.queue.idle();
    expect(w.sent).toEqual(['l1']);
    expect(await w.rows.all()).toEqual([]);
  });

  it('there is no queue where the device cannot store one', () => {
    expect(appQueue()).toBeUndefined();
  });

  it('after one failed request, Try again sends what waits although the browser never went offline', async () => {
    let fail = true;
    const w = world(async () => { if (fail) throw new ApiError(0, 'NETWORK_ERROR', 'x'); return ANSWER; });
    await w.queue.add('l1', { state: 'seen', tipIndex: 0 });
    fail = false;
    await expect(w.queue.retry()).resolves.toMatchObject({ sent: 1, kept: 0 });
  });
});

describe('DEF-CUS-039 nothing of one customer is sent under another', () => {
  it('a tip kept before another sign-in (another tab) is never sent', async () => {
    const w = world();
    w.network.set(false);
    await w.queue.add('l1', { state: 'seen', tipIndex: 0 });
    new SignInMark(w.storage).renew();
    w.network.set(true);
    await w.queue.idle();
    await w.queue.retry();
    expect(w.sent).toEqual([]);
  });

  it('a tip kept before the session ended is never sent', async () => {
    const w = world();
    w.network.set(false);
    await w.queue.add('l1', { state: 'seen', tipIndex: 0 });
    w.mark.forget();
    w.network.set(true);
    await w.queue.idle();
    expect(w.sent).toEqual([]);
  });

  it('a send that fails after the session ended does not write the tip back to the device', async () => {
    const w = world(async () => { w.mark.forget(); await w.rows.clear(); throw new ApiError(401, 'UNAUTHENTICATED', 'x'); });
    w.network.set(false);
    await w.queue.add('l1', { state: 'seen', tipIndex: 0 });
    w.network.set(true);
    await w.queue.idle();
    expect(await w.rows.all()).toEqual([]);
  });

  it('a new page reads the mark of the sign-in, and a new sign-in gives a new one', () => {
    const storage = bag();
    const first = new SignInMark(storage).current();
    expect(new SignInMark(storage).current()).toBe(first);
    const next = new SignInMark(storage);
    next.renew();
    expect(next.current()).not.toBe(first);
  });
});

describe('DEF-CUS-039 the device holds nothing after a session ends', () => {
  it('the cleaner forgets the sign-in before anything else and wipes the queue', async () => {
    const order: string[] = [];
    const parts: CleanerParts = {
      signIn: { forget: () => void order.push('forget') },
      session: { clear: () => void order.push('session') },
      draft: { clear: () => undefined },
      queue: { wipe: async () => void order.push('wipe') },
      entryPath: '/',
    };
    await expect(new DeviceDataCleaner(parts).clear()).resolves.toEqual({ failed: [] });
    expect(order).toEqual(['forget', 'session', 'wipe']);
  });
});

describe('DEF-CUS-039 a finished lesson is not left while tips wait', () => {
  it('moves on at once when everything is sent', async () => {
    const moved = vi.fn();
    const leave = new LeaveWhenSent({ retry: async () => ({ sent: 1, kept: 0, dropped: 0 }) }, moved, net().connection);
    await leave.start();
    expect(moved).toHaveBeenCalledTimes(1);
    expect(leave.api.getState().holding).toBe(false);
  });

  it('holds while tips wait, tries again by itself and moves on once', async () => {
    vi.useFakeTimers();
    let waiting = 1;
    const moved = vi.fn();
    const leave = new LeaveWhenSent({ retry: async () => ({ sent: 0, kept: waiting, dropped: 0 }) }, moved, net().connection);
    await leave.start();
    expect(leave.api.getState().holding).toBe(true);
    expect(moved).not.toHaveBeenCalled();
    waiting = 0;
    await vi.advanceTimersByTimeAsync(20_000);
    expect(moved).toHaveBeenCalledTimes(1);
    leave.stop();
  });

  it('tries again when the network returns', async () => {
    const network = net();
    network.set(false);
    let waiting = 1;
    const moved = vi.fn();
    const leave = new LeaveWhenSent({ retry: async () => ({ sent: 0, kept: waiting, dropped: 0 }) }, moved, network.connection);
    await leave.start();
    waiting = 0;
    network.set(true);
    await vi.waitFor(() => expect(moved).toHaveBeenCalledTimes(1));
    leave.stop();
  });
});
