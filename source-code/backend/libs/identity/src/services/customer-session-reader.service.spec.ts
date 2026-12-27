/**
 * @file    customer-session-reader.service.spec.ts
 * @module  Identity
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-03
 * @tc      TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the session read of API-AUTH-06 takes the tenant from the platform context and the session and customer from the verified token only;
 * it gives the tenant's idle and notice times (the defaults 90 and 20 when the tenant set none, J01), the same times on a phone unless the tenant set phone
 * times (J02), the new times at the next read after the tenant changed them (J03), the name and language of the customer and never the mobile number; a session
 * ended on another device, a session of another customer or a customer that is not found gives SessionNotFoundException.
 */
import { describe, expect, it } from 'vitest';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { SessionExpiredException } from '../errors/session-expired.exception.js';
import { SessionNotFoundException } from '../errors/session-not-found.exception.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { InMemoryCustomerRepository } from '../repositories/customer/in-memory.fakes.js';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import { Session } from '../models/session.model.js';
import { CustomerSessionReader } from './customer-session-reader.service.js';
import type { CustomerSessionReaderDeps } from './customer-session-reader.service.js';
import { SessionService } from './session.service.js';
import { SessionSettingsProvider } from './session-settings-provider.service.js';

const NOW = Date.parse('2026-12-27T10:00:00.000Z');
const look = { programmeName: 'Programme', logo: 'https://cdn.example.test/logo.png', assistantName: 'Guide', assistantLabel: 'Guide', languages: ['en', 'hi'] };
const depsOf = (r: CustomerSessionReader): CustomerSessionReaderDeps => (r as unknown as { deps: CustomerSessionReaderDeps }).deps;
const hash = (n: number) => String(n).padStart(64, '0');

async function setup(deviceKind: 'kiosk' | 'phone' = 'kiosk') {
  const sessions = new InMemorySessionRepository();
  const customers = new InMemoryCustomerRepository();
  const settings = new InMemoryTenantSettings();
  await customers.insert('t1', { id: 'cu1', tenant_id: 't1', customer_code: 'C-0001', dealer_id: 'd1', name_encrypted: 'enc.name.Asha', mobile_encrypted: 'enc.mobile.9876543210', mobile_hash: 'h1', language: 'hi', created_at: '2026-12-27T09:00:00.000Z' });
  await customers.insert('t1', { id: 'cu2', tenant_id: 't1', customer_code: 'C-0002', dealer_id: 'd1', name_encrypted: 'enc.name.Ravi', mobile_encrypted: 'enc.mobile.9123456780', mobile_hash: 'h2', language: 'en', created_at: '2026-12-27T09:00:00.000Z' });
  const at = new Date(NOW).toISOString();
  const mk = (id: string, owner: string, n: number, status: 'active' | 'revoked' = 'active') => Session.from({ id, tenant_id: 't1', owner_id: owner, family_id: `f-${id}`, refresh_hash: hash(n), status, issued_at: at, last_seen_at: at, absolute_expires_at: new Date(NOW + 8 * 3600_000).toISOString(), ended_reason: status === 'revoked' ? 'sign-out' : null });
  await sessions.insert(mk('s1', 'cu1', 1));
  await sessions.insert(mk('s2', 'cu2', 2));
  await sessions.insert(mk('s3', 'cu1', 3, 'revoked'));
  const service = new SessionService(sessions, { async create() { return { value: 'x', stored: hash(9) }; } }, { async issue() { return 'tok'; } }, { async end() { return undefined; } }, () => NOW, { idleSeconds: 3600, absoluteSeconds: 28800 });
  const tenant = { requireTenant: () => 't1' };
  const cipher = { async decrypt(stored: string) { return stored.split('.').pop() as string; } };
  const reader = new CustomerSessionReader({
    sessions: service, customers, cipher, tenant,
    settings: new SessionSettingsProvider(settings, new CustomerSessionConfig({}).values()),
    deviceKinds: { async kindOf() { return deviceKind; } },
  });
  return { reader, settings, sessions };
}

describe('TC-CUS02-001-J01: the tenant times, or the defaults', () => {
  it('J01 gives the idle and notice seconds the tenant set', async () => {
    const { reader, settings } = await setup();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    const out = await reader.read({ sessionId: 's1', customerId: 'cu1' });
    expect(out).toMatchObject({ idleSeconds: 120, noticeSeconds: 30, deviceKind: 'kiosk' });
  });

  it('J01 gives 90 and 20 seconds when the tenant set none', async () => {
    const { reader } = await setup();
    expect(await reader.read({ sessionId: 's1', customerId: 'cu1' })).toMatchObject({ idleSeconds: 90, noticeSeconds: 20 });
  });

  it('J01 gives the customer id, the name, the language and the end of the session, and no mobile number', async () => {
    const { reader } = await setup();
    const out = await reader.read({ sessionId: 's1', customerId: 'cu1' });
    expect(out).toEqual({ customerId: 'C-0001', name: 'Asha', language: 'hi', idleSeconds: 90, noticeSeconds: 20, expiresAt: '2026-12-27T18:00:00.000Z', deviceKind: 'kiosk' });
    expect(JSON.stringify(out)).not.toMatch(/9876543210|mobile/);
  });
});

