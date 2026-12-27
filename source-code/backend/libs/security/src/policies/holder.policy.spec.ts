/**
 * @file    holder.policy.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-05
 * @tc      TC-PLT01-001-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an item that waits for a named holder can be acted on only by that holder, in a status that allows the step;
 * anyone else is refused with the same answer whether or not the item exists, and the refusal is logged.
 */
import { describe, expect, it } from 'vitest';
import { IllegalTransitionException, StatusTransitionPolicy, defineTransitionTable } from '@libs/core';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import { HolderPolicy } from './holder.policy.js';

const table = defineTransitionTable('approval', { waiting: ['approved', 'rejected'], approved: [], rejected: [] });
const caller = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' };
const item = { id: 'i-1', holderId: 'u-1', tenantId: 't-1', status: 'waiting' };

function build(over: { auditFails?: boolean } = {}) {
  const refusals: Record<string, unknown>[] = [];
  const policy = new HolderPolicy(
    { async recordRefusal(e) { if (over.auditFails) throw new Error('audit down'); refusals.push(e as never); } },
    new StatusTransitionPolicy(),
  );
  return { policy, refusals };
}

describe('HolderPolicy.assertHolder', () => {
  it('lets the named holder act on an item in a status that allows the step', async () => {
    const { policy, refusals } = build();
    await expect(policy.assertHolder(item, caller, { table, to: 'approved' })).resolves.toBeUndefined();
    expect(refusals).toEqual([]);
  });

  it('refuses someone else with AccessDeniedException and writes a refusal entry (who, what)', async () => {
    const { policy, refusals } = build();
    await expect(policy.assertHolder(item, { ...caller, userId: 'u-2' }, { table, to: 'approved' })).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]).toMatchObject({ actorId: 'u-2', tenantId: 't-1' });
    expect(String(refusals[0]!.what)).toContain('i-1');
  });

  it('gives the same answer for a missing item and for an item of another holder (it does not say whether the item exists)', async () => {
    const { policy } = build();
    const a = await policy.assertHolder(undefined, caller, { table, to: 'approved' }).catch((e: AccessDeniedException) => e.toBody('r'));
    const b = await policy.assertHolder(item, { ...caller, userId: 'u-2' }, { table, to: 'approved' }).catch((e: AccessDeniedException) => e.toBody('r'));
    expect(a).toEqual(b);
  });

  it('refuses an item of another tenant, even if the holder id matches', async () => {
    const { policy, refusals } = build();
    await expect(policy.assertHolder({ ...item, tenantId: 't-2' }, caller, { table, to: 'approved' })).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
  });

  it('refuses the holder when the status does not allow the step (IllegalTransitionException)', async () => {
    const { policy } = build();
    await expect(policy.assertHolder({ ...item, status: 'approved' }, caller, { table, to: 'rejected' })).rejects.toBeInstanceOf(IllegalTransitionException);
  });

  it('does not tell a non-holder anything about the status (access is refused first)', async () => {
    const { policy } = build();
    await expect(policy.assertHolder({ ...item, status: 'approved' }, { ...caller, userId: 'u-2' }, { table, to: 'rejected' })).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('refuses an item with no named holder, and a caller with no user', async () => {
    const { policy } = build();
    await expect(policy.assertHolder({ ...item, holderId: '' }, caller, { table, to: 'approved' })).rejects.toBeInstanceOf(AccessDeniedException);
    await expect(policy.assertHolder(item, { ...caller, userId: '' }, { table, to: 'approved' })).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('still refuses when the refusal entry cannot be written (the audit error is raised, access is never given)', async () => {
    const { policy } = build({ auditFails: true });
    await expect(policy.assertHolder(item, { ...caller, userId: 'u-2' }, { table, to: 'approved' })).rejects.toThrow();
  });
});
