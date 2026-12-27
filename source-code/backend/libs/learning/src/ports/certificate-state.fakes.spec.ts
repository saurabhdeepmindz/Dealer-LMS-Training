/**
 * @file    certificate-state.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in for the certificate state door answers a plain yes or no as the port says, says no for anyone it knows nothing about (another customer or
 * tenant), can be told what to return (seed) and can be told to fail once (failNext).
 */
import { describe, expect, it } from 'vitest';
import { isEarnedAnswer } from './certificate-state.port.js';
import { InMemoryCertificateState } from './certificate-state.fakes.js';

describe('InMemoryCertificateState', () => {
  it('answers the seeded yes or no, and the answer passes the guard', async () => {
    const f = new InMemoryCertificateState();
    f.seed('t1', 'c1', true);
    f.seed('t1', 'c2', false);
    expect(await f.isEarned({ tenantId: 't1', customerId: 'c1' })).toBe(true);
    expect(await f.isEarned({ tenantId: 't1', customerId: 'c2' })).toBe(false);
    expect(isEarnedAnswer(await f.isEarned({ tenantId: 't1', customerId: 'c1' }))).toBe(true);
  });

  it('answers no for a customer or a tenant it knows nothing about', async () => {
    const f = new InMemoryCertificateState();
    f.seed('t1', 'c1', true);
    expect(await f.isEarned({ tenantId: 't1', customerId: 'c9' })).toBe(false);
    expect(await f.isEarned({ tenantId: 't2', customerId: 'c1' })).toBe(false);
  });

  it('fails once when told to, then answers again', async () => {
    const f = new InMemoryCertificateState();
    f.seed('t1', 'c1', true);
    f.failNext(new Error('certificate service down'));
    await expect(f.isEarned({ tenantId: 't1', customerId: 'c1' })).rejects.toThrow('certificate service down');
    await expect(f.isEarned({ tenantId: 't1', customerId: 'c1' })).resolves.toBe(true);
  });
});
