/**
 * @file    database.int.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository names the tenant in every statement, sends values only as bindings, and locks the row it reads for a refresh.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { Session } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';
import { DatabaseSessionRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseSessionRepository(world.tenants);
const hex = () => (id() + id()).replaceAll('-', '');
const at = (h: number, m = 0) => `2026-12-27T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00.000Z`;
const make = (tenant: string, over: Record<string, unknown> = {}) => Session.from({
  id: id(), tenant_id: tenant, owner_id: id(), family_id: id(), refresh_hash: hex(), status: 'active',
  issued_at: at(10), last_seen_at: at(10), absolute_expires_at: at(18), ended_reason: null, ...over,
} as never);
const stored = (tenant: string, sessionId: string) => world.read(tenant, 'select * from session where id = ?', [sessionId]);
const HOSTILE = "x'; drop table session;--";

/** A tenant with the given sessions saved. */
const given = async (...overs: Record<string, unknown>[]) => {
  const tenant = id();
  const rows = overs.map((o) => make(tenant, o));
  await world.as(tenant, async () => { for (const s of rows) await repo().insert(s); });
  world.seen.length = 0;
  return { tenant, rows };
};

describe('DatabaseSessionRepository', () => {
  it('is a SessionRepository', () => {
    expect(repo()).toBeInstanceOf(SessionRepository);
  });

  it('insert sends every value as a binding (the refresh hash is not in the text)', async () => {
    const tenant = id();
    const s = make(tenant);
    await world.as(tenant, () => repo().insert(s));
    const sent = world.seen[0]!;
    expect(sent.sql).toContain('insert into session');
    for (const column of ['id', 'tenant_id', 'owner_id', 'family_id', 'refresh_hash', 'status', 'issued_at', 'last_seen_at', 'absolute_expires_at', 'ended_reason']) expect(sent.sql).toContain(column);
    expect(sent.bindings).toHaveLength(10);
    expect(sent.bindings).toEqual(expect.arrayContaining([s.id, tenant, s.owner_id, s.family_id, s.refresh_hash, 'active', s.issued_at, s.absolute_expires_at, null]));
    expect(sent.sql).not.toContain(s.refresh_hash);
    expect((await stored(tenant, s.id))[0]).toMatchObject({ tenant_id: tenant, owner_id: s.owner_id, refresh_hash: s.refresh_hash, status: 'active', ended_reason: null });
  });

  it('lockByRefreshHash selects FOR UPDATE inside the tenant', async () => {
    const { tenant, rows: [s] } = await given({});
    const found = await world.as(tenant, () => repo().lockByRefreshHash(tenant, s!.refresh_hash));
    expect(found?.id).toBe(s!.id);
    const sent = world.seen[0]!;
    expect(sent.sql).toContain('tenant_id = ? and refresh_hash = ?');
    expect(sent.sql).toContain('for update');
    expect(sent.bindings.slice(0, 2)).toEqual([tenant, s!.refresh_hash]);
    const other = id();
    expect(await world.as(other, () => repo().lockByRefreshHash(tenant, s!.refresh_hash))).toBeUndefined();
  });

  it('findById and lockByRefreshHash give undefined when there is no row', async () => {
    const tenant = id();
    await world.as(tenant, async () => {
      expect(await repo().findById(tenant, id())).toBeUndefined();
      expect(await repo().lockByRefreshHash(tenant, hex())).toBeUndefined();
    });
  });

  it('markUsed changes an ACTIVE session only and is true only when one row changed', async () => {
    const { tenant, rows: [s] } = await given({});
    expect(await world.as(tenant, () => repo().markUsed(tenant, s!.id))).toBe(true);
    expect(world.seen[0]!.sql).toMatch(/^update session set status = \?, ended_at = current_timestamp where/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['used', tenant, s!.id, 'active']));
    expect(await world.as(tenant, () => repo().markUsed(tenant, s!.id))).toBe(false);
    expect((await stored(tenant, s!.id))[0]!.status).toBe('used');
  });

  it('revokeFamily revokes every session of the family that is not already revoked, with the reason as a binding', async () => {
    const family = id();
    const { tenant, rows } = await given({ family_id: family }, { family_id: family, status: 'used' }, { family_id: family }, { family_id: family, status: 'revoked', ended_reason: 'earlier' }, {});
    expect(await world.as(tenant, () => repo().revokeFamily(tenant, family, 'reuse'))).toBe(3);
    expect(world.seen[0]!.sql).toContain('update session set');
    expect(world.seen[0]!.sql).not.toContain('reuse');
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['revoked', 'reuse', tenant, family]));
    const after = await world.read(tenant, 'select id, status, ended_reason from session');
    expect(after.filter((r) => r.ended_reason === 'reuse')).toHaveLength(3);
    expect(after.find((r) => r.id === rows[3]!.id)!.ended_reason).toBe('earlier');
    expect(after.find((r) => r.id === rows[4]!.id)!.status).toBe('active');
  });

  it('listActive lists active sessions of the owner in the tenant', async () => {
    const owner = id();
    const { tenant, rows } = await given({ owner_id: owner, issued_at: at(11) }, { owner_id: owner }, { owner_id: owner, status: 'used' }, {});
    const list = await world.as(tenant, () => repo().listActive(tenant, owner));
    expect(list.map((s) => s.id)).toEqual([rows[1]!.id, rows[0]!.id]);
    expect(world.seen[0]!.sql).toContain('order by issued_at');
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, owner, 'active']));
    const other = id();
    expect(await world.as(other, () => repo().listActive(tenant, owner))).toEqual([]);
  });

  it('touch moves last_seen_at of an active session only', async () => {
    const { tenant, rows: [live, used] } = await given({}, { status: 'used' });
    await world.as(tenant, async () => {
      await repo().touch(tenant, live!.id, at(10, 30));
      await repo().touch(tenant, used!.id, at(10, 30));
    });
    expect((await stored(tenant, live!.id))[0]!.last_seen_at.toISOString()).toBe(at(10, 30));
    expect((await stored(tenant, used!.id))[0]!.last_seen_at.toISOString()).toBe(at(10));
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([at(10, 30), tenant, live!.id, 'active']));
  });

  it('listExpired selects active sessions past the idle cutoff or the absolute time, with a limit', async () => {
    const { tenant, rows } = await given(
      { last_seen_at: at(9), issued_at: at(8) }, { last_seen_at: at(12), absolute_expires_at: at(12, 30), issued_at: at(9) },
      { last_seen_at: at(12) }, { last_seen_at: at(9), status: 'used' });
    const found = await world.as(tenant, () => repo().listExpired(tenant, at(11), at(13), 50));
    expect(found.map((s) => s.id)).toEqual([rows[0]!.id, rows[1]!.id]);
    expect(world.seen[0]!.sql).toMatch(/last_seen_at < \? or absolute_expires_at <= \?/);
    expect(world.seen[0]!.sql).toContain('order by issued_at');
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, at(11), at(13), 50]));
    expect(await world.as(tenant, () => repo().listExpired(tenant, at(11), at(13), 1))).toHaveLength(1);
  });

  it('lets a database refusal reach the caller', async () => {
    const { tenant, rows: [s] } = await given({});
    await expect(world.as(tenant, () => repo().insert(s!))).rejects.toThrow(/duplicate key/);
  });
});

