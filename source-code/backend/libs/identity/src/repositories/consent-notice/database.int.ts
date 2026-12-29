/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository filters by tenant and language with binding values, orders newest first and takes one row.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { ConsentNoticeRepository } from './contract.js';
import { DatabaseConsentNoticeRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseConsentNoticeRepository(world.tenants);
const choices = [{ key: 'learning-record', required: true, label: 'l', text: 't' }];
/** A notice is written by the publishing side, so the spec writes it directly. */
const publish = async (tenant: string, over: Record<string, unknown> = {}) => {
  const row = { id: id(), tenant_id: tenant, language: 'en', version: id(), summary: 's', choices: JSON.stringify(choices), never_kept_note: 'n', full_text: 'f', published_at: '2026-12-01T00:00:00.000Z', ...over };
  const keys = Object.keys(row);
  await world.read(tenant, `insert into consent_notice (${keys.join(', ')}) values (${keys.map(() => '?').join(', ')}) returning id`, Object.values(row));
  return row;
};

describe('DatabaseConsentNoticeRepository', () => {
  it('is a ConsentNoticeRepository', () => {
    expect(repo()).toBeInstanceOf(ConsentNoticeRepository);
  });

  it('findCurrent filters by tenant, language and publish time with bindings, newest first, one row', async () => {
    const tenant = id();
    await publish(tenant, { published_at: '2026-11-01T00:00:00.000Z' });
    const newest = await publish(tenant);
    await publish(tenant, { published_at: '2026-12-30T00:00:00.000Z' });
    await publish(tenant, { language: 'hi' });
    const found = await world.as(tenant, () => repo().findCurrent(tenant, 'en', '2026-12-27T10:00:00.000Z'));
    expect(found).toMatchObject({ id: newest.id, version: newest.version, published_at: '2026-12-01T00:00:00.000Z' });
    expect(world.seen[0]!.sql).toMatch(/order by published_at desc limit \?/);
    expect(world.seen[0]!.bindings).toEqual([tenant, 'en', '2026-12-27T10:00:00.000Z', 1]);
    const hostile = "en'; drop table consent_notice;--";
    expect(await world.as(tenant, () => repo().findCurrent(tenant, hostile, '2026-12-27T10:00:00.000Z'))).toBeUndefined();
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(world.seen[1]!.bindings).toContain(hostile);
    expect(await world.as(id(), () => repo().findCurrent(tenant, 'en', '2026-12-27T10:00:00.000Z'))).toBeUndefined();
  });

  it('reads the choices whether the driver gives them parsed or as text', async () => {
    const tenant = id();
    await publish(tenant);
    expect((await world.as(tenant, () => repo().findCurrent(tenant, 'en', '2026-12-27T00:00:00.000Z')))?.choices).toEqual(choices);
    await publish(tenant, { language: 'hi', choices: JSON.stringify(JSON.stringify(choices)) });
    expect((await world.as(tenant, () => repo().findCurrent(tenant, 'hi', '2026-12-27T00:00:00.000Z')))?.choices).toHaveLength(1);
  });

  it('gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().findCurrent(tenant, 'en', '2026-12-27T00:00:00.000Z'))).toBeUndefined();
  });
});
