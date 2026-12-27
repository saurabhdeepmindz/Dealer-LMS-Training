/**
 * @file    stage-unlock.policy.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-02
 * @tc      TC-CUS03-002-S01, TC-CUS03-002-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageUnlockPolicy decides which stages a customer may open: the first stage and each stage after a done one (all of them when the tenant turned the order off, and a done stage stays open for review). A locked stage is refused on a direct call with the same 403 as a stage that does not exist, and a refusal entry is written (S01); when a setting or stage lookup fails, is empty, is badly shaped or is too slow, the answer is closed and no stage is shown as open (S03).
 */
import { describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { BaseException, LogMasker } from '@libs/common';
import { FailClosedRunner } from '@libs/security';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { InMemoryStageStateRepository } from '../repositories/stage-state/in-memory.fakes.js';
import { PolicyLookupException } from '../errors/policy-lookup.exception.js';
import { StageLockedException } from '../errors/stage-locked.exception.js';
import { StageUnlockPolicy } from './stage-unlock.policy.js';

const stage = (id: string, order: number, extra: Record<string, unknown> = {}) => ({ stageId: id, name: `Stage ${id}`, order, hidden: false, parts: [{ partId: `${id}-1`, name: 'Part', order: 1 }], ...extra });
const row = (stageId: string, state: 'open' | 'done', over: Record<string, unknown> = {}) => ({ id: `r-${stageId}`, tenant_id: 't1', customer_id: 'c1', stage_id: stageId, state, done_at: state === 'done' ? '2026-12-28T10:00:00.000Z' : null, updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

const build = async (opts: { unlockInOrder?: boolean; done?: string[]; timeoutMs?: number } = {}) => {
  const source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 3, stages: [stage('s1', 1), stage('s2', 2), stage('s3', 3), stage('hid', 4, { hidden: true })] });
  source.seed('t2', { version: 1, stages: [stage('x1', 1), stage('x2', 2)] });
  const settings = new InMemoryProgrammeSettings();
  settings.seed('t1', { unlockInOrder: opts.unlockInOrder ?? true, modulesOn: [], modelsCovered: [] });
  settings.seed('t2', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const states = new InMemoryStageStateRepository();
  for (const id of opts.done ?? []) await states.upsert('t1', row(id, 'done'));
  const events: string[] = [];
  const audits = new InMemoryAuditEntryRepository();
  let n = 0;
  const writer = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher({ async getKey() { return Buffer.alloc(32, 7); } }), audits, new LogMasker(), () => Date.parse('2026-12-28T10:00:00.000Z'), () => `a-${(n += 1)}`);
  const runner = new FailClosedRunner({ emit: (kind: string) => void events.push(kind) }, { timeoutMs: opts.timeoutMs ?? 200 });
  const policy = new StageUnlockPolicy({ source, settings, states, runner, audit: writer });
  return { policy, source, settings, states, events, audits };
};
const refusal = async (p: Promise<unknown>): Promise<BaseException> => {
  try {
    await p;
  } catch (e) {
    return e as BaseException;
  }
  throw new Error('expected a refusal');
};

describe('StageUnlockPolicy.openStages: the pure rule', () => {
  const policy = new StageUnlockPolicy({} as never);
  it('the first stage is open and a later stage only when the one before it is done', () => {
    expect(policy.openStages({ stageIds: ['a', 'b', 'c'], doneIds: [], unlockInOrder: true })).toEqual(['a']);
    expect(policy.openStages({ stageIds: ['a', 'b', 'c'], doneIds: ['a'], unlockInOrder: true })).toEqual(['a', 'b']);
    expect(policy.openStages({ stageIds: ['a', 'b', 'c'], doneIds: ['a', 'b'], unlockInOrder: true })).toEqual(['a', 'b', 'c']);
  });

  it('a stage whose predecessor is not done stays locked, but a stage that is done itself stays open for review (for example after the tenant changed the order)', () => {
    expect(policy.openStages({ stageIds: ['a', 'b', 'c', 'd'], doneIds: ['c'], unlockInOrder: true })).toEqual(['a', 'c', 'd']);
    expect(policy.openStages({ stageIds: ['a', 'b', 'c'], doneIds: [], unlockInOrder: true })).toEqual(['a']);
  });

  it('with the order switched off every stage is open', () => {
    expect(policy.openStages({ stageIds: ['a', 'b', 'c'], doneIds: [], unlockInOrder: false })).toEqual(['a', 'b', 'c']);
  });

  it('answers none for no stages and ignores done ids that are not stages', () => {
    expect(policy.openStages({ stageIds: [], doneIds: ['a'], unlockInOrder: true })).toEqual([]);
    expect(policy.openStages({ stageIds: ['a', 'b'], doneIds: ['zzz'], unlockInOrder: true })).toEqual(['a']);
  });
});

describe('StageUnlockPolicy.isOpen', () => {
  it('opens the first stage for a customer with no progress and keeps the others locked', async () => {
    const { policy } = await build();
    expect(await policy.isOpen('t1', 'c1', 's1')).toBe(true);
    expect(await policy.isOpen('t1', 'c1', 's2')).toBe(false);
    expect(await policy.isOpen('t1', 'c1', 's3')).toBe(false);
  });

  it('opens the next stage once the one before is done, and a done stage stays open for review', async () => {
    const { policy } = await build({ done: ['s1'] });
    expect(await policy.isOpen('t1', 'c1', 's2')).toBe(true);
    expect(await policy.isOpen('t1', 'c1', 's1')).toBe(true);
    expect(await policy.isOpen('t1', 'c1', 's3')).toBe(false);
  });

  it('opens every stage when the tenant turned the unlock order off', async () => {
    const { policy } = await build({ unlockInOrder: false });
    for (const id of ['s1', 's2', 's3']) expect(await policy.isOpen('t1', 'c1', id)).toBe(true);
  });

  it('an unknown stage, a hidden stage and a stage of another tenant are closed, never open', async () => {
    const { policy } = await build({ unlockInOrder: false });
    for (const id of ['nope', 'hid', 'x1', '']) expect(await policy.isOpen('t1', 'c1', id)).toBe(false);
  });

  it('reads the progress of this customer only: another customer who finished stage one does not open it', async () => {
    const { policy, states } = await build();
    await states.upsert('t1', row('s1', 'done', { id: 'other', customer_id: 'c9' }));
    expect(await policy.isOpen('t1', 'c1', 's2')).toBe(false);
    expect(await policy.isOpen('t1', 'c9', 's2')).toBe(true);
  });
});

describe('TC-CUS03-002-S01 a locked stage is refused on a direct call: the lock is a server rule', () => {
  it('S01 assertOpen lets an open stage through and refuses a locked one with the 403 standard body', async () => {
    const { policy } = await build();
    await expect(policy.assertOpen('t1', 'c1', 's1')).resolves.toBeUndefined();
    const e = await refusal(policy.assertOpen('t1', 'c1', 's2'));
    expect(e).toBeInstanceOf(StageLockedException);
    expect([e.status, e.toBody('r').code]).toEqual([403, 'ACCESS_DENIED']);
  });

  it('S01 the answer does not say whether the stage exists: locked, unknown, hidden and other-tenant stages give the same body', async () => {
    const { policy } = await build();
    const bodies = [];
    for (const id of ['s2', 'nope', 'hid', 'x1']) bodies.push(JSON.stringify((await refusal(policy.assertOpen('t1', 'c1', id))).toBody('req-1')));
    expect(new Set(bodies).size).toBe(1);
    expect(bodies[0]).not.toMatch(/s2|locked|stage/i);
  });

  it('S01 a refusal entry is written for the locked call (kind refusal, result refused, the customer and the tenant)', async () => {
    const { policy, audits } = await build();
    await refusal(policy.assertOpen('t1', 'c1', 's3'));
    const [entry] = (audits as unknown as { rows: Array<{ kind: string; result: string; actor_id: string; tenant_id: string; what: string }> }).rows;
    expect([entry?.kind, entry?.result, entry?.actor_id, entry?.tenant_id]).toEqual(['refusal', 'refused', 'c1', 't1']);
    expect(entry?.what).not.toMatch(/s3/);
  });

  it('S01 when the refusal entry cannot be written the stage is still refused, never opened', async () => {
    const { source, settings, states, runner } = await build().then((w) => ({ ...w, runner: new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }) }));
    const failing = new StageUnlockPolicy({ source, settings, states, runner, audit: { recordRefusal: async () => { throw new Error('audit store down'); } } });
    expect(await refusal(failing.assertOpen('t1', 'c1', 's2'))).toBeInstanceOf(StageLockedException);
  });

  it('S01 the lock follows the tenant switch: with the order off the same call is let through', async () => {
    const { policy } = await build({ unlockInOrder: false });
    await expect(policy.assertOpen('t1', 'c1', 's3')).resolves.toBeUndefined();
  });
});

