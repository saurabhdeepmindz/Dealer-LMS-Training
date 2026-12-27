/**
 * @file    customer-sign-in.e2e.spec.ts
 * @module  Tests
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-11
 * @tc      supporting end-to-end test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the whole sign-in on kiosk and phone runs green, and it fails when the lock or the life of the code is taken out.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { CustomerSignInJourney } from './customer-sign-in.e2e.js';
import type { Weakening } from './customer-sign-in.e2e.js';

let open: CustomerSignInJourney | undefined;
afterEach(async () => { await open?.close(); open = undefined; });
const walk = async (weaken?: Weakening) => { open = await CustomerSignInJourney.create(weaken); return open.walkThrough(); };

describe('CustomerSignInJourney.walkThrough', () => {
  it('walks entry, notice, register, code, text message, verify, second device and every refusal, and every step holds', async () => {
    const report = await walk();
    const failed = report.steps.filter((s) => !s.ok).map((s) => `${s.name} ${s.detail ?? ''}`);
    expect(failed).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.steps.map((s) => s.name.split(':')[0])).toEqual(expect.arrayContaining(['entry', 'consent notice', 'register', 'request code', 'verify']));
    expect(report.steps.length).toBeGreaterThanOrEqual(13);
  });

  it('fails when the lock after the tries is taken out', async () => {
    const report = await walk('no-lock');
    expect(report.ok).toBe(false);
    expect(report.steps.filter((s) => !s.ok).map((s) => s.name)).toContain('five wrong tries lock the code: CODE_LOCKED with lockedUntil');
  });

  it('fails when the life of the code is made long', async () => {
    const report = await walk('no-expiry');
    expect(report.ok).toBe(false);
    expect(report.steps.filter((s) => !s.ok).map((s) => s.name)).toContain('an old code answers CODE_EXPIRED');
  });

  it('is repeatable: a second journey starts from nothing', async () => {
    const a = await walk();
    await open!.close();
    const b = await walk();
    expect([a.ok, b.ok]).toEqual([true, true]);
  });
});
