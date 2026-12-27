/**
 * @file    fail-closed-runner.service.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-04
 * @tc      TC-PLT01-007-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a security check that throws, takes too long or returns nothing means refuse;
 * the caller gets no detail and one security-event line is written.
 */
import { describe, expect, it, vi } from 'vitest';
import { CheckFailedException } from '../errors/check-failed.exception.js';
import { FailClosedRunner } from './fail-closed-runner.service.js';

const setup = (timeoutMs = 50) => {
  const events: { kind: string; detail?: unknown }[] = [];
  const emitter = { emit: (kind: string, detail?: unknown) => void events.push({ kind, detail }) };
  return { events, runner: new FailClosedRunner(emitter, { timeoutMs }) };
};

describe('FailClosedRunner.run', () => {
  it('returns the value of a check that answers, and writes no event', async () => {
    const { runner, events } = setup();
    await expect(runner.run(async () => 'allowed')).resolves.toEqual({ allowed: true, value: 'allowed' });
    expect(events).toHaveLength(0);
  });

  it('refuses when the check throws (async), and writes one event', async () => {
    const { runner, events } = setup();
    const out = await runner.run(async () => {
      throw new Error('permission lookup: connection refused 10.1.2.3');
    }, { tenant: 'hero', route: '/v1/x' });
    expect(out).toEqual({ allowed: false });
    expect(events).toEqual([{ kind: 'check_failed', detail: { tenant: 'hero', route: '/v1/x' } }]);
  });

  it('refuses when the check throws at once (sync)', async () => {
    const { runner } = setup();
    await expect(runner.run(() => { throw new Error('boom'); })).resolves.toEqual({ allowed: false });
  });

  it('refuses when the check takes longer than the time-out', async () => {
    const { runner, events } = setup(20);
    const slow = () => new Promise<string>((resolve) => setTimeout(() => resolve('late'), 200));
    await expect(runner.run(slow)).resolves.toEqual({ allowed: false });
    expect(events[0].kind).toBe('check_timeout');
  });

  it.each([undefined, null])('refuses an empty result (%s)', async (empty) => {
    const { runner, events } = setup();
    await expect(runner.run(async () => empty)).resolves.toEqual({ allowed: false });
    expect(events[0].kind).toBe('check_empty');
  });

  it('keeps a false or 0 answer as an answer (the check said no; the caller decides)', async () => {
    const { runner } = setup();
    await expect(runner.run(async () => false)).resolves.toEqual({ allowed: true, value: false });
  });

  it('gives the caller no error detail: the outcome carries no message, stack or cause', async () => {
    const { runner } = setup();
    const out = await runner.run(async () => {
      throw new Error('secret-detail-9');
    });
    expect(JSON.stringify(out)).not.toContain('secret-detail-9');
  });

  it('still refuses when the event writer fails', async () => {
    const runner = new FailClosedRunner({ emit: () => { throw new Error('sink down'); } }, { timeoutMs: 50 });
    await expect(runner.run(async () => { throw new Error('x'); })).resolves.toEqual({ allowed: false });
  });

  it('leaves no timer behind after a fast check', async () => {
    const spy = vi.spyOn(globalThis, 'clearTimeout');
    const { runner } = setup();
    await runner.run(async () => 1);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('runOrThrow gives the value, or throws CheckFailedException for every kind of failure', async () => {
    const { runner } = setup(20);
    await expect(runner.runOrThrow(async () => 7)).resolves.toBe(7);
    await expect(runner.runOrThrow(async () => { throw new Error('x'); })).rejects.toBeInstanceOf(CheckFailedException);
    await expect(runner.runOrThrow(async () => null)).rejects.toBeInstanceOf(CheckFailedException);
    await expect(runner.runOrThrow(() => new Promise(() => {}))).rejects.toBeInstanceOf(CheckFailedException);
  });
});
