import type { ConsentNotice } from '../../models/consent-notice.model.js';
import { ConsentNoticeRepository } from './contract.js';

export class InMemoryConsentNoticeRepository extends ConsentNoticeRepository {
  readonly rows: ConsentNotice[] = [];

  /** Puts a notice (a test or the seed fills the fake). */
  add(notice: ConsentNotice): void {
    this.rows.push(notice);
  }

  override async findCurrent(tenantId: string, language: string, at: string): Promise<ConsentNotice | undefined> {
    return this.rows
      .filter((n) => n.tenant_id === tenantId && n.language === language && Date.parse(n.published_at) <= Date.parse(at))
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))[0];
  }
}
