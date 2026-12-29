/**
 * @file    password-callers.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: every caller of the password hasher refuses a wrong or a reused password. A check that is not awaited
 * would always pass, so each test fails in that case. The callers: PasswordPolicy.check calls verify,
 * ResetLinkService.redeem calls hash; nothing calls verifyDummy yet. All values are made up.
 */
import { describe, expect, it } from 'vitest';
import { BaseException, PasswordHasher, SecureRandom, TokenFactory } from '@libs/common';
import {
  BreachedPasswordList, InMemoryCredentialRepository, InMemoryPasswordHistoryRepository, InMemoryResetLinkRepository, PasswordPolicy, ResetLinkService,
} from '@libs/identity';

const hasher = new PasswordHasher(undefined, { memoryKib: 64, passes: 1, parallelism: 1 });
const RULES = () => ({ minLength: 12, maxLength: 128, historyDepth: 3 });
const PAST = ['made-up-password-first-1', 'made-up-password-second-2', 'made-up-password-third-3'];
const NEW = 'made-up-password-new-4';

async function world() {
  const history = new InMemoryPasswordHistoryRepository();
  const credentials = new InMemoryCredentialRepository();
  const links = new InMemoryResetLinkRepository();
  for (const [i, password] of PAST.entries()) {
    await history.add({ id: `p${i}`, tenantId: 't1', accountId: 'a1', hash: await hasher.hash(password), createdAt: new Date(Date.UTC(2026, 11, i + 1)).toISOString() });
  }
  const policy = new PasswordPolicy(hasher, new BreachedPasswordList([]), history, RULES);
  let n = 0;
  const service = new ResetLinkService(
    new TokenFactory(new SecureRandom(), { getKey: async () => Buffer.alloc(32, 3) }), links, policy, hasher, credentials, history,
    { end: async () => undefined }, { run: (work) => work() }, () => ({ ttlSeconds: 1800 }), () => Date.UTC(2026, 11, 27), () => `id-${(n += 1)}`,
  );
  return { policy, service, credentials };
}

describe('DEF-PLT-003 PasswordPolicy.check, the caller of verify', () => {
  it.each(PAST)('refuses the reused password %s, wherever it is in the history', async (password) => {
    expect(await (await world()).policy.check('t1', 'a1', password)).toMatchObject({ ok: false, code: 'recent' });
  });

  it('accepts a password that is in none of them', async () => {
    expect(await (await world()).policy.check('t1', 'a1', NEW)).toEqual({ ok: true });
  });
});

describe('DEF-PLT-003 ResetLinkService.redeem, the caller of hash', () => {
  it('stores a hash that accepts the new password and refuses a wrong one', async () => {
    const { service, credentials } = await world();
    await service.redeem('t1', (await service.create('t1', 'a1')).value, NEW);
    const stored = [...credentials.rows.values()][0]!.hash;
    expect(typeof stored).toBe('string');
    expect(await hasher.verify(NEW, stored)).toBe(true);
    expect(await hasher.verify('made-up-password-new-5', stored)).toBe(false);
  });

  it('refuses a reused password, both an old one and the one just set', async () => {
    const { service } = await world();
    const link = (await service.create('t1', 'a1')).value;
    await expect(service.redeem('t1', link, PAST[1]!)).rejects.toMatchObject({ code: 'PASSWORD_REFUSED' });
    await service.redeem('t1', link, NEW);
    const second = (await service.create('t1', 'a1')).value;
    await expect(service.redeem('t1', second, NEW)).rejects.toBeInstanceOf(BaseException);
  });
});

describe('DEF-PLT-003 verifyDummy, used for an account that does not exist', () => {
  it.each(['made-up-password-first-1', 'dummy-secret-for-unknown-accounts', ''])('refuses every password (%#)', async (password) => {
    expect(await hasher.verifyDummy(password)).toBe(false);
  });
});
