/**
 * @file    reset-link.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-07
 * @tc      TC-PLT01-009-S02
 * @ac      AC-US-PLT01-009-02
 * @owasp   A07 AC-SEC-PLT-40
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a reset link works once and expires; only its hash is stored; setting the new password, using the link and ending
 * the sessions of the account happen together or not at all; a password that breaks the policy is refused and leaves the link usable.
 */
import { describe, expect, it } from 'vitest';
import { BaseException, PasswordHasher, SecureRandom, TokenFactory } from '@libs/common';
import { Credential } from '../models/credential.model.js';
import { InMemoryCredentialRepository } from '../repositories/credential/index.js';
import { InMemoryPasswordHistoryRepository } from '../repositories/password-history/index.js';
import { InMemoryResetLinkRepository } from '../repositories/reset-link/index.js';
import { BreachedPasswordList } from './breached-password-list.service.js';
import { PasswordPolicy } from './password-policy.service.js';
import { ResetLinkService } from './reset-link.service.js';

const hasher = new PasswordHasher(undefined, { memoryKib: 64, passes: 1, parallelism: 1 });
const tokens = new TokenFactory(new SecureRandom(), { getKey: async () => Buffer.alloc(32, 7) });
const NEW = 'a-long-unlisted-phrase-7421';

function world(over: { failCredentials?: boolean } = {}) {
  const links = new InMemoryResetLinkRepository();
  const baseCredentials = new InMemoryCredentialRepository();
  const history = new InMemoryPasswordHistoryRepository();
  const credentials = over.failCredentials ? { save: async (_c: Credential): Promise<void> => { throw new Error('disk full'); } } : baseCredentials;
  const ended: { target: unknown; reason: string }[] = [];
  const clock = { now: Date.UTC(2026, 11, 27, 10, 0, 0) };
  let n = 0;
  const transaction = {
    async run<T>(work: () => Promise<T>): Promise<T> {
      const saved = { l: new Map(links.rows), c: new Map(baseCredentials.rows), h: new Map(history.rows), e: [...ended] };
      try {
        return await work();
      } catch (e) {
        links.rows.clear(); saved.l.forEach((v, k) => links.rows.set(k, v));
        baseCredentials.rows.clear(); saved.c.forEach((v, k) => baseCredentials.rows.set(k, v));
        history.rows.clear(); saved.h.forEach((v, k) => history.rows.set(k, v));
        ended.length = 0; ended.push(...saved.e);
        throw e;
      }
    },
  };
  const policy = new PasswordPolicy(hasher, new BreachedPasswordList(['password1234']), history, () => ({ minLength: 12, maxLength: 128, historyDepth: 3 }));
  const service = new ResetLinkService(
    tokens, links, policy, hasher, credentials, history, { end: async (target, reason) => void ended.push({ target, reason }) }, transaction,
    () => ({ ttlSeconds: 1800 }), () => clock.now, () => `id-${(n += 1)}`,
  );
  return { service, links, baseCredentials, history, ended, clock };
}
const code = async (p: Promise<unknown>): Promise<string> => ((await p.catch((e: unknown) => e)) as BaseException).code;

describe('ResetLinkService.create', () => {
  it('gives a long random value to send, and stores only its hash with an expiry', async () => {
    const { service, links, clock } = world();
    const { value } = await service.create('t1', 'a1');
    expect(value.length).toBeGreaterThanOrEqual(43);
    const row = [...links.rows.values()][0]!;
    expect(row.tokenHash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(row)).not.toContain(value);
    expect(row.expiresAt).toBe(new Date(clock.now + 1800 * 1000).toISOString());
    expect(row.usedAt).toBeNull();
  });

  it('gives a different value each time', async () => {
    const { service } = world();
    expect((await service.create('t1', 'a1')).value).not.toBe((await service.create('t1', 'a1')).value);
  });
});

