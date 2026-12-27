/**
 * @file    customer-tables.probe.ts
 * @module  Tests
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-15
 * @contract none
 * @status  built
 * @since   2026-12-27
 *
 * CustomerTablesProbe: resources. The tenant-owned tables of EPIC-CUS-01 for the tenancy probe.
 * In plain words: for each table (registration, customer, consent_notice, consent_record, one_time_code)
 * it gives a probe resource over the repository of that table: it plants a row as tenant A, reads it as A, then as tenant B tries
 * to read and to change it. The tenant is the one of the running scope (TenantContext), never an argument. Every refusal text is
 * recorded so the test can check that no text names the other tenant. A table with no write path (the consent notice is read only)
 * answers "not changed" and its value is checked instead.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-003-BE-15
 * @dependencies TenancyProbe.crossTenantRead (ST-PLT01-001-BE-18); TenantContext (ST-PLT01-001-BE-09)
 */
import { TenantContext } from '@libs/database';
import { ConsentNotice, InMemoryConsentNoticeRepository, InMemoryConsentRecordRepository, InMemoryCustomerRepository, InMemoryOneTimeCodeRepository, InMemoryRegistrationRepository } from '@libs/identity';
import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';

export interface CustomerTablesWorld {
  readonly runAs: RunAs;
  readonly resources: ProbeResource[];
  /** The text of every error a probe call raised (the test checks that none names another tenant). */
  readonly errors: string[];
  readonly repositories: {
    readonly registrations: InMemoryRegistrationRepository;
    readonly customers: InMemoryCustomerRepository;
    readonly notices: InMemoryConsentNoticeRepository;
    readonly records: InMemoryConsentRecordRepository;
    readonly codes: InMemoryOneTimeCodeRepository;
  };
}

const AT = '2026-12-27T10:00:00.000Z';

/** Builds the probe resources over fresh in-memory repositories. A repository given in `over` replaces the in-memory one (to prove the probe names a leak). */
export function customerTablesWorld(over: Partial<CustomerTablesWorld['repositories']> = {}): CustomerTablesWorld {
  const context = new TenantContext();
  const runAs: RunAs = (scope: ProbeScope, work) => context.run({ tenantId: scope.tenantId, unitId: scope.unitId }, work);
  const repositories = {
    registrations: over.registrations ?? new InMemoryRegistrationRepository(),
    customers: over.customers ?? new InMemoryCustomerRepository(),
    notices: over.notices ?? new InMemoryConsentNoticeRepository(),
    records: over.records ?? new InMemoryConsentRecordRepository(),
    codes: over.codes ?? new InMemoryOneTimeCodeRepository(),
  };
  const errors: string[] = [];
  const guard = async <T>(work: () => Promise<T>, fallback: T): Promise<T> => {
    try {
      return await work();
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
      return fallback;
    }
  };
  let n = 0;
  const next = (prefix: string): string => `${prefix}-${(n += 1)}`;
  const tenant = (): string => context.requireTenant();
  const registration: ProbeResource = {
    name: 'registration',
    async plant(scope) {
      const id = next('r');
      await repositories.registrations.insert(scope.tenantId, { id, tenant_id: scope.tenantId, handle_hash: `hh-${id}`, dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: `mh-${id}`, customer_id: null, status: 'new', created_at: AT });
      return id;
    },
    read: (id) => guard(() => repositories.registrations.findByHandleHash(tenant(), `hh-${id}`), undefined),
    write: (id) => guard(async () => (await repositories.registrations.markUsed(tenant(), id, null)) > 0, false),
    value: async (id) => (repositories.registrations as InMemoryRegistrationRepository).rows.find((r) => r.id === id)?.status,
  };
  const customer: ProbeResource = {
    name: 'customer',
    async plant(scope) {
      const id = next('cu');
      await repositories.customers.insert(scope.tenantId, { id, tenant_id: scope.tenantId, customer_code: `CUS-${id}`, dealer_id: 'd1', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: `mh-${id}`, language: 'en', created_at: AT });
      return id;
    },
    read: (id) => guard(() => repositories.customers.findById(tenant(), id), undefined),
    write: (id) => guard(async () => (await repositories.customers.setLanguage(tenant(), id, 'en', 'hi')) > 0, false),
    value: async (id) => (repositories.customers as InMemoryCustomerRepository).rows.find((r) => r.id === id)?.language,
  };
  const notice: ProbeResource = {
    name: 'consent_notice',
    async plant(scope) {
      const version = next('v');
      (repositories.notices as InMemoryConsentNoticeRepository).add(ConsentNotice.from({
        id: `n-${version}`, tenant_id: scope.tenantId, language: 'en', version, summary: 'summary', never_kept_note: 'note', full_text: 'text', published_at: '2026-12-01T00:00:00.000Z',
        choices: [{ key: 'learning-record', required: true, label: 'l', text: 't' }, { key: 'messages', required: false, label: 'm', text: 't' }, { key: 'improve-lessons', required: false, label: 'i', text: 't' }],
      } as never));
      return version;
    },
    read: (id) => guard(async () => { const found = await repositories.notices.findCurrent(tenant(), 'en', AT); return found?.version === id ? found : undefined; }, undefined),
    write: async () => false,
    value: async (id) => (repositories.notices as InMemoryConsentNoticeRepository).rows.find((r) => r.version === id)?.summary,
  };
  const record: ProbeResource = {
    name: 'consent_record',
    async plant(scope) {
      const id = next('cr');
      await repositories.records.insertChoices(scope.tenantId, (['learning-record', 'messages', 'improve-lessons'] as const).map((choice) => ({ id: `${id}-${choice}`, tenant_id: scope.tenantId, customer_id: id, registration_id: null, choice, given: true, notice_version: 'v1', language_shown: 'en', changed_at: AT })));
      return id;
    },
    read: (id) => guard(async () => { const rows = await repositories.records.findByOwner(tenant(), { customerId: id }); return rows.length > 0 ? rows : undefined; }, undefined),
    write: (id) => guard(async () => (await repositories.records.switchOff(tenant(), id, 'messages', AT)) > 0, false),
    value: async (id) => String((repositories.records as InMemoryConsentRecordRepository).rows.find((r) => r.customer_id === id && r.choice === 'messages')?.given),
  };
  const code: ProbeResource = {
    name: 'one_time_code',
    async plant(scope) {
      const id = next('o');
      await repositories.codes.insert(scope.tenantId, { id, tenant_id: scope.tenantId, registration_id: `reg-${id}`, code_hash: 'h'.repeat(64), issued_at: AT, expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued' });
      return id;
    },
    read: (id) => guard(() => repositories.codes.latestFor(tenant(), `reg-${id}`), undefined),
    write: (id) => guard(async () => (await repositories.codes.markUnsent(tenant(), id)) > 0, false),
    value: async (id) => (repositories.codes as InMemoryOneTimeCodeRepository).rows.find((r) => r.id === id)?.status,
  };
  return { runAs, resources: [registration, customer, notice, record, code], errors, repositories };
}
