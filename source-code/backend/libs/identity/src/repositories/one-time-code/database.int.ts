/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and makes every change one conditional update.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { OneTimeCodeRepository } from './contract.js';
import { DatabaseOneTimeCodeRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseOneTimeCodeRepository(world.tenants));
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, registration_id: id(), code_hash: 'h'.repeat(64), issued_at: '2026-12-27T10:00:00.000Z', expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued', ...over }) as never as any;
const AT = '2026-12-27T10:01:00.000Z';
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().insert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};
const stored = async (tenant: string) => (await world.read(tenant, 'select * from one_time_code'))[0]!;

describe('DatabaseOneTimeCodeRepository', () => {
  it('is a OneTimeCodeRepository', () => {
    expect(repo()).toBeInstanceOf(OneTimeCodeRepository);
  });

  it('insert uses nine bindings and gives the stored row with its dates as text; a row for another tenant is refused', async () => {
    const tenant = id();
    const made = row(tenant);
    const out = await world.as(tenant, () => repo().insert(tenant, made));
    expect([out.issued_at, out.expires_at, out.locked_until]).toEqual(['2026-12-27T10:00:00.000Z', '2026-12-27T10:05:00.000Z', null]);
    expect(world.seen[0]!.sql).toContain('insert into one_time_code');
    expect(world.seen[0]!.sql).toContain('returning');
    expect(world.seen[0]!.bindings).toHaveLength(9);
    await expect(world.as(tenant, () => repo().insert(id(), made))).rejects.toThrow(/another tenant/);
  });

  it('latestFor filters by tenant first, takes the newest and gives a row or nothing', async () => {
    const registration = id();
    const { tenant } = await given({ registration_id: registration, status: 'superseded', issued_at: '2026-12-27T09:00:00.000Z' });
    await world.as(tenant, () => repo().insert(tenant, row(tenant, { registration_id: registration, status: 'locked', locked_until: '2026-12-27T10:30:00.000Z' })));
    world.seen.length = 0;
    const out = await world.as(tenant, () => repo().latestFor(tenant, registration));
    expect([out?.status, out?.locked_until]).toEqual(['locked', '2026-12-27T10:30:00.000Z']);
    expect(world.seen[0]!.sql).toMatch(/tenant_id = \? and registration_id = \? order by issued_at desc limit \?/);
    await expect(world.as(tenant, () => repo().latestFor(tenant, "x'; drop table one_time_code;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(tenant, () => repo().latestFor(tenant, id()))).toBeUndefined();
  });

  it('supersedeOlder and markUnsent are conditional updates that hold the expected state', async () => {
    const { tenant, made } = await given();
    expect(await world.as(tenant, () => repo().supersedeOlder(tenant, made.registration_id))).toBe(1);
    expect(world.seen[0]!.sql).toMatch(/^update one_time_code set status = \?/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['superseded', tenant, made.registration_id, 'issued']));
    expect(await world.as(tenant, () => repo().markUnsent(tenant, made.id))).toBe(0);
    expect((await stored(tenant)).status).toBe('superseded');
    const next = await given();
    expect(await world.as(next.tenant, () => repo().markUnsent(next.tenant, next.made.id))).toBe(1);
    expect((await stored(next.tenant)).status).toBe('unsent');
  });

  it('addTry is one update that counts the try, locks at the limit and only touches an issued code', async () => {
    const { tenant, made } = await given({ tries: 1 });
    const until = '2026-12-27T10:16:00.000Z';
    expect(await world.as(tenant, () => repo().addTry(tenant, made.id, 3, until))).toEqual({ tries: 2, locked: false });
    expect((await stored(tenant)).locked_until).toBeNull();
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toContain('tries + 1');
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, made.id, 'issued', 3, until]));
    expect(await world.as(tenant, () => repo().addTry(tenant, made.id, 3, until))).toEqual({ tries: 3, locked: true });
    expect([(await stored(tenant)).status, (await stored(tenant)).locked_until.toISOString()]).toEqual(['locked', until]);
    expect(await world.as(tenant, () => repo().addTry(tenant, made.id, 3, until))).toBeUndefined();
    expect((await stored(tenant)).tries).toBe(3);
  });

  it('markUsedIfOpen holds issued, not expired and not locked in the one update, so one caller wins', async () => {
    const { tenant, made } = await given();
    const [a, b] = await Promise.all([1, 2].map(() => world.as(tenant, () => repo().markUsedIfOpen(tenant, made.id, AT))));
    expect([a, b].sort()).toEqual([0, 1]);
    expect((await stored(tenant)).status).toBe('used');
    const expired = await given({ expires_at: AT });
    expect(await world.as(expired.tenant, () => repo().markUsedIfOpen(expired.tenant, expired.made.id, AT))).toBe(0);
    const locked = await given({ locked_until: '2026-12-27T10:30:00.000Z' });
    expect(await world.as(locked.tenant, () => repo().markUsedIfOpen(locked.tenant, locked.made.id, AT))).toBe(0);
    expect(world.seen[0]!.sql).toMatch(/status = \? and expires_at > \?.* and \(locked_until is null or locked_until <= \?/);
  });
});
