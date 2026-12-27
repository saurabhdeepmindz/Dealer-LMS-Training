/**
 * @file    plt01-009-staff-sign-in.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-14
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the five security tests of the story "Platform locks an account after repeated failures and keeps staff passwords
 * and the second step strong", run against the built classes: LockoutPolicy with AccountLockedException, PasswordPolicy with the real
 * common-password file, ResetLinkService, NeutralAnswerPolicy and SecondStepCheck, all on in-memory repositories. Results go to
 * docs/releases/R3/sprints/S05/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BaseException, PasswordHasher, SecureRandom, TokenFactory } from '@libs/common';
import {
  AccountLockedException, BreachedPasswordList, InMemoryCredentialRepository, InMemoryPasswordHistoryRepository, InMemoryResetLinkRepository,
  InMemorySecondStepSecretRepository, InMemorySignInAttemptStateRepository, LockoutPolicy, NeutralAnswerPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck,
} from '@libs/identity';
import { CachePort } from '@libs/infrastructure';

const hasher = new PasswordHasher(undefined, { memoryKib: 64, passes: 1, parallelism: 1 });
const COMMON = BreachedPasswordList.fromText(readFileSync(resolve(import.meta.dirname, '..', '..', 'resources', 'common-passwords.txt'), 'utf8'));
const RULES = () => ({ minLength: 12, maxLength: 128, historyDepth: 3 });
const GOOD = 'a-long-unlisted-phrase-7421';
const errorOf = async (p: Promise<unknown>): Promise<BaseException> => (await p.catch((e: unknown) => e)) as BaseException;

describe('US-PLT01-009 security tests', () => {
  /** @tc TC-PLT01-009-S01 @ac AC-US-PLT01-009-01 @owasp AC-SEC-PLT-39
   * Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. */
  it('TC-PLT01-009-S01 after the stated failures the account is locked for the stated time, is refused with 423, and an administrator or the end of the time unlocks it', async () => {
    const clock = { now: Date.UTC(2026, 11, 27, 10, 0, 0) };
    const audit: string[] = [];
    const policy = new LockoutPolicy(new InMemorySignInAttemptStateRepository(), () => ({ maxFailures: 5, windowSeconds: 900, lockSeconds: 1800 }), { record: async (e) => void audit.push(e.what) }, () => clock.now);
    const signIn = async (): Promise<string> => {
      if (await policy.isLocked('t1', 'a1')) throw new AccountLockedException();
      await policy.recordFailure('t1', 'a1');
      return 'wrong proof';
    };
    for (let i = 0; i < 5; i += 1) expect(await signIn()).toBe('wrong proof');
    const refused = await errorOf(signIn());
    expect(refused).toBeInstanceOf(AccountLockedException);
    expect(refused.status).toBe(423);
    expect(JSON.stringify(refused.toBody('r'))).not.toMatch(/a1|t1|18[0-9]{2}|10:30/);
    expect(await policy.isLocked('t1', 'other-account')).toBe(false);

    await policy.unlock('t1', 'a1', 'admin-1');
    expect(await signIn()).toBe('wrong proof');
    for (let i = 0; i < 4; i += 1) await signIn();
    expect(await policy.isLocked('t1', 'a1')).toBe(true);
    clock.now += 1800 * 1000;
    expect(await policy.isLocked('t1', 'a1')).toBe(false);
    expect(audit.filter((w) => /locked after 5/.test(w))).toHaveLength(2);
    expect(audit.some((w) => /unlocked/.test(w))).toBe(true);
  });

  /** @tc TC-PLT01-009-S02 @ac AC-US-PLT01-009-02 @owasp AC-SEC-PLT-40
   * Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. */
  it('TC-PLT01-009-S02 a policy-breaking or repeated password is refused; a reset link works once and expires', async () => {
    const links = new InMemoryResetLinkRepository();
    const credentials = new InMemoryCredentialRepository();
    const history = new InMemoryPasswordHistoryRepository();
    const policy = new PasswordPolicy(hasher, COMMON, history, RULES);
    const clock = { now: Date.UTC(2026, 11, 27, 10, 0, 0) };
    const ended: string[] = [];
    let n = 0;
    const service = new ResetLinkService(
      new TokenFactory(new SecureRandom(), { getKey: async () => Buffer.alloc(32, 9) }), links, policy, hasher, credentials, history,
      { end: async (_t, reason) => void ended.push(reason) }, { run: (work) => work() }, () => ({ ttlSeconds: 1800 }), () => clock.now, () => `id-${(n += 1)}`,
    );
    const first = await service.create('t1', 'a1');
    expect((await errorOf(service.redeem('t1', first.value, 'short'))).status).toBe(422);
    await service.redeem('t1', first.value, GOOD);
    expect(ended).toEqual(['password-reset']);
    expect((await errorOf(service.redeem('t1', first.value, 'another-long-unlisted-phrase-2'))).code).toBe('RESET_LINK_INVALID');
    const second = await service.create('t1', 'a1');
    expect((await errorOf(service.redeem('t1', second.value, GOOD))).code).toBe('PASSWORD_REFUSED');
    const third = await service.create('t1', 'a1');
    clock.now += 1800 * 1000;
    expect((await errorOf(service.redeem('t1', third.value, 'yet-another-long-unlisted-phrase-3'))).code).toBe('RESET_LINK_INVALID');
    expect(JSON.stringify([...links.rows.values()])).not.toContain(first.value);
  });

  /** @tc TC-PLT01-009-S03 @ac AC-US-PLT01-009-03 @owasp AC-SEC-PLT-42
   * Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. */
  it('TC-PLT01-009-S03 requests are limited and the answer is the same for a known and an unknown account', async () => {
    class MemoryCache extends CachePort {
      readonly counts = new Map<string, number>();
      override async incrementWithExpiry(key: string): Promise<number> {
        const n = (this.counts.get(key) ?? 0) + 1;
        this.counts.set(key, n);
        return n;
      }
    }
    const fresh = () => {
      const clock = { ms: 0 };
      const policy = new NeutralAnswerPolicy(new MemoryCache(), () => ({ limit: 3, windowSeconds: 60, minDurationMs: 200 }), () => clock.ms, async (ms) => { clock.ms += ms; });
      const ask = (identifier: string, exists: boolean, source = '10.0.0.1', kind: 'sign-in' | 'reset' = 'sign-in') =>
        policy.respond({ tenantId: 't1', kind, identifier, source }, async () => ({ accountExists: exists, ok: false }));
      return { ask, clock };
    };
    const a = fresh();
    const known = await a.ask('real@example.test', true);
    const unknown = await a.ask('ghost@example.test', false, '10.0.0.2');
    expect(unknown).toEqual(known);
    expect(a.clock.ms).toBe(400);
    expect(await a.ask('real@example.test', true, '10.0.0.3', 'reset')).toEqual(await a.ask('ghost@example.test', false, '10.0.0.4', 'reset'));

    const real = fresh();
    for (let i = 0; i < 3; i += 1) await real.ask('real@example.test', true, `10.1.0.${i}`);
    const limitedReal = await errorOf(real.ask('real@example.test', true, '10.1.0.9'));
    const ghost = fresh();
    for (let i = 0; i < 3; i += 1) await ghost.ask('ghost@example.test', false, `10.1.0.${i}`);
    const limitedGhost = await errorOf(ghost.ask('ghost@example.test', false, '10.1.0.9'));
    expect(limitedReal.status).toBe(429);
    expect(limitedGhost.toBody('r')).toEqual(limitedReal.toBody('r'));
  });

  /** @tc TC-PLT01-009-S04 @ac AC-US-PLT01-009-04 @owasp AC-SEC-PLT-44
   * Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. */
  it('TC-PLT01-009-S04 a password on the common-password file is refused with the standard error and the rule in words', async () => {
    const policy = new PasswordPolicy(hasher, COMMON, new InMemoryPasswordHistoryRepository(), () => ({ minLength: 8, maxLength: 128, historyDepth: 3 }));
    for (const pw of ['password123', 'Welcome1234', 'QWERTYUIOP12', 'admin@123']) {
      const err = await errorOf(policy.assertAcceptable('t1', 'a1', pw));
      expect(err).toBeInstanceOf(BaseException);
      expect(err.status).toBe(422);
      expect(err.code).toBe('PASSWORD_REFUSED');
      expect(err.fields[0]).toMatchObject({ field: 'password' });
      expect(err.fields[0]!.message).toContain('common or breached');
      expect(JSON.stringify(err.toBody('r'))).not.toContain(pw);
    }
    await expect(policy.assertAcceptable('t1', 'a1', GOOD)).resolves.toBeUndefined();
  });

  /** @tc TC-PLT01-009-S05 @ac AC-US-PLT01-009-05 @owasp AC-SEC-PLT-45
   * Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). */
  it('TC-PLT01-009-S05 a most privileged role must give a second proof (a right code passes, a wrong one does not), unless a reason is recorded', async () => {
    const secrets = new InMemorySecondStepSecretRepository();
    secrets.seed({ tenantId: 't1', accountId: 'admin-1', secretRef: 'ref', enrolledAt: '2026-12-27T10:00:00.000Z' });
    const options = { privilegedRoles: ['platform-administrator'], waivers: {} as Record<string, string>, stepSeconds: 30, digits: 6, window: 1 };
    const check = new SecondStepCheck(secrets, async () => Buffer.from('12345678901234567890', 'ascii'), () => options, () => 59_000);
    expect(check.isRequired('platform-administrator')).toBe(true);
    expect(check.isRequired('dealer-staff')).toBe(false);
    expect(await check.verify('t1', 'admin-1', '287082')).toBe(true);
    expect(await check.verify('t1', 'admin-1', '000000')).toBe(false);
    expect(await check.verify('t1', 'someone-without-a-second-step', '287082')).toBe(false);
    const waived = new SecondStepCheck(secrets, async () => Buffer.alloc(20), () => ({ ...options, waivers: { 'platform-administrator': 'break-glass account, approved in the risk register' } }), () => 0);
    expect(waived.isRequired('platform-administrator')).toBe(false);
    expect(waived.waiverFor('platform-administrator')).toContain('risk register');
  });
});
