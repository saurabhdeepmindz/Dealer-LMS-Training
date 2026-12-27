/**
 * @file    access-token.service.spec.ts
 * @module  Core
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-01
 * @tc      TC-PLT01-010-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a short-lived signed access token; a token of one audience never opens the other; an old, changed
 * or unsigned token is refused with the same fixed answer.
 */
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SessionExpiredException } from '@libs/identity';
import { AccessTokenService } from './access-token.service.js';

const KEY = Buffer.alloc(32, 6);
const keys = { async getKey(name: string) { if (name !== 'access-token-signing') throw new Error('wrong key name'); return KEY; } };
const NOW = Date.parse('2026-12-27T10:00:00.000Z');
const make = (now = NOW, seconds = 300) => new AccessTokenService(keys, () => now, { accessTokenSeconds: seconds });
const claims = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1', sessionId: 's-1', audience: 'customer-api' };
const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
const sign = (h: string, p: string) => createHmac('sha256', KEY).update(`${h}.${p}`).digest('base64url');

describe('AccessTokenService.issue and verify', () => {
  it('gives back the claims it was issued with', async () => {
    const token = await make().issue(claims);
    expect(token.split('.')).toHaveLength(3);
    const out = await make().verify(token, 'customer-api');
    expect(out).toMatchObject({ userId: 'u-1', tenantId: 't-1', unitId: 'unit-1', sessionId: 's-1', audience: 'customer-api' });
    expect(out.expiresAt - out.issuedAt).toBe(300);
  });

  it('works without a unit', async () => {
    const { unitId: _u, ...noUnit } = claims;
    const out = await make().verify(await make().issue(noUnit), 'customer-api');
    expect(out.unitId).toBeUndefined();
  });

  it('refuses a token of the other audience (customer token never opens admin)', async () => {
    const token = await make().issue(claims);
    await expect(make().verify(token, 'admin-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('is valid right up to the end of its time and refused from then on (the limit is the configured seconds)', async () => {
    const token = await make().issue(claims);
    await expect(make(NOW + 299_000).verify(token, 'customer-api')).resolves.toBeDefined();
    await expect(make(NOW + 300_000).verify(token, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(make(NOW + 86_400_000).verify(token, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses a token issued in the future (clock cannot be set by the caller)', async () => {
    const token = await make(NOW + 600_000).issue(claims);
    await expect(make().verify(token, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses a changed payload, a changed signature and a token signed with another key', async () => {
    const token = await make().issue(claims);
    const [h, p, s] = token.split('.') as [string, string, string];
    const forged = b64({ ...JSON.parse(Buffer.from(p, 'base64url').toString()), sid: 's-other' });
    await expect(make().verify(`${h}.${forged}.${s}`, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(make().verify(`${h}.${p}.${s.slice(0, -2)}AA`, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    const other = createHmac('sha256', Buffer.alloc(32, 1)).update(`${h}.${p}`).digest('base64url');
    await expect(make().verify(`${h}.${p}.${other}`, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses the "none" algorithm and any algorithm other than HS256, even with a good signature for its text', async () => {
    const p = b64({ sub: 'u-1', tid: 't-1', sid: 's-1', aud: 'customer-api', iat: NOW / 1000, exp: NOW / 1000 + 300 });
    const none = b64({ alg: 'none', typ: 'JWT' });
    await expect(make().verify(`${none}.${p}.`, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    const hs512 = b64({ alg: 'HS512', typ: 'JWT' });
    await expect(make().verify(`${hs512}.${p}.${sign(hs512, p)}`, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('refuses malformed input without throwing anything else', async () => {
    for (const bad of ['', 'abc', 'a.b', 'a.b.c.d', '...', null as unknown as string, 5 as unknown as string, 'x'.repeat(5000)]) {
      await expect(make().verify(bad, 'customer-api')).rejects.toBeInstanceOf(SessionExpiredException);
    }
  });

  it('uses the same fixed answer for every refusal (no hint what was wrong)', async () => {
    const token = await make().issue(claims);
    const a = await make().verify(token, 'admin-api').catch((e: SessionExpiredException) => e.toBody('r'));
    const b = await make().verify('garbage', 'customer-api').catch((e: SessionExpiredException) => e.toBody('r'));
    expect(a).toEqual(b);
  });

  it('refuses to issue with a missing field, a non-positive time or a key under 32 bytes', async () => {
    for (const k of ['userId', 'tenantId', 'sessionId', 'audience'] as const) await expect(make().issue({ ...claims, [k]: '' })).rejects.toThrow();
    expect(() => make(NOW, 0)).toThrow();
    const weak = new AccessTokenService({ async getKey() { return Buffer.alloc(8); } }, () => NOW, { accessTokenSeconds: 300 });
    await expect(weak.issue(claims)).rejects.toThrow();
  });
});
