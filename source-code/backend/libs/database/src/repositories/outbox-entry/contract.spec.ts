/**
 * @file    contract.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: what every OutboxEntryRepository must do (shown on the in-memory one): add, claim a batch that is due (each
 * entry once), mark done, mark failed with a retry time or give up.
 */
import { describe, expect, it } from 'vitest';
import { OutboxEntry } from '../../models/outbox-entry.model.js';
import { OutboxEntryRepository } from './contract.js';
import { InMemoryOutboxEntryRepository } from './in-memory.fakes.js';
import type { UnitOfWork } from '../../services/transaction-helper.service.js';

const NOW = new Date('2026-12-27T10:00:00.000Z');
const entry = (id: string, over: Record<string, unknown> = {}) =>
  OutboxEntry.from({ id, tenant_id: 't-1', effect: 'cache.clear', payload: { k: id }, status: 'new', attempts: 0, next_attempt_at: NOW.toISOString(), created_at: NOW.toISOString(), ...over } as never);

describe('OutboxEntryRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryOutboxEntryRepository()).toBeInstanceOf(OutboxEntryRepository);
  });

  it('claims the entries that are due, oldest first, up to the limit, and counts the attempt', async () => {
    const repo = new InMemoryOutboxEntryRepository();
    await repo.add(entry('a', { created_at: '2026-12-27T09:00:00.000Z' }));
    await repo.add(entry('b', { created_at: '2026-12-27T08:00:00.000Z' }));
    await repo.add(entry('c', { next_attempt_at: '2026-12-27T11:00:00.000Z' }));
    const batch = await repo.claimBatch(1, NOW, 60);
    expect(batch.map((e) => e.id)).toEqual(['b']);
    expect(batch[0].attempts).toBe(1);
  });

  it('gives an entry to ONE worker: a second claim inside the lease does not see it', async () => {
    const repo = new InMemoryOutboxEntryRepository();
    await repo.add(entry('a'));
    expect(await repo.claimBatch(10, NOW, 60)).toHaveLength(1);
    expect(await repo.claimBatch(10, NOW, 60)).toHaveLength(0);
    expect(await repo.claimBatch(10, new Date(NOW.getTime() + 61_000), 60)).toHaveLength(1);
  });

  it('markDone takes the entry out of the queue for good', async () => {
    const repo = new InMemoryOutboxEntryRepository();
    await repo.add(entry('a'));
    await repo.claimBatch(10, NOW, 60);
    await repo.markDone('a');
    expect(await repo.claimBatch(10, new Date(NOW.getTime() + 3_600_000), 60)).toHaveLength(0);
    expect(repo.entries.get('a')?.status).toBe('done');
  });

  it('markFailed with a time schedules the retry; with null it gives up (status failed)', async () => {
    const repo = new InMemoryOutboxEntryRepository();
    await repo.add(entry('a'));
    await repo.claimBatch(10, NOW, 60);
    await repo.markFailed('a', new Date(NOW.getTime() + 30_000));
    expect(repo.entries.get('a')?.status).toBe('new');
    expect(await repo.claimBatch(10, new Date(NOW.getTime() + 31_000), 60)).toHaveLength(1);
    await repo.markFailed('a', null);
    expect(repo.entries.get('a')?.status).toBe('failed');
    expect(await repo.claimBatch(10, new Date(NOW.getTime() + 3_600_000), 60)).toHaveLength(0);
  });

  it('an entry added within a transaction that is rolled back is never seen (the effect never happens)', async () => {
    const repo = new InMemoryOutboxEntryRepository();
    await repo.add(entry('a'), { query: async () => ({ rows: [], rowCount: 1 }) } as unknown as UnitOfWork);
    repo.discard();
    expect(await repo.claimBatch(10, NOW, 60)).toHaveLength(0);
    await repo.add(entry('b'), { query: async () => ({ rows: [], rowCount: 1 }) } as unknown as UnitOfWork);
    repo.commit();
    expect((await repo.claimBatch(10, NOW, 60)).map((e) => e.id)).toEqual(['b']);
  });
});
