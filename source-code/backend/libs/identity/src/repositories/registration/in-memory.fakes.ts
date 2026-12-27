import { Registration } from '../../models/registration.model.js';
import type { RegistrationRow } from '../../models/registration.model.js';
import { RegistrationRepository } from './contract.js';

/** In-memory stand-in for the registration table (tests and the first run). The same rules as the table. */
export class InMemoryRegistrationRepository extends RegistrationRepository {
  readonly rows: Registration[] = [];

  override async insert(tenantId: string, row: RegistrationRow): Promise<Registration> {
    if (row.tenant_id !== tenantId) throw new Error('Registration: a row for another tenant is refused');
    const made = Registration.from(row);
    if (this.rows.some((r) => r.id === made.id || (r.tenant_id === tenantId && r.handle_hash === made.handle_hash))) throw new Error('Registration: this id or handle already exists');
    if (made.status !== 'used' && this.rows.some((r) => r.tenant_id === tenantId && r.mobile_hash === made.mobile_hash && r.status !== 'used')) {
      throw new Error('Registration: this number already has an open registration');
    }
    this.rows.push(made);
    return made;
  }

  override async findByHandleHash(tenantId: string, handleHash: string): Promise<Registration | undefined> {
    return this.rows.find((r) => r.tenant_id === tenantId && r.handle_hash === handleHash);
  }

  override async findOpenByMobileHash(tenantId: string, mobileHash: string): Promise<Registration | undefined> {
    return this.rows.find((r) => r.tenant_id === tenantId && r.mobile_hash === mobileHash && r.status !== 'used');
  }

  override async markUsed(tenantId: string, id: string, customerId: string | null): Promise<number> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
    if (!row || row.status === 'used') return 0;
    row.status = 'used';
    row.customer_id = customerId ?? row.customer_id;
    return 1;
  }
}