describe('TC-CUS02-001-J02: a phone has the same times unless the tenant set phone times', () => {
  it('J02 a phone gets the kiosk times when the tenant set no phone time', async () => {
    const { reader, settings } = await setup('phone');
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    expect(await reader.read({ sessionId: 's1', customerId: 'cu1' })).toMatchObject({ idleSeconds: 120, noticeSeconds: 30, deviceKind: 'phone' });
  });

  it('J02 a phone gets the phone times when the tenant set them, and a kiosk does not', async () => {
    const phone = await setup('phone');
    const kiosk = await setup('kiosk');
    for (const s of [phone.settings, kiosk.settings]) s.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400, phone: { idleSeconds: 300, noticeSeconds: 45 } } });
    expect(await phone.reader.read({ sessionId: 's1', customerId: 'cu1' })).toMatchObject({ idleSeconds: 300, noticeSeconds: 45 });
    expect(await kiosk.reader.read({ sessionId: 's1', customerId: 'cu1' })).toMatchObject({ idleSeconds: 120, noticeSeconds: 30 });
  });
});

describe('TC-CUS02-001-J03: a change shows at the next read', () => {
  it('J03 the next read returns the new times after the tenant changed them', async () => {
    const { reader, settings } = await setup();
    settings.seed('t1', { look, times: { idleSeconds: 120, noticeSeconds: 30, absoluteSeconds: 14400 } });
    expect((await reader.read({ sessionId: 's1', customerId: 'cu1' })).idleSeconds).toBe(120);
    settings.seed('t1', { look, times: { idleSeconds: 240, noticeSeconds: 50, absoluteSeconds: 14400 } });
    expect(await reader.read({ sessionId: 's1', customerId: 'cu1' })).toMatchObject({ idleSeconds: 240, noticeSeconds: 50 });
  });
});

describe('CustomerSessionReader.read: the refusals', () => {
  it('a session ended on another device gives SessionNotFoundException (404)', async () => {
    const { reader } = await setup();
    await expect(reader.read({ sessionId: 's3', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
    await expect(reader.read({ sessionId: 'unknown', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
  });

  it('a session of another customer is not read: the owner must be the customer of the token', async () => {
    const { reader } = await setup();
    await expect(reader.read({ sessionId: 's2', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
  });

  it('a customer that is not found gives SessionNotFoundException with no name or number in the message', async () => {
    const { reader, sessions } = await setup();
    await sessions.insert(Session.from({ id: 's9', tenant_id: 't1', owner_id: 'ghost', family_id: 'f9', refresh_hash: hash(99), status: 'active', issued_at: new Date(NOW).toISOString(), last_seen_at: new Date(NOW).toISOString(), absolute_expires_at: new Date(NOW + 3600_000).toISOString(), ended_reason: null }));
    const e = await reader.read({ sessionId: 's9', customerId: 'ghost' }).catch((x) => x);
    expect(e).toBeInstanceOf(SessionNotFoundException);
    expect(e.message).toBe(SessionNotFoundException.MESSAGE);
  });

  it('the tenant is the one of the platform context: another tenant has no such session', async () => {
    const { reader } = await setup();
    const other = new CustomerSessionReader({ ...depsOf(reader), tenant: { requireTenant: () => 't2' } });
    await expect(other.read({ sessionId: 's1', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
  });

  it('with no tenant in the context the read is refused (nothing is taken from the request)', async () => {
    const { reader } = await setup();
    const none = new CustomerSessionReader({ ...depsOf(reader), tenant: { requireTenant: () => { throw new Error('no tenant'); } } });
    await expect(none.read({ sessionId: 's1', customerId: 'cu1' })).rejects.toThrow('no tenant');
  });

  it('a failure of the session service other than an ended session reaches the caller', async () => {
    const { reader } = await setup();
    const broken = new CustomerSessionReader({ ...depsOf(reader), sessions: { async validate() { throw new Error('store down'); } } });
    await expect(broken.read({ sessionId: 's1', customerId: 'cu1' })).rejects.toThrow('store down');
  });

  it('a session that the session service finds expired gives SessionNotFoundException', async () => {
    const { reader } = await setup();
    const expired = new CustomerSessionReader({ ...depsOf(reader), sessions: { async validate() { throw new SessionExpiredException(); } } });
    await expect(expired.read({ sessionId: 's1', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
  });

  it('refuses a missing session id or customer id', async () => {
    const { reader } = await setup();
    await expect(reader.read({ sessionId: '', customerId: 'cu1' })).rejects.toBeInstanceOf(SessionNotFoundException);
    await expect(reader.read({ sessionId: 's1', customerId: ' ' })).rejects.toBeInstanceOf(SessionNotFoundException);
  });

  it('defaults to a kiosk when no device source is given', async () => {
    const { reader } = await setup();
    const plain = new CustomerSessionReader({ ...depsOf(reader), deviceKinds: undefined });
    expect((await plain.read({ sessionId: 's1', customerId: 'cu1' })).deviceKind).toBe('kiosk');
  });
});
