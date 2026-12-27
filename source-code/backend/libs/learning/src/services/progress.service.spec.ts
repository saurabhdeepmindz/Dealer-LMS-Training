/**
 * @file    progress.service.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-03
 * @tc      TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: reading my progress: the progress rows, the stage states with percent and next step, the scores, the rewards and the certificate state are put together
 * for the signed-in customer of the verified tenant only (J01), the same on a second device (J02) and after an exit on a kiosk (J03); another customer's identifier or a
 * changed customer or tenant identifier in the call returns nothing of anyone else (S02, S03); a broken door fails the read and never gives half an answer.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryCertificateState } from '../ports/certificate-state.fakes.js';
import { InMemoryResults } from '../ports/results.fakes.js';
import { InMemoryStageState } from '../ports/stage-state.fakes.js';
import { InMemoryProgressRepository } from '../repositories/progress/in-memory.fakes.js';
import { ProgressService } from './progress.service.js';

const STAGES = [{ stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] }, { stageId: 'st2', name: 'Road', lessonIds: ['l3', 'l4'] }];
const step = (id: string, tenant: string, customer: string, lesson: string, state: string, tip = 0) => ({ id, tenant_id: tenant, customer_id: customer, lesson_id: lesson, state, tip_index: tip, saved_at: '2026-12-27T10:00:00.000Z' }) as never;

async function setup(tenant = 't1') {
  const repo = new InMemoryProgressRepository();
  const stages = new InMemoryStageState();
  const results = new InMemoryResults();
  const certificate = new InMemoryCertificateState();
  for (const t of ['t1', 't2']) stages.seed(t, STAGES);
  await repo.upsertStep('t1', step('p1', 't1', 'c1', 'l1', 'done'));
  await repo.upsertStep('t1', step('p2', 't1', 'c1', 'l2', 'done'));
  await repo.upsertStep('t1', step('p3', 't1', 'c1', 'l3', 'seen', 2));
  await repo.upsertStep('t1', step('p4', 't1', 'c2', 'l1', 'done'));
  await repo.upsertStep('t2', step('q1', 't2', 'c1', 'l1', 'done'));
  results.seed('t1', 'c1', { scores: [{ stageId: 'st1', score: 9, outOf: 10 }], rewards: [{ rewardId: 'r1', name: 'Basics done', earnedAt: '2026-12-27T10:00:00.000Z' }] });
  results.seed('t1', 'c2', { scores: [{ stageId: 'st1', score: 1, outOf: 10 }], rewards: [{ rewardId: 'r9', name: 'Other person reward', earnedAt: '2026-12-27T10:00:00.000Z' }] });
  certificate.seed('t1', 'c2', true);
  const current = { tenant };
  const service = new ProgressService({ tenant: { requireTenant: () => current.tenant }, progress: repo, stages, results, certificate });
  return { service, repo, stages, results, certificate, current };
}

describe('TC-CUS02-004-J01: progress, scores and rewards are held against the customer inside the tenant', () => {
  it('J01 puts together the stage states, percent, next step, scores, rewards and certificate state of the customer', async () => {
    const { service } = await setup();
    const out = await service.read({ customerId: 'c1' });
    expect(out).toEqual({
      percent: 50, stagesStarted: 2, stagesTotal: 2, lessonsDone: 2, lessonsTotal: 4,
      stages: [{ stageId: 'st1', name: 'Basics', state: 'done', lessonsDone: 2, lessonsTotal: 2 }, { stageId: 'st2', name: 'Road', state: 'open', lessonsDone: 0, lessonsTotal: 2 }],
      next: { stageId: 'st2', lessonId: 'l3', tipIndex: 2 },
      scores: [{ stageId: 'st1', score: 9, outOf: 10 }],
      rewards: [{ rewardId: 'r1', name: 'Basics done', earnedAt: '2026-12-27T10:00:00.000Z' }],
      certificateEarned: false,
    });
  });

  it('J01 reads only the tenant of the verified session: the same customer id in another tenant gives that tenant\'s own rows', async () => {
    const { service, current } = await setup();
    current.tenant = 't2';
    const out = await service.read({ customerId: 'c1' });
    expect(out.lessonsDone).toBe(1);
    expect(out.scores).toEqual([]);
    expect(out.rewards).toEqual([]);
  });

  it('J01 a customer with nothing saved sees a fresh start and the first lesson as next', async () => {
    const { service } = await setup();
    const out = await service.read({ customerId: 'new-customer' });
    expect(out).toMatchObject({ percent: 0, lessonsDone: 0, stagesStarted: 0, scores: [], rewards: [], certificateEarned: false, next: { lessonId: 'l1', tipIndex: 0 } });
  });
});

describe('TC-CUS02-004-J02 and TC-CUS02-004-J03: the same progress on any device and after an exit', () => {
  it('J02 a second read (the second device) returns exactly the same progress, scores and rewards', async () => {
    const { service } = await setup();
    expect(await service.read({ customerId: 'c1' })).toEqual(await service.read({ customerId: 'c1' }));
  });

  it('J03 the progress saved before the exit is returned on a phone and the next step is named', async () => {
    const { service, repo } = await setup();
    await repo.upsertStep('t1', step('p5', 't1', 'c1', 'l3', 'done'));
    const out = await service.read({ customerId: 'c1' });
    expect(out.next).toEqual({ stageId: 'st2', lessonId: 'l4', tipIndex: 0 });
    expect(out.lessonsDone).toBe(3);
  });

  it('J03 the certificate state comes from its door', async () => {
    const { service, certificate } = await setup();
    certificate.seed('t1', 'c1', true);
    expect((await service.read({ customerId: 'c1' })).certificateEarned).toBe(true);
  });
});

describe('TC-CUS02-004-S02: another customer\'s record is neither returned nor changed', () => {
  it('S02 the answer of customer 1 holds nothing of customer 2: not its scores, rewards, certificate or lessons', async () => {
    const { service, stages } = await setup();
    const seen: string[] = [];
    const real = stages.statesFor.bind(stages);
    stages.statesFor = async (input) => { seen.push(input.customerId, ...input.steps.map((s) => s.lessonId)); return real(input); };
    const out = await service.read({ customerId: 'c1' });
    expect(JSON.stringify(out)).not.toMatch(/Other person|"score":1,|r9/);
    expect(out.certificateEarned).toBe(false);
    expect(seen).toEqual(['c1', 'l1', 'l2', 'l3']);
  });

  it('S02 the read changes no row', async () => {
    const { service, repo } = await setup();
    const before = JSON.stringify(repo.rows);
    await service.read({ customerId: 'c1' });
    expect(JSON.stringify(repo.rows)).toBe(before);
  });
});

describe('TC-CUS02-004-S03: a changed customer or tenant identifier returns only the own record', () => {
  it('S03 a tenant or other customer identifier in the call is ignored: the tenant is the one of the verified session and the customer is the one given by the guard', async () => {
    const { service } = await setup();
    const forged = { customerId: 'c1', tenantId: 't2', tenant_id: 't2', customer_id: 'c2' } as never;
    const out = await service.read(forged);
    expect(out).toEqual(await service.read({ customerId: 'c1' }));
    expect(out.lessonsDone).toBe(2);
  });

  it('S03 no verified tenant or no customer refuses the read before any data is read', async () => {
    const { service, current } = await setup();
    await expect(service.read({ customerId: '' })).rejects.toThrow(/customer/);
    current.tenant = '';
    await expect(service.read({ customerId: 'c1' })).rejects.toThrow(/tenant/);
  });
});

describe('ProgressService.read: a broken door fails the read', () => {
  it('fails (no half answer) when a door fails or answers a shape the contract does not allow', async () => {
    for (const door of ['stages', 'results', 'certificate'] as const) {
      const s = await setup();
      s[door].failNext(new Error(`${door} down`));
      await expect(s.service.read({ customerId: 'c1' })).rejects.toThrow(`${door} down`);
    }
    const bad = await setup();
    bad.stages.statesFor = async () => ({ percent: 500 }) as never;
    await expect(bad.service.read({ customerId: 'c1' })).rejects.toThrow(/stage states/);
    const badResults = await setup();
    badResults.results.rewardsFor = async () => [{ rewardId: 'r', name: 'x', earnedAt: 'x', mobile: '9876543210' }] as never;
    await expect(badResults.service.read({ customerId: 'c1' })).rejects.toThrow(/rewards/);
  });
});