describe('ResetLinkService.redeem', () => {
  it('sets the new password (as a hash), keeps it in the history, uses the link, and ends every session of the account', async () => {
    const { service, links, baseCredentials, history, ended } = world();
    const { value } = await service.create('t1', 'a1');
    await service.redeem('t1', value, NEW);
    const saved = [...baseCredentials.rows.values()][0]!;
    expect(saved).toMatchObject({ tenant_id: 't1', owner_id: 'a1', kind: 'password' });
    expect(await hasher.verify(NEW, saved.hash)).toBe(true);
    expect(saved.hash).not.toContain(NEW);
    expect(await history.recent('t1', 'a1', 3)).toEqual([saved.hash]);
    expect([...links.rows.values()][0]!.usedAt).not.toBeNull();
    expect(ended).toEqual([{ target: { tenantId: 't1', ownerId: 'a1' }, reason: 'password-reset' }]);
  });

  it('works once: the same link a second time is refused, and nothing more is written', async () => {
    const { service, baseCredentials, ended } = world();
    const { value } = await service.create('t1', 'a1');
    await service.redeem('t1', value, NEW);
    expect(await code(service.redeem('t1', value, 'another-long-unlisted-phrase-1'))).toBe('RESET_LINK_INVALID');
    expect(baseCredentials.rows.size).toBe(1);
    expect(ended).toHaveLength(1);
  });

  it('refuses an expired link (the end moment itself is already expired)', async () => {
    const { service, clock } = world();
    const { value } = await service.create('t1', 'a1');
    clock.now += 1800 * 1000 - 1;
    await expect(service.redeem('t1', value, NEW)).resolves.toBeUndefined();
    const second = await service.create('t1', 'a2');
    clock.now += 1800 * 1000;
    expect(await code(service.redeem('t1', second.value, NEW))).toBe('RESET_LINK_INVALID');
  });

  it('refuses an unknown value, a value of another tenant and an empty value, all with the same answer', async () => {
    const { service } = world();
    const { value } = await service.create('t1', 'a1');
    expect(await code(service.redeem('t1', 'not-a-real-value', NEW))).toBe('RESET_LINK_INVALID');
    expect(await code(service.redeem('t2', value, NEW))).toBe('RESET_LINK_INVALID');
    expect(await code(service.redeem('t1', '', NEW))).toBe('RESET_LINK_INVALID');
  });

  it('refuses a password that breaks the policy or repeats a recent one, and leaves the link usable', async () => {
    const { service, links, history } = world();
    const { value } = await service.create('t1', 'a1');
    expect(await code(service.redeem('t1', value, 'password1234'))).toBe('PASSWORD_REFUSED');
    expect(await code(service.redeem('t1', value, 'short'))).toBe('PASSWORD_REFUSED');
    expect([...links.rows.values()][0]!.usedAt).toBeNull();
    await service.redeem('t1', value, NEW);
    const second = await service.create('t1', 'a1');
    expect(await code(service.redeem('t1', second.value, NEW))).toBe('PASSWORD_REFUSED');
    expect(await history.recent('t1', 'a1', 5)).toHaveLength(1);
  });

  it('rollback: when the write of the new password fails, the link is not used and no session is ended', async () => {
    const { service, links, ended, history } = world({ failCredentials: true });
    const { value } = await service.create('t1', 'a1');
    await expect(service.redeem('t1', value, NEW)).rejects.toThrow(/disk full/);
    expect([...links.rows.values()][0]!.usedAt).toBeNull();
    expect(ended).toEqual([]);
    expect(await history.recent('t1', 'a1', 5)).toEqual([]);
  });

  it('is refused for an empty tenant', async () => {
    await expect(world().service.redeem('', 'x', NEW)).rejects.toThrow(/tenant/);
  });
});

describe('ResetLinkService settings', () => {
  it('refuses a life time that is not a whole number of seconds above zero', async () => {
    const w = world();
    const bad = new ResetLinkService(tokens, w.links, {} as never, hasher, w.baseCredentials, w.history, { end: async () => undefined }, { run: (f) => f() }, () => ({ ttlSeconds: 0 }), () => 0, () => 'x');
    await expect(bad.create('t1', 'a1')).rejects.toThrow(/settings/);
  });
});
