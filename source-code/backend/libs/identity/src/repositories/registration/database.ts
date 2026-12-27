import type { SqlRunner } from '@libs/database';
import { Registration } from '../../models/registration.model.js';
import type { RegistrationRow } from '../../models/registration.model.js';
import { RegistrationRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, handle_hash, dealer_id, device_kind, language, name_encrypted, mobile_encrypted, mobile_hash, customer_id, status, created_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toRegistration = (r: Record<string, unknown>): Registration => Registration.from({ ...r, created_at: iso(r.created_at) } as unknown as RegistrationRow);

/** The registration table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseRegistrationRepository extends RegistrationRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insert(tenantId: string, row: RegistrationRow): Promise<Registration> {
    if (row.tenant_id !== tenantId) throw new Error('Registration: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO registration (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.handle_hash, row.dealer_id, row.device_kind, row.language, row.name_encrypted, row.mobile_encrypted, row.mobile_hash, row.customer_id, row.status, row.created_at],
    );
    return toRegistration(res.rows[0] as Record<string, unknown>);
  }

  override async findByHandleHash(tenantId: string, handleHash: string): Promise<Registration | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM registration WHERE tenant_id = $1 AND handle_hash = $2`, [tenantId, handleHash]);
    return res.rows[0] ? toRegistration(res.rows[0]) : undefined;
  }

  override async findOpenByMobileHash(tenantId: string, mobileHash: string): Promise<Registration | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM registration WHERE tenant_id = $1 AND mobile_hash = $2 AND status <> 'used'`, [tenantId, mobileHash]);
    return res.rows[0] ? toRegistration(res.rows[0]) : undefined;
  }

  override async markUsed(tenantId: string, id: string, customerId: string | null): Promise<number> {
    const res = await this.db.query("UPDATE registration SET status = 'used', customer_id = COALESCE($3, customer_id) WHERE tenant_id = $1 AND id = $2 AND status <> 'used'", [tenantId, id, customerId]);
    return res.rowCount ?? 0;
  }
}
