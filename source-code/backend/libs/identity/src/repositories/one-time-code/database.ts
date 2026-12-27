import type { SqlRunner } from '@libs/database';
import { OneTimeCode } from '../../models/one-time-code.model.js';
import type { OneTimeCodeRow } from '../../models/one-time-code.model.js';
import { OneTimeCodeRepository } from './contract.js';
import type { TryResult } from './contract.js';

const COLUMNS = 'id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toCode = (r: Record<string, unknown>): OneTimeCode =>
  OneTimeCode.from({ ...r, issued_at: iso(r.issued_at), expires_at: iso(r.expires_at), locked_until: r.locked_until === null || r.locked_until === undefined ? null : iso(r.locked_until) } as unknown as OneTimeCodeRow);

/** The one_time_code table over the platform SQL runner: every value is a binding, the tenant filter is always the first condition, and every change is one conditional update. */
export class DatabaseOneTimeCodeRepository extends OneTimeCodeRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insert(tenantId: string, row: OneTimeCodeRow): Promise<OneTimeCode> {
    if (row.tenant_id !== tenantId) throw new Error('OneTimeCode: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO one_time_code (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.registration_id, row.code_hash, row.issued_at, row.expires_at, row.tries, row.locked_until, row.status],
    );
    return toCode(res.rows[0] as Record<string, unknown>);
  }

  override async supersedeOlder(tenantId: string, registrationId: string): Promise<number> {
    const res = await this.db.query("UPDATE one_time_code SET status = 'superseded' WHERE tenant_id = $1 AND registration_id = $2 AND status = 'issued'", [tenantId, registrationId]);
    return res.rowCount ?? 0;
  }

  override async latestFor(tenantId: string, registrationId: string): Promise<OneTimeCode | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM one_time_code WHERE tenant_id = $1 AND registration_id = $2 ORDER BY issued_at DESC LIMIT 1`, [tenantId, registrationId]);
    return res.rows[0] ? toCode(res.rows[0]) : undefined;
  }

  override async addTry(tenantId: string, id: string, maxTries: number, lockedUntil: string): Promise<TryResult | undefined> {
    const res = await this.db.query<{ tries: number; status: string }>(
      "UPDATE one_time_code SET tries = tries + 1, status = CASE WHEN tries + 1 >= $3 THEN 'locked' ELSE status END, locked_until = CASE WHEN tries + 1 >= $3 THEN $4::timestamptz ELSE locked_until END WHERE tenant_id = $1 AND id = $2 AND status = 'issued' RETURNING tries, status",
      [tenantId, id, maxTries, lockedUntil],
    );
    const row = res.rows[0];
    return row ? { tries: Number(row.tries), locked: row.status === 'locked' } : undefined;
  }

  override async markUsedIfOpen(tenantId: string, id: string, at: string): Promise<number> {
    const res = await this.db.query(
      "UPDATE one_time_code SET status = 'used' WHERE tenant_id = $1 AND id = $2 AND status = 'issued' AND expires_at > $3::timestamptz AND (locked_until IS NULL OR locked_until <= $3::timestamptz)",
      [tenantId, id, at],
    );
    return res.rowCount ?? 0;
  }

  override async markUnsent(tenantId: string, id: string): Promise<number> {
    const res = await this.db.query("UPDATE one_time_code SET status = 'unsent' WHERE tenant_id = $1 AND id = $2 AND status = 'issued'", [tenantId, id]);
    return res.rowCount ?? 0;
  }
}
