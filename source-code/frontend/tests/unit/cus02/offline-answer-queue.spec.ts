/**
 * @file    offline-answer-queue.spec.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @subtask ST-CUS02-011-FE-01
 * @contract API-PRG-04
 * @owasp   A02 AC-SEC-CUS-23-03
 * @testcase TC-CUS02-011-E01, TC-CUS02-011-J01, TC-CUS02-011-E02, TC-CUS02-011-J02, TC-CUS02-011-E03, TC-CUS02-011-J03, TC-CUS02-011-S01, TC-CUS02-011-C04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a finished step is saved at once when online and kept encrypted when offline or when saving fails; when the
 * connection returns every kept step is sent once, in order, with its own key; a refused step is dropped without blocking the rest;
 * at the end of the session what could not be sent stays encrypted for the same customer id only.
 */
import { OfflineAnswerQueue, type QueueParts } from '@/lib/offline/offline-answer-queue';
import { EncryptedQueueStore, MemoryRows } from '@/lib/offline/encrypted-queue-store';
import { ConnectionStatus, type ConnectionEnv } from '@/lib/connection-status';
import { ApiClient, ApiError, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ProgressApi } from '@/features/programme/services/progress.service';
import { operation, bodyNames } from '../cus01/support/contract';

const SAVED = (id = 'l1') => ({ data: { lessonId: id, state: 'seen', tipIndex: 1, savedAt: '2026-12-28T10:00:00.000Z', stageState: 'open' } });

function world(opts: { online?: boolean; customer?: string | undefined } = {}) {
  let online = opts.online ?? true;
  const handlers = new Set<() => void>();
  const env: ConnectionEnv = { isOnline: () => online, listen: (_e, fn) => { handlers.add(fn); return () => void handlers.delete(fn); } };
  const connection = new ConnectionStatus(env);
  const rows = new MemoryRows();
  const store = new EncryptedQueueStore(rows);
  const sent: Array<{ lessonId: string; body: unknown; key: string }> = [];
  let behave: (n: number, lessonId: string) => 'ok' | 'network' | 'server' | 'refuse' | 'unauth' = () => 'ok';
  const api = {
    send: async (lessonId: string, body: unknown, key: string) => {
      const how = behave(sent.length + 1, lessonId);
      if (how === 'network') throw new ApiError(0, 'NETWORK_ERROR', 'x');
      if (how === 'server') throw new ApiError(500, 'INTERNAL_ERROR', 'x');
      if (how === 'refuse') throw new ApiError(404, 'LESSON_NOT_FOUND', 'x');
      if (how === 'unauth') throw new ApiError(401, 'UNAUTHENTICATED', 'x');
      sent.push({ lessonId, body, key });
      return SAVED(lessonId).data;
    },
  };
  let n = 0;
  const cleaned: string[] = [];
  const parts: QueueParts = {
    api: api as never, store, connection,
    newKey: () => `key-${String(++n).padStart(16, '0')}`,
    customerId: () => ('customer' in opts ? opts.customer : 'cust-1'),
    cleaner: { clear: async () => { cleaned.push('clear'); return { failed: [] }; } },
  };
  return {
    q: new OfflineAnswerQueue(parts), rows, store, sent, cleaned, connection,
    setOnline(v: boolean) { online = v; handlers.forEach((h) => h()); },
    behave(f: typeof behave) { behave = f; },
  };
}

describe('TC-CUS02-011-J01 TC-CUS02-011-E01 a finished step while offline is kept', () => {
  it('keeps the step encrypted and says it was kept', async () => {
    const w = world({ online: false });
    const out = await w.q.add('l1', { state: 'seen', tipIndex: 1 });
    expect(out).toEqual({ kind: 'kept' });
    expect(w.sent).toEqual([]);
    expect((await w.rows.all()).length).toBe(1);
  });
  it('keeps the step when the network fails during the send', async () => {
    const w = world();
    w.behave(() => 'network');
    expect(await w.q.add('l1', { state: 'done' })).toEqual({ kind: 'kept' });
    expect(w.connection.online()).toBe(false);
  });
  it('saves at once when online', async () => {
    const w = world();
    const out = await w.q.add('l1', { state: 'seen', tipIndex: 1 });
    expect(out.kind).toBe('saved');
    expect(w.sent.length).toBe(1);
    expect((await w.rows.all()).length).toBe(0);
  });
});

describe('TC-CUS02-011-J02 TC-CUS02-011-E02 when the connection returns the kept steps are sent once each, in order, with their own key', () => {
  it('flushes on the online event', async () => {
    const w = world({ online: false });
    const stop = w.q.start();
    await w.q.add('l1', { state: 'seen', tipIndex: 1 });
    await w.q.add('l2', { state: 'seen', tipIndex: 2 });
    await w.q.add('l3', { state: 'done' });
    w.setOnline(true);
    await w.q.idle();
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l1', 'l2', 'l3']);
    expect(new Set(w.sent.map((s) => s.key)).size).toBe(3);
    expect((await w.rows.all()).length).toBe(0);
    stop();
  });
  it('never sends one twice, even when flush is called at the same time twice', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    w.setOnline(true);
    await Promise.all([w.q.flush(), w.q.flush()]);
    expect(w.sent.length).toBe(1);
  });
  it('a step added while older ones wait goes after them', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    w.setOnline(true);
    await w.q.add('l2', { state: 'seen' });
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l1', 'l2']);
  });
});

