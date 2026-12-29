/**
 * @file    database.int.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-09
 * @tc      TC-CUS07-001-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository makes the next number with one statement that adds one under the row lock of the unique key (so two at once never get the same
 * number), sends every value as a binding and takes the tenant from its own argument. Tested as SQL text with a recording runner (no database here).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { SerialCounterRepository } from './contract.js';
import { DatabaseSerialCounterRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseSerialCounterRepository(world.tenants);
const next = (tenant: string, year = 2027) => world.as(tenant, () => repo().next(tenant, year));
const HOSTILE = "t1'; drop table certificate;--";

describe('DatabaseSerialCounterRepository', () => {
  it('is a SerialCounterRepository', () => {
    expect(repo()).toBeInstanceOf(SerialCounterRepository);
  });

  it('TC-CUS07-001-S01 next is one insert that adds one on the unique key, with the tenant and the year as bindings', async () => {
    const tenant = id();
    expect(await next(tenant)).toBe(1);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into certificate_serial_counter .* on conflict \(tenant_id, year\) do update set last_value = certificate_serial_counter\.last_value \+ 1 returning last_value$/);
    expect(world.seen[0]!.bindings).toHaveLength(3);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, 2027, 1]));
    const taken = await Promise.all([1, 2, 3, 4].map(() => next(tenant)));
    expect(taken.sort()).toEqual([2, 3, 4, 5]);
    expect(await next(tenant, 2028)).toBe(1);
    expect(await next(id())).toBe(1);
  });

  it('no query text is built from input (a hostile tenant text is only a binding)', async () => {
    await expect(next(HOSTILE)).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[0]!.sql).not.toContain('drop table');
    expect(world.seen[0]!.sql).not.toMatch(/\$\{/);
    expect(world.seen[0]!.bindings).toContain(HOSTILE);
  });

  it('refuses a bad year or tenant before any query, and an answer that is not a number from 1', async () => {
    const tenant = id();
    await world.as(tenant, async () => {
      await expect(repo().next('', 2027)).rejects.toThrow(/tenant/);
      await expect(repo().next(tenant, 20)).rejects.toThrow(/year/);
    });
    expect(world.seen).toHaveLength(0);
    await world.owner('create or replace function zero_counter() returns trigger language plpgsql as $$ begin new.last_value := 0; return new; end $$');
    await world.owner('create or replace function swallow() returns trigger language plpgsql as $$ begin return null; end $$');
    for (const fn of ['zero_counter', 'swallow']) {
      await world.owner(`create trigger bad_answer before insert on certificate_serial_counter for each row execute function ${fn}()`);
      try {
        await expect(next(id())).rejects.toThrow(/answer/);
      } finally {
        await world.owner('drop trigger bad_answer on certificate_serial_counter');
      }
    }
  });
});
