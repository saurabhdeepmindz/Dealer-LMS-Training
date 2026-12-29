/**
 * @file    outbox-writer.service.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-02
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a side effect is written into the outbox inside the action's own transaction, so it exists only if the action commits.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryOutboxEntryRepository } from '../repositories/outbox-entry/in-memory.fakes.js';
import { TenantContext } from '../tenant-context.js';
import type { UnitOfWork } from './transaction-helper.service.js';
import { OutboxWriter } from './outbox-writer.service.js';

const ctx = new TenantContext();
const trx = { query: async () => ({ rows: [], rowCount: 1 }) } as unknown as UnitOfWork;
const NOW = Date.parse('2026-12-27T10:00:00.000Z');
const make = () => {
  const repo = new InMemoryOutboxEntryRepository();
  return { repo, writer: new OutboxWriter(repo, ctx, () => NOW, () => 'o-1') };
};

describe('OutboxWriter.add', () => {
  it('writes a new entry for this tenant, due now, within the open transaction', async () => {
    const { repo, writer } = make();
    const id = await ctx.run({ tenantId: 't-1' }, () => writer.add(trx, 'session.revoke', { sessionId: 's-1' }));
    expect(id).toBe('o-1');
    repo.commit();
    const e = repo.entries.get('o-1');
    expect(e).toMatchObject({ tenant_id: 't-1', effect: 'session.revoke', payload: { sessionId: 's-1' }, status: 'new', attempts: 0, next_attempt_at: new Date(NOW).toISOString() });
  });

  it('the effect exists only if the action commits: a rolled-back action leaves nothing (TC-PLT01-006-S02)', async () => {
    const { repo, writer } = make();
    await ctx.run({ tenantId: 't-1' }, () => writer.add(trx, 'cache.clear', { key: 'k' }));
    repo.discard();
    expect(repo.entries.size).toBe(0);
  });

  it('takes the tenant from the request scope and not from the payload', async () => {
    const { repo, writer } = make();
    await ctx.run({ tenantId: 't-1' }, () => writer.add(trx, 'cache.clear', { tenant_id: 't-evil' }));
    repo.commit();
    expect(repo.entries.get('o-1')?.tenant_id).toBe('t-1');
  });

  it('refuses a call with no transaction handle (no loose outbox write), no tenant scope, or a bad effect name or payload', async () => {
    const { writer } = make();
    await expect(ctx.run({ tenantId: 't-1' }, () => writer.add(undefined as never, 'cache.clear', {}))).rejects.toThrow();
    await expect(writer.add(trx, 'cache.clear', {})).rejects.toThrow();
    await expect(ctx.run({ tenantId: 't-1' }, () => writer.add(trx, 'Bad Name', {}))).rejects.toThrow();
    await expect(ctx.run({ tenantId: 't-1' }, () => writer.add(trx, 'cache.clear', 'text' as never))).rejects.toThrow();
  });
});
