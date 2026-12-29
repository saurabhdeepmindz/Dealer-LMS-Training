/**
 * @file    refresh.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-010
 * @since   2026-12-29
 *
 * In plain words: the token refresh on PostgreSQL. The tenant part of the refresh value comes from the caller and proves
 * nothing: a changed, badly formed or reserved platform tenant gets 401 and writes nothing. A used value ends the family.
 */
import { randomUUID as id } from 'node:crypto';
import { TokenRefreshController } from '../../apps/customer-api/src/controllers/identity/token-refresh.controller.js';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, DatabaseAuditEntryRepository } from '../../libs/audit/src/index.js';
import { SecureRandom, TokenFactory } from '../../libs/common/src/index.js';
import { SessionEnd } from '../../libs/core/src/index.js';
import { PLATFORM_TENANT_ID } from '../../libs/database/src/index.js';
import { CustomerTokenRefresher, DatabaseSessionRepository, RefreshRotation, SessionService } from '../../libs/identity/src/index.js';
import { useRepoWorld } from './repo.world.js';

const world = useRepoWorld();
const TENANT = id();
const OTHER = id();
const KEY = Buffer.alloc(32, 7);

function build() {
  const sessions = new DatabaseSessionRepository(world.tenants);
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher({ getKey: async () => KEY }), new DatabaseAuditEntryRepository(world.tenants), { maskLine: (l) => l }, () => Date.now(), id, world.tx);
  const tokens = new TokenFactory(new SecureRandom(), { getKey: async () => KEY });
  const access = { issue: async () => 'access-token' };
  const limits = { idleSeconds: 900, absoluteSeconds: 28800 };
  const ender = new SessionEnd(sessions, audit, world.tx);
  const service = new SessionService(sessions, tokens, access, ender, () => Date.now(), limits);
  const rotation = new RefreshRotation(sessions, tokens, access, ender, world.tx, () => Date.now(), limits);
  const written: string[] = [];
  const jar = { write: (_res: unknown, value: string) => void written.push(value), clear: () => undefined };
  const refresher = new CustomerTokenRefresher({ rotation, sessions, hasher: tokens, policy: { assertActive: async () => undefined }, ender: { end: async () => ({ revoked: 0 }) }, accessCookie: { write: () => undefined, clear: () => undefined }, refreshCookie: jar, audience: 'customer-api' });
  const controller = new TokenRefreshController(refresher);
  const refresh = (value: string) => controller.refresh({ headers: { cookie: `refresh_token=${value}` } }, {});
  const signIn = () => world.as(TENANT, () => service.issue({ tenantId: TENANT, ownerId: id(), audience: 'customer-api' }));
  return { refresh, signIn, written };
}

/** Everything a refresh could write, per tenant, the status of each session included. */
const state = async () =>
  Promise.all(
    [TENANT, OTHER, PLATFORM_TENANT_ID].map(async (t) => ({
      sessions: await world.read(t, 'select id, status, last_seen_at from session order by id'),
      audit: (await world.read(t, 'select count(*)::int as n from audit_entry'))[0]!.n,
      outbox: (await world.read(t, 'select count(*)::int as n from outbox_entry'))[0]!.n,
    })),
  );

const statusOf = (work: Promise<unknown>): Promise<number | 'accepted'> => work.then(() => 'accepted' as const, (e: { status?: number }) => e.status ?? 0);

describe('DEF-PLT-010 token refresh on PostgreSQL', () => {
  it('the value says its tenant, and a good value is renewed with no signed-in caller', async () => {
    const w = build();
    const { refreshValue } = await w.signIn();
    expect(refreshValue.startsWith(`${TENANT}.`)).toBe(true);
    expect(await statusOf(w.refresh(refreshValue))).toBe('accepted');
    expect(w.written.at(-1)!.startsWith(`${TENANT}.`)).toBe(true);
  });

  it('a changed, badly formed or reserved platform tenant gets 401 and writes nothing', async () => {
    const w = build();
    const { refreshValue } = await w.signIn();
    const secret = refreshValue.slice(TENANT.length + 1);
    const before = await state();
    const bad = [`${OTHER}.${secret}`, `${id()}.${secret}`, `${PLATFORM_TENANT_ID}.${secret}`, `not-a-tenant.${secret}`, secret, `${TENANT}.`, `${TENANT}.${secret}x`, `${TENANT.toUpperCase()}.${secret}`, `'; drop table session;--.${secret}`];
    for (const value of bad) expect(await statusOf(w.refresh(value))).toBe(401);
    expect(await state()).toEqual(before);
    expect(await statusOf(w.refresh(refreshValue))).toBe('accepted');
  });

  it('a used value is refused and ends the whole session family, the newer value with it', async () => {
    const w = build();
    const first = await w.signIn();
    await w.refresh(first.refreshValue);
    const second = w.written.at(-1)!;
    expect(await statusOf(w.refresh(first.refreshValue))).toBe(401);
    const rows = await world.read(TENANT, 'select status from session where family_id = ?', [first.familyId]);
    expect(rows.length).toBe(2);
    expect(rows.every((r) => r.status !== 'active')).toBe(true);
    expect(await statusOf(w.refresh(second))).toBe(401);
  });
});
