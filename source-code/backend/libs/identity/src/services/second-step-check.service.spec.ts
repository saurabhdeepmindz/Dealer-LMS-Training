/**
 * @file    second-step-check.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-09
 * @tc      TC-PLT01-009-S05
 * @ac      AC-US-PLT01-009-05
 * @owasp   A07 AC-SEC-PLT-45
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a role the project names as most privileged must give a second proof; a waiver needs a recorded reason; the
 * proof is a six-digit time code (RFC 6238) that is checked in constant time and refused when wrong, old, new or not a code.
 */
import { describe, expect, it } from 'vitest';
import { InMemorySecondStepSecretRepository } from '../repositories/second-step-secret/index.js';
import { SecondStepCheck } from './second-step-check.service.js';

// RFC 6238 appendix B: the shared key is the ASCII text 12345678901234567890; at 59 seconds the six-digit code is 287082,
// at 1111111109 seconds it is 081804, at 1234567890 seconds it is 005924.
const KEY = Buffer.from('12345678901234567890', 'ascii');
const OPTIONS = { privilegedRoles: ['platform-administrator', 'tenant-administrator'], waivers: { 'content-owner': 'read-only role, no change rights' } as Record<string, string>, stepSeconds: 30, digits: 6, window: 1 };

function make(opts = OPTIONS, atSeconds = 59) {
  const secrets = new InMemorySecondStepSecretRepository();
  secrets.seed({ tenantId: 't1', accountId: 'a1', secretRef: 'ref-1', enrolledAt: '2026-12-27T10:00:00.000Z' });
  const opened: string[] = [];
  const clock = { ms: atSeconds * 1000 };
  const check = new SecondStepCheck(secrets, async (ref) => { opened.push(ref); return KEY; }, () => opts, () => clock.ms);
  return { check, clock, opened };
}

describe('SecondStepCheck.isRequired', () => {
  it('requires a second proof for each role the project names as most privileged', () => {
    const { check } = make();
    expect(check.isRequired('platform-administrator')).toBe(true);
    expect(check.isRequired('tenant-administrator')).toBe(true);
  });

  it('does not require it for another role, and a waiver is only valid with its recorded reason', () => {
    const { check } = make();
    expect(check.isRequired('dealer-staff')).toBe(false);
    expect(check.isRequired('content-owner')).toBe(false);
    expect(check.waiverFor('content-owner')).toBe('read-only role, no change rights');
    expect(check.waiverFor('dealer-staff')).toBeUndefined();
  });

  it('keeps a privileged role required even if a waiver is written for it without a reason', () => {
    const { check } = make({ ...OPTIONS, waivers: { 'platform-administrator': '  ' } });
    expect(check.isRequired('platform-administrator')).toBe(true);
    expect(check.waiverFor('platform-administrator')).toBeUndefined();
  });

  it('lets a privileged role off only with a written reason', () => {
    const { check } = make({ ...OPTIONS, waivers: { 'platform-administrator': 'break-glass account, approved in the risk register' } });
    expect(check.isRequired('platform-administrator')).toBe(false);
    expect(check.waiverFor('platform-administrator')).toContain('approved');
  });

  it('refuses a role that is not text as "required" (closed by default)', () => {
    expect(make().check.isRequired(undefined as unknown as string)).toBe(true);
  });
});

describe('SecondStepCheck.verify', () => {
  it('accepts the right code for the moment (RFC 6238 test values)', async () => {
    expect(await make().check.verify('t1', 'a1', '287082')).toBe(true);
    expect(await make(OPTIONS, 1111111109).check.verify('t1', 'a1', '081804')).toBe(true);
    expect(await make(OPTIONS, 1234567890).check.verify('t1', 'a1', '005924')).toBe(true);
  });

  it('accepts the code of the step before and of the step after, but not of two steps away', async () => {
    const { check } = make(OPTIONS, 1111111109);
    expect(await check.verify('t1', 'a1', '081804')).toBe(true);
    const past = make(OPTIONS, 1111111109 + 30);
    expect(await past.check.verify('t1', 'a1', '081804')).toBe(true);
    const old = make(OPTIONS, 1111111109 + 90);
    expect(await old.check.verify('t1', 'a1', '081804')).toBe(false);
  });

  it('refuses a wrong code, an empty code, a code of the wrong length and a value that is not digits', async () => {
    const { check } = make();
    for (const bad of ['000000', '', '28708', '2870822', '28708a', ' 287082', '287 082', undefined as unknown as string, 287082 as unknown as string]) expect(await check.verify('t1', 'a1', bad)).toBe(false);
  });

  it('refuses when the account has no second step set up, or belongs to another tenant, without opening any secret', async () => {
    const { check, opened } = make();
    expect(await check.verify('t1', 'nobody', '287082')).toBe(false);
    expect(await check.verify('t2', 'a1', '287082')).toBe(false);
    expect(opened).toEqual([]);
  });

  it('refuses (does not throw) when the secret cannot be opened or is empty', async () => {
    const secrets = new InMemorySecondStepSecretRepository();
    secrets.seed({ tenantId: 't1', accountId: 'a1', secretRef: 'ref-1', enrolledAt: '2026-12-27T10:00:00.000Z' });
    const broken = new SecondStepCheck(secrets, async () => { throw new Error('key service down'); }, () => OPTIONS, () => 59000);
    expect(await broken.verify('t1', 'a1', '287082')).toBe(false);
    const empty = new SecondStepCheck(secrets, async () => Buffer.alloc(0), () => OPTIONS, () => 59000);
    expect(await empty.verify('t1', 'a1', '287082')).toBe(false);
  });

  it('refuses options that are not valid', async () => {
    await expect(make({ ...OPTIONS, digits: 3 }).check.verify('t1', 'a1', '287082')).rejects.toThrow(/options/);
    await expect(make({ ...OPTIONS, stepSeconds: 0 }).check.verify('t1', 'a1', '287082')).rejects.toThrow(/options/);
  });
});