describe('TC-CUS03-002-S03 a failed setting or permission lookup refuses (fail closed)', () => {
  it('S03 a failing setting lookup raises PolicyLookupException and no stage is open', async () => {
    const { policy, settings, events } = await build();
    settings.failNext(new Error('settings store down'));
    const e = await refusal(policy.isOpen('t1', 'c1', 's1'));
    expect(e).toBeInstanceOf(PolicyLookupException);
    expect([e.status, e.toBody('r').code]).toEqual([403, 'CHECK_FAILED']);
    expect(events).toEqual(['check_failed']);
  });

  it('S03 a failing stage lookup, a failing programme lookup and a bad answer all raise PolicyLookupException', async () => {
    const a = await build();
    a.states.listByCustomer = async () => { throw new Error('db down'); };
    expect(await refusal(a.policy.isOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
    const b = await build();
    b.source.failNext(new Error('content store down'));
    expect(await refusal(b.policy.isOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
    const c = await build();
    c.settings.answerNext({ unlockInOrder: 'yes' } as never);
    expect(await refusal(c.policy.isOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
    const d = await build();
    d.source.answerNext({ version: 0, stages: [] } as never);
    expect(await refusal(d.policy.isOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
  });

  it('S03 a lookup that takes too long is a refusal, not an open stage', async () => {
    const { policy, settings, events } = await build({ timeoutMs: 20 });
    settings.read = () => new Promise(() => undefined);
    expect(await refusal(policy.isOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
    expect(events).toEqual(['check_timeout']);
  });

  it('S03 assertOpen on a failed lookup refuses too, with the failed-check body and never lets the call through', async () => {
    const { policy, settings } = await build({ unlockInOrder: false });
    settings.failNext(new Error('settings store down'));
    expect(await refusal(policy.assertOpen('t1', 'c1', 's1'))).toBeInstanceOf(PolicyLookupException);
  });

  it('S03 the cause is kept for the log only: the body names no setting, store or stage', async () => {
    const { policy, settings } = await build();
    settings.failNext(new Error('settings store down for tenant t1'));
    const e = await refusal(policy.isOpen('t1', 'c1', 's1'));
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/settings|store|t1|s1/i);
  });
});
