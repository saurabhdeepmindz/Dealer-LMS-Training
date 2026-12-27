/**
 * @file    registration.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-04
 * @tc      TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the registration service takes the tenant and dealer only from the signed dealer token, refuses a bad name, number or consent and saves nothing, stores a new registration with encrypted name and number and the consent choices in one transaction, answers alreadyRegistered for a known number without a second customer, and writes an audit entry with the masked number.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { TenantContext } from '@libs/database';
import { FieldCipher } from '@libs/infrastructure';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';
import { ConsentNotice } from '../models/consent-notice.model.js';
import { ConsentChoicePolicy } from '../policies/consent-choice.policy.js';
import { MobileNumberPolicy } from '../policies/mobile-number.policy.js';
import { InMemoryDealerTokenVerifier } from '../ports/dealer-token.fakes.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { InMemoryConsentNoticeRepository } from '../repositories/consent-notice/in-memory.fakes.js';
import { InMemoryConsentRecordRepository } from '../repositories/consent-record/in-memory.fakes.js';
import { InMemoryCustomerRepository } from '../repositories/customer/in-memory.fakes.js';
import { InMemoryRegistrationRepository } from '../repositories/registration/in-memory.fakes.js';
import { ConsentService } from './consent.service.js';
import { MobileLookupHasher } from './mobile-lookup-hasher.service.js';
import { NoticeTextCleaner } from './notice-text-cleaner.service.js';
import { PublicTenantResolver } from './public-tenant-resolver.service.js';
import { RegistrationHandle } from './registration-handle.service.js';
import { RegistrationService } from './registration.service.js';
import type { RegisterInput } from './registration.service.js';

const T1 = '11111111-2222-3333-4444-555555555555';
const T2 = '99999999-2222-3333-4444-555555555555';
const keys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const choices = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders.' },
  { key: 'improve-lessons', required: false, label: 'Improve', text: 'Better.' },
];

const setup = () => {
  const tokens = new InMemoryDealerTokenVerifier();
  tokens.seed('good-token', { tenantId: T1, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
  tokens.seed('kiosk-token', { tenantId: T1, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true, kioskId: 'k1' });
  tokens.seed('off-token', { tenantId: T1, dealerId: 'd2', dealerName: 'Old Garage', dealerActive: false });
  tokens.seed('other-token', { tenantId: T2, dealerId: 'd9', dealerName: 'Far Motors', dealerActive: true });
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys), new HmacSigner(keys));
  const events: string[] = [];
  const audit: Record<string, unknown>[] = [];
  const auditWriter = { record: async (e: unknown) => { audit.push(e as never); return {} as never; }, recordRefusal: async () => ({}) as never };
  const tenant = new TenantContext();
  const notices = new InMemoryConsentNoticeRepository();
  for (const [tid, version] of [[T1, 'v1'], [T2, 'w1']] as const) {
    for (const language of ['en', 'hi']) notices.add(ConsentNotice.from({ id: `n-${tid}-${language}`, tenant_id: tid, language, version, summary: 's', choices, never_kept_note: 'n', full_text: 'f', published_at: '2026-12-01T00:00:00.000Z' } as never));
  }
  const consentRecords = new InMemoryConsentRecordRepository();
  let n = 0;
  const settings = new InMemoryTenantSettings();
  const consent = new ConsentService({ notices, records: consentRecords, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings, tenant, tx: { run: async (w) => w({} as never) }, audit: auditWriter, now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `c-${(n += 1)}` });
  const customers = new InMemoryCustomerRepository();
  const registrations = new InMemoryRegistrationRepository();
  const hasher = new MobileLookupHasher(new HmacSigner(keys));
  let txRuns = 0;
  const service = new RegistrationService({
    resolver: new PublicTenantResolver({ tokens, handles, routes: [{ method: 'POST', path: '/api/customer/v1/auth/register', tenantFrom: 'dealerToken' }], audit: auditWriter, events: { emit: (kind) => { events.push(kind); } } }),
    policy: new MobileNumberPolicy(), hasher, customers, registrations, cipher: new FieldCipher(keys), handles, consent, tenant,
    tx: { run: async (w) => { txRuns += 1; return w({} as never); } }, audit: auditWriter, now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `r-${(n += 1)}`,
  });
  return { service, tokens, customers, registrations, consentRecords, audit, events, hasher, tenant, txRuns: () => txRuns };
};
const good = (over: Partial<RegisterInput> = {}): RegisterInput => ({ name: 'Asha Verma', mobile: '9876543210', dealerToken: 'good-token', consent: { learningRecord: true, messages: true, improveLessons: false }, ...over });
const refusedWith = async (p: Promise<unknown>) => (await p.catch((e: unknown) => e)) as { status: number; code: string; fields?: { field: string }[] };

describe('RegistrationService.register: a new number', () => {
  it('J04 stores a registration, records the consent choices with it and gives a registrationId before any code is sent', async () => {
    const s = setup();
    const out = await s.service.register(good());
    expect(out.alreadyRegistered).toBe(false);
    expect(out.registrationId.split('.')).toHaveLength(3);
    expect(s.registrations.rows).toHaveLength(1);
    expect(s.registrations.rows[0]).toMatchObject({ status: 'new', customer_id: null, tenant_id: T1 });
    const consent = await s.consentRecords.findByOwner(T1, { registrationId: s.registrations.rows[0]!.id });
    expect(consent.map((c) => [c.choice, c.given, c.notice_version])).toEqual([['learning-record', true, 'v1'], ['messages', true, 'v1'], ['improve-lessons', false, 'v1']]);
    expect(s.customers.rows).toHaveLength(0);
  });

  it('J05 links the registration to the dealer of the signed token, and a kiosk token marks the device as a kiosk', async () => {
    const s = setup();
    await s.service.register(good());
    await s.service.register(good({ dealerToken: 'kiosk-token', mobile: '9876543211' }));
    expect(s.registrations.rows.map((r) => [r.dealer_id, r.device_kind])).toEqual([['d1', 'phone'], ['d1', 'kiosk']]);
  });

  it('J07 stores the optional choices as sent, ticked or unticked, in either combination', async () => {
    const s = setup();
    const combos: Array<[boolean, boolean]> = [[false, false], [true, false], [false, true], [true, true]];
    for (const [i, [m, im]] of combos.entries()) {
      await s.service.register(good({ mobile: `98765432${10 + i}`, consent: { learningRecord: true, messages: m, improveLessons: im } }));
      const row = s.registrations.rows.at(-1)!;
      const given = Object.fromEntries((await s.consentRecords.findByOwner(T1, { registrationId: row.id })).map((c) => [c.choice, c.given]));
      expect(given).toEqual({ 'learning-record': true, messages: m, 'improve-lessons': im });
    }
  });

  it('S02 unit: the name and the number are stored only encrypted and the lookup is a keyed hash', async () => {
    const s = setup();
    await s.service.register(good());
    const row = s.registrations.rows[0]!;
    expect(JSON.stringify(row)).not.toMatch(/Asha|Verma|9876543210/);
    expect(row.name_encrypted).toMatch(/^k1\./);
    expect(row.mobile_hash).toBe(await s.hasher.hash(T1, '9876543210'));
  });

  it('J08 holds no field for a child, an identity document number, or a face or voice recording', async () => {
    const s = setup();
    await s.service.register(good());
    expect(Object.keys(s.registrations.rows[0]!).join(' ')).not.toMatch(/child|aadhaar|identity|face|voice/i);
  });

  it('runs the stored rows and the audit entry in one transaction', async () => {
    const s = setup();
    await s.service.register(good());
    expect(s.txRuns()).toBe(1);
  });

  it('a second registration of the same number before the code is checked closes the first and keeps one open', async () => {
    const s = setup();
    const first = await s.service.register(good());
    const second = await s.service.register(good());
    expect(second.registrationId).not.toBe(first.registrationId);
    expect(s.registrations.rows.map((r) => r.status)).toEqual(['used', 'new']);
    expect(s.customers.rows).toHaveLength(0);
  });
});

describe('RegistrationService.register: a known number', () => {
  const known = async (s: ReturnType<typeof setup>) => {
    await s.customers.insert(T1, { id: 'cu1', tenant_id: T1, customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'k1.n.n', mobile_encrypted: 'k1.m.m', mobile_hash: await s.hasher.hash(T1, '9876543210'), language: 'hi', created_at: '2026-12-01T00:00:00.000Z' });
  };

  it('J06 answers alreadyRegistered true, makes no second customer and links a sign-in registration to the customer', async () => {
    const s = setup();
    await known(s);
    const out = await s.service.register(good());
    expect(out.alreadyRegistered).toBe(true);
    expect(s.customers.rows).toHaveLength(1);
    expect(s.registrations.rows[0]).toMatchObject({ customer_id: 'cu1', status: 'new' });
    expect(await s.consentRecords.findByOwner(T1, { registrationId: s.registrations.rows[0]!.id })).toEqual([]);
  });

  it('keeps the name of the customer: the name sent for a known number is not stored', async () => {
    const s = setup();
    await known(s);
    await s.service.register(good({ name: 'Somebody Else' }));
    expect(s.registrations.rows[0]!.name_encrypted).toBe('k1.n.n');
  });

  it('finds the same customer for the same number with +91 on a kiosk and without it on a phone', async () => {
    const s = setup();
    await known(s);
    expect((await s.service.register(good({ mobile: '+919876543210', dealerToken: 'kiosk-token' }))).alreadyRegistered).toBe(true);
    expect((await s.service.register(good({ mobile: '9876543210' }))).alreadyRegistered).toBe(true);
  });

  it('the same number in another tenant is a new number there', async () => {
    const s = setup();
    await known(s);
    expect((await s.service.register(good({ dealerToken: 'other-token' }))).alreadyRegistered).toBe(false);
    expect(s.registrations.rows[0]!.tenant_id).toBe(T2);
  });
});

describe('RegistrationService.register: refusals save nothing', () => {
  it('J01 a missing, short, long or hostile name gives 422 naming the name field', async () => {
    const s = setup();
    for (const name of ['', ' ', 'A', 'x'.repeat(81), '<script>x</script>', 'Asha\u0000', undefined as never, 42 as never]) {
      const err = await refusedWith(s.service.register(good({ name })));
      expect([err.status, err.fields?.[0]?.field]).toEqual([422, 'name']);
    }
    expect(s.registrations.rows).toHaveLength(0);
  });

  it('J02 a number that is not ten digits gives 422 naming the mobile field', async () => {
    const s = setup();
    for (const mobile of ['12345', '98765432101', 'abcdefghij', '', undefined as never]) {
      const err = await refusedWith(s.service.register(good({ mobile })));
      expect([err.status, err.fields?.[0]?.field]).toEqual([422, 'mobile']);
    }
    expect(s.registrations.rows).toHaveLength(0);
    expect(s.consentRecords.rows).toHaveLength(0);
  });

  it('J03 a learning record choice that is not true is refused and nothing is saved', async () => {
    const s = setup();
    for (const consent of [{ learningRecord: false }, {}, undefined, { learningRecord: 'true' }] as never[]) {
      const err = await refusedWith(s.service.register(good({ consent })));
      expect([err.status, err.fields?.[0]?.field]).toEqual([422, 'consent.learningRecord']);
    }
    expect(s.registrations.rows).toHaveLength(0);
    expect(s.consentRecords.rows).toHaveLength(0);
  });

  it('S04 a missing, changed or foreign dealer token is refused, nothing is saved and the security log is written', async () => {
    const s = setup();
    for (const dealerToken of [undefined, '', 'good-token-', 'GOOD-TOKEN', 'unknown', 'off-token']) {
      const err = await refusedWith(s.service.register(good({ dealerToken: dealerToken as never })));
      expect([err.status, err.code]).toEqual([403, 'INVALID_DEALER_TOKEN']);
    }
    expect(s.registrations.rows).toHaveLength(0);
    expect(s.events.filter((e) => e === 'invalid_dealer_token').length).toBeGreaterThanOrEqual(5);
  });

  it('a body that names another dealer or tenant has no effect: only the signed token fixes them', async () => {
    const s = setup();
    await s.service.register({ ...good(), dealerId: 'd9', tenantId: T2 } as never);
    expect(s.registrations.rows[0]).toMatchObject({ dealer_id: 'd1', tenant_id: T1 });
  });

  it('a tenant with no consent notice cannot register: the standard 404 and nothing is saved', async () => {
    const s = setup();
    s.tokens.seed('bare-token', { tenantId: '77777777-2222-3333-4444-555555555555', dealerId: 'd7', dealerName: 'Bare', dealerActive: true });
    const err = await refusedWith(s.service.register(good({ dealerToken: 'bare-token' })));
    expect([err.status, err.code]).toEqual([404, 'NOTICE_NOT_FOUND']);
    expect(s.registrations.rows).toHaveLength(0);
    expect(err).not.toBeInstanceOf(InvalidDealerTokenException);
  });
});

describe('RegistrationService.register: the audit entry', () => {
  it('S05 writes who (masked number), what (registration and the choices), when and the result, and no name or full number', async () => {
    const s = setup();
    await s.service.register(good());
    expect(s.audit).toHaveLength(2);
    const entry = s.audit.find((e) => String(e.what).startsWith('registration made'))!;
    expect(entry).toMatchObject({ kind: 'action', result: 'applied', tenantId: T1, actorId: '******3210' });
    expect(String(entry.what)).toBe('registration made; consent: learning-record, messages (notice v1)');
    expect(s.audit.find((e) => String(e.what).startsWith('consent given'))).toMatchObject({ kind: 'action', tenantId: T1 });
    expect(JSON.stringify(s.audit)).not.toMatch(/Asha|Verma|9876543210/);
  });

  it('writes an audit entry for a known number too, without the name', async () => {
    const s = setup();
    await s.customers.insert(T1, { id: 'cu1', tenant_id: T1, customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'k1.n.n', mobile_encrypted: 'k1.m.m', mobile_hash: await s.hasher.hash(T1, '9876543210'), language: 'en', created_at: '2026-12-01T00:00:00.000Z' });
    await s.service.register(good());
    expect(s.audit.map((e) => String(e.what))).toEqual(['registration repeated for a known number']);
  });
});
