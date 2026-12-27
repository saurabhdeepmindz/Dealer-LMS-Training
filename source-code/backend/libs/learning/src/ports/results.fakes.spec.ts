/**
 * @file    results.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in for the results door answers as the port says (every answer passes the guards), keeps each tenant and customer apart, can be told what to
 * return (seed) and can be told to fail once (failNext).
 */
import { describe, expect, it } from 'vitest';
import { isRewardList, isScoreList } from './results.port.js';
import { InMemoryResults } from './results.fakes.js';

const SCORES = [{ stageId: 'st1', score: 8, outOf: 10 }];
const REWARDS = [{ rewardId: 'r1', name: 'Safe rider', earnedAt: '2026-12-27T10:00:00.000Z' }];
const make = () => { const f = new InMemoryResults(); f.seed('t1', 'c1', { scores: SCORES, rewards: REWARDS }); return f; };

describe('InMemoryResults', () => {
  it('answers the seeded scores and rewards, and both pass the guards', async () => {
    const f = make();
    const scores = await f.scoresFor({ tenantId: 't1', customerId: 'c1' });
    const rewards = await f.rewardsFor({ tenantId: 't1', customerId: 'c1' });
    expect(scores).toEqual(SCORES);
    expect(rewards).toEqual(REWARDS);
    expect(isScoreList(scores) && isRewardList(rewards)).toBe(true);
  });

  it('answers empty lists for a customer or a tenant it knows nothing about: no result of another customer or tenant', async () => {
    const f = make();
    for (const who of [{ tenantId: 't1', customerId: 'c2' }, { tenantId: 't2', customerId: 'c1' }]) {
      expect(await f.scoresFor(who)).toEqual([]);
      expect(await f.rewardsFor(who)).toEqual([]);
    }
  });

  it('seeds scores or rewards alone, and gives copies so a caller cannot change the stand-in', async () => {
    const f = new InMemoryResults();
    f.seed('t1', 'c1', { scores: SCORES });
    expect(await f.rewardsFor({ tenantId: 't1', customerId: 'c1' })).toEqual([]);
    const got = (await f.scoresFor({ tenantId: 't1', customerId: 'c1' })) as unknown as Array<{ score: number }>;
    got[0]!.score = 0;
    expect((await f.scoresFor({ tenantId: 't1', customerId: 'c1' }))[0]?.score).toBe(8);
  });

  it('fails once when told to, on the next call whichever it is, then answers again', async () => {
    const f = make();
    f.failNext(new Error('assessment down'));
    await expect(f.scoresFor({ tenantId: 't1', customerId: 'c1' })).rejects.toThrow('assessment down');
    await expect(f.scoresFor({ tenantId: 't1', customerId: 'c1' })).resolves.toEqual(SCORES);
    f.failNext(new Error('reward down'));
    await expect(f.rewardsFor({ tenantId: 't1', customerId: 'c1' })).rejects.toThrow('reward down');
  });
});
