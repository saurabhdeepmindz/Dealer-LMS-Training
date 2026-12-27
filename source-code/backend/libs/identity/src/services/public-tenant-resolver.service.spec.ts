/**
 * @file    public-tenant-resolver.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-001-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: one case per step of the resolver and one per refusal: the source named on the public list is read, a good dealer token or handle gives the tenant, and anything missing, changed or of another tenant gives the standard refusal, a security event and no data.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';
import { InMemoryDealerTokenVerifier } from '../ports/dealer-token.fakes.js';
import { PublicTenantResolver } from './public-tenant-resolver.service.js';
import type { PublicRouteLine } from './public-tenant-resolver.service.js';
import { RegistrationHandle } from './registration-handle.service.js';

const ROUTES: PublicRouteLine[] = [
  { method: 'GET', path: '/api/customer/v1/auth/entry', tenantFrom: 'dealerToken' },
  { method: 'POST', path: '/api/customer/v1/auth/code/request', tenantFrom: 'registration' },
  { method: 'GET', path: '/api/customer/v1/auth/nothing' },
];
const keys = { async getKey() { return Buffer.alloc(32, 5); } };
const TENANT = '11111111-2222-3333-4444-555555555555';

const setup = () => {
  const tokens = new InMemoryDealerTokenVerifier();
  tokens.seed('good-token', { tenantId: TENANT, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true, kioskId: 'k1' });
  tokens.seed('off-token', { tenantId: TENANT, dealerId: 'd2', dealerName: 'Old Garage', dealerActive: false });
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys), new HmacSigner(keys));
  const events: { kind: string; detail: unknown }[] = [];
  const refusals: Record<string, unknown>[] = [];
  const resolver = new PublicTenantResolver({
    tokens, handles, routes: ROUTES,
    audit: { recordRefusal: async (e) => { refusals.push(e as never); return {} as never; } },
    events: { emit: (kind, detail) => { events.push({ kind, detail }); } },
  });
  return { resolver, tokens, handles, events, refusals };
};
const entry = (extra: Record<string, unknown> = {}) => ({ method: 'GET', path: '/api/customer/v1/auth/entry', ...extra });

describe('PublicTenantResolver.resolve: the source named for the route', () => {
  it('reads the dealer token for a route whose tenant comes from the dealer token, and gives tenant, dealer, kiosk and state', async () => {
    const { resolver } = setup();
    expect(await resolver.resolve(entry({ dealerToken: 'good-token' }))).toEqual({ tenantId: TENANT, dealerId: 'd1', dealerActive: true, kioskId: 'k1' });
  });

  it('reads the registration handle for a route whose tenant comes from the handle', async () => {
    const { resolver, handles } = setup();
    const { handle, hash } = await handles.issue(TENANT);
    expect(await resolver.resolve({ method: 'POST', path: '/api/customer/v1/auth/code/request', handle })).toEqual({ tenantId: TENANT, handleHash: hash });
  });

  it('ignores a query string and a lower-case method, and does not read the other source', async () => {
    const { resolver, tokens } = setup();
    expect((await resolver.resolve({ method: 'get', path: '/api/customer/v1/auth/entry?dealerToken=x', dealerToken: 'good-token', handle: 'junk' })).tenantId).toBe(TENANT);
    expect(tokens.asked).toEqual(['good-token']);
  });

  it('gives an inactive dealer as inactive and still gives the tenant', async () => {
    const { resolver } = setup();
    expect(await resolver.resolve(entry({ dealerToken: 'off-token' }))).toMatchObject({ tenantId: TENANT, dealerActive: false });
  });
});

describe('PublicTenantResolver.resolve: refusals', () => {
  it('refuses a route that is not on the list, or has no tenant source, with no data and one security event', async () => {
    const { resolver, events } = setup();
    for (const route of [{ method: 'GET', path: '/api/customer/v1/auth/nothing' }, { method: 'GET', path: '/other' }, { method: 'DELETE', path: '/api/customer/v1/auth/entry' }]) {
      await expect(resolver.resolve({ ...route, dealerToken: 'good-token' })).rejects.toBeInstanceOf(InvalidDealerTokenException);
    }
    expect(events).toHaveLength(3);
    expect(events[0]).toEqual({ kind: 'invalid_dealer_token', detail: { route: 'GET /api/customer/v1/auth/nothing' } });
  });

  it('refuses a token that is missing, changed or unknown, and a value that is not text', async () => {
    const { resolver } = setup();
    for (const bad of [undefined, null, '', 'good-token-', 'GOOD-TOKEN', 42, {}, ['good-token']]) {
      const err = (await resolver.resolve(entry({ dealerToken: bad })).catch((e: unknown) => e)) as InvalidDealerTokenException;
      expect(err).toBeInstanceOf(InvalidDealerTokenException);
      expect(err.status).toBe(403);
    }
  });

  it('refuses a changed or missing registration handle', async () => {
    const { resolver, handles } = setup();
    const { handle } = await handles.issue(TENANT);
    for (const bad of [undefined, '', handle.slice(0, -2) + 'ab', `x${handle}`]) {
      await expect(resolver.resolve({ method: 'POST', path: '/api/customer/v1/auth/code/request', handle: bad })).rejects.toBeInstanceOf(InvalidDealerTokenException);
    }
  });

  it('refuses when the dealer class behind the port fails, and does not show why', async () => {
    const { resolver, tokens } = setup();
    tokens.failNext();
    const err = (await resolver.resolve(entry({ dealerToken: 'good-token' })).catch((e: unknown) => e)) as InvalidDealerTokenException;
    expect(err).toBeInstanceOf(InvalidDealerTokenException);
    expect(err.message).toBe(InvalidDealerTokenException.MESSAGE);
  });

  it('refuses a source that gives a tenant other than the one the caller holds, and writes a refusal entry for the known tenant', async () => {
    const { resolver, refusals, events } = setup();
    await expect(resolver.resolve(entry({ dealerToken: 'good-token', expectedTenantId: 'other-tenant' }))).rejects.toBeInstanceOf(InvalidDealerTokenException);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]).toMatchObject({ tenantId: 'other-tenant', actorId: 'public-caller' });
    expect(String(refusals[0]!.what)).not.toMatch(/good-token|North Motors|d1/);
    expect(events[0]).toMatchObject({ kind: 'invalid_dealer_token', detail: { tenant: 'other-tenant' } });
  });

  it('writes no refusal entry when no tenant is known, because the rejected value is not trusted to name one', async () => {
    const { resolver, refusals, events } = setup();
    await expect(resolver.resolve(entry({ dealerToken: 'forged' }))).rejects.toBeInstanceOf(InvalidDealerTokenException);
    expect(refusals).toHaveLength(0);
    expect(events).toHaveLength(1);
  });

  it('still refuses when the refusal entry cannot be written', async () => {
    const tokens = new InMemoryDealerTokenVerifier();
    const resolver = new PublicTenantResolver({ tokens, handles: { open: async () => { throw new InvalidDealerTokenException(); } }, routes: ROUTES, audit: { recordRefusal: async () => { throw new Error('audit down'); } }, events: { emit: () => undefined } });
    await expect(resolver.resolve(entry({ dealerToken: 'x', expectedTenantId: 't9' }))).rejects.toBeInstanceOf(InvalidDealerTokenException);
  });
});