describe('TC-CUS02-011-J03 TC-CUS02-011-E03 a save that fails is not lost', () => {
  it('keeps the step on a server failure and sends it later without the customer repeating it', async () => {
    const w = world();
    w.behave(() => 'server');
    expect(await w.q.add('l1', { state: 'done' })).toEqual({ kind: 'kept' });
    w.behave(() => 'ok');
    await w.q.flush();
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l1']);
  });
  it('stops at the first network failure, puts the rest back and sends them next time', async () => {
    const w = world({ online: false });
    w.q.start();
    await w.q.add('l1', { state: 'seen' });
    await w.q.add('l2', { state: 'seen' });
    await w.q.add('l3', { state: 'seen' });
    w.behave((_n, id) => (id === 'l2' ? 'network' : 'ok'));
    w.setOnline(true);
    await w.q.idle();
    w.behave((_n, id) => (id === 'l2' ? 'network' : 'ok'));
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l1']);
    expect((await w.rows.all()).length).toBe(2);
    w.behave(() => 'ok');
    w.setOnline(true);
    await w.q.idle();
    await w.q.flush();
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l1', 'l2', 'l3']);
  });
  it('keeps the key of a step across a failed try', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    w.setOnline(true);
    w.behave(() => 'server');
    await w.q.flush();
    w.behave(() => 'ok');
    await w.q.flush();
    expect(w.sent[0].key).toBe('key-0000000000000001');
  });
  it('drops a step the platform refused and goes on with the rest', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    await w.q.add('l2', { state: 'seen' });
    w.setOnline(true);
    w.behave((_n, id) => (id === 'l1' ? 'refuse' : 'ok'));
    expect(await w.q.flush()).toEqual({ sent: 1, kept: 0, dropped: 1 });
    expect(w.sent.map((s) => s.lessonId)).toEqual(['l2']);
    expect((await w.rows.all()).length).toBe(0);
  });
  it('tells the caller that a step was dropped when the platform refuses it at once', async () => {
    const w = world();
    w.behave(() => 'refuse');
    const out = await w.q.add('l9', { state: 'seen' });
    expect(out.kind).toBe('dropped');
    expect((await w.rows.all()).length).toBe(0);
  });
  it('lets a lost session through instead of queueing it', async () => {
    const w = world();
    w.behave(() => 'unauth');
    await expect(w.q.add('l1', { state: 'seen' })).rejects.toMatchObject({ status: 401 });
  });
});

describe('TC-CUS02-011-S01 (A02) after sign-out nothing personal stays other than the encrypted steps', () => {
  it('on exit flushes once and clears the device, keeping only what could not be sent', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    const out = await w.q.clearOnExit();
    expect(out.kept).toBe(1);
    expect(w.cleaned).toEqual(['clear']);
    expect((await w.rows.all()).length).toBe(1);
    const raw = JSON.stringify((await w.rows.all()).map((r) => ({ iv: r.iv, data: r.data })));
    // Distinct words only: a 2-character word such as the lesson id and a bare run of 10 digits turn up by chance in random base64 text (about 1 run in 20).
    expect(raw).not.toMatch(/cust-1|seen|Asha|(?<![A-Za-z0-9+/=])\d{10}(?![A-Za-z0-9+/=])/);
  });
  it('removes the steps once they are sent', async () => {
    const w = world();
    w.q.start();
    w.behave((n) => (n === 1 ? 'network' : 'ok'));
    await w.q.add('l1', { state: 'seen' });
    expect((await w.rows.all()).length).toBe(1);
    w.behave(() => 'ok');
    w.setOnline(true);
    await w.q.idle();
    await w.q.clearOnExit();
    expect((await w.rows.all()).length).toBe(0);
  });
  it('another customer id cannot read or send the steps', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    const other = new OfflineAnswerQueue({ api: { send: async () => SAVED().data } as never, store: w.store, connection: w.connection, newKey: () => 'k'.repeat(16), customerId: () => 'cust-2', cleaner: { clear: async () => ({ failed: [] }) } });
    expect(await other.flush()).toEqual({ sent: 0, kept: 0, dropped: 0 });
    expect((await w.rows.all()).length).toBe(1);
  });
  it('queues nothing when there is no customer id (no one is signed in)', async () => {
    const w = world({ online: false, customer: undefined });
    await expect(w.q.add('l1', { state: 'seen' })).rejects.toMatchObject({ code: 'SESSION_REQUIRED' });
  });
  it('wipes everything only when asked to', async () => {
    const w = world({ online: false });
    await w.q.add('l1', { state: 'seen' });
    await w.q.wipe();
    expect((await w.rows.all()).length).toBe(0);
  });
});

describe('TC-CUS02-011-C04 the send is the contract of API-PRG-04', () => {
  it('sends PUT programme/lessons/{id}/progress with the key stored and a body of the contract', async () => {
    const calls: Array<{ url: string; init: { method?: string; headers?: Record<string, string>; body?: string } }> = [];
    const fetch = (async (url: string, init: never) => { calls.push({ url, init }); return { status: 200, json: async () => SAVED() } as unknown as FetchResponse; }) as unknown as FetchLike;
    const w = world({ online: false });
    const real = new ProgressApi(new ApiClient({ fetch }));
    const q = new OfflineAnswerQueue({ api: real, store: w.store, connection: w.connection, newKey: () => 'contract-key-000000001', customerId: () => 'cust-1', cleaner: { clear: async () => ({ failed: [] }) } });
    await q.add('l1', { state: 'seen', tipIndex: 3 });
    w.setOnline(true);
    await q.flush();
    expect(calls[0].url).toBe('/api/customer/v1/programme/lessons/l1/progress');
    expect(calls[0].init.method).toBe('PUT');
    expect(calls[0].init.headers?.['Idempotency-Key']).toBe('contract-key-000000001');
    const op = operation('/api/customer/v1/programme/lessons/{lessonId}/progress', 'put');
    expect(Object.keys(JSON.parse(calls[0].init.body ?? '{}')).every((k) => bodyNames(op).includes(k))).toBe(true);
  });
});