describe('DatabaseSessionRepository.listIdleBefore (US-CUS02-003, ST-CUS02-003-BE-05)', () => {
  it('selects the active sessions of the tenant last seen before the cutoff, with every value as a binding and a limit', async () => {
    const { tenant, rows } = await given({ last_seen_at: at(10) }, { last_seen_at: at(9) }, { last_seen_at: at(12) }, { last_seen_at: at(9), status: 'used' });
    const found = await world.as(tenant, () => repo().listIdleBefore(tenant, at(11), 50));
    expect(found.map((s) => s.id)).toEqual([rows[1]!.id, rows[0]!.id]);
    expect(world.seen[0]!.sql).toContain('order by last_seen_at');
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, 'active', at(11), 50]));
  });

  it('builds no text from the input and refuses a limit that is not a whole number from 1 up', async () => {
    const { tenant } = await given({});
    await expect(world.as(tenant, () => repo().listIdleBefore(HOSTILE, `${at(11)}'; --`, 5))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[0]!.sql).not.toMatch(/drop|--/);
    expect(world.seen[0]!.bindings).toContain(HOSTILE);
    expect(await world.read(tenant, 'select count(*)::int as n from session')).toEqual([{ n: 1 }]);
    for (const bad of [0, -3, 2.5]) await expect(world.as(tenant, () => repo().listIdleBefore(tenant, at(11), bad))).rejects.toThrow('limit');
    expect(world.seen).toHaveLength(1);
  });
});
