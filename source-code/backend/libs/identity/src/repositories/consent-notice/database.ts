import type { SqlRunner } from '@libs/database';
import { ConsentNotice } from '../../models/consent-notice.model.js';
import { ConsentNoticeRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();

export class DatabaseConsentNoticeRepository extends ConsentNoticeRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async findCurrent(tenantId: string, language: string, at: string): Promise<ConsentNotice | undefined> {
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM consent_notice WHERE tenant_id = $1 AND language = $2 AND published_at <= $3 ORDER BY published_at DESC LIMIT 1`,
      [tenantId, language, at],
    );
    const r = res.rows[0];
    if (!r) return undefined;
    const choices = typeof r.choices === 'string' ? JSON.parse(r.choices) : r.choices;
    return ConsentNotice.from({ ...r, choices, published_at: iso(r.published_at) } as never);
  }
}
