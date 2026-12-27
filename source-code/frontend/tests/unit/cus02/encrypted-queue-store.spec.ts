/**
 * @file    encrypted-queue-store.spec.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @subtask ST-CUS02-011-FE-02
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: queued steps are stored encrypted with a key kept in memory, come back in order, are removed when taken, belong to
 * one customer id only, and wipe leaves nothing on the device.
 */
import { EncryptedQueueStore, MemoryRows, type QueuedItem } from '@/lib/offline/encrypted-queue-store';

const item = (n: number, owner = 'cust-1'): QueuedItem => ({ idempotencyKey: `key-000000000000${n}`, customerId: owner, lessonId: 'lesson-1', body: { state: 'in-progress', tipIndex: n } });

describe('EncryptedQueueStore', () => {
  it('stores nothing readable: the row has no customer id, lesson id or answer in clear text', async () => {
    const rows = new MemoryRows();
    const s = new EncryptedQueueStore(rows);
    await s.put(item(1));
    const raw = JSON.stringify(await rows.all());
    expect(raw).not.toContain('cust-1');
    expect(raw).not.toContain('lesson-1');
    expect(raw).not.toContain('in-progress');
    expect(raw).toContain('key-0000000000001');
  });

  it('gives the items back in the order they were put and removes them', async () => {
    const rows = new MemoryRows();
    const s = new EncryptedQueueStore(rows);
    await s.put(item(1));
    await s.put(item(2));
    await s.put(item(3));
    const got = await s.takeAll('cust-1');
    expect(got.map((i) => (i.body as { tipIndex: number }).tipIndex)).toEqual([1, 2, 3]);
    expect(got[0]).toEqual(item(1));
    expect(await rows.all()).toEqual([]);
    expect(await s.takeAll('cust-1')).toEqual([]);
  });

  it('returns only the items of the asked customer id and leaves the others', async () => {
    const rows = new MemoryRows();
    const s = new EncryptedQueueStore(rows);
    await s.put(item(1, 'cust-1'));
    await s.put(item(2, 'cust-2'));
    expect((await s.takeAll('cust-1')).map((i) => i.customerId)).toEqual(['cust-1']);
    expect((await rows.all()).length).toBe(1);
    expect((await s.takeAll('cust-2')).length).toBe(1);
  });

  it('cannot read rows written with another key (a new session) and drops them', async () => {
    const rows = new MemoryRows();
    await new EncryptedQueueStore(rows).put(item(1));
    const later = new EncryptedQueueStore(rows);
    expect(await later.takeAll('cust-1')).toEqual([]);
    expect(await rows.all()).toEqual([]);
  });

  it('refuses an item with a missing key or customer id', async () => {
    const s = new EncryptedQueueStore(new MemoryRows());
    await expect(s.put({ ...item(1), idempotencyKey: '' })).rejects.toThrow(/not valid/);
    await expect(s.put({ ...item(1), customerId: '' })).rejects.toThrow(/not valid/);
  });

  it('refuses an item that carries a name or a mobile number', async () => {
    const s = new EncryptedQueueStore(new MemoryRows());
    await expect(s.put({ ...item(1), name: 'Asha' } as unknown as QueuedItem)).rejects.toThrow(/not valid/);
    await expect(s.put({ ...item(1), body: { mobile: '9876543210' } })).rejects.toThrow(/not valid/);
  });

  it('wipe removes everything stored', async () => {
    const rows = new MemoryRows();
    const s = new EncryptedQueueStore(rows);
    await s.put(item(1));
    await s.put(item(2, 'cust-2'));
    await s.wipe();
    expect(await rows.all()).toEqual([]);
  });

  it('a different ciphertext is made each time for the same item', async () => {
    const rows = new MemoryRows();
    const s = new EncryptedQueueStore(rows);
    await s.put(item(1));
    await s.put(item(1));
    const [a, b] = await rows.all();
    expect(a.data).not.toBe(b.data);
  });
});
