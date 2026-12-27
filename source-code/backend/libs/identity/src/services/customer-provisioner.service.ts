/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-provisioner.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-06
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */
import type { Customer } from '../models/customer.model.js';
import type { CustomerRepository } from '../repositories/customer/contract.js';
import type { ConsentRecordRepository } from '../repositories/consent-record/contract.js';
import type { CustomerIdGenerator } from './customer-id-generator.service.js';

/** The fields of a registration the provisioner reads (the name and number are already encrypted). */
export interface ProvisionInput {
  readonly tenantId: string;
  readonly registration: {
    readonly id: string;
    readonly dealer_id: string;
    readonly language: string;
    readonly mobile_hash: string;
    readonly name_encrypted: string;
    readonly mobile_encrypted: string;
  };
}

export interface ProvisionResult {
  readonly customer: Customer;
  /** True when this call made the customer; false for a returning customer. */
  readonly created: boolean;
}

export interface CustomerProvisionerDeps {
  readonly customers: Pick<CustomerRepository, 'findByMobileHash' | 'insert'>;
  readonly consents: Pick<ConsentRecordRepository, 'attachToCustomer'>;
  readonly ids: Pick<CustomerIdGenerator, 'next'>;
  readonly newId: () => string;
  readonly now: () => number;
  readonly attempts?: number;
}

/**
 * CustomerProvisioner: findOrCreate. One customer for one number in a tenant.
 * In plain words: looks the customer up by the keyed hash of the number inside the tenant and returns the same customer (the same
 * Customer ID on the kiosk and on the phone). When there is none, takes a new Customer ID and stores the customer with the name and
 * number from the registration (already encrypted), the dealer and the language. The consent choices of the registration are moved to
 * the customer. When the unique key refuses the insert, because another request made the same customer at the same moment, the
 * customer that won is returned; when it refused only the Customer ID, another value is drawn (up to five tries). It runs inside the
 * transaction of the caller.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-06
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-06
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-02, AC-US-CUS01-005-03
 * @dependencies CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); Customer (ST-CUS01-003-BE-10); CustomerIdGenerator.next (ST-CUS01-005-BE-07)
 */
export class CustomerProvisioner {
  constructor(private readonly deps: CustomerProvisionerDeps) {}

  async findOrCreate(input: ProvisionInput): Promise<ProvisionResult> {
    const { tenantId, registration: r } = input ?? ({} as ProvisionInput);
    if (typeof tenantId !== 'string' || tenantId === '' || typeof r?.id !== 'string' || typeof r.mobile_hash !== 'string' || r.mobile_hash === '') throw new Error('CustomerProvisioner.findOrCreate: the tenant and the registration are needed');
    const known = await this.deps.customers.findByMobileHash(tenantId, r.mobile_hash);
    if (known) return this.link(tenantId, r.id, known, false);
    return this.create(tenantId, r);
  }

  private async create(tenantId: string, r: ProvisionInput['registration']): Promise<ProvisionResult> {
    const attempts = this.deps.attempts ?? 5;
    for (let i = 0; i < attempts; i += 1) {
      try {
        const customer = await this.deps.customers.insert(tenantId, {
          id: this.deps.newId(), tenant_id: tenantId, customer_code: this.deps.ids.next(), dealer_id: r.dealer_id,
          name_encrypted: r.name_encrypted, mobile_encrypted: r.mobile_encrypted, mobile_hash: r.mobile_hash, language: r.language,
          created_at: new Date(this.deps.now()).toISOString(),
        });
        return this.link(tenantId, r.id, customer, true);
      } catch (error) {
        const winner = await this.deps.customers.findByMobileHash(tenantId, r.mobile_hash);
        if (winner) return this.link(tenantId, r.id, winner, false);
        if (i === attempts - 1) throw error;
      }
    }
    throw new Error('CustomerProvisioner.findOrCreate: no customer made');
  }

  private async link(tenantId: string, registrationId: string, customer: Customer, created: boolean): Promise<ProvisionResult> {
    await this.deps.consents.attachToCustomer(tenantId, registrationId, customer.id);
    return { customer, created };
  }
}
