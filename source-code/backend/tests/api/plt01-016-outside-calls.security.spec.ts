/**
 * @file    plt01-016-outside-calls.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform calls outside systems only at configured addresses
 * and fails safely when they are slow", run against the built classes (allow list, client, retry policy, breaker,
 * cap, failure) and the Semgrep rule file (read, not run: decision L-38). Results go to
 * docs/releases/R1/sprints/S02/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BaseException } from '@libs/common';
import {
  AddressAllowList, CircuitBreaker, ConcurrencyCap, OutsideCallClient, OutsideCallFailedException, RetryPolicy,
} from '@libs/messaging';
import type { Transport } from '@libs/messaging';
import { describe, expect, it } from 'vitest';
import { OutsideAddresses } from '../../config/outside-addresses.js';

const SOURCE = join(import.meta.dirname, '..', '..', '..');
const LEAK = 'ECONNRESET 10.9.8.7:8443 token=s3cr3t-abc https://api.provider.example/internal/path';

function client(transport: Transport, over: { maxAttempts?: number; threshold?: number; maxConcurrent?: number; timeoutMs?: number } = {}) {
  const sleeps: number[] = [];
  const c = new OutsideCallClient({
    allowList: new AddressAllowList({ 'sms-provider': 'https://sms.example.test/v1' }),
    breaker: new CircuitBreaker({ failureThreshold: over.threshold ?? 3, openSeconds: 30 }),
    cap: new ConcurrencyCap({ maxConcurrent: over.maxConcurrent ?? 2 }),
    retry: new RetryPolicy({ maxAttempts: over.maxAttempts ?? 4, baseDelayMs: 100, maxDelayMs: 1000 }),
    transport, timeoutMs: over.timeoutMs ?? 1000, sleep: async (ms) => { sleeps.push(ms); },
  });
  return { c, sleeps };
}
const error = async (p: Promise<unknown>): Promise<BaseException> => {
  try { await p; } catch (e) { return e as BaseException; }
  throw new Error('expected a failure');
};

describe('US-PLT01-016 security tests', () => {
  /**
   * @tc TC-PLT01-016-S01
   * @ac AC-US-PLT01-016-01
   * @owasp A10 AC-SEC-PLT-60 (the server calls only addresses in its configuration)
   * Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls
   * only addresses in its configuration.
   */
  it('TC-PLT01-016-S01 a user-supplied address or path is refused and nothing is called; only configured names pass', async () => {
    let calls = 0;
    const { c } = client(async () => { calls += 1; return { status: 200, body: null }; });
    for (const target of ['https://evil.example/x', 'http://169.254.169.254/latest', '127.0.0.1', 'sms-provider.evil.example', '__proto__']) {
      const e = await error(c.call(target, {}));
      expect([e.status, e.code]).toEqual([422, 'OUTSIDE_ADDRESS_NOT_ALLOWED']);
      expect(JSON.stringify(e.toBody('r'))).not.toContain('evil');
    }
    for (const path of ['//evil.example/x', 'https://evil.example/', '/../../admin']) {
      expect((await error(c.call('sms-provider', { path }))).status).toBe(422);
    }
    expect(calls).toBe(0);
    await c.call('sms-provider', { path: '/send' });
    expect(calls).toBe(1);
    expect(Object.isFrozen(OutsideAddresses)).toBe(true);
    expect(() => new AddressAllowList(OutsideAddresses)).not.toThrow();
    const rules = readFileSync(join(SOURCE, 'infra', 'semgrep', 'outside-call-rules.yml'), 'utf8');
    expect(rules).toMatch(/id:\s+outside-call-outside-client/);
    expect(rules).toMatch(/id:\s+outside-call-destination-not-a-name/);
  });

  /**
   * @tc TC-PLT01-016-S02
   * @ac AC-US-PLT01-016-02
   * @owasp A10 AC-SEC-PLT-61 (outside call times out and fails without internal detail)
   * Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled
   * and no internal detail is returned.
   */
  it('TC-PLT01-016-S02 a slow system times out and a failing one is answered with the standard body, no detail', async () => {
    const slow = client(() => new Promise(() => undefined), { maxAttempts: 1, timeoutMs: 20 });
    const timedOut = await error(slow.c.call('sms-provider', {}));
    expect(timedOut).toBeInstanceOf(OutsideCallFailedException);
    expect(timedOut.status).toBe(504);
    const failing = client(async () => { throw new Error(LEAK); }, { maxAttempts: 2 });
    const failed = await error(failing.c.call('sms-provider', {}));
    expect(failed.toBody('req-12345678')).toEqual({
      code: 'OUTSIDE_CALL_FAILED', message: OutsideCallFailedException.MESSAGE, requestId: 'req-12345678', fields: [],
    });
    const body = JSON.stringify([timedOut.toBody('r'), failed.toBody('r')]);
    expect(body).not.toMatch(/ECONNRESET|10\.9\.8\.7|s3cr3t|provider\.example|internal/);
    const lying = client(async () => ({ status: 500, body: LEAK }), { maxAttempts: 1 });
    expect(JSON.stringify((await error(lying.c.call('sms-provider', {}))).toBody('r'))).not.toContain('s3cr3t');
  });

  /**
   * @tc TC-PLT01-016-S03
   * @ac AC-US-PLT01-016-03
   * @owasp A10 AC-SEC-PLT-62 (retries wait longer and stop; breaker; cap on calls at once)
   * Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each
   * time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls
   * at once is capped.
   */
  it('TC-PLT01-016-S03 retries wait longer and stop, the breaker stops calls, the cap limits calls at once', async () => {
    let n = 0;
    const retrying = client(async () => { n += 1; throw new Error('x'); }, { maxAttempts: 4, threshold: 99 });
    await error(retrying.c.call('sms-provider', {}));
    expect(n).toBe(4);
    expect(retrying.sleeps).toEqual([100, 200, 400]);

    let breakerCalls = 0;
    const open = client(async () => { breakerCalls += 1; throw new Error('x'); }, { maxAttempts: 1, threshold: 2 });
    await error(open.c.call('sms-provider', {}));
    await error(open.c.call('sms-provider', {}));
    const stopped = await error(open.c.call('sms-provider', {}));
    expect([(stopped as OutsideCallFailedException).reason, stopped.status, breakerCalls]).toEqual(['circuit_open', 503, 2]);

    let release: (() => void) | undefined;
    const capped = client(() => new Promise((resolve) => { release = () => resolve({ status: 200, body: 1 }); }), { maxConcurrent: 1 });
    const first = capped.c.call('sms-provider', {});
    const refused = await error(capped.c.call('sms-provider', {}));
    expect([(refused as OutsideCallFailedException).reason, refused.status]).toEqual(['busy', 503]);
    release?.();
    await first;
  });
});
