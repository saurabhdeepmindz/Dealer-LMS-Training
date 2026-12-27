/**
 * @file    media-address.fakes.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: FakeMediaAddress stands in for the file service of the content epic: it gives a short-lived signed address for a file a test made available, gives nothing for a file that is not available or belongs to another tenant, does not serve an address after its time limit, and can be told to fail once.
 */
import { describe, expect, it } from 'vitest';
import { FakeMediaAddress } from './media-address.fakes.js';
import { isSignedAddress } from './media-address.port.js';

const make = () => {
  let now = Date.parse('2026-12-28T10:00:00.000Z');
  const fake = new FakeMediaAddress({ now: () => now });
  fake.seed('t1', ['f1', 'f2']);
  return { fake, tick: (ms: number) => { now += ms; } };
};

describe('FakeMediaAddress', () => {
  it('gives an address with a time limit that is the given life from now, in the shape of the contract', async () => {
    const { fake } = make();
    const a = await fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 300 });
    expect(isSignedAddress(a)).toBe(true);
    expect(a?.expiresAt).toBe('2026-12-28T10:05:00.000Z');
  });

  it('gives a different address for each call, so one address cannot be reused for another file', async () => {
    const { fake } = make();
    const a = await fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 60 });
    const b = await fake.signedAddress({ tenantId: 't1', fileId: 'f2', ttlSeconds: 60 });
    expect(a?.address).not.toBe(b?.address);
  });

  it('gives nothing for a file that is not available and for a file of another tenant', async () => {
    const { fake } = make();
    fake.seed('t2', ['g1']);
    expect(await fake.signedAddress({ tenantId: 't1', fileId: 'nope', ttlSeconds: 60 })).toBeUndefined();
    expect(await fake.signedAddress({ tenantId: 't1', fileId: 'g1', ttlSeconds: 60 })).toBeUndefined();
    expect(await fake.signedAddress({ tenantId: 't3', fileId: 'f1', ttlSeconds: 60 })).toBeUndefined();
  });

  it('refuses a life that is not a whole number of seconds from 1 to 3600', async () => {
    const { fake } = make();
    for (const ttlSeconds of [0, -5, 1.5, 3601, Number.NaN]) await expect(fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds })).rejects.toThrow(/life/);
  });

  it('serves an address until its time limit and not after it', async () => {
    const { fake, tick } = make();
    const a = await fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 60 });
    expect(fake.redeem('t1', a?.address as string)).toBe('f1');
    tick(59_000);
    expect(fake.redeem('t1', a?.address as string)).toBe('f1');
    tick(1_000);
    expect(fake.redeem('t1', a?.address as string)).toBeUndefined();
  });

  it('does not serve an address that was never given, one of another tenant or one that was changed', async () => {
    const { fake } = make();
    const a = await fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 60 });
    expect(fake.redeem('t1', '/signed-files/zz')).toBeUndefined();
    expect(fake.redeem('t2', a?.address as string)).toBeUndefined();
    expect(fake.redeem('t1', (a?.address as string) + 'x')).toBeUndefined();
  });

  it('refuses to be seeded without a tenant, and fails once when told to', async () => {
    const { fake } = make();
    expect(() => fake.seed(' ', ['f1'])).toThrow(/tenant/);
    fake.failNext(new Error('file service down'));
    await expect(fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 60 })).rejects.toThrow('file service down');
    expect(await fake.signedAddress({ tenantId: 't1', fileId: 'f1', ttlSeconds: 60 })).toBeDefined();
  });
});
