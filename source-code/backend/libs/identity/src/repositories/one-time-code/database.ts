/**
 * @file    database.ts
 * @story   DEF-PLT-002
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { OneTimeCode } from '../../models/one-time-code.model.js';
import type { OneTimeCodeRow } from '../../models/one-time-code.model.js';
import { OneTimeCodeRepository } from './contract.js';
import type { TryResult } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'registration_id', 'code_hash', 'issued_at', 'expires_at', 'tries', 'locked_until', 'status'];
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toCode = (row: object): OneTimeCode => {
  const r = columnsOf(row);
  return OneTimeCode.from({ ...r, issued_at: iso(r.issued_at), expires_at: iso(r.expires_at), locked_until: r.locked_until === null || r.locked_until === undefined ? null : iso(r.locked_until) } as unknown as OneTimeCodeRow);
};

/** The one_time_code table as ObjectionJS queries on Knex: every value is a binding, the tenant filter is always the first condition, and every change is one conditional update. */
export class DatabaseOneTimeCodeRepository extends OneTimeCodeRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async insert(tenantId: string, row: OneTimeCodeRow): Promise<OneTimeCode> {
    if (row.tenant_id !== tenantId) throw new Error('OneTimeCode: a row for another tenant is refused');
    const values = Object.fromEntries(COLUMNS.map((c) => [c, (row as unknown as Record<string, unknown>)[c]]));
    return this.db.run(async (trx) => toCode(await OneTimeCode.query(trx).insert(values as never).returning(COLUMNS)));
  }

  override async supersedeOlder(tenantId: string, registrationId: string): Promise<number> {
    return this.db.run(async (trx) => OneTimeCode.query(trx).patch({ status: 'superseded' } as never).where('tenant_id', tenantId).where('registration_id', registrationId).where('status', 'issued'));
  }

  override async latestFor(tenantId: string, registrationId: string): Promise<OneTimeCode | undefined> {
    return this.db.run(async (trx) => {
      const row = await OneTimeCode.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('registration_id', registrationId).orderBy('issued_at', 'desc').limit(1).first();
      return row ? toCode(row) : undefined;
    });
  }

  override async addTry(tenantId: string, id: string, maxTries: number, lockedUntil: string): Promise<TryResult | undefined> {
    return this.db.run(async (trx) => {
      const rows = (await OneTimeCode.query(trx)
        .patch({
          tries: trx.raw('tries + 1'),
          status: trx.raw("CASE WHEN tries + 1 >= ? THEN 'locked' ELSE status END", [maxTries]),
          locked_until: trx.raw('CASE WHEN tries + 1 >= ? THEN ?::timestamptz ELSE locked_until END', [maxTries, lockedUntil]),
        } as never)
        .where('tenant_id', tenantId).where('id', id).where('status', 'issued')
        .returning(['tries', 'status'])) as unknown as { tries: number; status: string }[];
      const row = rows[0];
      return row ? { tries: Number(row.tries), locked: row.status === 'locked' } : undefined;
    });
  }

  override async markUsedIfOpen(tenantId: string, id: string, at: string): Promise<number> {
    return this.db.run(async (trx) =>
      OneTimeCode.query(trx).patch({ status: 'used' } as never)
        .where('tenant_id', tenantId).where('id', id).where('status', 'issued').where('expires_at', '>', at)
        .where((q) => {
          void q.whereNull('locked_until').orWhere('locked_until', '<=', at);
        }),
    );
  }

  override async markUnsent(tenantId: string, id: string): Promise<number> {
    return this.db.run(async (trx) => OneTimeCode.query(trx).patch({ status: 'unsent' } as never).where('tenant_id', tenantId).where('id', id).where('status', 'issued'));
  }
}
