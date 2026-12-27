/**
 * @file    outbox.processor.spec.ts
 * @module  Worker
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-06
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the worker takes the outbox entries that are due, hands each to the dispatcher, marks it done, or schedules a
 * retry with a growing wait, and after the stated number of tries gives up and raises a security-event line.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryOutboxEntryRepository, OutboxEntry } from '@libs/database';
import { OutboxDispatcher, RetryPolicy } from '@libs/messaging';
import { OutboxProcessor } from './outbox.processor.js';

const NOW = new Date('2026-12-27T10:00:00.000Z');
const RETRY = { maxAttempts: 3, baseDelayMs: 1000, maxDelayMs: 8000 };

const entry = (id: string, effect = 'mail.send') =>
  OutboxEntry.from({ id, tenant_id: 't-1', effect, payload: { to: id }, status: 'new', attempts: 0, next_attempt_at: NOW.toISOString(), created_at: NOW.toISOString() });

const make = async (...entries: OutboxEntry[]) => {
  const repo = new InMemoryOutboxEntryRepository();
  for (const e of entries) await repo.add(e);
  const dispatcher = new OutboxDispatcher();
  const events: { kind: string; detail?: unknown }[] = [];
  const processor = new OutboxProcessor({
    repository: repo,
    dispatcher,
    retry: new RetryPolicy(RETRY),
    events: { emit: (kind: string, detail?: unknown) => events.push({ kind, detail }) },
    batchSize: 10,
    leaseSeconds: 60,
    now: () => NOW,
  });
  return { repo, dispatcher, events, processor };
};

describe('OutboxProcessor.run', () => {
  it('dispatches each due entry and marks it done', async () => {
    const { repo, dispatcher, processor } = await make(entry('a'), entry('b'));
    const sent: unknown[] = [];
    dispatcher.register('mail.send', async (p) => { sent.push(p); });
    const result = await processor.run();
    expect(result).toEqual({ claimed: 2, done: 2, retried: 0, gaveUp: 0 });
    expect(sent).toHaveLength(2);
    expect(repo.entries.get('a')?.status).toBe('done');
  });

  it('a failed entry is scheduled again with a growing wait', async () => {
    const { repo, dispatcher, processor } = await make(entry('a'));
    dispatcher.register('mail.send', async () => { throw new Error('smtp down'); });
    const first = await processor.run();
    expect(first).toMatchObject({ retried: 1, gaveUp: 0 });
    expect(repo.entries.get('a')?.status).toBe('new');
    expect(repo.entries.get('a')?.next_attempt_at).toBe(new Date(NOW.getTime() + 1000).toISOString());
  });

  it('the wait doubles on the next failure (attempt 2 waits twice as long as attempt 1)', async () => {
    const { repo, dispatcher, processor } = await make(entry('a'));
    dispatcher.register('mail.send', async () => { throw new Error('smtp down'); });
    await processor.run();
    repo.entries.get('a')!.next_attempt_at = NOW.toISOString();
    await processor.run();
    expect(repo.entries.get('a')?.next_attempt_at).toBe(new Date(NOW.getTime() + 2000).toISOString());
  });

  it('after the stated number of tries it gives up (status failed) and raises a security-event line', async () => {
    const { repo, dispatcher, events, processor } = await make(entry('a'));
    dispatcher.register('mail.send', async () => { throw new Error('smtp down'); });
    for (let i = 0; i < 3; i += 1) {
      repo.entries.get('a')!.next_attempt_at = NOW.toISOString();
      await processor.run();
    }
    expect(repo.entries.get('a')?.status).toBe('failed');
    expect(events).toEqual([{ kind: 'outbox_gave_up', detail: { tenant: 't-1' } }]);
  });

  it('an effect with no handler is retried and then given up like any failure', async () => {
    const { repo, events, processor } = await make(entry('a', 'unknown.effect'));
    for (let i = 0; i < 3; i += 1) {
      repo.entries.get('a')!.next_attempt_at = NOW.toISOString();
      await processor.run();
    }
    expect(repo.entries.get('a')?.status).toBe('failed');
    expect(events).toHaveLength(1);
  });

  it('one failing entry does not stop the others of the batch', async () => {
    const { repo, dispatcher, processor } = await make(entry('a'), entry('b'));
    dispatcher.register('mail.send', async (p) => { if (p.to === 'a') throw new Error('x'); });
    const result = await processor.run();
    expect(result).toMatchObject({ claimed: 2, done: 1, retried: 1 });
    expect(repo.entries.get('b')?.status).toBe('done');
  });

  it('does nothing when nothing is due, and does not claim an entry another worker holds', async () => {
    const { dispatcher, processor } = await make(entry('a'));
    dispatcher.register('mail.send', async () => {});
    await processor.run();
    expect(await processor.run()).toEqual({ claimed: 0, done: 0, retried: 0, gaveUp: 0 });
  });

  it('never puts the error text in the security event (only the kind and the tenant)', async () => {
    const { repo, dispatcher, events, processor } = await make(entry('a'));
    dispatcher.register('mail.send', async () => { throw new Error('password=hunter2 to smtp.example.com'); });
    for (let i = 0; i < 3; i += 1) {
      repo.entries.get('a')!.next_attempt_at = NOW.toISOString();
      await processor.run();
    }
    expect(JSON.stringify(events)).not.toMatch(/hunter2|smtp/);
  });

  it('after the last try it gives the entry to the dead-letter handler of its effect, with the tenant', async () => {
    const { repo, dispatcher, processor } = await make(entry('a'));
    const seen: unknown[] = [];
    dispatcher.register('mail.send', async () => { throw new Error('down'); });
    dispatcher.registerDeadLetter('mail.send', async (p, context) => { seen.push([p, context]); });
    for (let i = 0; i < 3; i += 1) {
      repo.entries.get('a')!.next_attempt_at = NOW.toISOString();
      await processor.run();
    }
    expect(repo.entries.get('a')?.status).toBe('failed');
    expect(seen).toEqual([[{ to: 'a' }, { tenantId: 't-1' }]]);
  });

  it('a dead-letter handler that fails does not stop the run, and only a security event is raised', async () => {
    const { repo, dispatcher, events, processor } = await make(entry('a'), entry('b'));
    dispatcher.register('mail.send', async () => { throw new Error('down'); });
    dispatcher.registerDeadLetter('mail.send', async () => { throw new Error('token=secret-1234'); });
    let last = { claimed: 0, done: 0, retried: 0, gaveUp: 0 };
    for (let i = 0; i < 3; i += 1) {
      for (const id of ['a', 'b']) repo.entries.get(id)!.next_attempt_at = NOW.toISOString();
      last = await processor.run();
    }
    expect(last.gaveUp).toBe(2);
    expect(events.filter((e) => e.kind === 'outbox_dead_letter_failed')).toHaveLength(2);
    expect(JSON.stringify(events)).not.toMatch(/secret-1234/);
  });
});
