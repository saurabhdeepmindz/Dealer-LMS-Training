import type { SqlRunner } from '@libs/database';
import { ConsentRecord } from '../../models/consent-record.model.js';
import type { ConsentChoiceKey, ConsentRecordRow } from '../../models/consent-record.model.js';
import { ConsentRecordRepository } from './contract.js';
import type { ConsentOwner } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, registration_id, choice, given, notice_version, language_shown, changed_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toRecord = (r: Record<string, unknown>): ConsentRecord => ConsentRecord.from({ ...r, changed_at: iso(r.changed_at) } as unknown as ConsentRecordRow);

export class DatabaseConsentRecordRepository extends ConsentRecordRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insertChoices(tenantId: string, rows: readonly ConsentRecordRow[]): Promise<ConsentRecord[]> {
    const out: ConsentRecord[] = [];
    for (const r of rows) {
      if (r.tenant_id !== tenantId) throw new Error('ConsentRecord: a row for another tenant is refused');
      const res = await this.db.query<Record<string, unknown>>(
        `INSERT INTO consent_record (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
        [r.id, tenantId, r.customer_id, r.registration_id, r.choice, r.given, r.notice_version, r.language_shown, r.changed_at],
      );
      out.push(toRecord(res.rows[0] as Record<string, unknown>));
    }
    return out;
  }

  override async findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentRecord[]> {
    const column = 'customerId' in owner ? 'customer_id' : 'registration_id';
    const id = 'customerId' in owner ? owner.customerId : owner.registrationId;
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM consent_record WHERE tenant_id = $1 AND ${column} = $2 ORDER BY CASE choice WHEN 'learning-record' THEN 1 WHEN 'messages' THEN 2 ELSE 3 END`,
      [tenantId, id],
    );
    return res.rows.map(toRecord);
  }

  override async switchOff(tenantId: string, customerId: string, choice: ConsentChoiceKey, changedAt: string): Promise<number> {
    const res = await this.db.query(
      "UPDATE consent_record SET given = false, changed_at = $4 WHERE tenant_id = $1 AND customer_id = $2 AND choice = $3 AND given = true AND choice <> 'learning-record'",
      [tenantId, customerId, choice, changedAt],
    );
    return res.rowCount ?? 0;
  }

  override async attachToCustomer(tenantId: string, registrationId: string, customerId: string): Promise<number> {
    const res = await this.db.query('UPDATE consent_record SET customer_id = $3, registration_id = NULL WHERE tenant_id = $1 AND registration_id = $2', [tenantId, registrationId, customerId]);
    return res.rowCount ?? 0;
  }
}
