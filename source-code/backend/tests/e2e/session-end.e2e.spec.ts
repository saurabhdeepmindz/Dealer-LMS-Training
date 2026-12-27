/**
 * @file    session-end.e2e.spec.ts
 * @module  Tests
 * @story   US-CUS02-002
 * @subtask ST-CUS02-002-BE-02
 * @tc      TC-CUS02-002-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three ways a customer session ends (menu, notice, counter) run green with every old value refused and the progress kept, the log of the run holds
 * no mobile number and no name in the clear (S04), and the walk fails when the revoke at the end or the masking of the log lines is taken out.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { SessionEndJourney } from './session-end.e2e.js';
import type { Weakening } from './session-end.e2e.js';

let open: SessionEndJourney | undefined;
afterEach(async () => { await open?.close(); open = undefined; });
const make = async (weaken?: Weakening) => { open = await SessionEndJourney.create(weaken); return open; };
const failed = (r: { steps: ReadonlyArray<{ name: string; ok: boolean; detail?: string }> }) => r.steps.filter((s) => !s.ok).map((s) => `${s.name} ${s.detail ?? ''}`);

describe('SessionEndJourney.walkThrough', () => {
  it('walks the exit from the menu, the answer and exit in the notice, and the counter, and every step holds', async () => {
    const report = await (await make()).walkThrough();
    expect(failed(report)).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.steps.length).toBeGreaterThanOrEqual(14);
  });

  it('fails when the revoke at the end of the session is taken out', async () => {
    const report = await (await make('no-revoke')).walkThrough();
    expect(report.ok).toBe(false);
    expect(report.steps.filter((s) => !s.ok).map((s) => s.name)).toContain('menu: the session is revoked on the server');
  });

  it('is repeatable: a second journey starts from nothing', async () => {
    const a = await (await make()).walkThrough();
    await open!.close();
    const b = await (await make()).walkThrough();
    expect([a.ok, b.ok]).toEqual([true, true]);
  });
});

describe('TC-CUS02-002-S04: the log of the run has no mobile number or name in the clear', () => {
  it('S04 scans every line written by the three journeys: nothing in the clear', async () => {
    const report = await (await make()).scanLogs();
    expect(failed(report)).toEqual([]);
    expect(report.steps.map((s) => s.name)).toEqual(expect.arrayContaining(['no mobile number in the clear in the log of the run', 'no name in the clear in the log of the run']));
  });

  it('S04 fails when the masking of the log lines is taken out', async () => {
    const report = await (await make('no-masking')).scanLogs();
    expect(report.ok).toBe(false);
    expect(report.steps.filter((s) => !s.ok).map((s) => s.name)).toContain('no mobile number in the clear in the log of the run');
  });
});
