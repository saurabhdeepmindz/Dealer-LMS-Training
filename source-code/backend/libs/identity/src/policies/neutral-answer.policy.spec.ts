/**
 * @file    neutral-answer.policy.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-11
 * @tc      TC-PLT01-009-S03
 * @ac      AC-US-PLT01-009-03
 * @owasp   A07 AC-SEC-PLT-42
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: sign-in and reset requests are limited, and the answer, its text and its time are the same whether the account
 * exists or not.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CachePort } from '@libs/infrastructure';
import { NeutralAnswerPolicy } from './neutral-answer.policy.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  override async incrementWithExpiry(key: string): Promise<number> {
    const n = (this.counts.get(key) ?? 0) + 1;
    this.counts.set(key, n);
    return n;
  }
}
class DownCache extends CachePort {}

const OPTIONS = { limit: 3, windowSeconds: 60, minDurationMs: 250 };
function make(cache: CachePort = new MemoryCache()) {
  const clock = { ms: 0 };
  const sleeps: number[] = [];
  const policy = new NeutralAnswerPolicy(cache, () => OPTIONS, () => clock.ms, async (ms) => { sleeps.push(ms); clock.ms += ms; });
  return { policy, cache, clock, sleeps };
}
const req = (over: Record<string, unknown> = {}) => ({ tenantId: 't1', kind: 'sign-in' as const, identifier: 'Alice@Example.test', source: '10.0.0.1', ...over });
const code = async (p: Promise<unknown>): Promise<BaseException> => (await p.catch((e: unknown) => e)) as BaseException;

describe('NeutralAnswerPolicy.respond: the same answer for a known and an unknown account', () => {
  it('sign-in: a wrong proof for an existing account and a request for an unknown account give the identical answer', async () => {
    const { policy } = make();
    const wrong = await policy.respond(req(), async () => ({ accountExists: true, ok: false }));
    const unknown = await policy.respond(req({ identifier: 'nobody@example.test' }), async () => ({ accountExists: false, ok: false }));
    expect(unknown).toEqual(wrong);
    expect(wrong).toEqual({ accepted: false, message: 'The sign-in details are not correct.' });
  });

  it('sign-in: a right proof is accepted', async () => {
    expect((await make().policy.respond(req(), async () => ({ accountExists: true, ok: true }))).accepted).toBe(true);
  });

  it('reset: the answer says the same thing whether the account exists or not', async () => {
    const { policy } = make();
    const known = await policy.respond(req({ kind: 'reset' }), async () => ({ accountExists: true, ok: true }));
    const unknown = await policy.respond(req({ kind: 'reset', identifier: 'nobody@example.test' }), async () => ({ accountExists: false, ok: false }));
    expect(unknown).toEqual(known);
    expect(known.accepted).toBe(true);
    expect(known.message).toBe('If the account exists, a message has been sent to it.');
  });

  it('takes the same time for a known and an unknown account: the answer is held until the minimum time has passed', async () => {
    const quick = make();
    await quick.policy.respond(req(), async () => ({ accountExists: false, ok: false }));
    const slow = make();
    await slow.policy.respond(req(), async () => { slow.clock.ms += 200; return { accountExists: true, ok: false }; });
    expect(quick.clock.ms).toBe(250);
    expect(slow.clock.ms).toBe(250);
    expect(quick.sleeps).toEqual([250]);
    expect(slow.sleeps).toEqual([50]);
  });

  it('does not add time when the work already took longer than the minimum', async () => {
    const { policy, sleeps, clock } = make();
    await policy.respond(req(), async () => { clock.ms += 400; return { accountExists: true, ok: true }; });
    expect(sleeps).toEqual([]);
  });

  it('gives the same answer when the work itself fails, so a failure does not tell whether the account exists', async () => {
    const out = await make().policy.respond(req(), async () => { throw new Error('database down'); });
    expect(out).toEqual({ accepted: false, message: 'The sign-in details are not correct.' });
  });
});

describe('NeutralAnswerPolicy.respond: the limit', () => {
  it('refuses the request after the limit, with the same 429 answer for an existing and an unknown account', async () => {
    const { policy } = make();
    for (let i = 0; i < 3; i += 1) await policy.respond(req(), async () => ({ accountExists: true, ok: false }));
    const known = await code(policy.respond(req(), async () => ({ accountExists: true, ok: true })));
    const { policy: other } = make();
    for (let i = 0; i < 3; i += 1) await other.respond(req({ identifier: 'ghost@example.test' }), async () => ({ accountExists: false, ok: false }));
    const unknown = await code(other.respond(req({ identifier: 'ghost@example.test' }), async () => ({ accountExists: false, ok: false })));
    expect(known).toBeInstanceOf(BaseException);
    expect(known.status).toBe(429);
    expect(known.toBody('r')).toEqual(unknown.toBody('r'));
  });

  it('does not run the work at all once the limit is passed', async () => {
    const { policy } = make();
    let runs = 0;
    for (let i = 0; i < 6; i += 1) await policy.respond(req(), async () => { runs += 1; return { accountExists: true, ok: false }; }).catch(() => undefined);
    expect(runs).toBe(3);
  });

  it('limits by the source address too, whatever the identifier', async () => {
    const { policy } = make();
    for (let i = 0; i < 3; i += 1) await policy.respond(req({ identifier: `user${i}@example.test` }), async () => ({ accountExists: false, ok: false }));
    expect((await code(policy.respond(req({ identifier: 'user9@example.test' }), async () => ({ accountExists: false, ok: false })))).status).toBe(429);
  });

  it('keeps tenants and kinds apart', async () => {
    const { policy } = make();
    for (let i = 0; i < 3; i += 1) await policy.respond(req(), async () => ({ accountExists: true, ok: false }));
    await expect(policy.respond(req({ tenantId: 't2', source: '10.0.0.2' }), async () => ({ accountExists: true, ok: true }))).resolves.toMatchObject({ accepted: true });
    await expect(policy.respond(req({ kind: 'reset', source: '10.0.0.3' }), async () => ({ accountExists: true, ok: true }))).resolves.toMatchObject({ accepted: true });
  });

  it('keeps the identifier out of the cache key (only a hash of it), so no e-mail address is stored there', async () => {
    const { policy, cache } = make();
    await policy.respond(req(), async () => ({ accountExists: true, ok: true }));
    const keys = [...(cache as MemoryCache).counts.keys()].join(' ');
    expect(keys).not.toMatch(/alice|example/i);
    expect(keys).toMatch(/[0-9a-f]{64}/);
  });

  it('treats the same identifier in another letter case as the same account for the limit', async () => {
    const { policy } = make();
    const forms = ['alice@example.test', 'ALICE@EXAMPLE.TEST', ' Alice@Example.test '];
    for (const f of forms) await policy.respond(req({ identifier: f, source: `10.0.0.${forms.indexOf(f) + 10}` }), async () => ({ accountExists: true, ok: false }));
    expect((await code(policy.respond(req({ source: '10.9.9.9' }), async () => ({ accountExists: true, ok: false })))).status).toBe(429);
  });

  it('fails closed: when the counter cannot be read the request is refused with the same 429 answer', async () => {
    const out = await code(make(new DownCache()).policy.respond(req(), async () => ({ accountExists: true, ok: true })));
    expect(out.status).toBe(429);
  });
});

describe('NeutralAnswerPolicy input and options', () => {
  it('refuses a request with no tenant, no identifier, no source or an unknown kind', async () => {
    const { policy } = make();
    for (const bad of [{ tenantId: '' }, { identifier: ' ' }, { source: '' }, { kind: 'other' }]) await expect(policy.respond(req(bad), async () => ({ accountExists: true, ok: true }))).rejects.toThrow(/request/);
  });

  it('refuses options that are not whole numbers above zero (the minimum time may be zero)', async () => {
    for (const bad of [{ ...OPTIONS, limit: 0 }, { ...OPTIONS, windowSeconds: 1.5 }, { ...OPTIONS, minDurationMs: -1 }]) {
      const policy = new NeutralAnswerPolicy(new MemoryCache(), () => bad, () => 0, async () => undefined);
      await expect(policy.respond(req(), async () => ({ accountExists: true, ok: true }))).rejects.toThrow(/options/);
    }
  });
});
