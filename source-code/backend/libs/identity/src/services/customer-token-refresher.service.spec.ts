/**
 * @file    customer-token-refresher.service.spec.ts
 * @module  Identity
 * @story   US-CUS02-003
 * @subtask ST-CUS02-003-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refresh value is swapped once for a new pair that is written as cookies; a customer session that was quiet longer than the idle limit of its
 * tenant is ended and refused (401) instead of renewed; a refresh value used twice ends the whole session (RefreshReuseException); an unknown value is refused;
 * no value of a token reaches a log line or an error.
 */
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { RefreshReuseException } from '../errors/refresh-reuse.exception.js';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { Session } from '../models/session.model.js';
import { IdleSessionPolicy } from '../policies/idle-session.policy.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import { CustomerTokenRefresher } from './customer-token-refresher.service.js';
import { RefreshRotation } from './refresh-rotation.service.js';
import { SessionSettingsProvider } from './session-settings-provider.service.js';
import type { SessionEnder } from './session.service.js';

const T0 = Date.parse('2026-12-27T10:00:00.000Z');
const sha = (v: string) => createHash('sha256').update(v).digest('hex');
const iso = (ms: number) => new Date(ms).toISOString();

async function setup(lastSeenAgoSeconds = 0) {
  const clock = { now: T0 };
  const repo = new InMemorySessionRepository();
  await repo.insert(Session.from({ id: 's1', tenant_id: 't1', owner_id: 'cu1', family_id: 'f1', refresh_hash: sha('refresh-1'), status: 'active', issued_at: iso(T0 - 3600_000), last_seen_at: iso(T0 - lastSeenAgoSeconds * 1000), absolute_expires_at: iso(T0 + 8 * 3600_000), ended_reason: null }));
  const ended: string[] = [];
  const sessionEnder: SessionEnder = { async end(target, reason) { ended.push(reason); if ('familyId' in target) await repo.revokeFamily(target.tenantId, target.familyId, reason); } };
  let n = 1;
  const hasher = { async create() { n += 1; return { value: `refresh-${n}`, stored: sha(`refresh-${n}`) }; }, async hashForStore(v: string) { return sha(v); } };
  const rotation = new RefreshRotation(repo, hasher, { async issue(i) { return `access-${i.sessionId}`; } }, sessionEnder, { run: (w) => w() }, () => clock.now, { idleSeconds: 3600, absoluteSeconds: 28800 });
  const written: { kind: string; value?: string }[] = [];
  const policy = new IdleSessionPolicy(new SessionSettingsProvider(new InMemoryTenantSettings(), new CustomerSessionConfig({}).values()), { session: () => ({ absoluteSeconds: 28800 }) }, () => clock.now);
  const refresher = new CustomerTokenRefresher({
    rotation, sessions: repo, hasher, policy,
    ender: { async end(i) { ended.push(`customer:${i.reason}`); await repo.revokeFamily(i.tenantId, i.familyId as string, 'idle-timeout'); return { revoked: 1 }; } },
    accessCookie: { write: (_r, v) => { written.push({ kind: 'access', value: v }); }, clear: () => undefined },
    refreshCookie: { write: (_r, v) => { written.push({ kind: 'refresh', value: v }); }, clear: () => undefined },
    audience: 'customer-api',
  });
  return { refresher, repo, ended, written, clock };
}

describe('CustomerTokenRefresher.refresh', () => {
  it('step 3 and 4 swaps the refresh value for a new pair and writes both as cookies', async () => {
    const { refresher, written, repo } = await setup(30);
    await refresher.refresh({ tenantId: 't1', refreshValue: 'refresh-1', res: {} });
    expect(written.map((w) => w.kind)).toEqual(['access', 'refresh']);
    expect(written[1]?.value).toBe('refresh-2');
    expect((await repo.lockByRefreshHash('t1', sha('refresh-1')))?.status).toBe('used');
    expect((await repo.lockByRefreshHash('t1', sha('refresh-2')))?.status).toBe('active');
  });

  it('step 2 a session quiet for longer than the idle limit of the tenant (110 seconds) is ended and refused, not renewed', async () => {
    const { refresher, written, ended, repo } = await setup(111);
    await expect(refresher.refresh({ tenantId: 't1', refreshValue: 'refresh-1', res: {} })).rejects.toBeInstanceOf(SessionExpiredException);
    expect(written).toEqual([]);
    expect(ended).toEqual(['customer:idle']);
    expect((await repo.findById('t1', 's1'))?.status).toBe('revoked');
  });

  it('step 2 a session at the limit (110 seconds) is still renewed', async () => {
    const { refresher, written } = await setup(110);
    await refresher.refresh({ tenantId: 't1', refreshValue: 'refresh-1', res: {} });
    expect(written).toHaveLength(2);
  });

  it('step 3 a refresh value used twice ends the whole session and is refused with RefreshReuseException', async () => {
    const { refresher, repo, ended } = await setup(5);
    await refresher.refresh({ tenantId: 't1', refreshValue: 'refresh-1', res: {} });
    await expect(refresher.refresh({ tenantId: 't1', refreshValue: 'refresh-1', res: {} })).rejects.toBeInstanceOf(RefreshReuseException);
    expect(ended).toContain('reuse');
    expect((await repo.lockByRefreshHash('t1', sha('refresh-2')))?.status).toBe('revoked');
  });

  it('refuses an unknown value, a missing value and a missing tenant, and writes no cookie', async () => {
    const { refresher, written } = await setup();
    await expect(refresher.refresh({ tenantId: 't1', refreshValue: 'never-issued', res: {} })).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(refresher.refresh({ tenantId: 't1', refreshValue: '', res: {} })).rejects.toBeInstanceOf(SessionExpiredException);
    await expect(refresher.refresh({ tenantId: '', refreshValue: 'refresh-1', res: {} })).rejects.toBeInstanceOf(SessionExpiredException);
    expect(written).toEqual([]);
  });

  it('a value of another tenant is not found (the lookup is inside the tenant)', async () => {
    const { refresher } = await setup();
    await expect(refresher.refresh({ tenantId: 't2', refreshValue: 'refresh-1', res: {} })).rejects.toBeInstanceOf(SessionExpiredException);
  });

  it('no token value is in the message of a refusal', async () => {
    const { refresher } = await setup();
    const e = await refresher.refresh({ tenantId: 't1', refreshValue: 'never-issued-secret', res: {} }).catch((x) => x);
    expect(JSON.stringify(e.toBody('r'))).not.toContain('never-issued-secret');
  });
});
