/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent record repository stores one row per choice, never shows the rows of another tenant, switches a choice off once, never the learning record, and moves a registration to a customer.
 */
import { describe, expect, it } from 'vitest';
import { ConsentRecordRepository } from './contract.js';
import { InMemoryConsentRecordRepository } from './in-memory.fakes.js';

const rec = (over: Record<string, unknown> = {}) => ({ id: 'c1', tenant_id: 't1', customer_id: 'cu1', registration_id: null, choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', changed_at: '2026-12-27T10:00:00.000Z', ...over }) as never;
const three = (owner: Record<string, unknown>) => [
  rec({ id: 'a', choice: 'improve-lessons', ...owner }), rec({ id: 'b', choice: 'learning-record', ...owner }), rec({ id: 'c', choice: 'messages', ...owner }),
];

describe('ConsentRecordRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryConsentRecordRepository()).toBeInstanceOf(ConsentRecordRepository);
  });

  it('stores the rows and finds them by owner in the order learning record, messages, improve lessons', async () => {
    const repo = new InMemoryConsentRecordRepository();
    expect(await repo.insertChoices('t1', three({}))).toHaveLength(3);
    expect((await repo.findByOwner('t1', { customerId: 'cu1' })).map((r) => r.choice)).toEqual(['learning-record', 'messages', 'improve-lessons']);
  });

  it('never shows or takes a row of another tenant', async () => {
    const repo = new InMemoryConsentRecordRepository();
    await repo.insertChoices('t1', three({}));
    expect(await repo.findByOwner('t2', { customerId: 'cu1' })).toEqual([]);
    await expect(repo.insertChoices('t2', [rec()])).rejects.toThrow(/another tenant/);
    expect(await repo.switchOff('t2', 'cu1', 'messages', 'now')).toBe(0);
  });

  it('refuses the same choice twice for one owner', async () => {
    const repo = new InMemoryConsentRecordRepository();
    await repo.insertChoices('t1', [rec()]);
    await expect(repo.insertChoices('t1', [rec({ id: 'c2' })])).rejects.toThrow(/already has/);
  });

  it('switches a choice off once: the first call changes one row, the second changes none, and the time is kept', async () => {
    const repo = new InMemoryConsentRecordRepository();
    await repo.insertChoices('t1', three({}));
    expect(await repo.switchOff('t1', 'cu1', 'messages', '2026-12-28T10:00:00.000Z')).toBe(1);
    expect(await repo.switchOff('t1', 'cu1', 'messages', '2026-12-28T11:00:00.000Z')).toBe(0);
    const messages = (await repo.findByOwner('t1', { customerId: 'cu1' })).find((r) => r.choice === 'messages');
    expect([messages?.given, messages?.changed_at]).toEqual([false, '2026-12-28T10:00:00.000Z']);
  });

  it('never switches the learning record off', async () => {
    const repo = new InMemoryConsentRecordRepository();
    await repo.insertChoices('t1', three({}));
    expect(await repo.switchOff('t1', 'cu1', 'learning-record', 'now')).toBe(0);
    expect((await repo.findByOwner('t1', { customerId: 'cu1' }))[0]?.given).toBe(true);
  });

  it('moves the rows of a registration to the customer made from it', async () => {
    const repo = new InMemoryConsentRecordRepository();
    await repo.insertChoices('t1', three({ customer_id: null, registration_id: 'r1' }));
    expect(await repo.attachToCustomer('t1', 'r1', 'cu9')).toBe(3);
    expect(await repo.findByOwner('t1', { registrationId: 'r1' })).toEqual([]);
    expect(await repo.findByOwner('t1', { customerId: 'cu9' })).toHaveLength(3);
    expect(await repo.attachToCustomer('t2', 'r1', 'cu9')).toBe(0);
  });
});
