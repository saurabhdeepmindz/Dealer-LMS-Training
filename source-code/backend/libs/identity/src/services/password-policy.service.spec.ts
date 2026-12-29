/**
 * @file    password-policy.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-04
 * @tc      TC-PLT01-009-S02, TC-PLT01-009-S04
 * @ac      AC-US-PLT01-009-02, AC-US-PLT01-009-04
 * @owasp   A07 AC-SEC-PLT-44
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a new password is refused when it is too short, too long, on the common-password list or the same as one of the
 * recent ones; the answer names the rule in words and never repeats the password.
 */
import { describe, expect, it } from 'vitest';
import { BaseException, PasswordHasher } from '@libs/common';
import { InMemoryPasswordHistoryRepository } from '../repositories/password-history/index.js';
import { BreachedPasswordList } from './breached-password-list.service.js';
import { PasswordPolicy } from './password-policy.service.js';

const hasher = new PasswordHasher(undefined, { memoryKib: 64, passes: 1, parallelism: 1 });
const RULES = { minLength: 12, maxLength: 128, historyDepth: 3 };
const GOOD = 'a-long-unlisted-phrase-7421';

async function make() {
  const history = new InMemoryPasswordHistoryRepository();
  const policy = new PasswordPolicy(hasher, new BreachedPasswordList(['password1234', 'Welcome-2026-x']), history, () => RULES);
  const remember = async (id: string, pw: string, day: number) =>
    history.add({ id, tenantId: 't1', accountId: 'a1', hash: await hasher.hash(pw), createdAt: new Date(Date.UTC(2026, 11, day)).toISOString() });
  return { policy, remember };
}

describe('PasswordPolicy.check', () => {
  it('accepts a long, unlisted password that is not in the history', async () => {
    expect(await (await make()).policy.check('t1', 'a1', GOOD)).toEqual({ ok: true });
  });

  it('refuses a password shorter than the configured minimum, and states the rule', async () => {
    const out = await (await make()).policy.check('t1', 'a1', 'short-1');
    expect(out).toMatchObject({ ok: false, code: 'too_short' });
    expect((out as { rule: string }).rule).toContain('at least 12 characters');
  });

  it('refuses a password longer than the maximum (so a huge value cannot be hashed)', async () => {
    expect(await (await make()).policy.check('t1', 'a1', 'x'.repeat(129))).toMatchObject({ ok: false, code: 'too_long' });
  });

  it('refuses a password on the common-password list, whatever its letter case, and states the rule (AC-SEC-PLT-44)', async () => {
    const { policy } = await make();
    for (const pw of ['password1234', 'PASSWORD1234', 'welcome-2026-X']) {
      const out = await policy.check('t1', 'a1', pw);
      expect(out).toMatchObject({ ok: false, code: 'breached' });
      expect((out as { rule: string }).rule).toContain('common or breached');
    }
  });

  it('refuses a password that repeats one of the recent ones', async () => {
    const { policy, remember } = await make();
    await remember('p1', 'my-first-long-password-1', 1);
    await remember('p2', 'my-second-long-password-2', 2);
    expect(await policy.check('t1', 'a1', 'my-first-long-password-1')).toMatchObject({ ok: false, code: 'recent' });
    expect(await policy.check('t1', 'a1', 'my-second-long-password-2')).toMatchObject({ ok: false, code: 'recent' });
  });

  it('accepts a password that was used earlier than the history depth', async () => {
    const { policy, remember } = await make();
    await remember('p1', 'my-oldest-long-password-0', 1);
    await remember('p2', 'my-long-password-number-2', 2);
    await remember('p3', 'my-long-password-number-3', 3);
    await remember('p4', 'my-long-password-number-4', 4);
    expect((await policy.check('t1', 'a1', 'my-oldest-long-password-0')).ok).toBe(true);
  });

  it('does not use the history of another account or tenant', async () => {
    const { policy, remember } = await make();
    await remember('p1', 'my-first-long-password-1', 1);
    expect((await policy.check('t1', 'a2', 'my-first-long-password-1')).ok).toBe(true);
    expect((await policy.check('t2', 'a1', 'my-first-long-password-1')).ok).toBe(true);
  });

  it('never repeats the password in the rule text', async () => {
    const out = await (await make()).policy.check('t1', 'a1', 'password1234');
    expect(JSON.stringify(out)).not.toContain('password1234');
  });

  it('refuses a value that is not text, an empty tenant or an empty account', async () => {
    const { policy } = await make();
    expect(await policy.check('t1', 'a1', undefined as unknown as string)).toMatchObject({ ok: false });
    await expect(policy.check('', 'a1', GOOD)).rejects.toThrow(/tenant and an account/);
  });
});

describe('PasswordPolicy.assertAcceptable', () => {
  it('passes a good password and throws the standard error (422) naming the field and the rule for a bad one', async () => {
    const { policy } = await make();
    await expect(policy.assertAcceptable('t1', 'a1', GOOD)).resolves.toBeUndefined();
    const err = await policy.assertAcceptable('t1', 'a1', 'password1234').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(BaseException);
    const e = err as BaseException;
    expect(e.status).toBe(422);
    expect(e.code).toBe('PASSWORD_REFUSED');
    expect(e.fields[0]).toMatchObject({ field: 'password' });
    expect(e.fields[0]!.message).toContain('common or breached');
    expect(JSON.stringify(e.toBody('req-1'))).not.toContain('password1234');
  });
});

describe('PasswordPolicy rules', () => {
  it('refuses a minimum, maximum or depth that is not a whole number above zero, or a maximum below the minimum', async () => {
    const policy = (rules: object) => new PasswordPolicy(hasher, new BreachedPasswordList([]), new InMemoryPasswordHistoryRepository(), () => rules as never);
    for (const bad of [{ ...RULES, minLength: 0 }, { ...RULES, maxLength: 5 }, { ...RULES, historyDepth: 1.5 }]) {
      await expect(policy(bad).check('t1', 'a1', GOOD)).rejects.toThrow(/rules/);
    }
  });
});
