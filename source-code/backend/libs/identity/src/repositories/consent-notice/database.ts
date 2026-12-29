/**
 * @file    database.ts
 * @story   DEF-PLT-002
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { ConsentNotice } from '../../models/consent-notice.model.js';
import { ConsentNoticeRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'language', 'version', 'summary', 'choices', 'never_kept_note', 'full_text', 'published_at'];

export class DatabaseConsentNoticeRepository extends ConsentNoticeRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async findCurrent(tenantId: string, language: string, at: string): Promise<ConsentNotice | undefined> {
    return this.db.run(async (trx) => {
      const row = await ConsentNotice.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('language', language).where('published_at', '<=', at).orderBy('published_at', 'desc').limit(1).first();
      if (!row) return undefined;
      const r = columnsOf(row);
      const choices = typeof r.choices === 'string' ? JSON.parse(r.choices) : r.choices;
      return ConsentNotice.from({ ...r, choices, published_at: new Date(r.published_at as string | Date).toISOString() } as never);
    });
  }
}
