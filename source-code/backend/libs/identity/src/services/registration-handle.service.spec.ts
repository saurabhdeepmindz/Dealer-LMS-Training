/**
 * @file    registration-handle.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the handle is signed with the handle key, only the keyed hash of the random part is kept, and a changed, cut, empty or foreign handle gives the standard refusal and no data.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';
import { REGISTRATION_HANDLE_KEY, RegistrationHandle } from './registration-handle.service.js';

const keys = (seed = 3) => ({ async getKey(name: string) { return Buffer.alloc(32, name === REGISTRATION_HANDLE_KEY ? seed : 9); } });
const make = (seed = 3) => new RegistrationHandle(new TokenFactory(new SecureRandom(), keys()), new HmacSigner(keys(seed)));
const TENANT = '11111111-2222-3333-4444-555555555555';

describe('RegistrationHandle.issue', () => {
  it('gives a handle of tenant, random part and signature, and the keyed hash of the random part', async () => {
    const { handle, hash } = await make().issue(TENANT);
    const [tenant, value, signature] = handle.split('.');
    expect(tenant).toBe(TENANT);
    expect(value!.length).toBeGreaterThanOrEqual(43);
    expect(signature).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain(value!);
    expect(handle).toMatch(/^[A-Za-z0-9._-]+$/);
  });

  it('gives a different handle and hash each time', async () => {
    const a = await make().issue(TENANT);
    const b = await make().issue(TENANT);
    expect(a.handle).not.toBe(b.handle);
    expect(a.hash).not.toBe(b.hash);
  });

  it('refuses a missing tenant', async () => {
    await expect(make().issue('')).rejects.toThrow(/tenant/);
    await expect(make().issue('a.b')).rejects.toThrow(/tenant/);
  });
});

describe('RegistrationHandle.open', () => {
  it('gives back the tenant and the same hash that issue gave', async () => {
    const svc = make();
    const { handle, hash } = await svc.issue(TENANT);
    expect(await svc.open(handle)).toEqual({ tenantId: TENANT, hash });
  });

  it('refuses a changed tenant, a changed random part and a changed signature with the standard refusal', async () => {
    const svc = make();
    const { handle } = await svc.issue(TENANT);
    const [t, v, s] = handle.split('.') as [string, string, string];
    const tampered = [`${t.replace('1', '2')}.${v}.${s}`, `${t}.${v.slice(0, -1)}${v.endsWith('A') ? 'B' : 'A'}.${s}`, `${t}.${v}.${s.slice(0, -1)}${s.endsWith('0') ? '1' : '0'}`];
    for (const bad of tampered) await expect(svc.open(bad)).rejects.toBeInstanceOf(InvalidDealerTokenException);
  });

  it('refuses a handle signed with another key', async () => {
    const { handle } = await make(3).issue(TENANT);
    await expect(make(4).open(handle)).rejects.toBeInstanceOf(InvalidDealerTokenException);
  });

  it('refuses a missing, empty, cut, over-long or not-text handle and gives no data', async () => {
    const svc = make();
    for (const bad of [undefined, null, '', 'a', 'a.b', 'a.b.c.d', `${TENANT}..${'0'.repeat(64)}`, 42, {}, `${TENANT}.${'x'.repeat(200)}.${'0'.repeat(64)}`, '<script>.<script>.<script>']) {
      const err = (await svc.open(bad).catch((e: unknown) => e)) as InvalidDealerTokenException;
      expect(err).toBeInstanceOf(InvalidDealerTokenException);
      expect(err.status).toBe(403);
    }
  });

  it('refuses when the key service fails, and never says why', async () => {
    const broken = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys()), new HmacSigner({ async getKey() { throw new Error('key service down: secret detail'); } }));
    const { handle } = await make().issue(TENANT);
    const err = (await broken.open(handle).catch((e: unknown) => e)) as InvalidDealerTokenException;
    expect(err).toBeInstanceOf(InvalidDealerTokenException);
    expect(err.message).not.toMatch(/secret|key service/);
  });
});
