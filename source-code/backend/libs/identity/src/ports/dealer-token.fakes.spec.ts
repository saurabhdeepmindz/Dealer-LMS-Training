/**
 * @file    dealer-token.fakes.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in answers as the port says and can be told what to return (seed, failNext).
 */
import { describe, expect, it } from 'vitest';
import { InMemoryDealerTokenVerifier } from './dealer-token.fakes.js';
import { isDealerTokenAnswer } from './dealer-token.port.js';

const answer = { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true };

describe('InMemoryDealerTokenVerifier', () => {
  it('gives the seeded answer for a seeded token, and a copy of it', async () => {
    const v = new InMemoryDealerTokenVerifier();
    v.seed('tok-1', answer);
    const got = await v.verify('tok-1');
    expect(isDealerTokenAnswer(got)).toBe(true);
    expect(got).toEqual(answer);
    expect(got).not.toBe(answer);
  });

  it('gives null for a token that was not seeded, as for a changed one', async () => {
    const v = new InMemoryDealerTokenVerifier();
    v.seed('tok-1', answer);
    expect(await v.verify('tok-1x')).toBeNull();
    expect(await v.verify('')).toBeNull();
  });

  it('refuses to seed an answer that breaks the contract or an empty token', () => {
    const v = new InMemoryDealerTokenVerifier();
    expect(() => v.seed('tok', { ...answer, tenantId: '' })).toThrow(/contract/);
    expect(() => v.seed('', answer)).toThrow(/token/);
  });

  it('failNext makes the next call fail once, then it works again; every ask is kept', async () => {
    const v = new InMemoryDealerTokenVerifier();
    v.seed('tok-1', answer);
    v.failNext();
    await expect(v.verify('tok-1')).rejects.toThrow(/unavailable/);
    expect(await v.verify('tok-1')).toEqual(answer);
    expect(v.asked).toEqual(['tok-1', 'tok-1']);
  });
});
